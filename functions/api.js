// Cloudflare Pages Function: GET /api?action=options|dashboard|calendar|queue|previewMonth|updates|leaveCapacity&name=...
// 此 API 僅代理唯讀 Google Apps Script；不接受寫入或提交請假。
const GOOGLE_API = 'https://script.google.com/macros/s/AKfycbxilmJYAg0R5f6OaSHGpuIHSlxZq4V6LoxjD8e85JI6j8I6ByhFWP_ulZevi4tjZsWXWw/exec';
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(value,status=200)=>new Response(JSON.stringify(value),{status,headers});
export async function onRequestGet({request}){
  const url=new URL(request.url);
  const action=url.searchParams.get('action')||'options';
  const name=(url.searchParams.get('name')||'').trim();
  if(action==='version')return reply({success:true,component:'fatcat-cloudflare-api',version:'1.0.5C',supports:['options','calendar','queue','dashboard','previewMonth','updates','leaveCapacity','myLeaves','updatesHistory','editHistory','snapshotIndex']});
  if(!['options','calendar','queue','dashboard','previewMonth','updates','leaveCapacity','myLeaves','updatesHistory','editHistory','snapshotIndex'].includes(action)) return reply({success:false,error:'不支援的查詢'},400);
  if(action!=='options'&&(!name||name.length>50))return reply({success:false,error:'請提供正式姓名'},400);
  const upstream=new URL(GOOGLE_API);upstream.searchParams.set('action',action);
  if(action!=='options')upstream.searchParams.set('name',name);
  if(action==='editHistory'){
    for(const k of ['scope','offset','limit']){
      const value=url.searchParams.get(k);
      if(value!==null)upstream.searchParams.set(k,value);
    }
  }
  if(action==='updatesHistory'){
    for(const k of ['scope','team','offset','limit']){
      const value=url.searchParams.get(k);
      if(value!==null)upstream.searchParams.set(k,value);
    }
  }
  if(action==='previewMonth'||action==='leaveCapacity'||action==='myLeaves'){
    const year=Number(url.searchParams.get('year')),month=Number(url.searchParams.get('month'));
    if(!Number.isInteger(year)||year<2024||year>2035||!Number.isInteger(month)||month<1||month>12)
      return reply({success:false,error:'查詢年月格式不正確'},400);
    upstream.searchParams.set('year',String(year));upstream.searchParams.set('month',String(month));
  }
  try{
    const response=await fetch(upstream.toString(),{redirect:'follow',headers:{Accept:'application/json'},cf:{cacheTtl:0}});
    if(!response.ok)return reply({success:false,error:'Google 資料服務暫時無法連線（'+response.status+'）'},502);
    const payload=await response.text();
    if(payload.length>300000)return reply({success:false,error:'班表回應資料過大'},502);
    let data;try{data=JSON.parse(payload)}catch{return reply({success:false,error:'Google API 回傳非 JSON，請檢查部署權限'},502)}
    if(!data||typeof data!=='object'||typeof data.success!=='boolean')return reply({success:false,error:'Google API 回傳格式異常'},502);
    return reply(data);
  }catch(error){return reply({success:false,error:'無法連線 Google 試算表服務，請稍後重試'},502)}
}


// V1.0: POST 原 Google 表單提交，僅同站使用；Cloudflare 不儲存或寫入任何假單。
export async function onRequestPost({request}){
  const origin=request.headers.get('Origin')||'';
  const current=new URL(request.url).origin;
  if(origin&&origin!==current)return reply({success:false,error:'跨站提交已拒絕'},403);
  if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))
    return reply({success:false,error:'提交格式不正確'},415);
  const text=await request.text();
  if(text.length>6500)return reply({success:false,error:'提交資料過大'},413);
  let data;try{data=JSON.parse(text)}catch{return reply({success:false,error:'JSON 格式錯誤'},400)}
  if(!['submitLeave','submitSwap','editLeave','editSwap'].includes(data?.action))
    return reply({success:false,error:'不支援的提交'},400);
  if(typeof data.name!=='string'||!data.name.trim()||data.name.length>50)
    return reply({success:false,error:'請選擇正式姓名'},400);
  if(data.action==='submitLeave'||data.action==='submitSwap'){
    if(typeof data.token!=='string'||!(/^[a-zA-Z0-9_-]{16,90}$/.test(data.token)))
      return reply({success:false,error:'請重新開啟申請表單'},400);
  }else{
    // 編輯使用原始回覆列 + 時間戳記作為重新查證依據，不採用新假單的 token
    if(!Number.isInteger(Number(data.row))||Number(data.row)<2||
       (typeof data.stamp!=='string'&&typeof data.stamp!=='number')||!String(data.stamp))
      return reply({success:false,error:'請重新開啟假單清單'},400);
  }
  try{
    const upstream=await fetch(GOOGLE_API,{
      method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:text,redirect:'follow'
    });
    if(!upstream.ok)return reply({success:false,error:'Google 表單服務暫時無法連線'},502);
    const result=await upstream.text();
    if(result.length>30000)return reply({success:false,error:'Google 表單回應過大'},502);
    let parsed;try{parsed=JSON.parse(result)}catch{return reply({success:false,error:'Google 提交回應無法確認；請查詢正式請假紀錄後再試，避免重複提交'},502)}
    return reply(parsed);
  }catch(error){return reply({success:false,error:'目前無法確認 Google 表單是否收件，請先查看正式紀錄，勿立即重送'},502)}
}
