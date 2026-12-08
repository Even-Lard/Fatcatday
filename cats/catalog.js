/** 肥貓代請｜收藏卡角色清單（V1.5.0-C 收尾核對，原 V1.4.17-C 權重不變）
 * 將橫式 16:9 完整卡圖放入 /cats/；一張圖片內已包含稀有度和角色名稱。
 * 新增角色只需上傳 card_10.webp 並加入下面一列；weight 是相對抽中權重。
 * rarity: normal=R（基本）、rare=SR（紫）、legendary=SSR（金）。
 * 機率：R 80%（每隻20%）、SR 15%（每隻5%）、SSR 5%（每隻2.5%）。
 * 使用相對權重：R每隻16、SR每隻4、SSR每隻2，總權重80。
 */
window.FATCAT_CATALOG = [
  { id: 1, name: '橘虎斑貓', image: '/cats/card_1.webp', rarity: 'normal', rank: 'R', weight: 16 },
  { id: 2, name: '黑白貓', image: '/cats/card_2.webp', rarity: 'normal', rank: 'R', weight: 16 },
  { id: 3, name: '灰棕短腿貓', image: '/cats/card_3.webp', rarity: 'normal', rank: 'R', weight: 16 },
  { id: 4, name: '三花貓', image: '/cats/card_4.webp', rarity: 'normal', rank: 'R', weight: 16 },
  { id: 5, name: '派大喵', image: '/cats/card_5.webp', rarity: 'rare', rank: 'SR', weight: 4 },
  { id: 6, name: '蜘蛛喵', image: '/cats/card_6.webp', rarity: 'rare', rank: 'SR', weight: 4 },
  { id: 7, name: '芙莉喵', image: '/cats/card_7.webp', rarity: 'legendary', rank: 'SSR', weight: 2 },
  { id: 8, name: '猗窩座喵', image: '/cats/card_8.webp', rarity: 'rare', rank: 'SR', weight: 4 },
  { id: 9, name: '炎柱喵', image: '/cats/card_9.webp', rarity: 'legendary', rank: 'SSR', weight: 2 }
];
