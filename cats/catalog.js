/**
 * 肥貓代請｜抽卡角色清單 V1.4.11-C
 * 以後新增貓：1. 把 PNG 放到 GitHub 的 /cats/  2. 在下方新增一行。
 * id：唯一編號；name：顯示名稱；image：圖片路徑；rarity：normal / rare / legendary；rank：顯示 R / SR / SSR；weight：抽中權重。
 * 現有七隻 weight 都是 1，因此每隻仍各有 1/7 的機率；稀有度只影響「出場特效」。
 * rarity 不決定中獎機率，只有 weight 會影響。禁止使用外部網站的圖片路徑。
 */
window.FATCAT_CATALOG = [
  { id: 1, name: '橘貓',       image: '/cats/fatcat_1.png', rarity: 'normal', rank: 'R', weight: 1 },
  { id: 2, name: '賓士貓',     image: '/cats/fatcat_2.png', rarity: 'normal', rank: 'R', weight: 1 },
  { id: 3, name: '短腿貓',     image: '/cats/fatcat_3.png', rarity: 'normal', rank: 'R', weight: 1 },
  { id: 4, name: '三花貓',     image: '/cats/fatcat_4.png', rarity: 'normal', rank: 'R', weight: 1 },
  { id: 5, name: '派大星貓',   image: '/cats/fatcat_5.png', rarity: 'normal', rank: 'R', weight: 1 },
  { id: 6, name: '蜘蛛貓',     image: '/cats/fatcat_6.png', rarity: 'rare', rank: 'SR', weight: 1 },
  { id: 7, name: '福利貓',   image: '/cats/fatcat_7.png', rarity: 'rare', rank: 'SSR', weight: 1 },
  // 範例（先保持註解，不會加入抽卡）：
  // { id: 8, name: '新的稀有喵喵', image: '/cats/fatcat_8.png', rarity: 'rare', rank: 'SR', weight: 1 },
  // { id: 9, name: '傳說喵喵', image: '/cats/fatcat_9.png', rarity: 'legendary', weight: 1 },
];
