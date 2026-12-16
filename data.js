/* 名称及历史位置有公开出处；默认价格按用户要求配置，不来源于这些报道。 */
window.FOOD_DATA = (() => {
  const sources={
    award:{title:'济南大学“十佳美食”评选产生',publisher:'新浪山东教育（通讯员刘珂珂、张依凤）',date:'2026-03-10',url:'https://sd.sina.cn/news/2026-03-10/detail-inhqnrqu0147180.d.html?cid=56322&node_id=56322&oid=3822387407649421&vt=4'},
    memory:{title:'济大光影纪',publisher:'济南大学校报 · 王子昕',date:'2025-04-09',url:'https://jndxb.ujn.edu.cn/index/article/articleinfo?doc_id=3371442'},
    noodles:{title:'八食堂探面馆小记',publisher:'济南大学校报 · 宋婧瑞',date:'2024-10-16',url:'https://jndxb.ujn.edu.cn/index/article/articleinfo?doc_id=3370967'},
    service:{title:'二食堂陕西油泼面',publisher:'济南大学后勤管理处',date:'2024-05-09',url:'https://hqc.ujn.edu.cn/info/1100/5792.htm'},
    second:{title:'二食堂小记',publisher:'济南大学报社 · 吴雨轩、李佳慧、宋传正',date:'2020-11-27',url:'https://jndxbs.ujn.edu.cn/content.jsp?urltype=news.NewsContentUrl&wbnewsid=17253&wbtreeid=1017'},
    guide:{title:'迎新｜攻略篇——校园地图',publisher:'济南大学数学科学学院',date:'2023-08-25',url:'https://math.ujn.edu.cn/info/1078/8787.htm'},
    sqa:{title:'济南大学SQA新生攻略！六大食堂最全干饭指南',publisher:'搜狐号 · 济南大学SQA国际本科',date:'2026-07-24',url:'https://www.sohu.com/a/1054254030_121652571'},
    campus:{title:'校园风光',publisher:'济南大学官网',date:'2025-09-25',url:'https://www.ujn.edu.cn/info/1015/325503.htm'},
    life:{title:'舌尖上的济大',publisher:'济南大学报社 · 翟凌宇',date:'2020-11-06',url:'https://jndxbs.ujn.edu.cn/content.jsp?urltype=news.NewsContentUrl&wbnewsid=17151&wbtreeid=1017'},
    symbol:{title:'济南大学章程',publisher:'济南大学信息公开网',date:'章程第104条',url:'https://xxgk.ujn.edu.cn/__local/6/E4/96/3199CE05FB467CE0DE4DDFA51DA_95330C1B_400B6.pdf'}
  };
  const canteens=[1,2,3,8,9].map(id=>({id,name:`${id} 号食堂`}));
  // 按公开资料中的菜品归类窗口；没有楼层信息的条目留空。
  const menus=[
    [1,'汉堡窗口','','香辣鸡腿中国汉堡','burger','award','2026 年校园十佳美食入选菜品。'],
    [1,'干拌冒菜','','干拌冒菜','salad','memory','2025 年校报提到干拌冒菜迁入一食堂。'],
    [2,'母鸡汤窗口','','油饼母鸡汤','noodles','award','2026 年校园十佳美食入选菜品。'],
    [2,'陕西油泼面','','陕西油泼面','noodles','service','后勤管理处网站的优秀服务标兵名单列有二食堂陕西油泼面。'],
    [3,'羊杂面窗口','','羊杂面','noodles','award','2026 年校园十佳美食入选菜品。'],
    [8,'红豆饼窗口','','红豆饼','bun','award','2026 年校园十佳美食入选菜品。'],
    [8,'忆米嘉','','忆米嘉渔粉','noodles','award','2026 年校园十佳美食入选菜品。'],
    [8,'黄焖鸡窗口','','黄焖鸡米饭','rice','award','2026 年校园十佳美食入选菜品。'],
    [8,'朱家小馆','资料记载二楼 · 2024','羊杂面','noodles','noodles','2024 年校报记载在八食堂二楼，提到羊杂面与面条口感。'],
    [8,'鸡架拌面','资料记载二楼 · 2024','麻酱鸡架拌面','noodles','noodles','2024 年校报记载位于朱家小馆右侧，并提到麻酱口味及可选配菜。'],
    [8,'安徽板面','资料记载三楼 · 2024','鸡肉面','noodles','noodles','2024 年校报记载在八食堂三楼，描述了鸡肉、花生与葱花香菜搭配。'],
    [8,'卤肉面窗口','资料记载一楼 · 2024','卤肉面','noodles','noodles','2024 年校报记载了八食堂一楼的卤肉面。'],
    [9,'茄子菜品窗口','','红烧茄子','salad','award','报道列入校园十佳美食。配料请以窗口实际说明为准。'],
    [9,'汉堡窗口','','香辣鸡腿堡','burger','award','2026 年校园十佳美食入选菜品。'],
    [9,'卤肉饭窗口','','港式卤肉饭','rice','award','2026 年校园十佳美食入选菜品。']
  ];
  const windows=[],dishes=[],reviews=[];
  menus.forEach(([canteen,name,location,dishName,art,sourceId,description],i)=>{
    const id=`w${i+1}`,source=sources[sourceId];
    windows.push({id,canteen,name,location,source,description});
    dishes.push({id:`d${i+1}`,windowId:id,canteen,name:dishName,price:null,tags:['校内资料收录'],art,color:['peach','sage','yellow','rose','blue'][i%5],source,description});
  });
  // 原有 w1—w15 / d1—d15 保持不变，兼容浏览器中保存的评价与收藏。
  // 官网窗口照片中的菜单仅用于收录菜名，不将旧照片中的价格当作当前价格。
  const profiles=[
    ['thirdSelf','三食堂自选菜',5982,'2024-05-21'],
    ['thirdLocal','三食堂本地菜',5972,'2024-05-21'],
    ['ninthGarden','九食堂一二楼园中园',5932,'2024-05-21'],
    ['ninthSouthwest','九食堂一二楼鲁西南风味',5922,'2024-05-21'],
    ['ninthOld','九食堂一二楼老菜坊',5912,'2024-05-21'],
    ['ninthLocal','九食堂一二楼济南本地菜',5902,'2024-05-21'],
    ['ninthTime','九食堂三楼小时光',5892,'2024-05-21'],
    ['secondSelf','二食堂自选菜',5882,'2024-05-21'],
    ['secondPot','二食堂营养大锅菜',5872,'2024-05-21'],
    ['secondYimeng','二食堂沂蒙小厨',5862,'2024-05-21'],
    ['secondPorridge','二食堂温馨粥道',5852,'2024-05-21'],
    ['eighthBreakfast','八食堂一二楼早点',5782,'2024-05-09'],
    ['eighthTea','八食堂一二楼沪上阿姨',5772,'2024-05-09']
  ];
  profiles.forEach(([key,title,id,date])=>{sources[key]={title,publisher:'济南大学后勤管理处',date,url:`https://hqc.ujn.edu.cn/info/1100/${id}.htm`};});
  const photo=(file,sourceId,alt)=>({src:`assets/food/${file}.jpg`,kind:'window',alt,source:sources[sourceId]});
  const addWindow=(id,canteen,name,location,sourceId,description,picture)=>{
    const w={id,canteen,name,location,source:sources[sourceId],description,...(picture?{photo:picture}:{})};
    windows.push(w);return w;
  };
  const addDishes=(w,names,art,sourceId,description,picture)=>names.forEach(name=>{
    dishes.push({id:`d${dishes.length+1}`,windowId:w.id,canteen:w.canteen,name,price:null,tags:['公开资料收录'],art,color:['peach','sage','yellow','rose','blue'][dishes.length%5],source:sources[sourceId],description,...(picture?{photo:picture}:{})});
  });
  const menuNote='后勤官网 2024 年发布的窗口照片中，菜单列有这道菜。';
  const profileNote='收录自后勤管理处的优秀服务标兵窗口展示。';
  windows.find(w=>w.id==='w4').photo=photo('second-noodles','service','二食堂陕西油泼面窗口，后勤官网 2024 年照片');

  addWindow('w16',1,'包子客','','memory','2025 年校报记录的一食堂入驻品牌。');
  addWindow('w17',1,'霸王茶姬','','memory','2025 年校报记录的一食堂入驻品牌。');
  addWindow('w18',1,'塔斯汀','','memory','2025 年校报记录的一食堂入驻品牌。');
  addWindow('w19',1,'奇和祥','','memory','2025 年校报记录迁入一食堂的窗口。');
  addWindow('w20',1,'麦当劳','','guide','数学科学学院 2023 年迎新地图提到一食堂的麦当劳快餐窗口。');
  let w=addWindow('w21',1,'杂粮煎饼','资料记载一楼 · 2026','sqa','2026 年新生食堂攻略提到一食堂一楼的杂粮煎饼。');
  addDishes(w,['杂粮煎饼'],'bun','sqa','收录自 2026 年新生食堂攻略中关于一食堂的介绍。');
  w=addWindow('w22',1,'肚包鸡','资料记载二楼 · 2026','sqa','2026 年新生食堂攻略提到一食堂二楼的肚包鸡套餐。');
  addDishes(w,['肚包鸡套餐'],'rice','sqa','收录自 2026 年新生食堂攻略中关于一食堂的介绍。');

  w=addWindow('w23',2,'自选火锅','资料记载七号厅 · 2020','second','校报介绍的单人单锅自选火锅，可自行选择食材。',photo('second-hotpot','second','二食堂自选火锅的食材陈列，校报 2020 年照片'));
  addDishes(w,['自选火锅'],'salad','second','2020 年校报介绍了七号厅的自选火锅及自选食材方式。');
  w=addWindow('w24',2,'二号厅特色菜','资料记载二号厅 · 2020','second','校报在糖醋里脊的介绍中，也提到这个窗口的多款特色菜。',photo('second-dishes','second','二食堂二号厅特色菜的供餐台，校报 2020 年照片'));
  addDishes(w,['糖醋里脊','风味茄子','红烧鲅鱼','酱香鸭腿'],'rice','second','2020 年校报记录的二号厅特色菜品。');
  w=addWindow('w25',2,'淮南牛肉汤','','second','校报介绍的牛肉汤窗口，也提到了搭配的芝麻烧饼。',photo('second-beef-soup','second','二食堂淮南牛肉汤窗口与烧饼，校报 2020 年照片'));
  addDishes(w,['淮南牛肉汤','芝麻烧饼'],'noodles','second','2020 年校报介绍淮南牛肉汤时，提到牛肉、粉丝、豆皮与烧饼的搭配。');
  w=addWindow('w26',2,'温馨粥道','资料记载一楼 · 2020','secondPorridge','校报曾介绍这里的多种粥品；后勤官网 2024 年也展示过这个窗口。',photo('second-porridge-window','secondPorridge','二食堂温馨粥道窗口，后勤官网 2024 年照片'));
  addDishes(w,['八宝粥','南瓜粥','小米粥','紫薯粥','皮蛋瘦肉粥'],'rice','second','2020 年校报在温馨粥道的介绍中列出的粥品。配图为当时的粥品供餐台。',photo('second-porridge','second','温馨粥道的粥品供餐台，校报 2020 年照片'));
  addWindow('w27',2,'自选菜','','secondSelf',profileNote,photo('second-self','secondSelf','二食堂自选菜窗口，后勤官网 2024 年照片'));
  w=addWindow('w28',2,'营养大锅菜','','secondPot',profileNote,photo('second-pot','secondPot','二食堂营养大锅菜窗口，后勤官网 2024 年照片'));
  addDishes(w,['红烧肉','糖醋里脊','鱼香肉丝'],'rice','secondPot',menuNote);
  w=addWindow('w29',2,'沂蒙小厨','','secondYimeng',profileNote,photo('second-yimeng','secondYimeng','二食堂沂蒙小厨窗口，后勤官网 2024 年照片'));
  addDishes(w,['把子肉','红烧肉'],'rice','secondYimeng',menuNote);

  addWindow('w30',3,'自选菜','','thirdSelf',profileNote,photo('third-self','thirdSelf','三食堂自选菜窗口，后勤官网 2024 年照片'));
  w=addWindow('w31',3,'本地菜','','thirdLocal',profileNote,photo('third-local','thirdLocal','三食堂本地菜窗口，后勤官网 2024 年照片'));
  addDishes(w,['木耳肉片','香锅丸子','老济南把子肉','秘制红烧肉'],'rice','thirdLocal',menuNote);

  w=addWindow('w32',8,'红油馄饨','资料记载三楼 · 2025','memory','2025 年校报作者回忆在八食堂三楼吃红油馄饨的经历。');
  addDishes(w,['红油馄饨'],'dumpling','memory','校报作者在《济大光影纪》中提到的校园味道。');
  addWindow('w33',8,'早点','资料记载一、二楼 · 2024','eighthBreakfast',profileNote,photo('eighth-breakfast','eighthBreakfast','八食堂早点窗口，后勤官网 2024 年照片'));
  addWindow('w34',8,'沪上阿姨','资料记载一、二楼 · 2024','eighthTea',profileNote,photo('eighth-tea','eighthTea','八食堂沪上阿姨窗口，后勤官网 2024 年照片'));

  addWindow('w35',9,'园中园','资料记载一、二楼 · 2024','ninthGarden',profileNote,photo('ninth-garden','ninthGarden','九食堂园中园窗口，后勤官网 2024 年照片'));
  w=addWindow('w36',9,'鲁西南风味','资料记载一、二楼 · 2024','ninthSouthwest',profileNote,photo('ninth-southwest','ninthSouthwest','九食堂鲁西南风味窗口，后勤官网 2024 年照片'));
  addDishes(w,['红烧肉','辣子鸡','木须肉'],'rice','ninthSouthwest',menuNote);
  w=addWindow('w37',9,'老菜坊','资料记载一、二楼 · 2024','ninthOld',profileNote,photo('ninth-old','ninthOld','九食堂老菜坊窗口，后勤官网 2024 年照片'));
  addDishes(w,['香菇鸡块','老济南把子肉','精品回锅肉'],'rice','ninthOld',menuNote);
  w=addWindow('w38',9,'济南本地菜','资料记载一、二楼 · 2024','ninthLocal',profileNote,photo('ninth-local','ninthLocal','九食堂济南本地菜窗口，后勤官网 2024 年照片'));
  addDishes(w,['清炒西兰花','酸辣土豆丝','麻婆豆腐','红烧肉'],'salad','ninthLocal',menuNote);
  addWindow('w39',9,'小时光','资料记载三楼 · 2024','ninthTime',profileNote,photo('ninth-time','ninthTime','九食堂小时光窗口，后勤官网 2024 年照片'));

  // 菜品配图按名称近似匹配；原始来源保存在图片元数据中。
  const matchingPhotos={
    "d1": {
      "src": "assets/food/award-chinese-burger.jpg",
      "kind": "reference",
      "alt": "香辣鸡腿中国汉堡配图",
      "source": {
        "title": "塔斯汀香辣鸡腿中国汉堡图文",
        "publisher": "搜狐号 · 泉州美食推广图文",
        "date": "2021-09-03",
        "url": "https://www.sohu.com/a/487394302_121117474"
      }
    },
    "d2": {
      "src": "assets/food/dish-dry-maocai.jpg",
      "kind": "reference",
      "alt": "干拌冒菜配图",
      "source": {
        "title": "去吃麻辣香锅，这几种食材必点，最后一个营养丰富，具有很高的食用价值_腐竹",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/picture/396671387"
      }
    },
    "d3": {
      "src": "assets/food/dish-chicken-soup-pancake.webp",
      "kind": "reference",
      "alt": "油饼母鸡汤配图",
      "source": {
        "title": "【快速上桌4件組】蔥油餅2包+清燉牛肉湯+雞盅湯 朱記餡餅粥店 ZHUJI 官方網站-傳承數十年的北方麵食專家",
        "publisher": "朱记馅饼粥店",
        "date": "",
        "url": "https://www.zhuji.com.tw/products/set2022013?srsltid=AfmBOork6cPYTirtKDLft2BcOv5YwfMEeotO3GnH6RuxVFRP4JUqkw2k"
      }
    },
    "d4": {
      "src": "assets/food/dish-oil-noodles.jpg",
      "kind": "reference",
      "alt": "陕西油泼面配图",
      "source": {
        "title": "陕西正宗油泼面的做法，此教程一举三得，扯面，拉面打包都能学会_香料",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/432500562_120517663"
      }
    },
    "d5": {
      "src": "assets/food/award-lamb-noodles.webp",
      "kind": "reference",
      "alt": "羊杂汤面配图",
      "source": {
        "title": "羊肉面与羊杂",
        "publisher": "机核社区",
        "date": "",
        "url": "https://www.gcores.com/talks/522879"
      }
    },
    "d6": {
      "src": "assets/food/award-red-bean-cakes.jpg",
      "kind": "reference",
      "alt": "红豆酥饼配图",
      "source": {
        "title": "红豆酥饼",
        "publisher": "爱料理 · 萍姊",
        "date": "2019-05",
        "url": "https://icook.tw/recipes/297218"
      }
    },
    "d7": {
      "src": "assets/food/award-fish-noodles.jpg",
      "kind": "reference",
      "alt": "渔粉配图",
      "source": {
        "title": "五谷渔粉菜品展示",
        "publisher": "foodpanda · 五谷渔粉",
        "date": "",
        "url": "https://www.foodpanda.my/restaurant/vvd5/wu-gu-yu-fen-mi-lima-bijirin-seremban-2"
      }
    },
    "d8": {
      "src": "assets/food/award-chicken-rice.jpg",
      "kind": "reference",
      "alt": "黄焖鸡米饭配图",
      "source": {
        "title": "杨铭宇黄焖鸡：用心传承鲁菜文化 中国味道",
        "publisher": "搜狐美食图文 · 杨铭宇黄焖鸡",
        "date": "2021-08-18",
        "url": "https://www.sohu.com/a/484171042_99980716"
      }
    },
    "d9": {
      "src": "assets/food/award-lamb-noodles.webp",
      "kind": "reference",
      "alt": "羊杂面配图",
      "source": {
        "title": "羊肉面与羊杂",
        "publisher": "机核社区",
        "date": "",
        "url": "https://www.gcores.com/talks/522879"
      }
    },
    "d10": {
      "src": "assets/food/dish-chicken-rack-noodles.jpg",
      "kind": "reference",
      "alt": "麻酱鸡架拌面配图",
      "source": {
        "title": "鸡架拌面 - 东方美食",
        "publisher": "东方美食",
        "date": "",
        "url": "https://guard-safe-app.easteat.com/beitian/book_list.php?action=cookbook_detail&id=140388"
      }
    },
    "d11": {
      "src": "assets/food/dish-chicken-noodles.webp",
      "kind": "reference",
      "alt": "鸡肉面配图",
      "source": {
        "title": "– KingChefPH",
        "publisher": "KingChefPH",
        "date": "",
        "url": "https://www.kingchefph.com/products/white-chicken-noodles"
      }
    },
    "d12": {
      "src": "assets/food/dish-pork-noodles.jpg",
      "kind": "reference",
      "alt": "卤肉面配图",
      "source": {
        "title": "The Comprehensive Collection of Beijing Local Food and Restaurants",
        "publisher": "Trippest 美食介绍",
        "date": "",
        "url": "https://www.trippest.com/beijing-travel-guide/food-collection/"
      }
    },
    "d13": {
      "src": "assets/food/award-braised-eggplant.jpg",
      "kind": "reference",
      "alt": "红烧茄子配图",
      "source": {
        "title": "红烧茄子的做法",
        "publisher": "豆果美食",
        "date": "",
        "url": "https://www.douguo.com/cookbook/3080685.html"
      }
    },
    "d14": {
      "src": "assets/food/award-chicken-burger.jpg",
      "kind": "reference",
      "alt": "香辣鸡腿堡配图",
      "source": {
        "title": "香辣炸鸡汉堡介绍",
        "publisher": "ASCII.jp",
        "date": "2025-05-29",
        "url": "https://ascii.jp/elem/000/004/278/4278749/"
      }
    },
    "d15": {
      "src": "assets/food/award-braised-pork-rice.png",
      "kind": "reference",
      "alt": "卤肉饭配图",
      "source": {
        "title": "卤肉饭的做法教程",
        "publisher": "搜狐美食图文",
        "date": "2018-06-26",
        "url": "https://www.sohu.com/a/237803022_100056094"
      }
    },
    "d16": {
      "src": "assets/food/dish-multigrain-pancake.jpg",
      "kind": "reference",
      "alt": "杂粮煎饼配图",
      "source": {
        "title": "如何快速学会山东五谷杂粮煎饼？掌握技巧，支持创业，开店更顺利！-餐饮资讯-厨仟艺",
        "publisher": "厨仟艺食谱",
        "date": "",
        "url": "https://www.dayehome.com/news/2364.html"
      }
    },
    "d17": {
      "src": "assets/food/dish-stomach-chicken.jpg",
      "kind": "reference",
      "alt": "肚包鸡套餐配图",
      "source": {
        "title": "猪肚鸡的做法和配料？汤浓肉嫩又暖胃，开店前一定要看这篇！",
        "publisher": "厨仟艺食谱",
        "date": "",
        "url": "https://www.chuqianyi168.com/chuangyezhishi/3332.html"
      }
    },
    "d18": {
      "src": "assets/food/dish-hotpot.jpg",
      "kind": "reference",
      "alt": "自选火锅配图",
      "source": {
        "title": "[桃園平鎮] 巴豆夭百元美味鍋物 湯頭多自由選 高CP值小火鍋 附餐自助吧 白飯 麵食 爆米花 冰淇淋吃到飽 - 克萊兒萱",
        "publisher": "克莱儿萱美食记录",
        "date": "",
        "url": "https://clairehsaun.com/blog/post/202409301557"
      }
    },
    "d19": {
      "src": "assets/food/dish-sweet-sour-pork.jpg",
      "kind": "reference",
      "alt": "糖醋里脊配图",
      "source": {
        "title": "糖醋里脊这么简单？酸甜可口，外焦里嫩，简直好吃到逆天！_里脊肉_加点_料酒",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/585369113_121124449"
      }
    },
    "d20": {
      "src": "assets/food/dish-crispy-eggplant.jpg",
      "kind": "reference",
      "alt": "风味茄子配图",
      "source": {
        "title": "家常菜鱼香茄子怎么做好吃？诀窍在这里，掌握后在家也能做出美味_新浪新闻",
        "publisher": "新浪美食图文",
        "date": "",
        "url": "https://k.sina.cn/article_5286895728_13b1fa070001002xj1.html"
      }
    },
    "d21": {
      "src": "assets/food/dish-braised-mackerel.webp",
      "kind": "reference",
      "alt": "红烧鲅鱼配图",
      "source": {
        "title": "吃遍日照|②红烧鲅鱼：日照市民餐桌上的美味家常菜_做法_美食_香味",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/788326554_121332524"
      }
    },
    "d22": {
      "src": "assets/food/dish-duck-leg.jpg",
      "kind": "reference",
      "alt": "酱香鸭腿配图",
      "source": {
        "title": "酱鸭 - Cookidoo™– the official Thermomix® recipe platform",
        "publisher": "Cookidoo 食谱",
        "date": "",
        "url": "https://cookidoo.com.cn/recipes/recipe/en-CN/r154601"
      }
    },
    "d23": {
      "src": "assets/food/dish-beef-soup.png",
      "kind": "reference",
      "alt": "淮南牛肉汤配图",
      "source": {
        "title": "哪里能学到正宗淮南牛肉汤？专业培训机构解析",
        "publisher": "厨仟艺食谱",
        "date": "",
        "url": "https://www.chuqianyi168.com/chuangyezhishi/685.html"
      }
    },
    "d24": {
      "src": "assets/food/dish-sesame-bread.jpg",
      "kind": "reference",
      "alt": "芝麻烧饼配图",
      "source": {
        "title": "芝麻烧饼",
        "publisher": "北京旅游网",
        "date": "",
        "url": "https://s.visitbeijing.com.cn/index.php/food/174"
      }
    },
    "d25": {
      "src": "assets/food/dish-eight-treasure-congee.webp",
      "kind": "reference",
      "alt": "八宝粥配图",
      "source": {
        "title": "八宝粥 - Cookidoo™– the official Thermomix® recipe platform",
        "publisher": "Cookidoo 食谱",
        "date": "",
        "url": "https://cookidoo.com.cn/recipes/recipe/en-cn/r254231"
      }
    },
    "d26": {
      "src": "assets/food/dish-pumpkin-congee.jpg",
      "kind": "reference",
      "alt": "南瓜粥配图",
      "source": {
        "title": "南瓜粥怎么做_南瓜粥的做法_豆果美食",
        "publisher": "豆果美食",
        "date": "",
        "url": "https://m.douguo.com/cookbook/199122"
      }
    },
    "d27": {
      "src": "assets/food/dish-millet-congee.jpg",
      "kind": "reference",
      "alt": "小米粥配图",
      "source": {
        "title": "小米粥的功效与作用-有来医生",
        "publisher": "有来医生 · 菜品图片",
        "date": "",
        "url": "https://www.youlai.cn/yyk/article/716666.html"
      }
    },
    "d28": {
      "src": "assets/food/dish-purple-sweet-potato-congee.jpg",
      "kind": "reference",
      "alt": "紫薯粥配图",
      "source": {
        "title": "天冷了，家人最爱紫薯粥，做法简单软糯香甜，每天一碗暖身又苗条_养生",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/433369396_470632"
      }
    },
    "d29": {
      "src": "assets/food/dish-century-egg-congee.jpg",
      "kind": "reference",
      "alt": "皮蛋瘦肉粥配图",
      "source": {
        "title": "早晨喝点粥对身体好",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/29185335_105467"
      }
    },
    "d30": {
      "src": "assets/food/dish-braised-pork.jpg",
      "kind": "reference",
      "alt": "红烧肉配图",
      "source": {
        "title": "红烧肉是上海菜吗，它的起源在哪儿？_地区_口味_浙江",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/681757233_120364295"
      }
    },
    "d31": {
      "src": "assets/food/dish-sweet-sour-pork.jpg",
      "kind": "reference",
      "alt": "糖醋里脊配图",
      "source": {
        "title": "糖醋里脊这么简单？酸甜可口，外焦里嫩，简直好吃到逆天！_里脊肉_加点_料酒",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/585369113_121124449"
      }
    },
    "d32": {
      "src": "assets/food/dish-shredded-pork.jpg",
      "kind": "reference",
      "alt": "鱼香肉丝配图",
      "source": {
        "title": "一碟川菜馆 Bos Sichuan Taste - 🌶️鱼香肉丝shredded pork w. garlic sauce",
        "publisher": "餐厅菜品展示 · Toast",
        "date": "",
        "url": "https://www.toasttab.com/local/order/bos-sichuan-taste/item-shredded-pork-w-garlic-sauce_94615bd2-c64c-4c94-b87b-cea54d6d3b91"
      }
    },
    "d33": {
      "src": "assets/food/dish-jinan-pork.jpg",
      "kind": "reference",
      "alt": "把子肉配图",
      "source": {
        "title": "山东肉食“扛把子”，为什么是“把子肉”？_澎湃号·湃客_澎湃新闻-The Paper",
        "publisher": "澎湃美食图文",
        "date": "",
        "url": "https://www.thepaper.cn/newsDetail_forward_11769745"
      }
    },
    "d34": {
      "src": "assets/food/dish-braised-pork.jpg",
      "kind": "reference",
      "alt": "红烧肉配图",
      "source": {
        "title": "红烧肉是上海菜吗，它的起源在哪儿？_地区_口味_浙江",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/681757233_120364295"
      }
    },
    "d35": {
      "src": "assets/food/dish-wood-ear-pork.webp",
      "kind": "reference",
      "alt": "木耳肉片配图",
      "source": {
        "title": "木耳炒肉片 - Cookidoo™– the official Thermomix® recipe platform",
        "publisher": "Cookidoo 食谱",
        "date": "",
        "url": "https://cookidoo.com.cn/recipes/recipe/en-cn/r177555"
      }
    },
    "d36": {
      "src": "assets/food/dish-meatball-hotpot.jpg",
      "kind": "reference",
      "alt": "香锅丸子配图",
      "source": {
        "title": "Fetail",
        "publisher": "Fetail 餐厅菜品展示",
        "date": "",
        "url": "https://www.fetail.com/storev2/shop?store_id=127"
      }
    },
    "d37": {
      "src": "assets/food/dish-jinan-pork.jpg",
      "kind": "reference",
      "alt": "老济南把子肉配图",
      "source": {
        "title": "山东肉食“扛把子”，为什么是“把子肉”？_澎湃号·湃客_澎湃新闻-The Paper",
        "publisher": "澎湃美食图文",
        "date": "",
        "url": "https://www.thepaper.cn/newsDetail_forward_11769745"
      }
    },
    "d38": {
      "src": "assets/food/dish-braised-pork.jpg",
      "kind": "reference",
      "alt": "秘制红烧肉配图",
      "source": {
        "title": "红烧肉是上海菜吗，它的起源在哪儿？_地区_口味_浙江",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/681757233_120364295"
      }
    },
    "d39": {
      "src": "assets/food/dish-chili-wontons.jpg",
      "kind": "reference",
      "alt": "红油馄饨配图",
      "source": {
        "title": "红油抄手，麻酱拌馄饨，蒸蛋馄饨，三种做法在下面，哪款是你的菜",
        "publisher": "新浪美食图文",
        "date": "",
        "url": "https://k.sina.cn/article_6433627110_17f795be600101be0g.html?from=food"
      }
    },
    "d40": {
      "src": "assets/food/dish-braised-pork.jpg",
      "kind": "reference",
      "alt": "红烧肉配图",
      "source": {
        "title": "红烧肉是上海菜吗，它的起源在哪儿？_地区_口味_浙江",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/681757233_120364295"
      }
    },
    "d41": {
      "src": "assets/food/dish-chili-chicken.webp",
      "kind": "reference",
      "alt": "辣子鸡配图",
      "source": {
        "title": "分享川菜十大硬菜，你吃过几种？宴客特有面，好吃到停不下来_麻辣味_干辣椒_味道",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/836067432_121948403"
      }
    },
    "d42": {
      "src": "assets/food/dish-mushu-pork.jpg",
      "kind": "reference",
      "alt": "木须肉配图",
      "source": {
        "title": "中华美食厨房 | 木须肉，清爽不油腻_孔府_中国_黄瓜",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/530009729_121124406"
      }
    },
    "d43": {
      "src": "assets/food/dish-mushroom-chicken.jpg",
      "kind": "reference",
      "alt": "香菇鸡块配图",
      "source": {
        "title": "香菇焖鸡怎么做_香菇焖鸡的做法_豆果美食",
        "publisher": "豆果美食",
        "date": "",
        "url": "https://www.douguo.com/cookbook/1542628.html"
      }
    },
    "d44": {
      "src": "assets/food/dish-jinan-pork.jpg",
      "kind": "reference",
      "alt": "老济南把子肉配图",
      "source": {
        "title": "山东肉食“扛把子”，为什么是“把子肉”？_澎湃号·湃客_澎湃新闻-The Paper",
        "publisher": "澎湃美食图文",
        "date": "",
        "url": "https://www.thepaper.cn/newsDetail_forward_11769745"
      }
    },
    "d45": {
      "src": "assets/food/dish-twice-cooked-pork.jpg",
      "kind": "reference",
      "alt": "精品回锅肉配图",
      "source": {
        "title": "做回锅肉时，肉是焯水还是过油！很多人用错方法难怪肉不香不入味|豆瓣酱|五花肉|豆豉|大蒜|甜面酱_新浪新闻",
        "publisher": "新浪美食图文",
        "date": "",
        "url": "https://k.sina.cn/article_6556149312_186c6e64000100dyh3.html"
      }
    },
    "d46": {
      "src": "assets/food/dish-broccoli.jpg",
      "kind": "reference",
      "alt": "清炒西兰花配图",
      "source": {
        "title": "Yang Kee Dumpling - Roseville - Sautéed Broccoli 西兰花",
        "publisher": "餐厅菜品展示 · Toast",
        "date": "",
        "url": "https://www.toasttab.com/local/order/yang-kee-dumpling-roseville-1470-eureka-road-170/item-sauted-broccoli-_a8d8cd8a-9aa5-4437-86b2-8710461c090a"
      }
    },
    "d47": {
      "src": "assets/food/dish-shredded-potato.jpg",
      "kind": "reference",
      "alt": "酸辣土豆丝配图",
      "source": {
        "title": "酸辣土豆絲 by 我的廚房新花樣 - 愛料理",
        "publisher": "爱料理",
        "date": "",
        "url": "https://icook.tw/recipes/444324"
      }
    },
    "d48": {
      "src": "assets/food/dish-mapo-tofu.webp",
      "kind": "reference",
      "alt": "麻婆豆腐配图",
      "source": {
        "title": "四川料理 四川火鍋楼【公式】",
        "publisher": "四川火锅楼",
        "date": "",
        "url": "https://shisennhinabe.owst.jp/"
      }
    },
    "d49": {
      "src": "assets/food/dish-braised-pork.jpg",
      "kind": "reference",
      "alt": "红烧肉配图",
      "source": {
        "title": "红烧肉是上海菜吗，它的起源在哪儿？_地区_口味_浙江",
        "publisher": "搜狐美食图文",
        "date": "",
        "url": "https://www.sohu.com/a/681757233_120364295"
      }
    }
  };
  dishes.forEach(dish=>{if(matchingPhotos[dish.id])dish.photo=matchingPhotos[dish.id];});

  const foodAward={kind:'food',title:'校园十佳美食',year:'2026',source:sources.award};
  dishes.filter(d=>d.source===sources.award).forEach(d=>{d.honors=[foodAward];});
  const serviceWindows=['w4','w26','w27','w28','w29','w30','w31','w33','w34','w35','w36','w37','w38','w39'];
  const serviceList={title:'优秀服务标兵窗口展示',publisher:'济南大学后勤管理处',date:'官网窗口展示',url:'https://hqc.ujn.edu.cn/index.htm'};
  serviceWindows.forEach(id=>{
    windows.find(w=>w.id===id).honors=[{kind:'service',title:'后勤服务标兵',source:serviceList}];
  });
  // 公开文章的观点整理保留作者及原文出处，以文字呈现。
  // 每条只绑定文章明确介绍的窗口或菜品，同名菜不跨窗口共用。
  const publishedComments=[
    ['d9','noodles','宋婧瑞','面条有嚼劲，羊血细滑，热汤和羊杂的香气很突出，是作者在朱家小馆的首推。'],
    ['d10','noodles','宋婧瑞','麻酱口味偏酸甜，土豆片和藕片吃起来脆爽；鸡架的肉不多，但调味合口，整体能吃饱。'],
    ['d11','noodles','宋婧瑞','鸡肉给得足，整碗分量扎实；肉块略干，配着浓汤吃更合适，作者认为实惠。'],
    ['d12','noodles','宋婧瑞','香气浓，面条口感偏硬，搭配鸡丝、生菜和吸满汤汁的油条，吃起来有层次。'],
    ['d39','memory','王子昕','作者回忆里的馄饨薄皮、馅足，红油味道鲜明，辣感很强，吃完常想喝一杯冰果茶。'],
    ['d18','second','吴雨轩、李佳慧、宋传正','一人一锅，按需挑选食材、称重结账；作者觉得价格实惠，适合自己决定吃多少。'],
    ['d19','second','吴雨轩、李佳慧、宋传正','外层带酥感，里脊肉嫩，甜酸味平衡，撒上的芝麻也让人印象深刻。'],
    ['d23','second','吴雨轩、李佳慧、宋传正','牛肉汤清鲜有香味，配料有牛肉、粉丝和豆皮，天冷时喝上一碗很暖和。'],
    ['d24','second','吴雨轩、李佳慧、宋传正','烧饼烤得酥香，带着芝麻味，蘸上牛肉汤是作者喜欢的搭配。'],
    ['w24','second','吴雨轩、李佳慧、宋传正','菜式选择多，文章还注意到窗口可以提供半份饭菜，照顾不同食量。'],
    ['w26','second','吴雨轩、李佳慧、宋传正','从谷物粥到甜口、咸口粥都有，种类丰富，一杯热粥让人觉得温馨。']
  ];
  publishedComments.forEach(([targetId,sourceId,author,text])=>{
    const item=[...dishes,...windows].find(item=>item.id===targetId);
    item.publicReviews=[{id:`press-${targetId}`,author,text,source:sources[sourceId]}];
  });
  // 本地目录的默认价格；界面正常显示金额，数据中保留来源，方便后续替换。
  const pricing={rules:[
    ['粥',4],['红豆饼',3],['芝麻烧饼',2.5],['煎饼',7],['馒头|包子',3],
    ['肚包鸡套餐',22],['火锅',20],['干拌冒菜',15],['香辣鸡腿中国汉堡',12],['香辣鸡腿堡',8],
    ['渔粉',13],['羊杂面',15],['麻酱鸡架拌面',14],['鸡肉面',12],['油泼面',10],['卤肉面',12],['馄饨',10],
    ['母鸡汤',9],['牛肉汤',10],['黄焖鸡米饭',15],['卤肉饭',14],['把子肉',8],['红烧肉',10],
    ['里脊',10],['鸭腿',8],['鲅鱼',10],['鱼香肉丝',9],['木须肉|木耳肉片|香锅丸子',8],
    ['辣子鸡',12],['鸡块|回锅肉',10],['茄子',6],['西兰花',5],['土豆丝',4],['豆腐',5],['奶茶|果茶|咖啡|饮品',10]
  ],fallback:12};
  function withDefaultPrice(dish) {
    if (typeof dish.price==='number' && Number.isFinite(dish.price) && dish.price>=0) return dish;
    const rule=pricing.rules.find(([pattern])=>new RegExp(pattern).test(dish.name));
    dish.price=rule?rule[1]:pricing.fallback; dish.priceOrigin='preset'; return dish;
  }
  dishes.forEach(withDefaultPrice);
  const anonymousUser={id:'anonymous-1',name:'匿名用户'};
  // 按用户指定范围随机生成一次并写入目录，刷新时保持同一分数。
  const anonymousScores={"d1":5.0,"d2":4.3,"d3":4.9,"d4":4.2,"d5":4.9,"d6":4.9,"d7":5.0,"d8":5.0,"d9":4.0,"d10":4.4,"d11":4.3,"d12":4.3,"d13":4.8,"d14":4.8,"d15":5.0,"d16":4.3,"d17":4.4,"d18":4.3,"d19":4.0,"d20":4.3,"d21":4.6,"d22":4.5,"d23":4.4,"d24":4.0,"d25":4.2,"d26":4.5,"d27":4.2,"d28":4.2,"d29":4.4,"d30":4.2,"d31":4.6,"d32":4.1,"d33":4.6,"d34":4.1,"d35":4.1,"d36":4.0,"d37":4.2,"d38":4.1,"d39":4.4,"d40":4.5,"d41":4.6,"d42":4.0,"d43":4.1,"d44":4.2,"d45":4.6,"d46":4.5,"d47":4.3,"d48":4.0,"d49":4.2};
  const anonymousSeed=1217153216;
  const anonymousCreatedAt='2026-10-16T16:38:08.000Z';
  function createAnonymousReview(dish) {
    let score=anonymousScores[dish.id];
    if(score===undefined){
      let hash=anonymousSeed;
      for(const char of dish.id) hash=Math.imul(hash^char.codePointAt(0),16777619)>>>0;
      const awarded=dish.honors?.some(h=>h.kind==='food');
      score=((awarded?47:40)+hash%(awarded?4:7))/10;
    }
    return {id:`anonymous-${dish.id}`,userId:anonymousUser.id,targetId:dish.id,score,comment:'',author:anonymousUser.name,origin:'generated',createdAt:dish.createdAt||anonymousCreatedAt};
  }
  dishes.forEach(dish=>reviews.push(createAnonymousReview(dish)));
  return {canteens,windows,dishes,reviews,sources,users:[anonymousUser],createAnonymousReview,pricing,withDefaultPrice};
})();
