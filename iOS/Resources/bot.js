/* 江湖行 · 页内脚本（自动生成，勿手改） */
(function () {
  if (window.__JHBOT__) return;
  window.__JHBOT__ = true;
  window.MUD = window.MUD || {};

  window.MAP_DATA = {
 "generatedAt": "2026-10-30T13:50:36.850129Z",
 "roomCount": 228,
 "npcCount": 272,
 "rooms": {
  "/d/gaibang/pomiao": {
   "name": "丐帮-土地庙",
   "exits": {
    "south": "破庙密室"
   },
   "npcs": [
    {
     "name": "Npc 丐帮第十八代弟子 简长老"
    }
   ]
  },
  "/d/gaibang/undergb": {
   "name": "丐帮-破庙密室",
   "exits": {
    "east": "暗道",
    "west": "暗道",
    "up": "土地庙"
   },
   "npcs": []
  },
  "/d/gaibang/zlandao1": {
   "name": "丐帮-暗道",
   "exits": {
    "east": "暗道",
    "west": "破庙密室"
   },
   "npcs": []
  },
  "/d/gaibang/zlandao2": {
   "name": "丐帮-暗道",
   "exits": {
    "west": "暗道",
    "up": "林间小屋"
   },
   "npcs": [
    {
     "name": "Npc 丐帮第十七代长老 鲁有脚"
    }
   ]
  },
  "/d/gaibang/gbxiaowu": {
   "name": "丐帮-林间小屋",
   "exits": {
    "down": "暗道"
   },
   "npcs": [
    {
     "name": "Npc 丐帮掌门 洪七公"
    }
   ]
  },
  "/d/gaibang/xxandao2": {
   "name": "丐帮-暗道",
   "exits": {
    "east": "破庙密室",
    "west": "暗道"
   },
   "npcs": []
  },
  "/d/gaibang/xxandao1": {
   "name": "丐帮-暗道",
   "exits": {
    "east": "暗道",
    "west": "树洞下"
   },
   "npcs": []
  },
  "/d/gaibang/undertre": {
   "name": "丐帮-树洞下",
   "exits": {
    "east": "暗道",
    "up": "树洞内部"
   },
   "npcs": [
    {
     "name": "Npc 丐帮第十九代弟子 左全"
    }
   ]
  },
  "/d/gaibang/inhole": {
   "name": "丐帮-树洞内部",
   "exits": {
    "down": "树洞下"
   },
   "npcs": []
  },
  "/d/huashan/buwei1": {
   "name": "华山派-客厅",
   "exits": {
    "north": "寝室",
    "south": "练武场"
   },
   "npcs": [
    {
     "name": "Npc 华山派掌门 君子剑 岳不群"
    }
   ]
  },
  "/d/huashan/buwei2": {
   "name": "华山派-寝室",
   "exits": {
    "south": "客厅"
   },
   "npcs": []
  },
  "/d/huashan/square": {
   "name": "华山派-练武场",
   "exits": {
    "north": "客厅",
    "south": "玉女峰",
    "east": "兵器房",
    "west": "山顶小店"
   },
   "npcs": []
  },
  "/d/huashan/yunu": {
   "name": "华山派-玉女峰",
   "exits": {
    "north": "练武场",
    "south": "玉女蜂山路",
    "west": "玉女祠",
    "eastdown": "镇岳宫"
   },
   "npcs": []
  },
  "/d/huashan/shanlu": {
   "name": "华山派-玉女蜂山路",
   "exits": {
    "north": "玉女峰",
    "southup": "玉女蜂小径"
   },
   "npcs": []
  },
  "/d/huashan/yunuci": {
   "name": "华山派-玉女祠",
   "exits": {
    "east": "玉女峰"
   },
   "npcs": []
  },
  "/d/huashan/bingqifang": {
   "name": "华山派-兵器房",
   "exits": {
    "east": "练功房",
    "west": "练武场"
   },
   "npcs": []
  },
  "/d/huashan/liangong1": {
   "name": "华山派-练功房",
   "exits": {
    "west": "兵器房"
   },
   "npcs": []
  },
  "/d/huashan/xiaodian": {
   "name": "华山派-山顶小店",
   "exits": {
    "east": "练武场"
   },
   "npcs": []
  },
  "/d/emei/guangchang": {
   "name": "峨嵋派-广场",
   "exits": {
    "south": "大殿",
    "north": "庙门",
    "east": "走廊",
    "west": "走廊"
   },
   "npcs": []
  },
  "/d/emei/dadian": {
   "name": "峨嵋派-大殿",
   "exits": {
    "north": "广场"
   },
   "npcs": [
    {
     "name": "Npc 峨嵋派第五代弟子 静心"
    }
   ]
  },
  "/d/emei/miaomen": {
   "name": "峨嵋派-庙门",
   "exits": {
    "south": "广场",
    "east": "金顶"
   },
   "npcs": [
    {
     "name": "Npc 峨嵋派第六代弟子 苏梦清"
    }
   ]
  },
  "/d/emei/jinding": {
   "name": "峨嵋派-金顶",
   "exits": {
    "west": "庙门",
    "northup": "睹光台"
   },
   "npcs": []
  },
  "/d/emei/duguangtai": {
   "name": "峨嵋派-睹光台",
   "exits": {
    "east": "华藏庵",
    "southdown": "金顶"
   },
   "npcs": []
  },
  "/d/emei/huazangan": {
   "name": "峨嵋派-华藏庵",
   "exits": {
    "west": "睹光台"
   },
   "npcs": []
  },
  "/d/emei/zoulang1": {
   "name": "峨嵋派-走廊",
   "exits": {
    "east": "走廊",
    "west": "广场"
   },
   "npcs": []
  },
  "/d/emei/zoulang3": {
   "name": "峨嵋派-走廊",
   "exits": {
    "north": "厨房",
    "west": "走廊"
   },
   "npcs": []
  },
  "/d/emei/chufang": {
   "name": "峨嵋派-厨房",
   "exits": {
    "south": "走廊"
   },
   "npcs": []
  },
  "/d/emei/zoulang2": {
   "name": "峨嵋派-走廊",
   "exits": {
    "north": "走廊",
    "south": "走廊",
    "east": "广场",
    "west": "练功房"
   },
   "npcs": []
  },
  "/d/emei/zoulang6": {
   "name": "峨嵋派-走廊",
   "exits": {
    "north": "茅草屋",
    "south": "走廊"
   },
   "npcs": []
  },
  "/d/emei/maocaowu": {
   "name": "峨嵋派-茅草屋",
   "exits": {
    "south": "走廊"
   },
   "npcs": [
    {
     "name": "Npc 峨嵋派第四代弟子 周芷若"
    }
   ]
  },
  "/d/emei/zoulang4": {
   "name": "峨嵋派-走廊",
   "exits": {
    "north": "走廊",
    "west": "走廊"
   },
   "npcs": []
  },
  "/d/emei/zoulang5": {
   "name": "峨嵋派-走廊",
   "exits": {
    "south": "清修洞",
    "east": "走廊"
   },
   "npcs": []
  },
  "/d/emei/qingxiudong": {
   "name": "峨嵋派-清修洞",
   "exits": {
    "north": "走廊"
   },
   "npcs": [
    {
     "name": "Npc 峨嵋派掌门 灭绝师太"
    }
   ]
  },
  "/d/emei/liangongfang": {
   "name": "峨嵋派-练功房",
   "exits": {
    "east": "走廊"
   },
   "npcs": []
  },
  "/d/xiaoyao/mubanlu": {
   "name": "逍遥派-木板路",
   "exits": {
    "north": "林间小道",
    "south": "工匠屋"
   },
   "npcs": []
  },
  "/d/xiaoyao/xiaodao4": {
   "name": "逍遥派-林间小道",
   "exits": {
    "south": "木板路",
    "north": "石屋",
    "west": "青草坪"
   },
   "npcs": []
  },
  "/d/xiaoyao/liangong": {
   "name": "逍遥派-石屋",
   "exits": {
    "south": "林间小道"
   },
   "npcs": []
  },
  "/d/xiaoyao/qingcaop": {
   "name": "逍遥派-青草坪",
   "exits": {
    "south": "林间小道",
    "north": "林间小道",
    "east": "林间小道",
    "down": "地下石室",
    "west": "林间小道"
   },
   "npcs": [
    {
     "name": "Npc 聪辩老人 苏星河"
    }
   ]
  },
  "/d/xiaoyao/xiaodao5": {
   "name": "逍遥派-林间小道",
   "exits": {
    "north": "青草坪",
    "south": "木屋"
   },
   "npcs": []
  },
  "/d/xiaoyao/muwu1": {
   "name": "逍遥派-木屋",
   "exits": {
    "north": "林间小道"
   },
   "npcs": []
  },
  "/d/xiaoyao/xiaodao3": {
   "name": "逍遥派-林间小道",
   "exits": {
    "north": "小木屋",
    "south": "青草坪"
   },
   "npcs": []
  },
  "/d/xiaoyao/muwu2": {
   "name": "逍遥派-小木屋",
   "exits": {
    "south": "林间小道"
   },
   "npcs": [
    {
     "name": "Npc 逍遥派 函谷八友 薛慕华"
    }
   ]
  },
  "/d/xiaoyao/shishi4": {
   "name": "逍遥派-地下石室",
   "exits": {
    "down": "地下石室",
    "up": "青草坪"
   },
   "npcs": []
  },
  "/d/xiaoyao/shishi5": {
   "name": "逍遥派-地下石室",
   "exits": {
    "up": "地下石室"
   },
   "npcs": [
    {
     "name": "Npc 逍遥派开山祖师 逍遥子"
    }
   ]
  },
  "/d/xiaoyao/xiaodao1": {
   "name": "逍遥派-林间小道",
   "exits": {
    "east": "青草坪",
    "west": "林间小道"
   },
   "npcs": [
    {
     "name": "Npc 逍遥派第三代弟子 苟读"
    }
   ]
  },
  "/d/xiaoyao/xiaodao2": {
   "name": "逍遥派-林间小道",
   "exits": {
    "north": "打铁屋",
    "south": "酒家",
    "east": "林间小道",
    "west": "小屋"
   },
   "npcs": []
  },
  "/d/xiaoyao/bingqif": {
   "name": "逍遥派-打铁屋",
   "exits": {
    "south": "林间小道"
   },
   "npcs": []
  },
  "/d/xiaoyao/shantang": {
   "name": "逍遥派-酒家",
   "exits": {
    "north": "林间小道"
   },
   "npcs": []
  },
  "/d/xiaoyao/xiuxis": {
   "name": "逍遥派-小屋",
   "exits": {
    "east": "林间小道"
   },
   "npcs": []
  },
  "/d/xiaoyao/muwu3": {
   "name": "逍遥派-工匠屋",
   "exits": {
    "north": "木板路"
   },
   "npcs": []
  },
  "/d/shaolin/guangchang1": {
   "name": "少林派-广场",
   "exits": {
    "north": "山门殿"
   },
   "npcs": [
    {
     "name": "Npc 少林派第四十代弟子 清乐比丘"
    }
   ]
  },
  "/d/shaolin/smdian": {
   "name": "少林派-山门殿",
   "exits": {
    "south": "广场",
    "north": "台阶",
    "east": "东侧殿",
    "west": "西侧殿"
   },
   "npcs": []
  },
  "/d/shaolin/taijie": {
   "name": "少林派-台阶",
   "exits": {
    "south": "山门殿",
    "east": "东碑林",
    "west": "西碑林",
    "northup": "天王殿"
   },
   "npcs": []
  },
  "/d/shaolin/beilin1": {
   "name": "少林派-东碑林",
   "exits": {
    "west": "台阶"
   },
   "npcs": []
  },
  "/d/shaolin/beilin2": {
   "name": "少林派-西碑林",
   "exits": {
    "east": "台阶"
   },
   "npcs": []
  },
  "/d/shaolin/twdian": {
   "name": "少林派-天王殿",
   "exits": {
    "north": "广场",
    "east": "东侧殿",
    "southdown": "台阶",
    "west": "西侧殿"
   },
   "npcs": [
    {
     "name": "Npc 少林派第三十九代弟子 道觉禅师"
    }
   ]
  },
  "/d/shaolin/guangchang2": {
   "name": "少林派-广场",
   "exits": {
    "south": "天王殿",
    "east": "钟楼小院",
    "west": "鼓楼小院",
    "northup": "大雄宝殿"
   },
   "npcs": []
  },
  "/d/shaolin/zhonglou": {
   "name": "少林派-钟楼小院",
   "exits": {
    "west": "广场",
    "northwest": "后殿"
   },
   "npcs": []
  },
  "/d/shaolin/houdian": {
   "name": "少林派-后殿",
   "exits": {
    "north": "练武场",
    "southeast": "钟楼小院",
    "southwest": "鼓楼小院"
   },
   "npcs": []
  },
  "/d/shaolin/wuchang": {
   "name": "少林派-练武场",
   "exits": {
    "north": "方丈楼",
    "south": "后殿",
    "east": "罗汉堂",
    "west": "般若堂"
   },
   "npcs": []
  },
  "/d/shaolin/fzlou": {
   "name": "少林派-方丈楼",
   "exits": {
    "north": "练武场",
    "south": "练武场"
   },
   "npcs": [
    {
     "name": "Npc 少林寺方丈 玄难"
    }
   ]
  },
  "/d/shaolin/wuchang3": {
   "name": "少林派-练武场",
   "exits": {
    "south": "方丈楼",
    "northup": "达摩院"
   },
   "npcs": []
  },
  "/d/shaolin/dmyuan": {
   "name": "少林派-达摩院",
   "exits": {
    "north": "广场",
    "southdown": "练武场"
   },
   "npcs": []
  },
  "/d/shaolin/guangchang5": {
   "name": "少林派-广场",
   "exits": {
    "south": "练武场",
    "east": "白衣殿",
    "west": "地藏殿",
    "southup": "达摩院",
    "northup": "千佛殿"
   },
   "npcs": []
  },
  "/d/shaolin/gulou": {
   "name": "少林派-鼓楼小院",
   "exits": {
    "east": "广场",
    "northeast": "后殿"
   },
   "npcs": []
  },
  "/d/shaolin/dxbdian": {
   "name": "少林派-大雄宝殿",
   "exits": {
    "southdown": "广场"
   },
   "npcs": []
  },
  "/d/shaolin/twdian1": {
   "name": "少林派-东侧殿",
   "exits": {
    "west": "天王殿"
   },
   "npcs": []
  },
  "/d/shaolin/twdian2": {
   "name": "少林派-西侧殿",
   "exits": {
    "east": "天王殿"
   },
   "npcs": []
  },
  "/d/shaolin/smdian1": {
   "name": "少林派-东侧殿",
   "exits": {
    "west": "山门殿"
   },
   "npcs": []
  },
  "/d/shaolin/smdian2": {
   "name": "少林派-西侧殿",
   "exits": {
    "east": "山门殿"
   },
   "npcs": []
  },
  "/d/wudang/guangchang": {
   "name": "武当派-武当广场",
   "exits": {
    "north": "三清殿",
    "west": "石阶"
   },
   "npcs": [
    {
     "name": "Npc 武当派第四代弟子 道童"
    }
   ]
  },
  "/d/wudang/sanqingdian": {
   "name": "武当派-三清殿",
   "exits": {
    "south": "武当广场"
   },
   "npcs": [
    {
     "name": "Npc 武当派第三代弟子 谷虚道长"
    },
    {
     "name": "Npc 武当派第二代弟子 宋远桥"
    }
   ]
  },
  "/d/wudang/shijie7": {
   "name": "武当派-石阶",
   "exits": {
    "east": "武当广场",
    "west": "练功房",
    "northup": "太子岩"
   },
   "npcs": []
  },
  "/d/wudang/liangongfang": {
   "name": "武当派-练功房",
   "exits": {
    "east": "石阶"
   },
   "npcs": []
  },
  "/d/wudang/taiziyan": {
   "name": "武当派-太子岩",
   "exits": {
    "north": "桃园小路",
    "southdown": "石阶"
   },
   "npcs": []
  },
  "/d/wudang/tyroadct": {
   "name": "武当派-桃园小路",
   "exits": {
    "south": "太子岩",
    "east": "舍身崖",
    "west": "南岩峰"
   },
   "npcs": []
  },
  "/d/wudang/shesheng": {
   "name": "武当派-舍身崖",
   "exits": {
    "west": "桃园小路"
   },
   "npcs": []
  },
  "/d/wudang/nanyan": {
   "name": "武当派-南岩峰",
   "exits": {
    "east": "桃园小路",
    "northup": "乌鸦岭"
   },
   "npcs": []
  },
  "/d/wudang/wuyalin": {
   "name": "武当派-乌鸦岭",
   "exits": {
    "southdown": "南岩峰",
    "northup": "三老峰"
   },
   "npcs": []
  },
  "/d/wudang/sanlao": {
   "name": "武当派-三老峰",
   "exits": {
    "southdown": "乌鸦岭",
    "northup": "五老峰"
   },
   "npcs": []
  },
  "/d/wudang/wulao": {
   "name": "武当派-五老峰",
   "exits": {
    "southdown": "三老峰",
    "northup": "虎头岩"
   },
   "npcs": []
  },
  "/d/wudang/hutou": {
   "name": "武当派-虎头岩",
   "exits": {
    "north": "朝天宫",
    "southdown": "五老峰"
   },
   "npcs": []
  },
  "/d/wudang/chaotian": {
   "name": "武当派-朝天宫",
   "exits": {
    "north": "三天门",
    "south": "虎头岩"
   },
   "npcs": []
  },
  "/d/wudang/santian": {
   "name": "武当派-三天门",
   "exits": {
    "north": "十二莲台",
    "south": "虎头岩"
   },
   "npcs": []
  },
  "/d/wudang/liantai": {
   "name": "武当派-十二莲台",
   "exits": {
    "south": "三天门",
    "north": "紫金城",
    "east": "茶室"
   },
   "npcs": []
  },
  "/d/wudang/temp1": {
   "name": "武当派-茶室",
   "exits": {
    "west": "十二莲台"
   },
   "npcs": []
  },
  "/d/wudang/zijincheng": {
   "name": "武当派-紫金城",
   "exits": {
    "north": "林间小径",
    "south": "十二莲台"
   },
   "npcs": []
  },
  "/d/wudang/xiaolu1": {
   "name": "武当派-林间小径",
   "exits": {
    "south": "紫金城",
    "north": "林间小径"
   },
   "npcs": []
  },
  "/d/xiangyang/guangchang": {
   "name": "襄阳城-广场",
   "exits": {
    "north": "北大街",
    "south": "南大街",
    "east": "东大街",
    "west": "西大街"
   },
   "npcs": [
    {
     "name": "Npc 「北侠」襄阳守护者 郭靖"
    }
   ]
  },
  "/d/xiangyang/beidajie1": {
   "name": "襄阳城-北大街",
   "exits": {
    "south": "广场",
    "north": "北大街"
   },
   "npcs": []
  },
  "/d/xiangyang/beidajie2": {
   "name": "襄阳城-北大街",
   "exits": {
    "south": "北大街",
    "north": "北大街"
   },
   "npcs": []
  },
  "/d/xiangyang/beidajie3": {
   "name": "襄阳城-北大街",
   "exits": {
    "south": "北大街",
    "north": "玄武门"
   },
   "npcs": []
  },
  "/d/xiangyang/beimen": {
   "name": "襄阳城-玄武门",
   "exits": {
    "south": "北大街",
    "north": "玄武门外",
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/beimenwai": {
   "name": "襄阳城-玄武门外",
   "exits": {
    "south": "玄武门"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang7": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "玄武门"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang6": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang5": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang4": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang3": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "north": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang2": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "north": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang1": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "白虎门",
    "north": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/dongmen": {
   "name": "襄阳城-白虎门",
   "exits": {
    "south": "城墙",
    "north": "城墙",
    "east": "白虎门外",
    "west": "东大街"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang28": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "north": "白虎门"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang27": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "north": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang26": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "north": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang25": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang24": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang23": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang22": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "朱雀门"
   },
   "npcs": []
  },
  "/d/xiangyang/nanmen": {
   "name": "襄阳城-朱雀门",
   "exits": {
    "north": "南大街",
    "south": "朱雀门外",
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/nandajie3": {
   "name": "襄阳城-南大街",
   "exits": {
    "north": "南大街",
    "south": "朱雀门"
   },
   "npcs": []
  },
  "/d/xiangyang/nandajie2": {
   "name": "襄阳城-南大街",
   "exits": {
    "north": "南大街",
    "south": "南大街"
   },
   "npcs": []
  },
  "/d/xiangyang/nandajie1": {
   "name": "襄阳城-南大街",
   "exits": {
    "north": "广场",
    "south": "南大街"
   },
   "npcs": []
  },
  "/d/xiangyang/nanmenwai": {
   "name": "襄阳城-朱雀门外",
   "exits": {
    "north": "朱雀门"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang21": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "朱雀门",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang20": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang19": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang18": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "城墙",
    "east": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang17": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "城墙",
    "south": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang16": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "城墙",
    "south": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang15": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "青龙门",
    "south": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/ximen": {
   "name": "襄阳城-青龙门",
   "exits": {
    "north": "城墙",
    "south": "城墙",
    "east": "西大街",
    "west": "青龙门外"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang14": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "青龙门",
    "north": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang13": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "城墙",
    "south": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang12": {
   "name": "襄阳城-城墙",
   "exits": {
    "north": "城墙",
    "south": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang11": {
   "name": "襄阳城-城墙",
   "exits": {
    "south": "城墙",
    "east": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang10": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang9": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "城墙",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/chengqiang8": {
   "name": "襄阳城-城墙",
   "exits": {
    "east": "玄武门",
    "west": "城墙"
   },
   "npcs": []
  },
  "/d/xiangyang/xidajie3": {
   "name": "襄阳城-西大街",
   "exits": {
    "east": "西大街",
    "west": "青龙门"
   },
   "npcs": []
  },
  "/d/xiangyang/xidajie2": {
   "name": "襄阳城-西大街",
   "exits": {
    "east": "西大街",
    "west": "西大街"
   },
   "npcs": []
  },
  "/d/xiangyang/xidajie1": {
   "name": "襄阳城-西大街",
   "exits": {
    "east": "广场",
    "west": "西大街"
   },
   "npcs": []
  },
  "/d/xiangyang/ximenwai": {
   "name": "襄阳城-青龙门外",
   "exits": {
    "east": "青龙门"
   },
   "npcs": []
  },
  "/d/xiangyang/dongmenwai": {
   "name": "襄阳城-白虎门外",
   "exits": {
    "west": "白虎门"
   },
   "npcs": []
  },
  "/d/xiangyang/dongdajie3": {
   "name": "襄阳城-东大街",
   "exits": {
    "east": "白虎门",
    "west": "东大街"
   },
   "npcs": []
  },
  "/d/xiangyang/dongdajie2": {
   "name": "襄阳城-东大街",
   "exits": {
    "east": "东大街",
    "west": "东大街"
   },
   "npcs": []
  },
  "/d/xiangyang/dongdajie1": {
   "name": "襄阳城-东大街",
   "exits": {
    "east": "东大街",
    "west": "广场"
   },
   "npcs": []
  },
  "/d/city/guangchang": {
   "name": "扬州城-中央广场",
   "exits": {
    "north": "北大街",
    "south": "南大街",
    "east": "东大街",
    "west": "西大街",
    "northwest": "任务阁大厅",
    "up": "擂台广场"
   },
   "npcs": [
    {
     "name": "Npc 朱半仙"
    }
   ]
  },
  "/d/city/beidajie1": {
   "name": "扬州城-北大街",
   "exits": {
    "north": "北大街",
    "south": "中央广场",
    "east": "扬州客栈",
    "west": "钱庄"
   },
   "npcs": []
  },
  "/d/city/beidajie2": {
   "name": "扬州城-北大街",
   "exits": {
    "south": "北大街",
    "north": "北门",
    "east": "醉仙楼",
    "west": "武庙"
   },
   "npcs": []
  },
  "/d/city/beimen": {
   "name": "扬州城-北门",
   "exits": {
    "north": "北郊沼泽",
    "south": "北大街",
    "east": "扬州城练武场",
    "west": "演武场"
   },
   "npcs": []
  },
  "/d/city/out/bei/zhaoZe1": {
   "name": "扬州城-北郊沼泽",
   "exits": {
    "north": "沼泽深处",
    "south": "北门",
    "east": "北郊泥地"
   },
   "npcs": []
  },
  "/d/city/out/bei/zhaoZe2": {
   "name": "扬州城-沼泽深处",
   "exits": {
    "north": "沼泽边缘",
    "south": "北郊沼泽",
    "west": "沼泽古墓"
   },
   "npcs": []
  },
  "/d/city/out/bei/zhaoZe3": {
   "name": "扬州城-沼泽边缘",
   "exits": {
    "south": "沼泽深处"
   },
   "npcs": []
  },
  "/d/city/out/bei/gumu": {
   "name": "扬州城-沼泽古墓",
   "exits": {
    "east": "沼泽深处"
   },
   "npcs": []
  },
  "/d/city/out/bei/nidi1": {
   "name": "扬州城-北郊泥地",
   "exits": {
    "west": "北郊沼泽"
   },
   "npcs": []
  },
  "/d/city/work2": {
   "name": "扬州城-扬州城练武场",
   "exits": {
    "west": "北门"
   },
   "npcs": []
  },
  "/d/city/yanwu_chang": {
   "name": "扬州城-演武场",
   "exits": {
    "east": "北门"
   },
   "npcs": []
  },
  "/d/city/zuixianlou": {
   "name": "扬州城-醉仙楼",
   "exits": {
    "east": "厨房",
    "west": "北大街",
    "up": "醉仙楼二楼"
   },
   "npcs": [
    {
     "name": "Npc 店小二"
    }
   ]
  },
  "/d/city/chufang": {
   "name": "扬州城-厨房",
   "exits": {
    "west": "醉仙楼"
   },
   "npcs": [
    {
     "name": "Npc 醉仙楼名厨 厨娘"
    }
   ]
  },
  "/d/city/zuixianlou2": {
   "name": "扬州城-醉仙楼二楼",
   "exits": {
    "down": "醉仙楼"
   },
   "npcs": [
    {
     "name": "Npc 花好月圆 婚庆主持"
    }
   ]
  },
  "/d/city/wumiao": {
   "name": "扬州城-武庙",
   "exits": {
    "east": "北大街"
   },
   "npcs": [
    {
     "name": "Npc 无所不知 百晓生"
    }
   ]
  },
  "/d/city/kedian": {
   "name": "扬州城-扬州客栈",
   "exits": {
    "west": "北大街"
   },
   "npcs": []
  },
  "/d/city/qianzhuang": {
   "name": "扬州城-钱庄",
   "exits": {
    "east": "北大街"
   },
   "npcs": [
    {
     "name": "Npc 「铁公鸡」钱庄老板 钱眼开"
    }
   ]
  },
  "/d/city/nandajie1": {
   "name": "扬州城-南大街",
   "exits": {
    "north": "中央广场",
    "south": "南大街",
    "east": "当铺",
    "west": "驿站"
   },
   "npcs": []
  },
  "/d/city/nandajie2": {
   "name": "扬州城-南大街",
   "exits": {
    "north": "南大街",
    "south": "南门",
    "east": "帮会管理处",
    "west": "武馆"
   },
   "npcs": []
  },
  "/d/city/nanmen": {
   "name": "扬州城-南门",
   "exits": {
    "south": "南郊平原",
    "north": "南大街",
    "west": "扬州城郊树林"
   },
   "npcs": []
  },
  "/d/city/out/nan/yuanYe1": {
   "name": "扬州城-南郊平原",
   "exits": {
    "south": "平原深处",
    "north": "南门",
    "east": "南郊草原"
   },
   "npcs": []
  },
  "/d/city/out/nan/yuanYe2": {
   "name": "扬州城-平原深处",
   "exits": {
    "south": "山贼山寨",
    "north": "南郊平原",
    "west": "平原西缘"
   },
   "npcs": []
  },
  "/d/city/out/nan/shanZhai": {
   "name": "扬州城-山贼山寨",
   "exits": {
    "north": "平原深处"
   },
   "npcs": []
  },
  "/d/city/out/nan/yuanYe3": {
   "name": "扬州城-平原西缘",
   "exits": {
    "east": "平原深处"
   },
   "npcs": []
  },
  "/d/city/out/nan/caodi1": {
   "name": "扬州城-南郊草原",
   "exits": {
    "west": "南郊平原"
   },
   "npcs": []
  },
  "/d/city/work3": {
   "name": "扬州城-扬州城郊树林",
   "exits": {
    "east": "南门"
   },
   "npcs": []
  },
  "/d/city/zhudi": {
   "name": "扬州城-帮会管理处",
   "exits": {
    "east": "帮会大厅",
    "west": "南大街"
   },
   "npcs": [
    {
     "name": "Npc 帮会管理员"
    }
   ]
  },
  "/d/city/wuguan": {
   "name": "扬州城-武馆",
   "exits": {
    "east": "南大街"
   },
   "npcs": [
    {
     "name": "Npc 新手教练 教头"
    }
   ]
  },
  "/d/city/dangpu": {
   "name": "扬州城-当铺",
   "exits": {
    "west": "南大街"
   },
   "npcs": [
    {
     "name": "Npc 当铺老板 唐楠"
    }
   ]
  },
  "/d/city/duchang": {
   "name": "扬州城-驿站",
   "exits": {
    "east": "南大街"
   },
   "npcs": [
    {
     "name": "Npc 朝廷信差 信使"
    }
   ]
  },
  "/d/city/dongdajie1": {
   "name": "扬州城-东大街",
   "exits": {
    "north": "书院",
    "south": "杂货铺",
    "east": "东大街",
    "west": "中央广场"
   },
   "npcs": []
  },
  "/d/city/shuyuan": {
   "name": "扬州城-书院",
   "exits": {
    "south": "东大街",
    "north": "屈原祠堂",
    "east": "书房",
    "down": "地下书房",
    "west": "书房",
    "up": "书房二楼"
   },
   "npcs": [
    {
     "name": "Npc 朱熹"
    }
   ]
  },
  "/d/city/shufang1": {
   "name": "扬州城-书房",
   "exits": {
    "west": "书院"
   },
   "npcs": [
    {
     "name": "Npc 书童"
    }
   ]
  },
  "/d/city/shufang4": {
   "name": "扬州城-地下书房",
   "exits": {
    "up": "书院"
   },
   "npcs": [
    {
     "name": "Npc 书童"
    }
   ]
  },
  "/d/city/shufang2": {
   "name": "扬州城-书房",
   "exits": {
    "east": "书院"
   },
   "npcs": [
    {
     "name": "Npc 书童"
    }
   ]
  },
  "/d/city/shufang3": {
   "name": "扬州城-书房二楼",
   "exits": {
    "down": "书院"
   },
   "npcs": [
    {
     "name": "Npc 书童"
    }
   ]
  },
  "/d/city/zahuopu": {
   "name": "扬州城-杂货铺",
   "exits": {
    "north": "东大街",
    "up": "神兵阁"
   },
   "npcs": [
    {
     "name": "Npc 杂货铺老板 杨永福"
    }
   ]
  },
  "/d/city/garments": {
   "name": "扬州城-神兵阁",
   "exits": {
    "down": "杂货铺"
   },
   "npcs": [
    {
     "name": "Npc 三国锻造大师 蒲元"
    }
   ]
  },
  "/d/city/dongdajie2": {
   "name": "扬州城-东大街",
   "exits": {
    "north": "药铺",
    "south": "打铁铺",
    "east": "东门",
    "west": "东大街"
   },
   "npcs": []
  },
  "/d/city/yaopu": {
   "name": "扬州城-药铺",
   "exits": {
    "north": "药铺内室",
    "south": "东大街"
   },
   "npcs": [
    {
     "name": "Npc 药铺老板 平一指"
    }
   ]
  },
  "/d/city/yaopuls": {
   "name": "扬州城-药铺内室",
   "exits": {
    "north": "抱朴丹室",
    "south": "药铺"
   },
   "npcs": [
    {
     "name": "Npc 药铺伙计"
    }
   ]
  },
  "/d/city/datiepu": {
   "name": "扬州城-打铁铺",
   "exits": {
    "north": "东大街"
   },
   "npcs": [
    {
     "name": "Npc 铁匠铺老板 铁匠"
    },
    {
     "name": "Npc 天工巧匠 干将"
    }
   ]
  },
  "/d/city/dongmen": {
   "name": "扬州城-东门",
   "exits": {
    "north": "扬州城外山顶",
    "south": "谷物加工厂",
    "east": "大河上游",
    "west": "东大街"
   },
   "npcs": [
    {
     "name": "Npc 东厂千户 海公公"
    }
   ]
  },
  "/d/city/work4": {
   "name": "扬州城-扬州城外山顶",
   "exits": {
    "south": "东门"
   },
   "npcs": []
  },
  "/d/city/work": {
   "name": "扬州城-谷物加工厂",
   "exits": {
    "north": "东门"
   },
   "npcs": []
  },
  "/d/city/out/dong/hebian1": {
   "name": "扬州城-大河上游",
   "exits": {
    "east": "大河下游",
    "southeast": "河中沙洲",
    "west": "东门"
   },
   "npcs": [
    {
     "name": "Npc 垂钓高手 老渔翁"
    }
   ]
  },
  "/d/city/out/dong/hebian2": {
   "name": "扬州城-大河下游",
   "exits": {
    "south": "河中沙洲",
    "east": "大河入海口",
    "west": "大河上游"
   },
   "npcs": []
  },
  "/d/city/out/dong/hezhongzhou": {
   "name": "扬州城-河中沙洲",
   "exits": {
    "north": "大河下游",
    "northwest": "大河上游"
   },
   "npcs": []
  },
  "/d/city/out/dong/hebian3": {
   "name": "扬州城-大河入海口",
   "exits": {
    "west": "大河下游"
   },
   "npcs": []
  },
  "/d/city/xidajie1": {
   "name": "扬州城-西大街",
   "exits": {
    "south": "扬州茶馆",
    "north": "衙门大门",
    "east": "中央广场",
    "west": "西大街"
   },
   "npcs": []
  },
  "/d/city/chaguan": {
   "name": "扬州城-扬州茶馆",
   "exits": {
    "north": "西大街"
   },
   "npcs": [
    {
     "name": "Npc 扬州茶馆 茶博士"
    }
   ]
  },
  "/d/city/yamen": {
   "name": "扬州城-衙门大门",
   "exits": {
    "north": "衙门正厅",
    "south": "西大街"
   },
   "npcs": []
  },
  "/d/city/ymzhengting": {
   "name": "扬州城-衙门正厅",
   "exits": {
    "south": "衙门大门",
    "north": "内宅",
    "east": "东厅",
    "west": "西厅"
   },
   "npcs": [
    {
     "name": "Npc 扬州知府 程药发"
    },
    {
     "name": "Npc 户口登记 赵铁笔"
    }
   ]
  },
  "/d/city/neizhai": {
   "name": "扬州城-内宅",
   "exits": {
    "south": "衙门正厅"
   },
   "npcs": []
  },
  "/d/city/dongting": {
   "name": "扬州城-东厅",
   "exits": {
    "west": "衙门正厅"
   },
   "npcs": []
  },
  "/d/city/xiting": {
   "name": "扬州城-西厅",
   "exits": {
    "east": "衙门正厅"
   },
   "npcs": []
  },
  "/d/city/xidajie2": {
   "name": "扬州城-西大街",
   "exits": {
    "north": "大院",
    "south": "福威镖局",
    "east": "西大街",
    "west": "西门"
   },
   "npcs": []
  },
  "/d/city/dayuan": {
   "name": "扬州城-大院",
   "exits": {
    "north": "大门",
    "south": "西大街"
   },
   "npcs": [
    {
     "name": "Npc 管家"
    }
   ]
  },
  "/d/city/biaoju": {
   "name": "扬州城-福威镖局",
   "exits": {
    "north": "西大街",
    "south": "正厅"
   },
   "npcs": [
    {
     "name": "Npc 福威镖局总镖头 林振南"
    }
   ]
  },
  "/d/city/zhengting": {
   "name": "扬州城-正厅",
   "exits": {
    "north": "福威镖局"
   },
   "npcs": []
  },
  "/d/city/ximen": {
   "name": "扬州城-西门",
   "exits": {
    "south": "扬州城荷花池",
    "east": "西大街",
    "west": "西山脚下"
   },
   "npcs": []
  },
  "/d/city/work1": {
   "name": "扬州城-扬州城荷花池",
   "exits": {
    "north": "西门"
   },
   "npcs": []
  },
  "/d/city/out/xi/shanjiao": {
   "name": "扬州城-西山脚下",
   "exits": {
    "north": "西山山谷",
    "east": "西门",
    "west": "西山山路"
   },
   "npcs": []
  },
  "/d/city/out/xi/shangu1": {
   "name": "扬州城-西山山谷",
   "exits": {
    "north": "西山深谷",
    "south": "西山脚下"
   },
   "npcs": []
  },
  "/d/city/out/xi/shengu": {
   "name": "扬州城-西山深谷",
   "exits": {
    "south": "西山山谷"
   },
   "npcs": []
  },
  "/d/city/out/xi/shanlu1": {
   "name": "扬州城-西山山路",
   "exits": {
    "east": "西山脚下",
    "west": "西山半山腰"
   },
   "npcs": []
  },
  "/d/city/out/xi/shanlu2": {
   "name": "扬州城-西山半山腰",
   "exits": {
    "south": "西山山谷南段",
    "east": "西山山路",
    "west": "西山山顶"
   },
   "npcs": []
  },
  "/d/city/out/xi/shangu2": {
   "name": "扬州城-西山山谷南段",
   "exits": {
    "north": "西山半山腰"
   },
   "npcs": []
  },
  "/d/city/out/xi/shanding": {
   "name": "扬州城-西山山顶",
   "exits": {
    "east": "西山半山腰"
   },
   "npcs": []
  },
  "/d/city/taskguild": {
   "name": "扬州城-任务阁大厅",
   "exits": {
    "southeast": "中央广场",
    "up": "任务阁二楼"
   },
   "npcs": [
    {
     "name": "Npc 明教教主 张无忌"
    },
    {
     "name": "Npc 少林知客 屠狮大会使者"
    },
    {
     "name": "Npc 五岳合并大典主持人 令狐冲"
    },
    {
     "name": "Npc 华山论剑 论剑使者"
    },
    {
     "name": "Npc 四大宗师使者 宗师使者"
    }
   ]
  },
  "/d/city/taskguild_2": {
   "name": "扬州城-任务阁二楼",
   "exits": {
    "down": "任务阁大厅",
    "up": "任务阁顶层"
   },
   "npcs": [
    {
     "name": "Npc 江湖风云使者 战争总管"
    },
    {
     "name": "NPC 江湖风云使者 回收管理员"
    }
   ]
  },
  "/d/city/taskguild_3": {
   "name": "扬州城-任务阁顶层",
   "exits": {
    "down": "任务阁二楼"
   },
   "npcs": [
    {
     "name": "Npc 任务阁 悬赏榜"
    }
   ]
  },
  "/d/city/leitaigc": {
   "name": "扬州城-擂台广场",
   "exits": {
    "down": "中央广场",
    "up": "擂台"
   },
   "npcs": []
  },
  "/d/city/leitai": {
   "name": "扬州城-擂台",
   "exits": {
    "down": "擂台广场"
   },
   "npcs": []
  },
  "/d/huashan/zhenyue": {
   "name": "华山派-镇岳宫",
   "exits": {
    "eastup": "苍龙岭",
    "westup": "玉女峰"
   },
   "npcs": [
    {
     "name": "Npc 市井豪杰 高根明"
    }
   ]
  },
  "/d/huashan/canglong": {
   "name": "华山派-苍龙岭",
   "exits": {
    "westdown": "镇岳宫",
    "southup": "舍身崖"
   },
   "npcs": []
  },
  "/d/huashan/sheshen": {
   "name": "华山派-舍身崖",
   "exits": {
    "northdown": "苍龙岭"
   },
   "npcs": []
  },
  "/d/huashan/xiaojing": {
   "name": "华山派-玉女蜂小径",
   "exits": {
    "northdown": "玉女峰",
    "southup": "思过崖"
   },
   "npcs": []
  },
  "/d/huashan/siguoya": {
   "name": "华山派-思过崖",
   "exits": {
    "northdown": "玉女蜂小径"
   },
   "npcs": []
  },
  "/d/shaolin/qfdian": {
   "name": "少林派-千佛殿",
   "exits": {
    "north": "竹林",
    "southdown": "广场"
   },
   "npcs": []
  },
  "/d/shaolin/bamboo1": {
   "name": "少林派-竹林",
   "exits": {
    "south": "千佛殿",
    "north": "竹林"
   },
   "npcs": []
  },
  "/d/shaolin/bamboo2": {
   "name": "少林派-竹林",
   "exits": {
    "south": "竹林",
    "north": "达摩洞"
   },
   "npcs": []
  },
  "/d/shaolin/damodong": {
   "name": "少林派-达摩洞",
   "exits": {
    "south": "竹林"
   },
   "npcs": []
  },
  "/d/shaolin/luohan1": {
   "name": "少林派-罗汉堂",
   "exits": {
    "west": "练武场"
   },
   "npcs": [
    {
     "name": "Npc 少林派第三十七代弟子 澄净"
    }
   ]
  },
  "/d/shaolin/banruo1": {
   "name": "少林派-般若堂",
   "exits": {
    "east": "练武场"
   },
   "npcs": [
    {
     "name": "Npc 少林派第三十八代弟子 慧合尊者"
    }
   ]
  },
  "/d/wudang/xiaolu2": {
   "name": "武当派-林间小径",
   "exits": {
    "south": "林间小径",
    "north": "金殿"
   },
   "npcs": []
  },
  "/d/wudang/xiaoyuan": {
   "name": "武当派-金殿",
   "exits": {
    "south": "林间小径"
   },
   "npcs": [
    {
     "name": "Npc 邋遢真人 张三丰"
    }
   ]
  },
  "/d/shaolin/bydian": {
   "name": "少林派-白衣殿",
   "exits": {
    "west": "广场"
   },
   "npcs": []
  },
  "/d/shaolin/dzdian": {
   "name": "少林派-地藏殿",
   "exits": {
    "east": "广场"
   },
   "npcs": []
  },
  "/d/huashan/yadi": {
   "name": "华山派-崖底",
   "exits": {
    "up": "舍身崖"
   },
   "npcs": [
    {
     "name": "Npc 狂风快剑 封不平"
    }
   ]
  },
  "/d/huashan/houshan": {
   "name": "华山派-后山",
   "exits": {
    "out": "思过崖"
   },
   "npcs": [
    {
     "name": "Npc 剑宗祖师 风清扬"
    }
   ]
  }
 },
 "npcs": {
  "Npc 丐帮第十八代弟子 简长老": [
   {
    "room": "/d/gaibang/pomiao",
    "roomName": "丐帮-土地庙"
   }
  ],
  "Npc 丐帮第十七代长老 鲁有脚": [
   {
    "room": "/d/gaibang/zlandao2",
    "roomName": "丐帮-暗道"
   }
  ],
  "Npc 丐帮掌门 洪七公": [
   {
    "room": "/d/gaibang/gbxiaowu",
    "roomName": "丐帮-林间小屋"
   }
  ],
  "Npc 丐帮第十九代弟子 左全": [
   {
    "room": "/d/gaibang/undertre",
    "roomName": "丐帮-树洞下"
   }
  ],
  "Npc 华山派掌门 君子剑 岳不群": [
   {
    "room": "/d/huashan/buwei1",
    "roomName": "华山派-客厅"
   }
  ],
  "Npc 峨嵋派第五代弟子 静心": [
   {
    "room": "/d/emei/dadian",
    "roomName": "峨嵋派-大殿"
   }
  ],
  "Npc 峨嵋派第六代弟子 苏梦清": [
   {
    "room": "/d/emei/miaomen",
    "roomName": "峨嵋派-庙门"
   }
  ],
  "Npc 峨嵋派第四代弟子 周芷若": [
   {
    "room": "/d/emei/maocaowu",
    "roomName": "峨嵋派-茅草屋"
   }
  ],
  "Npc 峨嵋派掌门 灭绝师太": [
   {
    "room": "/d/emei/qingxiudong",
    "roomName": "峨嵋派-清修洞"
   }
  ],
  "Npc 聪辩老人 苏星河": [
   {
    "room": "/d/xiaoyao/qingcaop",
    "roomName": "逍遥派-青草坪"
   }
  ],
  "Npc 逍遥派 函谷八友 薛慕华": [
   {
    "room": "/d/xiaoyao/muwu2",
    "roomName": "逍遥派-小木屋"
   }
  ],
  "Npc 逍遥派开山祖师 逍遥子": [
   {
    "room": "/d/xiaoyao/shishi5",
    "roomName": "逍遥派-地下石室"
   }
  ],
  "Npc 逍遥派第三代弟子 苟读": [
   {
    "room": "/d/xiaoyao/xiaodao1",
    "roomName": "逍遥派-林间小道"
   }
  ],
  "Npc 少林派第四十代弟子 清乐比丘": [
   {
    "room": "/d/shaolin/guangchang1",
    "roomName": "少林派-广场"
   }
  ],
  "Npc 少林派第三十九代弟子 道觉禅师": [
   {
    "room": "/d/shaolin/twdian",
    "roomName": "少林派-天王殿"
   }
  ],
  "Npc 少林寺方丈 玄难": [
   {
    "room": "/d/shaolin/fzlou",
    "roomName": "少林派-方丈楼"
   }
  ],
  "Npc 武当派第四代弟子 道童": [
   {
    "room": "/d/wudang/guangchang",
    "roomName": "武当派-武当广场"
   }
  ],
  "Npc 武当派第三代弟子 谷虚道长": [
   {
    "room": "/d/wudang/sanqingdian",
    "roomName": "武当派-三清殿"
   }
  ],
  "Npc 武当派第二代弟子 宋远桥": [
   {
    "room": "/d/wudang/sanqingdian",
    "roomName": "武当派-三清殿"
   }
  ],
  "Npc 「北侠」襄阳守护者 郭靖": [
   {
    "room": "/d/xiangyang/guangchang",
    "roomName": "襄阳城-广场"
   }
  ],
  "Npc 朱半仙": [
   {
    "room": "/d/city/guangchang",
    "roomName": "扬州城-中央广场"
   }
  ],
  "Npc 店小二": [
   {
    "room": "/d/city/zuixianlou",
    "roomName": "扬州城-醉仙楼"
   }
  ],
  "Npc 醉仙楼名厨 厨娘": [
   {
    "room": "/d/city/chufang",
    "roomName": "扬州城-厨房"
   }
  ],
  "Npc 花好月圆 婚庆主持": [
   {
    "room": "/d/city/zuixianlou2",
    "roomName": "扬州城-醉仙楼二楼"
   }
  ],
  "Npc 无所不知 百晓生": [
   {
    "room": "/d/city/wumiao",
    "roomName": "扬州城-武庙"
   }
  ],
  "Npc 「铁公鸡」钱庄老板 钱眼开": [
   {
    "room": "/d/city/qianzhuang",
    "roomName": "扬州城-钱庄"
   }
  ],
  "Npc 帮会管理员": [
   {
    "room": "/d/city/zhudi",
    "roomName": "扬州城-帮会管理处"
   }
  ],
  "Npc 新手教练 教头": [
   {
    "room": "/d/city/wuguan",
    "roomName": "扬州城-武馆"
   }
  ],
  "Npc 当铺老板 唐楠": [
   {
    "room": "/d/city/dangpu",
    "roomName": "扬州城-当铺"
   }
  ],
  "Npc 朝廷信差 信使": [
   {
    "room": "/d/city/duchang",
    "roomName": "扬州城-驿站"
   }
  ],
  "Npc 朱熹": [
   {
    "room": "/d/city/shuyuan",
    "roomName": "扬州城-书院"
   }
  ],
  "Npc 书童": [
   {
    "room": "/d/city/shufang1",
    "roomName": "扬州城-书房"
   },
   {
    "room": "/d/city/shufang4",
    "roomName": "扬州城-地下书房"
   },
   {
    "room": "/d/city/shufang2",
    "roomName": "扬州城-书房"
   },
   {
    "room": "/d/city/shufang3",
    "roomName": "扬州城-书房二楼"
   }
  ],
  "Npc 杂货铺老板 杨永福": [
   {
    "room": "/d/city/zahuopu",
    "roomName": "扬州城-杂货铺"
   }
  ],
  "Npc 三国锻造大师 蒲元": [
   {
    "room": "/d/city/garments",
    "roomName": "扬州城-神兵阁"
   }
  ],
  "Npc 药铺老板 平一指": [
   {
    "room": "/d/city/yaopu",
    "roomName": "扬州城-药铺"
   }
  ],
  "Npc 药铺伙计": [
   {
    "room": "/d/city/yaopuls",
    "roomName": "扬州城-药铺内室"
   }
  ],
  "Npc 铁匠铺老板 铁匠": [
   {
    "room": "/d/city/datiepu",
    "roomName": "扬州城-打铁铺"
   }
  ],
  "Npc 天工巧匠 干将": [
   {
    "room": "/d/city/datiepu",
    "roomName": "扬州城-打铁铺"
   }
  ],
  "Npc 东厂千户 海公公": [
   {
    "room": "/d/city/dongmen",
    "roomName": "扬州城-东门"
   }
  ],
  "Npc 垂钓高手 老渔翁": [
   {
    "room": "/d/city/out/dong/hebian1",
    "roomName": "扬州城-大河上游"
   }
  ],
  "Npc 扬州茶馆 茶博士": [
   {
    "room": "/d/city/chaguan",
    "roomName": "扬州城-扬州茶馆"
   }
  ],
  "Npc 扬州知府 程药发": [
   {
    "room": "/d/city/ymzhengting",
    "roomName": "扬州城-衙门正厅"
   }
  ],
  "Npc 户口登记 赵铁笔": [
   {
    "room": "/d/city/ymzhengting",
    "roomName": "扬州城-衙门正厅"
   }
  ],
  "Npc 管家": [
   {
    "room": "/d/city/dayuan",
    "roomName": "扬州城-大院"
   }
  ],
  "Npc 福威镖局总镖头 林振南": [
   {
    "room": "/d/city/biaoju",
    "roomName": "扬州城-福威镖局"
   }
  ],
  "Npc 明教教主 张无忌": [
   {
    "room": "/d/city/taskguild",
    "roomName": "扬州城-任务阁大厅"
   }
  ],
  "Npc 少林知客 屠狮大会使者": [
   {
    "room": "/d/city/taskguild",
    "roomName": "扬州城-任务阁大厅"
   }
  ],
  "Npc 五岳合并大典主持人 令狐冲": [
   {
    "room": "/d/city/taskguild",
    "roomName": "扬州城-任务阁大厅"
   }
  ],
  "Npc 华山论剑 论剑使者": [
   {
    "room": "/d/city/taskguild",
    "roomName": "扬州城-任务阁大厅"
   }
  ],
  "Npc 四大宗师使者 宗师使者": [
   {
    "room": "/d/city/taskguild",
    "roomName": "扬州城-任务阁大厅"
   }
  ],
  "Npc 江湖风云使者 战争总管": [
   {
    "room": "/d/city/taskguild_2",
    "roomName": "扬州城-任务阁二楼"
   }
  ],
  "NPC 江湖风云使者 回收管理员": [
   {
    "room": "/d/city/taskguild_2",
    "roomName": "扬州城-任务阁二楼"
   }
  ],
  "Npc 任务阁 悬赏榜": [
   {
    "room": "/d/city/taskguild_3",
    "roomName": "扬州城-任务阁顶层"
   }
  ],
  "Npc 市井豪杰 高根明": [
   {
    "room": "/d/huashan/zhenyue",
    "roomName": "华山派-镇岳宫"
   }
  ],
  "Npc 少林派第三十七代弟子 澄净": [
   {
    "room": "/d/shaolin/luohan1",
    "roomName": "少林派-罗汉堂"
   }
  ],
  "Npc 少林派第三十八代弟子 慧合尊者": [
   {
    "room": "/d/shaolin/banruo1",
    "roomName": "少林派-般若堂"
   }
  ],
  "Npc 邋遢真人 张三丰": [
   {
    "room": "/d/wudang/xiaoyuan",
    "roomName": "武当派-金殿"
   }
  ],
  "狂风快剑 封不平": [
   {
    "room": "/d/huashan/yadi",
    "roomName": "华山派-崖底"
   }
  ],
  "剑宗祖师 风清扬": [
   {
    "room": "/d/huashan/houshan",
    "roomName": "华山派-后山"
   }
  ]
 },
 "note": "NPC 只留名字与房间：实例号每次服务器重启都会变，不参与匹配"
};

  (function () {
// 游戏协议解析：服务器返回的是伪 JSON（部分键不带引号），用正则提取
// 注意：room 里 path 是带引号的键 "path":".."，name 不带引号 name:".."

/** 去掉颜色标签、压缩空白 */
const clean = s => (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** 解析 items 列表：{id:"..",name:"..",p:0|1}，p=0 是 NPC，p=1 是玩家 */
function parseItems(txt) {
  const out = [];
  const idx = txt.lastIndexOf('"type":"items"');
  if (idx < 0) return out;
  const seg = txt.slice(idx);
  const segEnd = seg.indexOf(']}');
  const body = segEnd > 0 ? seg.slice(0, segEnd) : seg.slice(0, 20000);
  const re = /\{id:"([^"]+)",name:"([^"]*)",p:([01])/g;
  let m;
  while ((m = re.exec(body))) out.push({ id: m[1], name: clean(m[2]), p: m[3] });
  return out;
}

/** 解析可点命令按钮：{cmd:"..",name:".."} */
function parseCmds(txt) {
  const out = [];
  const re = /\{?cmd:"([^"]+)",name:"([^"]*)"\}?/g;
  let m;
  while ((m = re.exec(txt))) out.push({ cmd: m[1], name: clean(m[2]) });
  return out;
}

/** 解析一段输出：房间 / NPC / 命令按钮 / 战斗状态 / 纯文本 */
function parseChunk(txt) {
  const res = { room: null, npcs: [], cmds: [], fight: null, raw: txt || '', plain: clean(txt) };
  const at = (txt || '').lastIndexOf('{"type":"room","path":"');
  if (at >= 0) {
    const rm = txt.slice(at, at + 500).match(/type":"room","path":"([^"]+)"(?:,name:"([^"]*)")?/);
    if (rm) res.room = { path: rm[1], name: clean(rm[2] || '') };
  }
  // 战斗开始/结束：{"type":"fight", is_fight:1|0}
  const fm = String(txt || '').match(/type"?\s*:\s*"fight"[^}]{0,80}?is_fight\s*:\s*([01])/);
  if (fm) res.fight = +fm[1];
  res.npcs = parseItems(txt).filter(x => x.p === '0' && !/^\/clone\/user\//.test(x.id));
  res.cmds = parseCmds(txt);
  return res;
}

/** 解析 dialog（如 pack / shop / score），返回 {dialog, data} */
function parseDialog(txt) {
  const m = (txt || '').match(/type:\s*"dialog",\s*dialog:\s*"([a-z_]+)"/);
  if (!m) return null;
  const body = txt.slice(m.index);
  const res = { dialog: m[1], text: null, items: [], money: null };
  const t = body.match(/text:"((?:[^"\\]|\\.)*)"/);
  if (t) res.text = clean(t[1]);
  const money = body.match(/money:(\d+)/);
  if (money) res.money = +money[1];
  const re = /\{name:"([^"]+)",id:"([^"#]+)(?:#\d+)?"[^}]*?count:(\d+)/g;
  let mm;
  while ((mm = re.exec(body))) res.items.push({ name: clean(mm[1]), id: mm[2], count: +mm[3] });
  return res;
}

window.MUD.protocol = { clean, parseItems, parseCmds, parseChunk, parseDialog };

  })();

  (function () {
// 世界数据与地点解析：任务文本 -> 房间 path，以及 path 级地图图
const MAP = window.MAP_DATA;
const ROOMS = MAP.rooms;
const shortName = n => (n && n.includes('-')) ? n.split('-').slice(1).join('-') : (n || '');


const PLACES = [
  ['扬州', '任务阁顶层', '/d/city/taskguild_3'], ['扬州', '任务阁', '/d/city/taskguild'],
  ['扬州', '厨房', '/d/city/chufang'], ['扬州', '茶馆', '/d/city/chaguan'],
  ['扬州', '当铺', '/d/city/dangpu'], ['扬州', '钱庄', '/d/city/qianzhuang'],
  ['扬州', '书院', '/d/city/shuyuan'], ['扬州', '大院', '/d/city/dayuan'],
  ['扬州', '武馆', '/d/city/wuguan'], ['扬州', '衙门正厅', '/d/city/ymzhengting'],
  ['扬州', '药铺里室', '/d/city/yaopuls'], ['扬州', '药铺', '/d/city/yaopu'],
  ['扬州', '神兵阁', '/d/city/garments'], ['扬州', '醉仙楼', '/d/city/zuixianlou'],
  ['扬州', '杂货铺', '/d/city/zahuopu'], ['扬州', '打铁铺', '/d/city/datiepu'],
  ['扬州', '福威镖局', '/d/city/biaoju'], ['扬州', '驿站', '/d/city/duchang'],
  ['扬州', '东门', '/d/city/dongmen'], ['扬州', '南门', '/d/city/nanmen'],
  ['扬州', '北门', '/d/city/beimen'], ['扬州', '西门', '/d/city/ximen'],
  ['扬州', '中央广场', '/d/city/guangchang'],
  ['扬州', '河中沙洲', '/d/city/out/dong/hezhongzhou'],
  ['扬州', '大河上游', '/d/city/out/dong/hebian1'], ['扬州', '大河下游', '/d/city/out/dong/hebian2'], ['扬州', '大河入海口', '/d/city/out/dong/hebian3'],
  ['扬州', '西山山路', '/d/city/out/xi/shanlu1'], ['扬州', '西山半山腰', '/d/city/out/xi/shanlu2'],
  ['扬州', '西山山谷南段', '/d/city/out/xi/shangu2'], ['扬州', '西山山谷', '/d/city/out/xi/shangu1'],
  ['扬州', '西山深谷', '/d/city/out/xi/shengu'], ['扬州', '西山山顶', '/d/city/out/xi/shanding'],
  ['扬州', '西山脚下', '/d/city/out/xi/shanjiao'],
  ['扬州', '北郊泥地', '/d/city/out/bei/nidi1'], ['扬州', '北郊沼泽边缘', '/d/city/out/bei/zhaoZe3'],
  ['扬州', '北郊沼泽', '/d/city/out/bei/zhaoZe1'], ['扬州', '沼泽深处', '/d/city/out/bei/zhaoZe2'],
  ['扬州', '沼泽边缘', '/d/city/out/bei/zhaoZe3'], ['扬州', '沼泽古墓', '/d/city/out/bei/gumu'],
  ['扬州', '南郊平原西缘', '/d/city/out/nan/yuanYe3'], ['扬州', '南郊平原', '/d/city/out/nan/yuanYe1'],
  ['扬州', '平原深处', '/d/city/out/nan/yuanYe2'], ['扬州', '南郊草原', '/d/city/out/nan/caodi1'],
  ['襄阳', '青龙门', '/d/xiangyang/ximen'], ['襄阳', '白虎门', '/d/xiangyang/dongmen'],
  ['襄阳', '玄武门', '/d/xiangyang/beimen'], ['襄阳', '朱雀门', '/d/xiangyang/nanmen'],
  ['襄阳', '青龙门外', '/d/xiangyang/ximenwai'], ['襄阳', '白虎门外', '/d/xiangyang/dongmenwai'],
  ['襄阳', '玄武门外', '/d/xiangyang/beimenwai'], ['襄阳', '朱雀门外', '/d/xiangyang/nanmenwai'],
  ['襄阳', '中央广场', '/d/xiangyang/guangchang'], ['襄阳', '广场', '/d/xiangyang/guangchang'],
  ['武当', '广场', '/d/wudang/guangchang'], ['武当', '三清殿', '/d/wudang/sanqingdian'],
  ['武当', '南岩峰', '/d/wudang/nanyan'], ['武当', '舍身崖', '/d/wudang/shesheng'],
  ['武当', '虎头岩', '/d/wudang/hutou'], ['武当', '林间小径', '/d/wudang/xiaolu2'],
  ['武当', '三老峰', '/d/wudang/sanlao'], ['武当', '五老峰', '/d/wudang/wulao'],
  ['武当', '十二莲台', '/d/wudang/liantai'], ['武当', '朝天宫', '/d/wudang/chaotian'],
  ['武当', '紫金城', '/d/wudang/zijincheng'], ['武当', '三天门', '/d/wudang/santian'],
  ['武当', '茶室', '/d/wudang/temp1'],
  ['武当', '桃园小路', '/d/wudang/tyroadct'], ['武当', '太子岩', '/d/wudang/taiziyan'],
  ['武当', '乌鸦岭', '/d/wudang/wuyalin'], ['武当', '练功房', '/d/wudang/liangongfang'],
  ['武当', '后山小院', '/d/wudang/xiaoyuan'], ['武当', '金殿', '/d/wudang/xiaoyuan'],
  ['少林', '般若堂', '/d/shaolin/banruo1'], ['少林', '西碑林', '/d/shaolin/beilin2'],
  ['少林', '东碑林', '/d/shaolin/beilin1'], ['少林', '罗汉堂', '/d/shaolin/luohan1'],
  ['少林', '千佛殿', '/d/shaolin/qfdian'], ['少林', '达摩洞', '/d/shaolin/damodong'],
  ['少林', '白衣殿', '/d/shaolin/bydian'], ['少林', '地藏殿', '/d/shaolin/dzdian'],
  ['少林', '方丈楼', '/d/shaolin/fzlou'], ['少林', '大雄宝殿', '/d/shaolin/dxbdian'],
  ['少林', '广场', '/d/shaolin/guangchang1'], ['少林', '山门殿', '/d/shaolin/smdian'],
  ['少林', '天王殿', '/d/shaolin/twdian'], ['少林', '鼓楼', '/d/shaolin/gulou'],
  ['少林', '钟楼', '/d/shaolin/zhonglou'], ['少林', '练武场', '/d/shaolin/wuchang'],
  ['少林', '达摩院', '/d/shaolin/dmyuan'], ['少林', '药房', '/d/shaolin/fzlou'],
  ['华山', '崖底', '/d/huashan/yadi'], ['华山', '后山', '/d/huashan/houshan'],
  ['华山', '思过崖', '/d/huashan/siguoya'], ['华山', '苍龙岭', '/d/huashan/canglong'],
  ['华山', '舍身崖', '/d/huashan/sheshen'], ['华山', '玉女峰', '/d/huashan/yunu'],
  ['华山', '玉女祠', '/d/huashan/yunuci'], ['华山', '玉女蜂小径', '/d/huashan/xiaojing'],
  ['华山', '玉女蜂山路', '/d/huashan/shanlu'], ['华山', '镇岳宫', '/d/huashan/zhenyue'],
  ['华山', '客厅', '/d/huashan/buwei1'], ['华山', '寝室', '/d/huashan/buwei2'],
  ['华山', '山顶小店', '/d/huashan/xiaodian'], ['华山', '练武场', '/d/huashan/square'],
  ['华山', '兵器房', '/d/huashan/bingqifang'], ['华山', '练功房', '/d/huashan/liangong1'],
  ['峨眉', '静僻走廊', '/d/emei/zoulang5'], ['峨嵋', '静僻走廊', '/d/emei/zoulang5'],
  ['峨眉', '走廊', '/d/emei/zoulang1'], ['峨嵋', '走廊', '/d/emei/zoulang1'],
  ['峨眉', '大殿', '/d/emei/dadian'], ['峨嵋', '大殿', '/d/emei/dadian'],
  ['峨眉', '清修洞', '/d/emei/qingxiudong'], ['峨嵋', '清修洞', '/d/emei/qingxiudong'],
  ['峨眉', '广场', '/d/emei/guangchang'], ['峨嵋', '广场', '/d/emei/guangchang'],
  ['峨眉', '睹光台', '/d/emei/duguangtai'], ['峨嵋', '睹光台', '/d/emei/duguangtai'],
  ['峨眉', '华藏庵', '/d/emei/huazangan'], ['峨嵋', '华藏庵', '/d/emei/huazangan'],
  ['峨眉', '金顶', '/d/emei/jinding'], ['峨嵋', '金顶', '/d/emei/jinding'],
  ['峨眉', '茅草屋', '/d/emei/maocaowu'], ['峨嵋', '茅草屋', '/d/emei/maocaowu'],
  ['峨眉', '庙门', '/d/emei/miaomen'], ['峨嵋', '庙门', '/d/emei/miaomen'],
  ['峨眉', '厨房', '/d/emei/chufang'], ['峨嵋', '厨房', '/d/emei/chufang'],
  ['峨眉', '练功房', '/d/emei/liangongfang'], ['峨嵋', '练功房', '/d/emei/liangongfang'],
  ['逍遥', '木板路', '/d/xiaoyao/mubanlu'], ['逍遥', '地下石室外间', '/d/xiaoyao/shishi4'],
  ['逍遥', '地下石室', '/d/xiaoyao/shishi4'], ['逍遥', '青草坪', '/d/xiaoyao/qingcaop'],
  ['逍遥', '木屋', '/d/xiaoyao/muwu2'], ['逍遥', '林间小道', '/d/xiaoyao/xiaodao1'],
  ['丐帮', '土地庙', '/d/gaibang/pomiao'], ['丐帮', '林间小屋', '/d/gaibang/gbxiaowu'],
  ['丐帮', '破庙密室', '/d/gaibang/undergb'], ['丐帮', '竹林暗道', '/d/gaibang/zlandao1'],
  ['丐帮', '竹林暗道深处', '/d/gaibang/zlandao2'], ['丐帮', '暗道', '/d/gaibang/zlandao1'],
  ['丐帮', '小巷暗道', '/d/gaibang/xxandao1'], ['丐帮', '小巷暗道深处', '/d/gaibang/xxandao2'],
  ['丐帮', '树洞', '/d/gaibang/undertre'],
];

const AREA_PREFIX = { '扬州': '/d/city', '襄阳': '/d/xiangyang', '武当': '/d/wudang', '少林': '/d/shaolin', '华山': '/d/huashan', '峨眉': '/d/emei', '峨嵋': '/d/emei', '逍遥': '/d/xiaoyao', '丐帮': '/d/gaibang' };

const STREET_SEG = {
  // near = 靠近广场（即 1 段）的那一端的方向
  '北大街': { area: '/d/xiangyang', base: '/d/xiangyang/beidajie', max: 3, order: [1, 2, 3], near: '南' },
  '东大街': { area: '/d/xiangyang', base: '/d/xiangyang/dongdajie', max: 3, order: [3, 1, 2], near: '西' },
  '南大街': { area: '/d/xiangyang', base: '/d/xiangyang/nandajie', max: 3, order: [3, 2, 1], near: '北' },
  '西大街': { area: '/d/xiangyang', base: '/d/xiangyang/xidajie', max: 3, order: [3, 2, 1], near: '东' },
  '走廊': { area: '/d/emei', base: '/d/emei/zoulang', max: 6, order: [5, 1, 2, 3, 4, 6] },
  '林间小道': { area: '/d/xiaoyao', base: '/d/xiaoyao/xiaodao', max: 5, order: [1, 2, 3, 4, 5] },
};

const CN_NUM = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10, '十一': 11, '十二': 12, '十三': 13, '十四': 14, '十五': 15, '十六': 16, '十七': 17, '十八': 18, '十九': 19, '二十': 20, '二十一': 21, '二十二': 22, '二十三': 23, '二十四': 24, '二十五': 25, '二十六': 26, '二十七': 27, '二十八': 28 };

const SYN = [
  ['原野', '平原'], ['郊野', '平原'], ['荒野', '平原'],
  ['泥沼', '沼泽'], ['沼泽地', '沼泽'],
  ['河畔', '河边'], ['河岸', '河边'],
  ['密林', '树林'], ['竹林深处', '竹林'],
  ['山腰', '半山腰'], ['山巅', '山顶'],
];
function synReplace(t) {
  let out = t;
  for (const [a, b] of SYN) if (out.includes(a)) out = out.split(a).join(b);
  return out;
}

function parsePlace(text) {
  text = (text || '').trim();
  if (text.startsWith('/')) return [text];   // 已经是房间 path，直接用
  // 城墙 N 段（数字或中文）
  let m = text.match(/城墙([一二三四五六七八九十]+)段/);
  if (m) { const n = CN_NUM[m[1]] || parseInt(m[1]); return ['/d/xiangyang/chengqiang' + n]; }
  // 同义词归一（仅当直接匹配失败时使用，避免误伤）
  const alt = synReplace(text);
  if (alt !== text) {
    const r = parsePlaceRaw(alt);
    if (r && r.length) return r;
  }
  return parsePlaceRaw(text);
}

function parsePlaceRaw(text) {
  // 大街段位
  for (const [street, info] of Object.entries(STREET_SEG)) {
    if (!text.includes(street)) continue;
    // 带了别的区域前缀就别用这条街的规则（「扬州北大街」不能被襄阳北大街截胡）
    const preHit = Object.entries(AREA_PREFIX).find(([pre, area]) =>
      text.startsWith(pre) && area !== info.area);
    if (preHit) {
      // 换成本区域里同名的街道房间（扬州的大街不分段，只有 1/2 段）
      const hits = Object.keys(ROOMS).filter(p => p.startsWith(preHit[1]) && ROOMS[p].name.includes(street));
      if (hits.length) return hits.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      continue;
    }
    let seg = null;
    const cm = text.match(/([一二三四五六七八九十]+)段/);
    if (cm) seg = CN_NUM[cm[1]];
    else {
      const dm = text.match(/(东|南|西|北|中)段/);
      if (dm) {
        const far = { '东': '西', '西': '东', '南': '北', '北': '南' };
        const dirMap = info.near
          ? { [info.near]: 1, [far[info.near]]: info.max, '中': Math.ceil(info.max / 2) }
          : { '东': info.max, '南': info.max, '西': 1, '北': 1, '中': Math.ceil(info.max / 2) };
        seg = dirMap[dm[1]];
      } else if (/尽头|末端|最深处|最里/.test(text)) {
        seg = info.max;                       // 「林间小道尽头」= 最后一段
      } else if (/深处/.test(text)) {
        seg = Math.min(2, info.max);
      } else if (/边缘|西缘|外侧/.test(text)) {
        seg = Math.min(3, info.max);
      }
    }
    if (seg) {
      const cand = info.order.filter(n => n !== seg);
      return [info.base + seg, ...cand.map(n => info.base + n)];
    }
    return info.order.map(n => info.base + n);
  }
  // 带区域前缀的普通名称
  // 带了区域前缀就锁定该区域：逍遥派没有「客厅」，就不该解析到华山客厅去
  let areaScoped = false;
  for (const [pre, area] of Object.entries(AREA_PREFIX)) {
    if (text.startsWith(pre)) {
      areaScoped = true;
      let rest = text.slice(pre.length);
      // 房间真名写作「逍遥派-地下石室」，任务文本也常带「派」字。
      // 不剥掉的话 rest 会变成「派-地下石室」，下面「真名完全相等」的分支全部失效：
      // 同名的两间地下石室只命中一间，甚至跨区域错配（「逍遥派-客厅」曾解析到华山客厅）。
      if (rest[0] === '派') rest = rest.slice(1);
      if (rest[0] === '-' || rest[0] === '－') rest = rest.slice(1);
      const cands = PLACES.filter(x => x[0] === pre);
      // 0) 房间真名完全等于 rest：最可靠，优先于 PLACES 别名
      //    （「丐帮树洞内部」真名是 树洞内部/inhole，不能被别名「树洞」截胡到 树洞下）
      const exactRooms = Object.keys(ROOMS).filter(p =>
        p.startsWith(area) && ROOMS[p].name.split('-').slice(1).join('-') === rest);
      if (exactRooms.length) return exactRooms.sort((a, b) => a.length - b.length);
      // 1) 完全相等优先；同时把同区域里「同名」的房间一起返回
      //    （逍遥有两个都叫「地下石室」的房间，目标 NPC 可能在后一个）
      const eq = cands.find(x => x[1] === rest);
      if (eq) {
        const base = eq[2];
        const nm = (ROOMS[base] && ROOMS[base].name.split('-').slice(1).join('-')) || eq[1];
        const same = Object.keys(ROOMS).filter(p =>
          p.startsWith(area) && p !== base &&
          ROOMS[p].name.split('-').slice(1).join('-') === nm);
        return [base, ...same];
      }
      // 2) rest 以房间名结尾（「南郊平原深处」应匹配「平原深处」而非「南郊平原」）
      const suf = cands.filter(x => x[1].length >= 2 && rest.endsWith(x[1]))
        .sort((a, b) => b[1].length - a[1].length);
      if (suf.length) return [suf[0][2]];
      // 3) 房间名包含目标词：取最短的房间名
      const inc = cands.filter(x => x[1].includes(rest) && rest.length >= 2)
        .sort((a, b) => a[1].length - b[1].length);
      if (inc.length) return [inc[0][2]];
      // 4) 目标词包含房间名：取最长的房间名
      const inc2 = cands.filter(x => rest.includes(x[1]) && x[1].length >= 2)
        .sort((a, b) => b[1].length - a[1].length);
      if (inc2.length) return [inc2[0][2]];
      // 前缀区域内的房间名后缀匹配
      const hits = Object.keys(ROOMS).filter(p => p.startsWith(area) && ROOMS[p].name.split('-').slice(1).join('-').includes(rest) && rest.length >= 2);
      if (hits.length) return hits.sort((a, b) => a.length - b.length);
      // 去掉「南郊/北郊/东郊/西郊/城内/城外」这类方位前缀再匹配
      // 例：「扬州南郊山贼山寨」→ 房间真名「山贼山寨」
      const stripped = rest.replace(/^(南郊|北郊|东郊|西郊|城内|城外|郊外|南城|北城)/, '');
      if (stripped !== rest && stripped.length >= 2) {
        const hits2 = Object.keys(ROOMS).filter(p =>
          p.startsWith(area) && ROOMS[p].name.split('-').slice(1).join('-').includes(stripped));
        if (hits2.length) return hits2.sort((a, b) => a.length - b.length);
      }
    }
  }
  // 锁了区域却没找到 → 返回空，宁可让上层判「无法到达」也不跨区域乱跑
  if (areaScoped) return [];
  // 同名房间组：文本就是房间真名时，把全图同名房间全部返回。
  // 逍遥派有两间「地下石室」(/d/xiaoyao/shishi4、shishi5)，目标 NPC 可能在后一间；
  // 只回一间的话，人站在另一间也会被判成「不在任务地点」。
  const sameName = Object.keys(ROOMS).filter(p =>
    ROOMS[p].name.split('-').slice(1).join('-') === text);
  if (sameName.length > 1) {
    return sameName.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }
  // 全表匹配（长名优先，避免"青龙门外"被"青龙门"截胡）
  const all = [...PLACES].sort((a, b) => b[1].length - a[1].length);
  for (const [a, name, p] of all)
    if (text === name || (text.includes(name) && name.length >= 2)) return [p];
  // 全 json 房间名后缀匹配
  const hits = Object.keys(ROOMS).filter(p => {
    const nm = ROOMS[p].name.split('-').slice(1).join('-');
    return nm === text || (nm.includes(text) && text.length >= 2);
  });
  return hits.sort((a, b) => a.length - b.length);
}

const BY_SHORT = {};
for (const [p, v] of Object.entries(ROOMS)) {
  const s = shortName(v.name);
  (BY_SHORT[s] = BY_SHORT[s] || []).push(p);
}
// 区域前缀（/d/city、/d/shaolin ...）：同名房间优先取同区域，避免「广场」跨城瞬移
const areaOf = p => String(p).split('/').slice(0, 3).join('/');
// 段位房间：beidajie1 / chengqiang22 / zoulang3 …… 拆出「前缀 + 编号」
const segOf = p => {
  const m = String(p || '').match(/^(.*?)(\d+)$/);
  return m ? { base: m[1], n: +m[2] } : null;
};

const OPP = {
  north: 'south', south: 'north', east: 'west', west: 'east',
  up: 'down', down: 'up', northeast: 'southwest', southwest: 'northeast',
  northwest: 'southeast', southeast: 'northwest', enter: 'out', out: 'enter',
  northup: 'southdown', southdown: 'northup',
  southup: 'northdown', northdown: 'southup',
  eastup: 'westdown', westdown: 'eastup',
  eastdown: 'westup', westup: 'eastdown',
  northeastup: 'southwestdown', southwestdown: 'northeastup',
  northeastdown: 'southwestup', southwestup: 'northeastdown',
  northwestup: 'southeastdown', southeastdown: 'northwestup',
  northwestdown: 'southeastup', southeastup: 'northwestdown',
};
// 每条「多段街道」的向外方向：从 1 段回到广场的方向取反。
// 例如 西大街1 的 east 通向广场 → 向西走编号递增；北大街1 的 south 通向广场 → 向北递增。
const OUTWARD = {};
for (const [p, v] of Object.entries(ROOMS)) {
  const s = segOf(p);
  if (!s || s.n !== 1) continue;
  for (const [d, t] of Object.entries(v.exits || {})) {
    const cands = BY_SHORT[shortName(t)] || [];
    const isSeg = cands.some(q => q !== p && (segOf(q) || {}).base === s.base);
    if (!isSeg) { OUTWARD[s.base] = OPP[d] || null; break; }
  }
}
const EDGES = {};
for (const [p, v] of Object.entries(ROOMS)) {
  EDGES[p] = {};
  const sp = segOf(p);
  for (const [d, t] of Object.entries(v.exits || {})) {
    let all = (BY_SHORT[shortName(t)] || []).filter(q => q !== p);
    if (!all.length) continue;
    const sameArea = all.filter(q => areaOf(q) === areaOf(p));
    // 同区域有同名房间就只走同区域；没有才退回全表（跨城传送口之类）
    if (sameArea.length) all = sameArea;
    // 段位相邻优先：北大街1 的 north 应指向北大街2，而不是北大街3
    if (sp) {
      all.sort((a, b) => {
        const sa = segOf(a), sb = segOf(b);
        const da = sa && sa.base === sp.base ? Math.abs(sa.n - sp.n) : 999;
        const db = sb && sb.base === sp.base ? Math.abs(sb.n - sp.n) : 999;
        if (da === db && da === 1) {
          // 两个邻居距离相同：按「是否朝远离广场的方向」决定走 +1 还是 -1
          const plus = d === OUTWARD[sp.base];
          return plus ? sb.n - sa.n : sa.n - sb.n;
        }
        return da - db;
      });
    } else {
      // 非段位房间（广场/城门）出口指向同名多段街道时，默认 1 段最近（实测：广场 west -> 西大街1）
      const segs = all.map(segOf);
      if (segs.every(s => s) && segs.every(s => s.base === segs[0].base)) {
        all.sort((a, b) => segOf(a).n - segOf(b).n);
      }
    }
    // 同名多段房间只保留「最近的一段」作为真实出口：
    // 否则 BFS 会认为广场能一步跳到西大街3段，产生假捷径导致实际走不到。
    // 但在截断前，先按「互指」优先排序：出口 A→(名字X)，在多个同名 X 里，
    // 优先选那个也有「反方向出口指回 A」的房间（竹林有2个、走廊有6个，靠这个区分）。
    const wantBack = OPP[d];
    // 反向方向可能是「水平」也可能是「上下复合」版本（达摩院 north -> 广场，
    // 广场那边记录的是 southup -> 达摩院），所以互指判定要放宽到同一族方向。
    const backFamily = {
      north: ['south', 'southup', 'southdown'],
      south: ['north', 'northup', 'northdown'],
      east: ['west', 'westup', 'westdown'],
      west: ['east', 'eastup', 'eastdown'],
      up: ['down', 'northdown', 'southdown', 'eastdown', 'westdown'],
      down: ['up', 'northup', 'southup', 'eastup', 'westup'],
    }[d] || (wantBack ? [wantBack] : []);
    const isRecip = q => {
      const ex = (ROOMS[q] && ROOMS[q].exits) || {};
      const me = shortName(v.name);
      return backFamily.some(bd => ex[bd] && shortName(ex[bd]) === me);
    };
    all.sort((a, b) => (isRecip(a) ? 0 : 1) - (isRecip(b) ? 0 : 1));
    EDGES[p][d] = all.slice(0, 1);
  }
}
// 反向补边：地图数据里很多房间只记录了一侧出口（如「方丈楼 north=练武场」，
// 但「练武场 south」没记录），导致 BFS 到不了。MUD 出口绝大多数对称，缺哪边补哪边。
for (const p of Object.keys(EDGES)) {
  for (const [d, arr] of Object.entries(EDGES[p])) {
    const q = arr[0];
    if (!q || !EDGES[q]) continue;
    const rd = OPP[d];
    if (!rd || EDGES[q][rd]) continue;   // 反向已有出口就不动，避免覆盖真实数据
    EDGES[q][rd] = [p];
  }
}
// 特殊移动：不是 go <方向>，而是专用命令（跳崖、破壁）
const SPECIAL_MOVES = {
  '/d/huashan/sheshen': { down: 'jump down' },     // 舍身崖跳崖 -> 崖底
  '/d/huashan/siguoya': { enter: 'break bi' },     // 思过崖破壁 -> 后山（需要足够内力）
};

// 城墙是一条环：段号沿环递增，但方向会随转角变化（先北、再西、再南……）。
// 数据里每段只写「城墙」，无法区分相邻的 n-1 / n+1，所以用走环算法重建：
// 从每段唯一的「非城墙」出口判断是否弧段起点，之后沿「排除回程方向」的方向前进。
(function fixChengqiangRing() {
  const BASE = '/d/xiangyang/chengqiang';
  const MAX = 28;
  const isCq = p => /chengqiang\d+$/.test(p);
  const segN = p => { const m = String(p).match(/chengqiang(\d+)$/); return m ? +m[1] : null; };
  const exitsOf = n => (ROOMS[BASE + n] ? Object.entries(ROOMS[BASE + n].exits || {}) : []);
  const segTargets = (n, t) => (BY_SHORT[shortName(t)] || [])
    .filter(q => isCq(q) && q !== BASE + n)
    .map(segN)
    .filter(x => x && Math.abs(x - n) === 1);   // 只保留相邻段

  const visited = new Set();
  for (let start = 1; start <= MAX; start++) {
    if (visited.has(start) || !ROOMS[BASE + start]) continue;
    let cur = start, prev = null, prevDir = null;
    while (cur && !visited.has(cur)) {
      visited.add(cur);
      const segExits = exitsOf(cur)
        .map(([d, t]) => ({ d, targets: segTargets(cur, t) }))
        .filter(x => x.targets.length);
      // 起点：只剩一个段位出口的那个方向就是 +1；中途：排除来路方向
      const pick = prev === null ? segExits[0] : segExits.find(x => x.d !== OPP[prevDir]);
      if (!pick) break;
      // 起点段和「同侧城门」的另一段都挨着同一个门，要排除后者
      const hasGate = n2 => exitsOf(n2).some(([, t]) => /门/.test(t));
      const nextN = prev === null
        ? (pick.targets.find(n2 => !hasGate(n2)) ?? pick.targets[0])
        : (pick.targets.find(n2 => n2 !== prev) ?? pick.targets[0]);
      if (!EDGES[BASE + cur]) EDGES[BASE + cur] = {};
      EDGES[BASE + cur][pick.d] = [BASE + nextN];
      const back = OPP[pick.d];
      if (back && EDGES[BASE + nextN]) EDGES[BASE + nextN][back] = [BASE + cur];
      prev = cur; prevDir = pick.d; cur = nextN;
      if (cur === start) break;
    }
  }

  // 四个城门 -> 城墙段（2026-10-31 实测）
  const GATES = {
    '/d/xiangyang/dongmen': { north: 1, south: 28 },
    '/d/xiangyang/beimen': { east: 7, west: 8 },
    '/d/xiangyang/ximen': { north: 14, south: 15 },
    '/d/xiangyang/nanmen': { east: 22, west: 21 },
  };
  for (const [g, m] of Object.entries(GATES)) {
    if (!EDGES[g]) EDGES[g] = {};
    for (const [d, n] of Object.entries(m)) {
      EDGES[g][d] = [BASE + n];
      if (EDGES[BASE + n] && OPP[d]) EDGES[BASE + n][OPP[d]] = [g];
    }
  }
})();

function bfsPath(from, to, blocked) {
  if (from === to) return [];
  // 城墙段（chengqiang1~28）数据有缺口（玄武门未收录），非城墙目标一律绕开，
  // 否则会规划出「朱雀门 east 上城墙」这类实际走不通的路径而卡死。
  const isCq = p => /chengqiang\d+/.test(p);
  const allowCq = isCq(to);
  const q = [from], prev = { [from]: null };
  while (q.length) {
    const cur = q.shift();
    for (const [dir, cands] of Object.entries(EDGES[cur] || {})) {
      if (blocked.has(cur + '|' + dir)) continue;
      for (const nx of cands) {
        if (nx in prev) continue;
        if (!allowCq && isCq(nx)) continue;
        prev[nx] = { node: cur, dir };
        if (nx === to) {
          const path = [];
          let n = to;
          while (prev[n]) { path.unshift(prev[n].dir); n = prev[n].node; }
          return path;
        }
        q.push(nx);
      }
    }
  }
  return null;
}



/** NPC 名 -> 所在房间候选（取名字最后一段，如「少林派第三十七代弟子 澄净」-> 澄净） */
const NPC_INDEX = {};
for (const [p, v] of Object.entries(ROOMS)) {
  for (const n of (v.npcs || [])) {
    const raw = String(n.name || '').replace(/^Npc\s+/, '').trim();
    const short = raw.split(/\s+/).pop();
    if (!short || short.length < 2) continue;
    for (const key of new Set([raw, short])) {
      (NPC_INDEX[key] = NPC_INDEX[key] || []);
      if (!NPC_INDEX[key].includes(p)) NPC_INDEX[key].push(p);
    }
  }
}
function findNpc(name) {
  if (!name) return [];
  const t = String(name).replace(/^Npc\s+/, '').trim();
  if (NPC_INDEX[t]) return NPC_INDEX[t].slice();
  const hit = Object.keys(NPC_INDEX).filter(k => k === t || k.endsWith(t) || k.includes(t));
  const out = [];
  for (const k of hit) for (const p of NPC_INDEX[k]) if (!out.includes(p)) out.push(p);
  return out;
}

window.MUD.world = { MAP, ROOMS, shortName, parsePlace, BY_SHORT, EDGES, bfsPath, SPECIAL_MOVES, NPC_INDEX, findNpc };

  })();

  window.JH_TP = {"/d/city/beimen":["jh fam 0 start","go north","go north","go north"],"/d/city/biaoju":"jh fam 0 16","/d/city/chaguan":["jh fam 0 start","go west","go south"],"/d/city/dangpu":"jh fam 0 5","/d/city/datiepu":"jh fam 0 11","/d/city/zhudi":"jh fam 0 2","/d/city/yaopuls":["jh fam 0 7","go north"],"/d/city/shufang3":["jh fam 0 8","go up"],"/d/city/dongmen":["jh fam 0 start","go east","go east","go east"],"/d/city/duchang":"jh fam 0 18","/d/city/garments":"jh fam 0 17","/d/city/guangchang":"jh fam 0 start","/d/city/nanmen":["jh fam 0 start","go south","go south","go south"],"/d/city/out/dong/hebian1":"jh fam 0 15","/d/city/qianzhuang":"jh fam 0 4","/d/city/shufang2":["jh fam 0 8","go west"],"/d/city/shufang4":["jh fam 0 8","go down"],"/d/city/shuyuan":"jh fam 0 8","/d/city/taskguild":"jh fam 0 13","/d/city/taskguild_2":"jh fam 0 14","/d/city/wuguan":"jh fam 0 12","/d/city/wumiao":"jh fam 0 3","/d/city/ximen":["jh fam 0 start","go west","go west","go west"],"/d/city/yaopu":"jh fam 0 7","/d/city/ymzhengting":"jh fam 0 6","/d/city/zahuopu":"jh fam 0 10","/d/city/zuixianlou":"jh fam 0 9","/d/emei/chufang":["jh fam 4 start","go east","go east","go north"],"/d/emei/dadian":"jh fam 4 3","/d/emei/duguangtai":["jh fam 4 start","go north","go east","go northup"],"/d/emei/guangchang":"jh fam 4 1","/d/emei/huazangan":["jh fam 4 start","go north","go east","go northup","go east"],"/d/emei/jinding":["jh fam 4 start","go north","go east"],"/d/emei/liangongfang":["jh fam 4 start","go west","go west"],"/d/emei/maocaowu":"jh fam 4 4","/d/emei/miaomen":"jh fam 4 2","/d/emei/qingxiudong":"jh fam 4 5","/d/emei/zoulang1":["jh fam 4 start","go east"],"/d/emei/zoulang2":["jh fam 4 start","go west"],"/d/emei/zoulang3":["jh fam 4 start","go east","go east"],"/d/emei/zoulang4":["jh fam 4 start","go west","go south"],"/d/emei/zoulang5":["jh fam 4 start","go west","go south","go west"],"/d/emei/zoulang6":["jh fam 4 start","go west","go north"],"/d/gaibang/gbxiaowu":"jh fam 6 5","/d/gaibang/inhole":["jh fam 6 start"],"/d/gaibang/pomiao":"jh fam 6 3","/d/gaibang/undergb":"jh fam 6 1","/d/gaibang/undertre":"jh fam 6 2","/d/gaibang/xxandao1":["jh fam 6 1","go west","go west"],"/d/gaibang/xxandao2":["jh fam 6 1","go west"],"/d/gaibang/zlandao1":["jh fam 6 1","go east"],"/d/gaibang/zlandao2":"jh fam 6 4","/d/huashan/bingqifang":["jh fam 3 1","go east"],"/d/huashan/buwei1":"jh fam 3 3","/d/huashan/buwei2":["jh fam 3 1","go north","go north"],"/d/huashan/canglong":["jh fam 3 start","go eastup"],"/d/huashan/houshan":"jh fam 3 5","/d/huashan/liangong1":["jh fam 3 1","go east","go east"],"/d/huashan/shanlu":["jh fam 3 1","go south","go south"],"/d/huashan/sheshen":["jh fam 3 start","go eastup","go southup"],"/d/huashan/siguoya":["jh fam 3 1","go south","go south","go southup","go southup"],"/d/huashan/square":"jh fam 3 1","/d/huashan/xiaodian":["jh fam 3 1","go west"],"/d/huashan/xiaojing":["jh fam 3 1","go south","go south","go southup"],"/d/huashan/yadi":"jh fam 3 4","/d/huashan/yunu":["jh fam 3 1","go south"],"/d/huashan/yunuci":["jh fam 3 1","go south","go west"],"/d/huashan/zhenyue":"jh fam 3 2","/d/shaolin/bamboo1":["jh fam 2 1","go north","go north","go northup","go north","go northup","go north"],"/d/shaolin/bamboo2":["jh fam 2 1","go north","go north","go northup","go north","go northup","go north","go north"],"/d/shaolin/banruo1":"jh fam 2 4","/d/shaolin/beilin1":["jh fam 2 start","go north","go north","go east"],"/d/shaolin/beilin2":["jh fam 2 start","go north","go north","go west"],"/d/shaolin/bydian":["jh fam 2 1","go north","go north","go northup","go north","go east"],"/d/shaolin/damodong":["jh fam 2 1","go north","go north","go northup","go north","go northup","go north","go north","go north"],"/d/shaolin/dmyuan":["jh fam 2 1","go north","go north","go northup"],"/d/shaolin/dxbdian":["jh fam 2 1","go south","go southwest","go east","go northup"],"/d/shaolin/dzdian":["jh fam 2 1","go north","go north","go northup","go north","go west"],"/d/shaolin/fzlou":"jh fam 2 6","/d/shaolin/guangchang1":"jh fam 2 2","/d/shaolin/guangchang2":["jh fam 2 1","go south","go southwest","go east"],"/d/shaolin/guangchang5":["jh fam 2 1","go north","go north","go northup","go north"],"/d/shaolin/gulou":["jh fam 2 1","go south","go southwest"],"/d/shaolin/houdian":["jh fam 2 1","go south"],"/d/shaolin/luohan1":"jh fam 2 5","/d/shaolin/qfdian":["jh fam 2 1","go north","go north","go northup","go north","go northup"],"/d/shaolin/smdian":["jh fam 2 start","go north"],"/d/shaolin/smdian1":["jh fam 2 start","go north","go east"],"/d/shaolin/smdian2":["jh fam 2 start","go north","go west"],"/d/shaolin/taijie":["jh fam 2 start","go north","go north"],"/d/shaolin/twdian":"jh fam 2 3","/d/shaolin/twdian1":["jh fam 2 start","go north","go north","go northup","go east"],"/d/shaolin/twdian2":["jh fam 2 start","go north","go north","go northup","go west"],"/d/shaolin/wuchang":"jh fam 2 1","/d/shaolin/wuchang3":["jh fam 2 1","go north","go north"],"/d/shaolin/zhonglou":["jh fam 2 1","go south","go southeast"],"/d/wudang/chaotian":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north"],"/d/wudang/guangchang":["jh fam 1 start"],"/d/wudang/hutou":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup"],"/d/wudang/liangongfang":["jh fam 1 start","go west","go west"],"/d/wudang/liantai":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north"],"/d/wudang/nanyan":["jh fam 1 1","go north","go west"],"/d/wudang/sanlao":["jh fam 1 1","go north","go west","go northup","go northup"],"/d/wudang/sanqingdian":"jh fam 1 2","/d/wudang/santian":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north"],"/d/wudang/shesheng":["jh fam 1 1","go north","go east"],"/d/wudang/shijie7":["jh fam 1 start","go west"],"/d/wudang/taiziyan":"jh fam 1 1","/d/wudang/tyroadct":["jh fam 1 1","go north"],"/d/wudang/wulao":["jh fam 1 1","go north","go west","go northup","go northup","go northup"],"/d/wudang/wuyalin":["jh fam 1 1","go north","go west","go northup"],"/d/wudang/xiaolu1":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north"],"/d/wudang/xiaolu2":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north","go north"],"/d/wudang/xiaoyuan":"jh fam 1 3","/d/wudang/zijincheng":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north"],"/d/xiangyang/beimen":["jh fam 7 start","go north","go north","go north","go north"],"/d/xiangyang/dongmen":["jh fam 7 start","go east","go east","go east","go east"],"/d/xiangyang/guangchang":"jh fam 7 start","/d/xiangyang/nanmen":["jh fam 7 start","go south","go south","go south","go south"],"/d/xiangyang/ximen":["jh fam 7 start","go west","go west","go west","go west"],"/d/xiaoyao/bingqif":["jh fam 5 1","go west","go north"],"/d/xiaoyao/liangong":["jh fam 5 start","go east","go north"],"/d/xiaoyao/mubanlu":["jh fam 5 start","go east","go south"],"/d/xiaoyao/muwu1":["jh fam 5 start","go south","go south"],"/d/xiaoyao/muwu2":"jh fam 5 2","/d/xiaoyao/muwu3":["jh fam 5 start","go east","go south","go south"],"/d/xiaoyao/qingcaop":"jh fam 5 3","/d/xiaoyao/shantang":["jh fam 5 1","go west","go south"],"/d/xiaoyao/shishi4":["jh fam 5 start","go down"],"/d/xiaoyao/shishi5":"jh fam 5 4","/d/xiaoyao/xiaodao1":"jh fam 5 1","/d/xiaoyao/xiaodao2":["jh fam 5 1","go west"],"/d/xiaoyao/xiaodao3":["jh fam 5 start","go north"],"/d/xiaoyao/xiaodao4":["jh fam 5 start","go east"],"/d/xiaoyao/xiaodao5":["jh fam 5 start","go south"],"/d/xiaoyao/xiuxis":["jh fam 5 1","go west","go west"],"/d/wudang/temp1":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go east"]};
  window.JH_NPC = {"百晓生":{"room":"/d/city/wumiao","steps":["jh fam 0 3"]},"茶博士":{"room":"/d/city/chaguan","steps":["jh fam 0 start","go west","go south"]},"程药发":{"room":"/d/city/ymzhengting","steps":["jh fam 0 6"]},"澄净":{"room":"/d/shaolin/luohan1","steps":["jh fam 2 1","go east"]},"厨娘":{"room":"/d/city/chufang","steps":["jh fam 0 9","go east"]},"道觉禅师":{"room":"/d/shaolin/twdian","steps":["jh fam 2 start","go north","go north","go northup"]},"店小二":{"room":"/d/city/zuixianlou","steps":["jh fam 0 9"]},"封不平":{"room":"/d/huashan/yadi","steps":["jh fam 3 start","go eastup","go southup","jump down"]},"干将":{"room":"/d/city/datiepu","steps":["jh fam 0 11"]},"高根明":{"room":"/d/huashan/zhenyue","steps":["jh fam 3 start"]},"谷虚道长":{"room":"/d/wudang/sanqingdian","steps":["jh fam 1 start","go north"]},"郭靖":{"room":"/d/xiangyang/guangchang","steps":["jh fam 7 start"]},"海公公":{"room":"/d/city/dongmen","steps":["jh fam 0 7","go south","go east"]},"洪七公":{"room":"/d/gaibang/gbxiaowu","steps":["jh fam 6 1","go east","go east","go up"]},"回收管理员":{"room":"/d/city/taskguild_2","steps":["jh fam 0 start","go northwest","go up"]},"慧合尊者":{"room":"/d/shaolin/banruo1","steps":["jh fam 2 1","go west"]},"婚庆主持":{"room":"/d/city/zuixianlou2","steps":["jh fam 0 9","go up"]},"简长老":{"room":"/d/gaibang/pomiao","steps":["jh fam 6 1","go up"]},"教头":{"room":"/d/city/wuguan","steps":["jh fam 0 12"]},"静心":{"room":"/d/emei/dadian","steps":["jh fam 4 start","go south"]},"老渔翁":{"room":"/d/city/out/dong/hebian1","steps":["jh fam 0 7","go south","go east","go east"]},"林振南":{"room":"/d/city/biaoju","steps":["jh fam 0 start","go west","go west","go south"]},"令狐冲":{"room":"/d/city/taskguild","steps":["jh fam 0 start","go northwest"]},"鲁有脚":{"room":"/d/gaibang/zlandao2","steps":["jh fam 6 1","go east","go east"]},"论剑使者":{"room":"/d/city/taskguild","steps":["jh fam 0 start","go northwest"]},"灭绝师太":{"room":"/d/emei/qingxiudong","steps":["jh fam 4 start","go west","go south","go west","go south"]},"平一指":{"room":"/d/city/yaopu","steps":["jh fam 0 7"]},"蒲元":{"room":"/d/city/garments","steps":["jh fam 0 10","go up"]},"钱眼开":{"room":"/d/city/qianzhuang","steps":["jh fam 0 4"]},"清乐比丘":{"room":"/d/shaolin/guangchang1","steps":["jh fam 2 start"]},"试炼塔守卫":{"room":"/d/city/taskguild_3","steps":["jh fam 0 start","go northwest","go up","go up"]},"书童":{"room":"/d/city/shufang3","steps":["jh fam 0 8","go up"]},"宋远桥":{"room":"/d/wudang/sanqingdian","steps":["jh fam 1 start","go north"]},"苏梦清":{"room":"/d/emei/miaomen","steps":["jh fam 4 start","go north"]},"苏星河":{"room":"/d/xiaoyao/qingcaop","steps":["jh fam 5 start"]},"唐楠":{"room":"/d/city/dangpu","steps":["jh fam 0 5"]},"铁匠":{"room":"/d/city/datiepu","steps":["jh fam 0 11"]},"逍遥子":{"room":"/d/xiaoyao/shishi5","steps":["jh fam 5 start","go down","go down"]},"玄难":{"room":"/d/shaolin/fzlou","steps":["jh fam 2 1","go north"]},"薛慕华":{"room":"/d/xiaoyao/muwu2","steps":["jh fam 5 start","go north","go north"]},"杨永福":{"room":"/d/city/zahuopu","steps":["jh fam 0 10"]},"药铺伙计":{"room":"/d/city/yaopuls","steps":["jh fam 0 7","go north"]},"岳不群":{"room":"/d/huashan/buwei1","steps":["jh fam 3 1","go north"]},"战争总管":{"room":"/d/city/taskguild_2","steps":["jh fam 0 start","go northwest","go up"]},"张无忌":{"room":"/d/city/taskguild","steps":["jh fam 0 start","go northwest"]},"赵铁笔":{"room":"/d/city/ymzhengting","steps":["jh fam 0 6"]},"周芷若":{"room":"/d/emei/maocaowu","steps":["jh fam 4 start","go west","go north","go north"]},"朱熹":{"room":"/d/city/shuyuan","steps":["jh fam 0 8"]},"宗师使者":{"room":"/d/city/taskguild","steps":["jh fam 0 start","go northwest"]},"左全":{"room":"/d/gaibang/undertre","steps":["jh fam 6 start","go down"]}};
  window.JH_ROUTES = {"/d/city/leitai":["jh fam 0 start","go up","go up"],"/d/city/beidajie1":["jh fam 0 start","go north"],"/d/city/beidajie2":["jh fam 0 start","go north","go north"],"/d/city/beimen":["jh fam 0 start","go north","go north","go north"],"/d/city/biaoju":["jh fam 0 16"],"/d/city/chaguan":["jh fam 0 start","go west","go south"],"/d/city/chufang":["jh fam 0 9","go east"],"/d/city/dangpu":["jh fam 0 5"],"/d/city/datiepu":["jh fam 0 11"],"/d/city/dayuan":["jh fam 0 start","go west","go west","go north"],"/d/city/dongdajie1":["jh fam 0 start","go east"],"/d/city/dongdajie2":["jh fam 0 start","go east","go east"],"/d/city/dongmen":["jh fam 0 start","go east","go east","go east"],"/d/city/dongting":["jh fam 0 start","go west","go north","go north","go east"],"/d/city/duchang":["jh fam 0 start","go south","go west"],"/d/city/garments":["jh fam 0 17"],"/d/city/guangchang":["jh fam 0 start"],"/d/city/kedian":["jh fam 0 start","go north","go east"],"/d/city/leitaigc":["jh fam 0 start","go up"],"/d/city/nandajie1":["jh fam 0 start","go south"],"/d/city/nandajie2":["jh fam 0 start","go south","go south"],"/d/city/nanmen":["jh fam 0 start","go south","go south","go south"],"/d/city/neizhai":["jh fam 0 start","go west","go north","go north","go north"],"/d/city/out/bei/gumu":["jh fam 0 start","go north","go north","go north","go north","go north","go west"],"/d/city/out/bei/nidi1":["jh fam 0 start","go north","go north","go north","go north","go east"],"/d/city/out/bei/zhaoZe1":["jh fam 0 start","go north","go north","go north","go north"],"/d/city/out/bei/zhaoZe2":["jh fam 0 start","go north","go north","go north","go north","go north"],"/d/city/out/bei/zhaoZe3":["jh fam 0 start","go north","go north","go north","go north","go north","go north"],"/d/city/out/dong/hebian1":["jh fam 0 15"],"/d/city/out/dong/hebian2":["jh fam 0 start","go east","go east","go east","go east","go east"],"/d/city/out/dong/hebian3":["jh fam 0 start","go east","go east","go east","go east","go east","go east"],"/d/city/out/dong/hezhongzhou":["jh fam 0 start","go east","go east","go east","go east","go southeast"],"/d/city/out/nan/caodi1":["jh fam 0 start","go south","go south","go south","go south","go east"],"/d/city/out/nan/shanZhai":["jh fam 0 start","go south","go south","go south","go south","go south","go south"],"/d/city/out/nan/yuanYe1":["jh fam 0 start","go south","go south","go south","go south"],"/d/city/out/nan/yuanYe2":["jh fam 0 start","go south","go south","go south","go south","go south"],"/d/city/out/nan/yuanYe3":["jh fam 0 start","go south","go south","go south","go south","go south","go west"],"/d/city/out/xi/shanding":["jh fam 0 start","go west","go west","go west","go west","go west","go west","go west"],"/d/city/out/xi/shangu1":["jh fam 0 start","go west","go west","go west","go west","go north"],"/d/city/out/xi/shangu2":["jh fam 0 start","go west","go west","go west","go west","go west","go west","go south"],"/d/city/out/xi/shanjiao":["jh fam 0 start","go west","go west","go west","go west"],"/d/city/out/xi/shanlu1":["jh fam 0 start","go west","go west","go west","go west","go west"],"/d/city/out/xi/shanlu2":["jh fam 0 start","go west","go west","go west","go west","go west","go west"],"/d/city/out/xi/shengu":["jh fam 0 start","go west","go west","go west","go west","go north","go north"],"/d/city/qianzhuang":["jh fam 0 4"],"/d/city/shufang1":["jh fam 0 start","go east","go north","go east"],"/d/city/shufang2":["jh fam 0 8","go west"],"/d/city/shufang3":["jh fam 0 8","go up"],"/d/city/shufang4":["jh fam 0 8","go down"],"/d/city/shuyuan":["jh fam 0 8"],"/d/city/taskguild":["jh fam 0 13"],"/d/city/taskguild_2":["jh fam 0 14"],"/d/city/taskguild_3":["jh fam 0 start","go northwest","go up","go up"],"/d/city/work":["jh fam 0 start","go east","go east","go east","go south"],"/d/city/work1":["jh fam 0 start","go west","go west","go west","go south"],"/d/city/work2":["jh fam 0 start","go north","go north","go north","go east"],"/d/city/work3":["jh fam 0 start","go south","go south","go south","go west"],"/d/city/work4":["jh fam 0 start","go east","go east","go east","go north"],"/d/city/wuguan":["jh fam 0 12"],"/d/city/wumiao":["jh fam 0 3"],"/d/city/xidajie1":["jh fam 0 start","go west"],"/d/city/xidajie2":["jh fam 0 start","go west","go west"],"/d/city/ximen":["jh fam 0 start","go west","go west","go west"],"/d/city/xiting":["jh fam 0 start","go west","go north","go north","go west"],"/d/city/yamen":["jh fam 0 start","go west","go north"],"/d/city/yanwu_chang":["jh fam 0 start","go north","go north","go north","go west"],"/d/city/yaopu":["jh fam 0 7"],"/d/city/yaopuls":["jh fam 0 7","go north"],"/d/city/ymzhengting":["jh fam 0 6"],"/d/city/zahuopu":["jh fam 0 10"],"/d/city/zhengting":["jh fam 0 start","go west","go west","go south","go south"],"/d/city/zhudi":["jh fam 0 2"],"/d/city/zuixianlou":["jh fam 0 9"],"/d/city/zuixianlou2":["jh fam 0 9","go up"],"/d/emei/chufang":["jh fam 4 start","go east","go east","go north"],"/d/emei/dadian":["jh fam 4 start","go south"],"/d/emei/duguangtai":["jh fam 4 start","go north","go east","go northup"],"/d/emei/guangchang":["jh fam 4 start"],"/d/emei/huazangan":["jh fam 4 start","go north","go east","go northup","go east"],"/d/emei/jinding":["jh fam 4 start","go north","go east"],"/d/emei/liangongfang":["jh fam 4 start","go west","go west"],"/d/emei/maocaowu":["jh fam 4 start","go west","go north","go north"],"/d/emei/miaomen":["jh fam 4 start","go north"],"/d/emei/qingxiudong":["jh fam 4 start","go west","go south","go west","go south"],"/d/emei/zoulang1":["jh fam 4 start","go east"],"/d/emei/zoulang2":["jh fam 4 start","go west"],"/d/emei/zoulang3":["jh fam 4 start","go east","go east"],"/d/emei/zoulang4":["jh fam 4 start","go west","go south"],"/d/emei/zoulang5":["jh fam 4 start","go west","go south","go west"],"/d/emei/zoulang6":["jh fam 4 start","go west","go north"],"/d/gaibang/gbxiaowu":["jh fam 6 1","go east","go east","go up"],"/d/gaibang/inhole":["jh fam 6 start"],"/d/gaibang/pomiao":["jh fam 6 1","go up"],"/d/gaibang/undergb":["jh fam 6 1"],"/d/gaibang/undertre":["jh fam 6 start","go down"],"/d/gaibang/xxandao1":["jh fam 6 1","go west","go west"],"/d/gaibang/xxandao2":["jh fam 6 1","go west"],"/d/gaibang/zlandao1":["jh fam 6 1","go east"],"/d/gaibang/zlandao2":["jh fam 6 1","go east","go east"],"/d/huashan/bingqifang":["jh fam 3 1","go east"],"/d/huashan/buwei1":["jh fam 3 1","go north"],"/d/huashan/buwei2":["jh fam 3 1","go north","go north"],"/d/huashan/canglong":["jh fam 3 start","go eastup"],"/d/huashan/houshan":["jh fam 3 5"],"/d/huashan/liangong1":["jh fam 3 1","go east","go east"],"/d/huashan/shanlu":["jh fam 3 1","go south","go south"],"/d/huashan/sheshen":["jh fam 3 start","go eastup","go southup"],"/d/huashan/siguoya":["jh fam 3 1","go south","go south","go southup","go southup"],"/d/huashan/square":["jh fam 3 1"],"/d/huashan/xiaodian":["jh fam 3 1","go west"],"/d/huashan/xiaojing":["jh fam 3 1","go south","go south","go southup"],"/d/huashan/yadi":["jh fam 3 start","go eastup","go southup","jump down"],"/d/huashan/yunu":["jh fam 3 1","go south"],"/d/huashan/yunuci":["jh fam 3 1","go south","go west"],"/d/huashan/zhenyue":["jh fam 3 start"],"/d/shaolin/bamboo1":["jh fam 2 1","go north","go north","go northup","go north","go northup","go north"],"/d/shaolin/bamboo2":["jh fam 2 1","go north","go north","go northup","go north","go northup","go north","go north"],"/d/shaolin/banruo1":["jh fam 2 1","go west"],"/d/shaolin/beilin1":["jh fam 2 start","go north","go north","go east"],"/d/shaolin/beilin2":["jh fam 2 start","go north","go north","go west"],"/d/shaolin/bydian":["jh fam 2 1","go north","go north","go northup","go north","go east"],"/d/shaolin/damodong":["jh fam 2 1","go north","go north","go northup","go north","go northup","go north","go north","go north"],"/d/shaolin/dmyuan":["jh fam 2 1","go north","go north","go northup"],"/d/shaolin/dxbdian":["jh fam 2 1","go south","go southwest","go east","go northup"],"/d/shaolin/dzdian":["jh fam 2 1","go north","go north","go northup","go north","go west"],"/d/shaolin/fzlou":["jh fam 2 1","go north"],"/d/shaolin/guangchang1":["jh fam 2 start"],"/d/shaolin/guangchang2":["jh fam 2 1","go south","go southwest","go east"],"/d/shaolin/guangchang5":["jh fam 2 1","go north","go north","go northup","go north"],"/d/shaolin/gulou":["jh fam 2 1","go south","go southwest"],"/d/shaolin/houdian":["jh fam 2 1","go south"],"/d/shaolin/luohan1":["jh fam 2 1","go east"],"/d/shaolin/qfdian":["jh fam 2 1","go north","go north","go northup","go north","go northup"],"/d/shaolin/smdian":["jh fam 2 start","go north"],"/d/shaolin/smdian1":["jh fam 2 start","go north","go east"],"/d/shaolin/smdian2":["jh fam 2 start","go north","go west"],"/d/shaolin/taijie":["jh fam 2 start","go north","go north"],"/d/shaolin/twdian":["jh fam 2 start","go north","go north","go northup"],"/d/shaolin/twdian1":["jh fam 2 start","go north","go north","go northup","go east"],"/d/shaolin/twdian2":["jh fam 2 start","go north","go north","go northup","go west"],"/d/shaolin/wuchang":["jh fam 2 1"],"/d/shaolin/wuchang3":["jh fam 2 1","go north","go north"],"/d/shaolin/zhonglou":["jh fam 2 1","go south","go southeast"],"/d/wudang/chaotian":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north"],"/d/wudang/guangchang":["jh fam 1 start"],"/d/wudang/hutou":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup"],"/d/wudang/liangongfang":["jh fam 1 start","go west","go west"],"/d/wudang/liantai":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north"],"/d/wudang/nanyan":["jh fam 1 1","go north","go west"],"/d/wudang/sanlao":["jh fam 1 1","go north","go west","go northup","go northup"],"/d/wudang/sanqingdian":["jh fam 1 start","go north"],"/d/wudang/santian":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north"],"/d/wudang/shesheng":["jh fam 1 1","go north","go east"],"/d/wudang/shijie7":["jh fam 1 start","go west"],"/d/wudang/taiziyan":["jh fam 1 1"],"/d/wudang/tyroadct":["jh fam 1 1","go north"],"/d/wudang/wulao":["jh fam 1 1","go north","go west","go northup","go northup","go northup"],"/d/wudang/wuyalin":["jh fam 1 1","go north","go west","go northup"],"/d/wudang/xiaolu1":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north"],"/d/wudang/xiaolu2":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north","go north"],"/d/wudang/xiaoyuan":["jh fam 1 3"],"/d/wudang/zijincheng":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north"],"/d/xiangyang/beidajie1":["jh fam 7 start","go north"],"/d/xiangyang/beidajie2":["jh fam 7 start","go north","go north"],"/d/xiangyang/beidajie3":["jh fam 7 start","go north","go north","go north"],"/d/xiangyang/beimen":["jh fam 7 start","go north","go north","go north","go north"],"/d/xiangyang/beimenwai":["jh fam 7 start","go north","go north","go north","go north","go north"],"/d/xiangyang/chengqiang1":["jh fam 7 start","go east","go east","go east","go east","go north"],"/d/xiangyang/chengqiang10":["jh fam 7 start","go north","go north","go north","go north","go west","go west","go west"],"/d/xiangyang/chengqiang11":["jh fam 7 start","go north","go north","go north","go north","go west","go west","go west","go west"],"/d/xiangyang/chengqiang12":["jh fam 7 start","go west","go west","go west","go west","go north","go north","go north"],"/d/xiangyang/chengqiang13":["jh fam 7 start","go west","go west","go west","go west","go north","go north"],"/d/xiangyang/chengqiang14":["jh fam 7 start","go west","go west","go west","go west","go north"],"/d/xiangyang/chengqiang15":["jh fam 7 start","go west","go west","go west","go west","go south"],"/d/xiangyang/chengqiang16":["jh fam 7 start","go west","go west","go west","go west","go south","go south"],"/d/xiangyang/chengqiang17":["jh fam 7 start","go west","go west","go west","go west","go south","go south","go south"],"/d/xiangyang/chengqiang18":["jh fam 7 start","go south","go south","go south","go south","go west","go west","go west","go west"],"/d/xiangyang/chengqiang19":["jh fam 7 start","go south","go south","go south","go south","go west","go west","go west"],"/d/xiangyang/chengqiang2":["jh fam 7 start","go east","go east","go east","go east","go north","go north"],"/d/xiangyang/chengqiang20":["jh fam 7 start","go south","go south","go south","go south","go west","go west"],"/d/xiangyang/chengqiang21":["jh fam 7 start","go south","go south","go south","go south","go west"],"/d/xiangyang/chengqiang22":["jh fam 7 start","go south","go south","go south","go south","go east"],"/d/xiangyang/chengqiang23":["jh fam 7 start","go south","go south","go south","go south","go east","go east"],"/d/xiangyang/chengqiang24":["jh fam 7 start","go south","go south","go south","go south","go east","go east","go east"],"/d/xiangyang/chengqiang25":["jh fam 7 start","go south","go south","go south","go south","go east","go east","go east","go east"],"/d/xiangyang/chengqiang26":["jh fam 7 start","go east","go east","go east","go east","go south","go south","go south"],"/d/xiangyang/chengqiang27":["jh fam 7 start","go east","go east","go east","go east","go south","go south"],"/d/xiangyang/chengqiang28":["jh fam 7 start","go east","go east","go east","go east","go south"],"/d/xiangyang/chengqiang3":["jh fam 7 start","go east","go east","go east","go east","go north","go north","go north"],"/d/xiangyang/chengqiang4":["jh fam 7 start","go north","go north","go north","go north","go east","go east","go east","go east"],"/d/xiangyang/chengqiang5":["jh fam 7 start","go north","go north","go north","go north","go east","go east","go east"],"/d/xiangyang/chengqiang6":["jh fam 7 start","go north","go north","go north","go north","go east","go east"],"/d/xiangyang/chengqiang7":["jh fam 7 start","go north","go north","go north","go north","go east"],"/d/xiangyang/chengqiang8":["jh fam 7 start","go north","go north","go north","go north","go west"],"/d/xiangyang/chengqiang9":["jh fam 7 start","go north","go north","go north","go north","go west","go west"],"/d/xiangyang/dongdajie1":["jh fam 7 start","go east"],"/d/xiangyang/dongdajie2":["jh fam 7 start","go east","go east"],"/d/xiangyang/dongdajie3":["jh fam 7 start","go east","go east","go east"],"/d/xiangyang/dongmen":["jh fam 7 start","go east","go east","go east","go east"],"/d/xiangyang/dongmenwai":["jh fam 7 start","go east","go east","go east","go east","go east"],"/d/xiangyang/guangchang":["jh fam 7 start"],"/d/xiangyang/nandajie1":["jh fam 7 start","go south"],"/d/xiangyang/nandajie2":["jh fam 7 start","go south","go south"],"/d/xiangyang/nandajie3":["jh fam 7 start","go south","go south","go south"],"/d/xiangyang/nanmen":["jh fam 7 start","go south","go south","go south","go south"],"/d/xiangyang/nanmenwai":["jh fam 7 start","go south","go south","go south","go south","go south"],"/d/xiangyang/xidajie1":["jh fam 7 start","go west"],"/d/xiangyang/xidajie2":["jh fam 7 start","go west","go west"],"/d/xiangyang/xidajie3":["jh fam 7 start","go west","go west","go west"],"/d/xiangyang/ximen":["jh fam 7 start","go west","go west","go west","go west"],"/d/xiangyang/ximenwai":["jh fam 7 start","go west","go west","go west","go west","go west"],"/d/xiaoyao/bingqif":["jh fam 5 1","go west","go north"],"/d/xiaoyao/liangong":["jh fam 5 start","go east","go north"],"/d/xiaoyao/mubanlu":["jh fam 5 start","go east","go south"],"/d/xiaoyao/muwu1":["jh fam 5 start","go south","go south"],"/d/xiaoyao/muwu2":["jh fam 5 start","go north","go north"],"/d/xiaoyao/muwu3":["jh fam 5 start","go east","go south","go south"],"/d/xiaoyao/qingcaop":["jh fam 5 start"],"/d/xiaoyao/shantang":["jh fam 5 1","go west","go south"],"/d/xiaoyao/shishi4":["jh fam 5 start","go down"],"/d/xiaoyao/shishi5":["jh fam 5 start","go down","go down"],"/d/xiaoyao/xiaodao1":["jh fam 5 1"],"/d/xiaoyao/xiaodao2":["jh fam 5 1","go west"],"/d/xiaoyao/xiaodao3":["jh fam 5 start","go north"],"/d/xiaoyao/xiaodao4":["jh fam 5 start","go east"],"/d/xiaoyao/xiaodao5":["jh fam 5 start","go south"],"/d/xiaoyao/xiuxis":["jh fam 5 1","go west","go west"],"/d/wudang/temp1":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go east"]};
  window.JH_ROUTES_ALT = {};
  window.JH_ROUTES_WALK = {"/d/city/beidajie1":["jh fam 0 start","go north"],"/d/city/beidajie2":["jh fam 0 start","go north","go north"],"/d/city/beimen":["jh fam 0 start","go north","go north","go north"],"/d/city/biaoju":["jh fam 0 start","go west","go west","go south"],"/d/city/chaguan":["jh fam 0 start","go west","go south"],"/d/city/chufang":["jh fam 0 start","go north","go north","go east","go east"],"/d/city/dangpu":["jh fam 0 start","go south","go east"],"/d/city/datiepu":["jh fam 0 start","go east","go east","go south"],"/d/city/dayuan":["jh fam 0 start","go west","go west","go north"],"/d/city/dongdajie1":["jh fam 0 start","go east"],"/d/city/dongdajie2":["jh fam 0 start","go east","go east"],"/d/city/dongmen":["jh fam 0 start","go east","go east","go east"],"/d/city/dongting":["jh fam 0 start","go west","go north","go north","go east"],"/d/city/duchang":["jh fam 0 start","go south","go west"],"/d/city/garments":["jh fam 0 start","go east","go south","go up"],"/d/city/guangchang":["jh fam 0 start"],"/d/city/kedian":["jh fam 0 start","go north","go east"],"/d/city/leitaigc":["jh fam 0 start","go up"],"/d/city/nandajie1":["jh fam 0 start","go south"],"/d/city/nandajie2":["jh fam 0 start","go south","go south"],"/d/city/nanmen":["jh fam 0 start","go south","go south","go south"],"/d/city/neizhai":["jh fam 0 start","go west","go north","go north","go north"],"/d/city/out/bei/gumu":["jh fam 0 start","go north","go north","go north","go north","go north","go west"],"/d/city/out/bei/nidi1":["jh fam 0 start","go north","go north","go north","go north","go east"],"/d/city/out/bei/zhaoZe1":["jh fam 0 start","go north","go north","go north","go north"],"/d/city/out/bei/zhaoZe2":["jh fam 0 start","go north","go north","go north","go north","go north"],"/d/city/out/bei/zhaoZe3":["jh fam 0 start","go north","go north","go north","go north","go north","go north"],"/d/city/out/dong/hebian1":["jh fam 0 start","go east","go east","go east","go east"],"/d/city/out/dong/hebian2":["jh fam 0 start","go east","go east","go east","go east","go east"],"/d/city/out/dong/hebian3":["jh fam 0 start","go east","go east","go east","go east","go east","go east"],"/d/city/out/dong/hezhongzhou":["jh fam 0 start","go east","go east","go east","go east","go southeast"],"/d/city/out/nan/caodi1":["jh fam 0 start","go south","go south","go south","go south","go east"],"/d/city/out/nan/shanZhai":["jh fam 0 start","go south","go south","go south","go south","go south","go south"],"/d/city/out/nan/yuanYe1":["jh fam 0 start","go south","go south","go south","go south"],"/d/city/out/nan/yuanYe2":["jh fam 0 start","go south","go south","go south","go south","go south"],"/d/city/out/nan/yuanYe3":["jh fam 0 start","go south","go south","go south","go south","go south","go west"],"/d/city/out/xi/shanding":["jh fam 0 start","go west","go west","go west","go west","go west","go west","go west"],"/d/city/out/xi/shangu1":["jh fam 0 start","go west","go west","go west","go west","go north"],"/d/city/out/xi/shangu2":["jh fam 0 start","go west","go west","go west","go west","go west","go west","go south"],"/d/city/out/xi/shanjiao":["jh fam 0 start","go west","go west","go west","go west"],"/d/city/out/xi/shanlu1":["jh fam 0 start","go west","go west","go west","go west","go west"],"/d/city/out/xi/shanlu2":["jh fam 0 start","go west","go west","go west","go west","go west","go west"],"/d/city/out/xi/shengu":["jh fam 0 start","go west","go west","go west","go west","go north","go north"],"/d/city/qianzhuang":["jh fam 0 start","go north","go west"],"/d/city/shufang1":["jh fam 0 start","go east","go north","go east"],"/d/city/shufang2":["jh fam 0 start","go east","go north","go west"],"/d/city/shufang3":["jh fam 0 start","go east","go north","go up"],"/d/city/shufang4":["jh fam 0 start","go east","go north","go down"],"/d/city/shuyuan":["jh fam 0 start","go east","go north"],"/d/city/taskguild":["jh fam 0 start","go northwest"],"/d/city/taskguild_2":["jh fam 0 start","go northwest","go up"],"/d/city/taskguild_3":["jh fam 0 start","go northwest","go up","go up"],"/d/city/work":["jh fam 0 start","go east","go east","go east","go south"],"/d/city/work1":["jh fam 0 start","go west","go west","go west","go south"],"/d/city/work2":["jh fam 0 start","go north","go north","go north","go east"],"/d/city/work3":["jh fam 0 start","go south","go south","go south","go west"],"/d/city/work4":["jh fam 0 start","go east","go east","go east","go north"],"/d/city/wuguan":["jh fam 0 start","go south","go south","go west"],"/d/city/wumiao":["jh fam 0 start","go north","go north","go west"],"/d/city/xidajie1":["jh fam 0 start","go west"],"/d/city/xidajie2":["jh fam 0 start","go west","go west"],"/d/city/ximen":["jh fam 0 start","go west","go west","go west"],"/d/city/xiting":["jh fam 0 start","go west","go north","go north","go west"],"/d/city/yamen":["jh fam 0 start","go west","go north"],"/d/city/yanwu_chang":["jh fam 0 start","go north","go north","go north","go west"],"/d/city/yaopu":["jh fam 0 start","go east","go east","go north"],"/d/city/yaopuls":["jh fam 0 start","go east","go east","go north","go north"],"/d/city/ymzhengting":["jh fam 0 start","go west","go north","go north"],"/d/city/zahuopu":["jh fam 0 start","go east","go south"],"/d/city/zhengting":["jh fam 0 start","go west","go west","go south","go south"],"/d/city/zhudi":["jh fam 0 start","go south","go south","go east"],"/d/city/zuixianlou":["jh fam 0 start","go north","go north","go east"],"/d/city/zuixianlou2":["jh fam 0 start","go north","go north","go east","go up"],"/d/emei/chufang":["jh fam 4 start","go east","go east","go north"],"/d/emei/dadian":["jh fam 4 start","go south"],"/d/emei/duguangtai":["jh fam 4 start","go north","go east","go northup"],"/d/emei/guangchang":["jh fam 4 start"],"/d/emei/huazangan":["jh fam 4 start","go north","go east","go northup","go east"],"/d/emei/jinding":["jh fam 4 start","go north","go east"],"/d/emei/liangongfang":["jh fam 4 start","go west","go west"],"/d/emei/maocaowu":["jh fam 4 start","go west","go north","go north"],"/d/emei/miaomen":["jh fam 4 start","go north"],"/d/emei/qingxiudong":["jh fam 4 start","go west","go south","go west","go south"],"/d/emei/zoulang1":["jh fam 4 start","go east"],"/d/emei/zoulang2":["jh fam 4 start","go west"],"/d/emei/zoulang3":["jh fam 4 start","go east","go east"],"/d/emei/zoulang4":["jh fam 4 start","go west","go south"],"/d/emei/zoulang5":["jh fam 4 start","go west","go south","go west"],"/d/emei/zoulang6":["jh fam 4 start","go west","go north"],"/d/gaibang/gbxiaowu":["jh fam 6 start","go down","go east","go east","go east","go east","go east","go up"],"/d/gaibang/inhole":["jh fam 6 start"],"/d/gaibang/pomiao":["jh fam 6 start","go down","go east","go east","go east","go up"],"/d/gaibang/undergb":["jh fam 6 start","go down","go east","go east","go east"],"/d/gaibang/undertre":["jh fam 6 start","go down"],"/d/gaibang/xxandao1":["jh fam 6 start","go down","go east"],"/d/gaibang/xxandao2":["jh fam 6 start","go down","go east","go east"],"/d/gaibang/zlandao1":["jh fam 6 start","go down","go east","go east","go east","go east"],"/d/gaibang/zlandao2":["jh fam 6 start","go down","go east","go east","go east","go east","go east"],"/d/huashan/bingqifang":["jh fam 3 start","go westup","go north","go east"],"/d/huashan/buwei1":["jh fam 3 start","go westup","go north","go north"],"/d/huashan/buwei2":["jh fam 3 start","go westup","go north","go north","go north"],"/d/huashan/canglong":["jh fam 3 start","go eastup"],"/d/huashan/houshan":["jh fam 3 start","go westup","go southup","go southup","go enter"],"/d/huashan/liangong1":["jh fam 3 start","go westup","go north","go east","go east"],"/d/huashan/shanlu":["jh fam 3 start","go westup","go south"],"/d/huashan/sheshen":["jh fam 3 start","go eastup","go southup"],"/d/huashan/siguoya":["jh fam 3 start","go westup","go southup","go southup"],"/d/huashan/square":["jh fam 3 start","go westup","go north"],"/d/huashan/xiaodian":["jh fam 3 start","go westup","go north","go west"],"/d/huashan/xiaojing":["jh fam 3 start","go westup","go southup"],"/d/huashan/yadi":["jh fam 3 start","go eastup","go southup","go down"],"/d/huashan/yunu":["jh fam 3 start","go westup"],"/d/huashan/yunuci":["jh fam 3 start","go westup","go west"],"/d/huashan/zhenyue":["jh fam 3 start"],"/d/shaolin/bamboo1":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north","go northup","go north"],"/d/shaolin/bamboo2":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north","go northup","go north","go north"],"/d/shaolin/banruo1":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go west"],"/d/shaolin/beilin1":["jh fam 2 start","go north","go north","go east"],"/d/shaolin/beilin2":["jh fam 2 start","go north","go north","go west"],"/d/shaolin/bydian":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north","go east"],"/d/shaolin/damodong":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north","go northup","go north","go north","go north"],"/d/shaolin/dmyuan":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup"],"/d/shaolin/dxbdian":["jh fam 2 start","go north","go north","go northup","go north","go northup"],"/d/shaolin/dzdian":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north","go west"],"/d/shaolin/fzlou":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north"],"/d/shaolin/guangchang1":["jh fam 2 start"],"/d/shaolin/guangchang2":["jh fam 2 start","go north","go north","go northup","go north"],"/d/shaolin/guangchang5":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north"],"/d/shaolin/gulou":["jh fam 2 start","go north","go north","go northup","go north","go west"],"/d/shaolin/houdian":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest"],"/d/shaolin/luohan1":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go east"],"/d/shaolin/qfdian":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north","go northup","go north","go northup"],"/d/shaolin/smdian":["jh fam 2 start","go north"],"/d/shaolin/smdian1":["jh fam 2 start","go north","go east"],"/d/shaolin/smdian2":["jh fam 2 start","go north","go west"],"/d/shaolin/taijie":["jh fam 2 start","go north","go north"],"/d/shaolin/twdian":["jh fam 2 start","go north","go north","go northup"],"/d/shaolin/twdian1":["jh fam 2 start","go north","go north","go northup","go east"],"/d/shaolin/twdian2":["jh fam 2 start","go north","go north","go northup","go west"],"/d/shaolin/wuchang":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north"],"/d/shaolin/wuchang3":["jh fam 2 start","go north","go north","go northup","go north","go east","go northwest","go north","go north","go north"],"/d/shaolin/zhonglou":["jh fam 2 start","go north","go north","go northup","go north","go east"],"/d/wudang/chaotian":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north"],"/d/wudang/guangchang":["jh fam 1 start"],"/d/wudang/hutou":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup"],"/d/wudang/liangongfang":["jh fam 1 start","go west","go west"],"/d/wudang/liantai":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north"],"/d/wudang/nanyan":["jh fam 1 start","go west","go northup","go north","go west"],"/d/wudang/sanlao":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup"],"/d/wudang/sanqingdian":["jh fam 1 start","go north"],"/d/wudang/santian":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north","go north"],"/d/wudang/shesheng":["jh fam 1 start","go west","go northup","go north","go east"],"/d/wudang/shijie7":["jh fam 1 start","go west"],"/d/wudang/taiziyan":["jh fam 1 start","go west","go northup"],"/d/wudang/tyroadct":["jh fam 1 start","go west","go northup","go north"],"/d/wudang/wulao":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup"],"/d/wudang/wuyalin":["jh fam 1 start","go west","go northup","go north","go west","go northup"],"/d/wudang/xiaolu1":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north"],"/d/wudang/xiaolu2":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north","go north"],"/d/wudang/xiaoyuan":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north","go north","go north","go north"],"/d/wudang/zijincheng":["jh fam 1 start","go west","go northup","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go north"],"/d/xiangyang/beidajie1":["jh fam 7 start","go north"],"/d/xiangyang/beidajie2":["jh fam 7 start","go north","go north"],"/d/xiangyang/beidajie3":["jh fam 7 start","go north","go north","go north"],"/d/xiangyang/beimen":["jh fam 7 start","go north","go north","go north","go north"],"/d/xiangyang/beimenwai":["jh fam 7 start","go north","go north","go north","go north","go north"],"/d/xiangyang/chengqiang1":["jh fam 7 start","go east","go east","go east","go east","go north"],"/d/xiangyang/chengqiang10":["jh fam 7 start","go north","go north","go north","go north","go west","go west","go west"],"/d/xiangyang/chengqiang11":["jh fam 7 start","go north","go north","go north","go north","go west","go west","go west","go west"],"/d/xiangyang/chengqiang12":["jh fam 7 start","go west","go west","go west","go west","go north","go north","go north"],"/d/xiangyang/chengqiang13":["jh fam 7 start","go west","go west","go west","go west","go north","go north"],"/d/xiangyang/chengqiang14":["jh fam 7 start","go west","go west","go west","go west","go north"],"/d/xiangyang/chengqiang15":["jh fam 7 start","go west","go west","go west","go west","go south"],"/d/xiangyang/chengqiang16":["jh fam 7 start","go west","go west","go west","go west","go south","go south"],"/d/xiangyang/chengqiang17":["jh fam 7 start","go west","go west","go west","go west","go south","go south","go south"],"/d/xiangyang/chengqiang18":["jh fam 7 start","go south","go south","go south","go south","go west","go west","go west","go west"],"/d/xiangyang/chengqiang19":["jh fam 7 start","go south","go south","go south","go south","go west","go west","go west"],"/d/xiangyang/chengqiang2":["jh fam 7 start","go east","go east","go east","go east","go north","go north"],"/d/xiangyang/chengqiang20":["jh fam 7 start","go south","go south","go south","go south","go west","go west"],"/d/xiangyang/chengqiang21":["jh fam 7 start","go south","go south","go south","go south","go west"],"/d/xiangyang/chengqiang22":["jh fam 7 start","go south","go south","go south","go south","go east"],"/d/xiangyang/chengqiang23":["jh fam 7 start","go south","go south","go south","go south","go east","go east"],"/d/xiangyang/chengqiang24":["jh fam 7 start","go south","go south","go south","go south","go east","go east","go east"],"/d/xiangyang/chengqiang25":["jh fam 7 start","go south","go south","go south","go south","go east","go east","go east","go east"],"/d/xiangyang/chengqiang26":["jh fam 7 start","go east","go east","go east","go east","go south","go south","go south"],"/d/xiangyang/chengqiang27":["jh fam 7 start","go east","go east","go east","go east","go south","go south"],"/d/xiangyang/chengqiang28":["jh fam 7 start","go east","go east","go east","go east","go south"],"/d/xiangyang/chengqiang3":["jh fam 7 start","go east","go east","go east","go east","go north","go north","go north"],"/d/xiangyang/chengqiang4":["jh fam 7 start","go north","go north","go north","go north","go east","go east","go east","go east"],"/d/xiangyang/chengqiang5":["jh fam 7 start","go north","go north","go north","go north","go east","go east","go east"],"/d/xiangyang/chengqiang6":["jh fam 7 start","go north","go north","go north","go north","go east","go east"],"/d/xiangyang/chengqiang7":["jh fam 7 start","go north","go north","go north","go north","go east"],"/d/xiangyang/chengqiang8":["jh fam 7 start","go north","go north","go north","go north","go west"],"/d/xiangyang/chengqiang9":["jh fam 7 start","go north","go north","go north","go north","go west","go west"],"/d/xiangyang/dongdajie1":["jh fam 7 start","go east"],"/d/xiangyang/dongdajie2":["jh fam 7 start","go east","go east"],"/d/xiangyang/dongdajie3":["jh fam 7 start","go east","go east","go east"],"/d/xiangyang/dongmen":["jh fam 7 start","go east","go east","go east","go east"],"/d/xiangyang/dongmenwai":["jh fam 7 start","go east","go east","go east","go east","go east"],"/d/xiangyang/guangchang":["jh fam 7 start"],"/d/xiangyang/nandajie1":["jh fam 7 start","go south"],"/d/xiangyang/nandajie2":["jh fam 7 start","go south","go south"],"/d/xiangyang/nandajie3":["jh fam 7 start","go south","go south","go south"],"/d/xiangyang/nanmen":["jh fam 7 start","go south","go south","go south","go south"],"/d/xiangyang/nanmenwai":["jh fam 7 start","go south","go south","go south","go south","go south"],"/d/xiangyang/xidajie1":["jh fam 7 start","go west"],"/d/xiangyang/xidajie2":["jh fam 7 start","go west","go west"],"/d/xiangyang/xidajie3":["jh fam 7 start","go west","go west","go west"],"/d/xiangyang/ximen":["jh fam 7 start","go west","go west","go west","go west"],"/d/xiangyang/ximenwai":["jh fam 7 start","go west","go west","go west","go west","go west"],"/d/xiaoyao/bingqif":["jh fam 5 start","go west","go west","go north"],"/d/xiaoyao/liangong":["jh fam 5 start","go east","go north"],"/d/xiaoyao/mubanlu":["jh fam 5 start","go east","go south"],"/d/xiaoyao/muwu1":["jh fam 5 start","go south","go south"],"/d/xiaoyao/muwu2":["jh fam 5 start","go north","go north"],"/d/xiaoyao/muwu3":["jh fam 5 start","go east","go south","go south"],"/d/xiaoyao/qingcaop":["jh fam 5 start"],"/d/xiaoyao/shantang":["jh fam 5 start","go west","go west","go south"],"/d/xiaoyao/shishi4":["jh fam 5 start","go down"],"/d/xiaoyao/shishi5":["jh fam 5 start","go down","go down"],"/d/xiaoyao/xiaodao1":["jh fam 5 start","go west"],"/d/xiaoyao/xiaodao2":["jh fam 5 start","go west","go west"],"/d/xiaoyao/xiaodao3":["jh fam 5 start","go north"],"/d/xiaoyao/xiaodao4":["jh fam 5 start","go east"],"/d/xiaoyao/xiaodao5":["jh fam 5 start","go south"],"/d/xiaoyao/xiuxis":["jh fam 5 start","go west","go west","go west"],"/d/wudang/temp1":["jh fam 1 1","go north","go west","go northup","go northup","go northup","go northup","go north","go north","go north","go east"]};
  window.JH_VER = '1.7.1';
  window.JH_FONT_B64 = {};

// 页内客户端适配器：把游戏页的 GameClient/SendCommand 包装成 MudClient 接口
(function () {
  const W = window.MUD.world;
  const ROOMS = W.ROOMS, parsePlace = W.parsePlace, bfsPath = W.bfsPath, SPECIAL_MOVES = W.SPECIAL_MOVES;
  const TP = window.JH_TP || {};
  const NPC = window.JH_NPC || {};
  const ROUTES = window.JH_ROUTES || {};
  const ROUTES_ALT = window.JH_ROUTES_ALT || {};
  const ROUTES_WALK = window.JH_ROUTES_WALK || {};
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const clean = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const REV = {
    north: 'south', south: 'north', east: 'west', west: 'east', up: 'down', down: 'up',
    northeast: 'southwest', southwest: 'northeast', northwest: 'southeast', southeast: 'northwest',
    northup: 'southdown', southdown: 'northup', southup: 'northdown', northdown: 'southup',
    eastup: 'westdown', westdown: 'eastup', eastdown: 'westup', westup: 'eastdown',
  };
  const areaOf = p => String(p || '').split('/').slice(0, 3).join('/');
  const FAMILIES = {
    '/d/city': 0, '/d/wudang': 1, '/d/shaolin': 2, '/d/huashan': 3,
    '/d/emei': 4, '/d/xiaoyao': 5, '/d/gaibang': 6, '/d/xiangyang': 7,
  };

  // ---------- 协议采集 ----------
  const cap = { room: null, cmds: null, exits: null, items: [], dialogs: [], msgs: [], fight: null, at: 0, types: {}, raw: '' };
  function resetCap() {
    cap.room = null; cap.cmds = null; cap.exits = null;
    cap.items = []; cap.dialogs = []; cap.msgs = []; cap.fight = null; cap.at = 0; cap.types = {}; cap.raw = '';
  }
  let clientRef = null;
  function onData(obj) {
    if (!obj || !obj.type) return;
    cap.at = Date.now();
    cap.types[obj.type] = (cap.types[obj.type] || 0) + 1;
    switch (obj.type) {
      case 'room':
        cap.room = { path: obj.path, name: obj.name };
        cap.cmds = (obj.commands || []).map(c => ({ cmd: c.cmd, name: clean(c.name) }));
        break;
      case 'exits':
        cap.exits = obj.items || null;
        break;
      case 'items':
        if (Array.isArray(obj.items)) cap.items = cap.items.concat(obj.items);
        break;
      case 'dialog':
        cap.dialogs.push(obj);
        break;
      case 'msg':
        cap.msgs.push(obj);
        break;
      case 'fight':
        cap.fight = obj.is_fight ? 1 : 0;
        if (clientRef) clientRef._setFight(!!obj.is_fight);
        break;
    }
  }
  function hook() {
    const gc = window.GameClient;
    if (!gc || gc.__jhHooked) return false;
    const orig = gc.OnData.bind(gc);
    gc.OnData = function (o) {
      try { onData(o); } catch (e) { }
      return orig(o);
    };
    if (typeof gc.Process === 'function') {
      const origP = gc.Process.bind(gc);
      gc.Process = function (raw) {
        try { cap.raw += String(raw || ''); cap.at = Date.now(); } catch (e) { }
        return origP(raw);
      };
    }
    gc.__jhHooked = true;
    return true;
  }
  let hooked = hook();

  function buildResult() {
    // 优先用协议对象；拿不到就用原始文本再解析一遍（兼容只走文本通道的客户端）
    let parsed = null;
    if (cap.raw) {
      try { parsed = window.MUD.protocol.parseChunk(cap.raw); } catch (e) { }
    }
    const npcs = cap.items.length
      ? cap.items.filter(x => x && x.p == 0 && !/^\/clone\/user\//.test(x.id || ''))
        .map(x => ({ id: x.id, name: clean(x.name) }))
      : (parsed ? parsed.npcs : []);
    const cmds = [];
    if (cap.cmds) cmds.push(...cap.cmds);
    for (const d of cap.dialogs) for (const c of (d.cmdlist || [])) cmds.push({ cmd: c.cmd, name: clean(c.name) });
    if (parsed && parsed.cmds) {
      for (const c of parsed.cmds) if (!cmds.some(x => x.cmd === c.cmd)) cmds.push(c);
    }
    const txt = cap.dialogs.map(d => clean(d.text)).join(' ') + ' ' +
      cap.msgs.map(m => clean(m.content || m.text || '')).join(' ') +
      ' ' + (parsed ? parsed.plain : '');
    return {
      room: cap.room || (parsed && parsed.room) || null,
      npcs, cmds,
      plain: clean(txt), raw: txt, exits: cap.exits, fight: cap.fight,
    };
  }

  // ---------- 客户端 ----------
  class PageClient {
    constructor(opts) {
      this.stopped = false;
      this.inFight = false;
      this.onLog = (opts && opts.onLog) || (() => { });
      this.current = null;
    }
    log(s) { this.onLog(s); }
    _setFight(v) {
      if (this.inFight === v) return;
      this.inFight = v;
      if (this.onFight) this.onFight(v);
    }
    async send(cmd, opts = {}) {
      const quiet = opts.quiet || 600, max = opts.max || 4000;
      resetCap();
      const t0 = Date.now();
      try { window.SendCommand(cmd); } catch (e) { this.log('发送失败：' + e.message); }
      while (Date.now() - t0 < max) {
        await sleep(90);
        if (cap.at) { if (Date.now() - cap.at >= quiet) break; }
        else if (Date.now() - t0 >= quiet) break;
      }
      const res = buildResult();
      if (res.room) this.current = res.room;
      return res;
    }
    async look() {
      for (let i = 0; i < 3; i++) {
        const r = await this.send('look', { quiet: 700, max: 4000 });
        if (r.room) return r;
        this.log(`  look 未拿到房间（types=${JSON.stringify(cap.types)} raw=${cap.raw.length}）`);
        await sleep(300);
      }
      return { room: null, npcs: [], cmds: [], plain: '' };
    }
    async stopState() { return this.send('stopstate', { quiet: 400, max: 2000 }); }
    async wake() { try { return await this.send('stopstate', { quiet: 260, max: 1500 }); } catch (e) { return null; } }

    // ---- 导航：只查固定路由表（游戏内置脚本路径 + 真机验证补充）----
    _reached(room, target) {
      if (!room) return false;
      if (room.path === target) return true;
      // 地图补录房间的 path 若与游戏实际 path 不同，按房间短名确认到达；
      // 必须限制在同一区域（如 /d/wudang）内，避免「住宅-大院」被误判成「扬州城-大院」。
      const want = ROOMS[target] && ROOMS[target].name;
      if (!want || !room.name) return false;
      const short = n => String(n || '').includes('-') ? String(n).split('-').slice(1).join('-') : String(n || '');
      const area = p => String(p || '').split('/').slice(0, 3).join('/');
      return room.name === want || (short(room.name) === short(want) && area(room.path) === area(target));
    }
    async runRoute(steps, target) {
      // 有直达传送就优先传送：比走路快得多，也少踩多段位移走错。
      // 传送表 JH_TP 原先只绑了变量从没调用，逍遥派地下石室其实一条 jh fam 5 4 就到。
      const tp = TP[target];
      if (tp) {
        const tpSteps = Array.isArray(tp) ? tp : [tp];
        this.log('  传送 ' + tpSteps.join(' → '));
        if (tpSteps[0] !== 'stopstate') await this.wake();
        let tr = null;
        for (const s of tpSteps) {
          if (this.stopped) { this.log('已停止'); return null; }
          tr = await this.send(s, { quiet: 750, max: 7000 });
        }
        if (tr && this._reached(tr.room, target)) return tr;
        const tlk = await this.look();
        if (tlk.room && this._reached(tlk.room, target)) return tlk;
        this.log('  传送没到位（现在 ' + ((tlk.room && tlk.room.path) || '?') + '），改走路线');
      }
      this.log('  路线 ' + steps.join(' → '));
      if (steps[0] !== 'stopstate') await this.wake();
      for (let attempt = 0; attempt < 2; attempt++) {
        let r = null;
        for (const s of steps) {
          if (this.stopped) { this.log('  已停止'); return null; }
          r = await this.send(s, { quiet: s.startsWith('go ') ? 380 : 750, max: 7000 });
        }
        if (r && this._reached(r.room, target)) return r;
        const lk = await this.look();
        if (lk.room && this._reached(lk.room, target)) return lk;
        if (attempt === 0) {
          this.log('  路线落点不符（现在 ' + ((lk.room && lk.room.path) || '?') + '），重走一次');
          await sleep(500);
        }
      }
      return null;
    }

    async gotoNpc(name) {
      const plans = [];
      const np = NPC[name];
      if (np && np.steps) plans.push({ room: np.room, steps: np.steps });
      const findNpc = (window.MUD.world && window.MUD.world.findNpc) || (() => []);
      for (const p of findNpc(name)) {
        if (plans.some(x => x.room === p)) continue;
        const steps = ROUTES[p];
        if (steps) plans.push({ room: p, steps });
      }
      if (!plans.length) return null;
      const tail = v => String(v || '').replace(/^Npc\s+/, '').trim().split(/\s+/).pop();
      let lastReached = null;
      for (const pl of plans) {
        this.log(`  按 NPC「${name}」前往 ${pl.room}`);
        const r = await this.runRoute(pl.steps, pl.room);
        if (!r) continue;
        const lk = (r.npcs && r.npcs.length) ? r : await this.look();
        const hit = (lk.npcs || []).some(n => {
          const full = String(n.name || '').replace(/^Npc\s+/, '').trim();
          return full.includes(name) || tail(full) === name;
        });
        if (hit) return lk;
        lastReached = lk;
        this.log(`  ${pl.room} 没看到「${name}」（可能已游走），换下一个位置`);
      }
      return lastReached;
    }

    async goto(targetText) {
      if (this.stopped) return null;
      // NPC 名优先：避免「西门图翁」被地名「西门」截胡
      const npcKey = String(targetText || '').trim();
      const idx = (window.MUD.world && window.MUD.world.NPC_INDEX) || {};
      if (idx[npcKey] || NPC[npcKey]) {
        const nr = await this.gotoNpc(npcKey);
        if (nr) return nr;
      }
      const cands = parsePlace(targetText);
      this.log(`  目标「${targetText}」→ ${cands.slice(0, 3).join(' , ') || '(未解析)'}`);
      if (!cands.length) return await this.gotoNpc(targetText);

      for (const p of cands.slice(0, 4)) {
        if (this.stopped) return null;
        const plans = [];
        const main = ROUTES[p];
        if (main && main.length) plans.push(main);
        for (const alt of (ROUTES_ALT[p] || [])) {
          if (alt && alt.length) plans.push(alt);
        }
        const walk = ROUTES_WALK[p];
        if (walk && walk.length && !plans.some(x => x.join('|') === walk.join('|'))) plans.push(walk);
        if (!plans.length) continue;
        for (let k = 0; k < plans.length; k++) {
          if (k > 0) this.log('  换第 ' + (k + 1) + ' 条路线试');
          const r = await this.runRoute(plans[k], p);
          if (r) return r;
        }
      }

      const np = await this.gotoNpc(targetText);
      if (np) return np;
      if (this.stopped) return null;   // 停止导致的失败，不当作「没路线」报错

      this.log('  ✗ 没有可用路线：' + targetText + '（路由表里没有这个房间）');
      return null;
    }

    close() { this.stopped = true; }
  }

  window.MUD.pageClient = {
    PageClient,
    get hooked() { return hooked; },
    hook() { hooked = hook() || hooked; return hooked; },
  };

})();


(function () {
// 悬赏任务执行器
const { parsePlace } = window.MUD.world;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const parseStars = s => (s.match(/★/g) || []).length;

/** 解析榜单：1. ★★★ 门派叛影 【接取】 */
function parseBoard(plain) {
  const board = [];
  const re = /(\d)\.\s(★+)\s*([^\s【]+)\s*【(接取|进行中)】/g;
  let m;
  while ((m = re.exec(plain))) board.push({ idx: +m[1], stars: m[2].length, name: m[3], state: m[4] });
  const cnt = (plain.match(/今日已接悬赏次数：(\d)\/3/) || [])[1];
  const rf = (plain.match(/今日刷新：(\d+)\/10/) || [])[1];
  return { board, used: cnt !== undefined ? +cnt : null, refreshed: rf ? +rf : 0 };
}

/** 解析「下一步」 */
function parseNext(plain) {
  // 任务完成时服务器的话术有好几种，不能只认「可提交」
  if (/可提交|线索已经齐备|线索已齐备|请打开个人悬赏提交|任务已完成|请提交任务/.test(plain)) return { act: 'finish' };
  const m = plain.match(/下一步：自行前往(.+?)[，。]/);
  if (!m) return null;
  const step = { act: null, place: m[1] };
  const tail = plain.slice(Math.max(0, plain.indexOf('下一步：')));

  // 动作判断：房间按钮 / 击败 / 找 NPC 对话
  if (/点击房间按钮/.test(tail)) {
    step.act = 'room';
    step.button = (tail.match(/点击房间按钮(.+?)。/) || [])[1] || '';
  } else if (/击败/.test(tail)) {
    step.act = 'kill';
    step.npc = (tail.match(/击败(.+?)。/) || [])[1] || '';
  } else {
    // 「寻找X，点击Y」「找到X，点击Y」「与X对话」「向X打听」等
    const npcM = tail.match(/(?:寻找|找到|与|向|询问|拜访)([^，。]{2,10})[，,]/)
      || tail.match(/(?:与|向)([^，。]{2,10})(?:对话|打听|询问|交谈)/);
    if (npcM) {
      step.act = 'talk';
      step.npc = npcM[1];
      step.button = (tail.match(/点击(.+?)。/) || [])[1] || '';
    } else {
      step.act = 'unknown';
    }
  }

  const tm = plain.match(/剩余：(\d+)分(\d+)秒/) || plain.match(/剩余：(\d+)分/);
  step.minLeft = tm ? +tm[1] : 99;
  step.secLeft = tm && tm[2] !== undefined ? (+tm[1] * 60 + +tm[2]) : step.minLeft * 60;
  return step;
}

/** 判断当前房间能否执行这一步 */
// 任务文本里的 NPC 名和实际 NPC 名可能不一致（游戏改过名），这里做别名映射
const NPC_ALIAS = {
  '澄观': '澄净',
};

// 悬赏目标只认三类 id，其余一律不认（传进 task xuanshang talk/kill 会被服务器报错）：
//   1) 世界常驻 NPC   /d/<区域>/npc/<name>#<实例>     例：/d/city/npc/yaopuhuoji#4616525
//   2) 门派 NPC       /kungfu/class/<门派>/<name>#<实例>
//   3) 悬赏任务目标   /quest/xuanshang/npc/xuanshang_npc#<实例>（提交/对话都由它承载）
// 明确排除：/quest/family/（门派战历代掌门，会与静态掌门同名）、/quest/boss/（游走 boss）、
// /quest/daily/（信使）、/quest/xuanshang/obj/（悬赏榜是面板物件，不是对话对象）、/clone/（玩家与分身）。
const TARGET_ID_OK = id => {
  const s = String(id || '');
  if (!s) return false;
  if (s.startsWith('/kungfu/class/')) return true;
  if (s.startsWith('/quest/xuanshang/npc/xuanshang_npc')) return true;
  // 悬赏任务里有不少要对话的对象挂在 /clone/npc/ 下：干将(打铁铺)、朱半仙、各派信使。
  // 之前把整个 /clone/ 排除，导致「前往打铁铺，找到干将，点击查问失火案」这类步骤
  // 永远找不到可对话对象 → 任务原地打转直到超时（11-28 实测 907 秒 0 单）。
  // 只排除 /clone/user/（玩家与分身），/clone/npc/ 是正经 NPC。
  if (s.startsWith('/clone/npc/')) return true;
  if (s.startsWith('/clone/')) return false;
  if (s.startsWith('/d/') && s.indexOf('/npc/') >= 0) return true;
  return false;
};

function atGoalCheck(res, step) {
  const questNpc = res.npcs.find(n => n.id.startsWith('/quest/xuanshang/npc/'));
  const roomBtns = res.cmds.filter(c => /^task xuanshang room \d+$/.test(c.cmd));
  // 排除玩家自己和其他玩家，只留 NPC
  const npcs = res.npcs.filter(n =>
    TARGET_ID_OK(n.id) && !n.name.includes('普通百姓'));
  // 当前是否已经在任务要求的地点：不在的话不能用「房间里有任务 NPC」这条捷径，
  // 否则会站在上一个房间对着旧 NPC 一直 talk（实测踩过：厨房的厨娘）。
  const cands = step.place ? parsePlace(step.place) : [];
  // 地名解析不出来时不能当成「已到位」：那会站在错误房间对着同名 NPC 乱点。
  // 只有任务本身没写地点（step.place 为空）才放行。
  const atPlace = !step.place || !res.room ||
    cands.some(p => res.room.path === p || res.room.path.startsWith(p) || p.startsWith(res.room.path));
  // 不在任务要求的地点，一律不认（否则会站在上个房间对着旧 NPC 空转），
  // 返回 null 让外层去 goto 到正确地点。
  if (!atPlace) return null;
  if (step.act === 'room' && roomBtns.length && atPlace) {
    const pick = step.button && roomBtns.find(b => b.name.includes(step.button.replace(/<[^>]*>/g, '')));
    return { type: 'room', cmd: pick ? pick.cmd : roomBtns[0].cmd };
  }
  if (step.act === 'talk' && questNpc && atPlace) return { type: 'talk', id: questNpc.id };
  if (step.act === 'kill' && questNpc && atPlace) return { type: 'kill', id: questNpc.id };
  if (step.act === 'talk') {
    const tgt = (step.npc || '').replace(/<[^>]*>/g, '');
    const alias = NPC_ALIAS[tgt] || tgt;
    const hit = npcs.find(n => n.name.includes(alias) || alias.includes(n.name.split(' ').pop()));
    if (hit) return { type: 'talk', id: hit.id };
    // 任务描述可能有错别字（如「澄观」实际叫「澄净」）：
    // 按首字匹配，房间里唯一命中就用它
    if (tgt.length >= 2) {
      const sameFirst = npcs.filter(n => {
        const last = n.name.split(' ').pop();
        return last && last[0] === tgt[0];
      });
      if (sameFirst.length === 1) return { type: 'talk', id: sameFirst[0].id };
    }
    // 名字完全对不上但房间里只有一个 NPC：大概率就是它（改过名的场景）
    // 但门派战期间门派地图会刷满家族实例，过滤完常只剩「一个」无关 NPC（多半是掌门/守卫），
    // 这时宁可空手交给上层重试，也不能乱点，所以要求至少共用一个字。
    if (npcs.length === 1) {
      const lastOne = npcs[0].name.split(' ').pop() || '';
      if ([...new Set(tgt)].some(ch => lastOne.includes(ch))) {
        return { type: 'talk', id: npcs[0].id };
      }
    }
  }
  if (step.act === 'kill') {
    const tgt = (step.npc || '').replace(/<[^>]*>/g, '');
    const alias = NPC_ALIAS[tgt] || tgt;
    const hit = npcs.find(n => n.name.includes(alias) || alias.includes(n.name.split(' ').pop()));
    if (hit) return { type: 'kill', id: hit.id };
  }
  return null;
}

async function doKill(client, id, name, maxMs = 45000) {
  if (client.wake) await client.wake();
  await client.send('kill ' + id, { quiet: 500, max: 3000 });
  const start = Date.now();
  let sawFight = false;
  let resend = 0;

  while (Date.now() - start < maxMs) {
    await sleep(2000);
    if (client.stopped) { client.log('  已停止'); return true; }
    // 每 12 秒还没进展就重发一次击杀指令（第一次可能被服务器丢掉）
    if (resend < 3 && Date.now() - start > (resend + 1) * 12000) {
      resend++;
      client.log('  击杀没反应，重发第 ' + resend + ' 次');
      if (client.wake) await client.wake();
      await client.send('kill ' + id, { quiet: 400, max: 2500 });
    }
    if (client.inFight) sawFight = true;

    // 权威判据：任务面板。打完这一步面板一定会变（换下一步 / 可提交）
    const st = await client.send('task xuanshang', { quiet: 700, max: 3500 });
    const p = (st.plain || '').replace(/\s+/g, ' ').trim();

    if (/可提交|线索已经齐备|线索已齐备|请打开个人悬赏提交|任务已完成/.test(p)) {
      client.log('  战斗结束（任务已完成）');
      return true;
    }
    const step = parseNext(p);
    if (!step) {
      client.log('  战斗结束（面板没有下一步）');
      return true;
    }
    if (step.act !== 'kill') {
      client.log('  战斗结束（下一步变成 ' + step.act + '）');
      return true;
    }
    if (name && step.npc && !step.npc.includes(name) && !name.includes(step.npc)) {
      client.log('  战斗结束（目标变成 ' + step.npc + '）');
      return true;
    }

    // 辅助判据：战斗播报 / 战斗状态
    const r = await client.send('look', { quiet: 400, max: 1800 });
    const lp = r.plain || '';
    if (/你击败了|对方已经倒下|尸体/.test(lp)) { client.log('  战斗胜利'); return true; }
    if (/你死了|你战败/.test(lp)) { client.log('  战斗失败'); return false; }
    if (sawFight && client.inFight === false) { client.log('  战斗结束'); return true; }
  }

  // 超时不代表失败：可能只是没识别到，交给外层重新读面板继续推进
  client.log('  战斗超时，按面板继续推进');
  return true;
}

/** 从面板的按钮里找「提交悬赏」的命令 */
function pickSubmit(res) {
  const cmds = (res && res.cmds) || [];
  const byCmd = cmds.find(c => /^task\s+xuanshang\s+(finish|submit|tijiao|commit)/i.test(c.cmd || ''));
  if (byCmd) return byCmd.cmd;
  const byName = cmds.find(c => /提交|交任务|完成悬赏/.test(c.name || ''));
  if (byName) return byName.cmd;
  if (/可提交|线索已经齐备|线索已齐备|请打开个人悬赏提交|任务已完成|请提交任务/.test((res && res.plain) || '')) return 'task xuanshang finish';
  return null;
}

/** 卡住时的恢复阶梯：一级一级加码，永不弃单 */
const RECOVER = [
  { name: '重读面板+look', run: async client => {
      await client.send('task xuanshang', { quiet: 600, max: 3000 });
      await client.look();
  } },
  { name: '走遍全部候选房间', run: async (client, step) => {
      for (const p of parsePlace(step.place || '')) {
        if (client.stopped) return;
        await client.goto(p);
      }
  } },
  { name: '按 NPC 名导航', run: async (client, step) => {
      if (step.npc && client.gotoNpc) await client.gotoNpc(step.npc);
  } },
  { name: '回任务阁重读', run: async client => {
      await client.goto('任务阁顶层');
      await client.send('task xuanshang', { quiet: 600, max: 3000 });
  } },
];

/** 执行一级恢复；级别越界就停在最高级循环 */
async function recover(client, step, level) {
  const i = Math.min(Math.max(level, 0), RECOVER.length - 1);
  client.log(`  \u21bb 恢复 L${i}：${RECOVER[i].name}（不弃单）`);
  try { await RECOVER[i].run(client, step || {}); }
  catch (e) { client.log('  恢复出错：' + (e && e.message)); }
  await sleep(600);
}

/** 执行当前任务直到提交或超时 */
async function runTask(client, deadlineMs) {
  let stuck = 0;
  let lastKey = '', sameCount = 0;
  let level = 0;        // 恢复阶梯层级（只升不弃）
  let parseFails = 0;   // 面板解析失败次数（同样只用来升级）
  while (Date.now() < deadlineMs) {
    if (client.stopped) { client.log('已停止'); return false; }
    const st = await client.send('task xuanshang', { quiet: 750, max: 4000 });

    // 提交命令：可提交时服务器会给「提交」按钮，命令不一定叫 finish，按按钮来更可靠
    const submitCmd = pickSubmit(st);

    let step = parseNext(st.plain);
    if (!step && submitCmd) {
      client.log('  面板没写下一步，但有提交按钮，直接提交');
      step = { act: 'finish' };
    }
    if (!step) {
      parseFails++;
      client.log(`  无法解析下一步（第 ${parseFails} 次，不弃单）：` + st.plain.replace(/\s+/g, ' ').slice(0, 160));
      await recover(client, { act: 'unknown', place: '' }, parseFails - 1);
      await sleep(1000);
      continue;
    }

    // 底线：不弃单。同一步反复无进展就升级恢复策略，一直推到任务自己到期。
    const key = step.act + '|' + step.place + '|' + (step.npc || step.button || '');
    if (key === lastKey) {
      sameCount++;
      if (sameCount >= (step.act === 'finish' ? 4 : 6)) {
        client.log(`  ⚠ 同一步第 ${sameCount} 次无进展：${step.place || step.act}`);
        await recover(client, step, level);
        level = Math.min(level + 1, RECOVER.length - 1);
        sameCount = 0;
      }
    } else { lastKey = key; sameCount = 0; level = 0; }

    if (step.act === 'finish') {
      // 提交指令：面板按钮优先，再依次试常见写法；每次把服务器原话打进日志，方便排查
      const cmds = [];
      if (submitCmd) cmds.push(submitCmd);
      for (const c of ['task xuanshang finish', 'task xuanshang submit']) {
        if (!cmds.includes(c)) cmds.push(c);
      }

      let lastPanel = '';
      for (let round = 0; round < 2; round++) {
        for (const cmd of cmds) {
          const fin = await client.send(cmd, { quiet: 800, max: 4000 });
          const p = (fin.plain || '').replace(/\s+/g, ' ').trim();
          if (/你完成了/.test(p)) {
            client.log('  ✓ ' + (p.match(/你完成了[^,，。]*/) || [''])[0]);
            return true;
          }
          if (p) client.log(`  提交「${cmd}」→ ${p.slice(0, 60)}`);

          // 服务器弹确认框就点掉
          const btn = (fin.cmds || []).find(c => /确定|确认|提交/.test(c.name || ''));
          if (btn) await client.send(btn.cmd, { quiet: 700, max: 3500 });
          await sleep(400);

          // 重读面板：已经不在进行中/可提交，且没有下一步，就算提交成功
          const chk = await client.send('task xuanshang', { quiet: 750, max: 4000 });
          lastPanel = (chk.plain || '').replace(/\s+/g, ' ').trim();
          if (!/状态：\s*(进行中|可提交)/.test(lastPanel) &&
              !/线索已经齐备|请打开个人悬赏提交|下一步：/.test(lastPanel)) {
            client.log('  ✓ 提交成功（面板已无进行中任务）');
            return true;
          }
        }
        await sleep(800);
      }

      client.log('  ⚠ 提交没有生效，面板原文：' + lastPanel.slice(0, 90));
      await sleep(1000);
      continue;
    }
    if (step.act === 'unknown') {
      client.log('  未知指令（继续尝试，不弃单）：' + step.place);
      await recover(client, step, level);
      level = Math.min(level + 1, RECOVER.length - 1);
      await sleep(800);
      continue;
    }
    if (step.minLeft <= 1) client.log(`  ⚠ 时间紧迫 ${step.minLeft}分`);

    client.log(`  下一步: ${step.act} @ ${step.place}${step.npc ? ' / ' + step.npc : ''}`);

    const cands = parsePlace(step.place);
    let here = await client.look();
    let act = atGoalCheck(here, step);

    if (!act) {
      here = await client.goto(step.place);
      if (!here) {
        if (client.stopped) { client.log('已停止'); return false; }
        stuck++;
        client.log(`  ✗ 暂无法到达 ${step.place}（第 ${stuck} 次，不弃单）`);
        await recover(client, step, level);
        level = Math.min(level + 1, RECOVER.length - 1);
        continue;
      }
      act = atGoalCheck(here, step);
    }

    if (!act) {
      // 并发跑单时服务器响应可能延迟，先补两次 look，
      // 避免把「这一帧没解析到」误判成「这里没目标」
      for (let k = 0; k < 2 && !act; k++) {
        await sleep(500);
        act = atGoalCheck(await client.look(), step);
      }
    }

    if (!act) {
      // 到了但没按钮/NPC：走一遍相邻候选段位（大街、走廊、城墙这类多段房间）
      let found = false;
      for (const p of cands.slice(1, 6)) {
        if (await client.goto(p)) {
          const lk = await client.look();
          act = atGoalCheck(lk, step);
          if (act) { found = true; break; }
        }
      }
      if (!found) {
        // 还找不到：按 NPC 的已知位置再试一次（脚本 npcs 表，能兜住地名写错/房间歧义）
        if (step.npc && client.gotoNpc) {
          const lk = await client.gotoNpc(step.npc);
          if (lk) {
            act = atGoalCheck(lk, step);
            if (act) found = true;
          }
        }
      }
      if (!found) {
        stuck++;
        client.log(`  ⚠ 到达但未找到目标（第 ${stuck} 次，不弃单）`);
        await recover(client, step, level);
        level = Math.min(level + 1, RECOVER.length - 1);
        await sleep(1200);
        continue;
      }
    }

    if (client.wake) await client.wake();   // 先解除挂机，避免人在挂机状态里不执行指令
    if (act.type === 'room') await client.send(act.cmd, { quiet: 500, max: 3000 });
    else if (act.type === 'talk') {
      // 同名 NPC 可能有多个实例（逍遥有两个逍遥子），而且实例 id 会变。
      // 所以 talk 前重新 look，把所有同名/任务 NPC 都作为候选，逐个试到推进为止。
      const tgt = (step.npc || '').replace(/<[^>]*>/g, '');
      const alias = NPC_ALIAS[tgt] || tgt;
      let tk = null;
      let advanced = false;
      let notTarget = '';          // 服务端明确说「X 并不是你当前悬赏要找的人」时记下 X
      const badIds = new Set();    // 只拉黑这个实例：同名 NPC 可能有多个，其中一个是真目标
      for (let k = 0; k < 2 && !advanced; k++) {
        const lk = await client.look();
        const act2 = atGoalCheck(lk, step) || act;
        // 悬赏目标的 id 一律是 /quest/xuanshang/npc/xuanshang_npc#<实例号>，
        // 所有玩家/所有任务共用这个前缀，只有名字能区分是不是自己这单。
        // 所以名字命中的必须排在最前，前缀兜底放后面，别把别人的目标先打一遍。
        const nameOf = {};
        const byName = [];
        const byPrefix = [];
        if (act2 && act2.id) byName.push(act2.id);
        for (const n of lk.npcs) {
          const nm = (n.name || '').replace(/<[^>]*>/g, '').trim();
          nameOf[n.id] = nm;
          const hit = alias && nm.indexOf(alias) >= 0;
          if (!TARGET_ID_OK(n.id)) {          // 门派战等非悬赏实例直接跳过，传进去服务器会报错
            if (hit) client.log('  跳过非悬赏目标：' + nm + ' (' + n.id + ')');
            continue;
          }
          if (hit) {
            if (!byName.includes(n.id)) byName.push(n.id);
          } else if (n.id.indexOf('/quest/xuanshang/npc/') === 0) {
            if (!byPrefix.includes(n.id)) byPrefix.push(n.id);
          }
        }
        const ids = byName.concat(byPrefix);
        for (const id of ids.slice(0, 4)) {
          if (badIds.has(id)) continue;           // 这个实例已确认不是，换下一个（同名的还要试）
          await client.send('task xuanshang', { quiet: 600, max: 3000 });
          await sleep(300 + k * 300);
          tk = await client.send('task xuanshang talk ' + id, { quiet: 600, max: 3200 });
          const tp = tk.plain || '';
          if (/下一步：|可提交|你完成了/.test(tp)) { advanced = true; break; }
          if (/当前悬赏不是对话阶段/.test(tp)) { advanced = true; break; }
          const wrong = tp.match(/([^\s，,。：:]{1,12})并不是你当前悬赏要找的人/);
          if (wrong) {
            badIds.add(id);                        // 按 id 拉黑，不按名字
            notTarget = notTarget || wrong[1];
            client.log(`  talk 跳过：${wrong[1]} 这个实例不对，换下一个`);
            continue;
          }
          client.log(`  talk 未推进：` + (tp || '(无返回)').replace(/\s+/g, ' ').slice(0, 40));
        }
      }
      if (tk && /当前悬赏不是对话阶段/.test(tk.plain || '')) {
        client.log('  当前不是对话阶段，重新读任务');
        continue;
      }
      // 底线：不弃单。房间里的 NPC 都不是目标时，先重读一次任务；
      // 步骤没变就升级恢复策略（走遍候选房间 / 按 NPC 名导航 / 回任务阁重读），
      // 一直接到任务自己结束为止，绝不 return false。
      if (!advanced && notTarget) {
        const st2 = await client.send('task xuanshang', { quiet: 700, max: 4000 });
        const step2 = parseNext(st2.plain);
        const key2 = step2 ? (step2.act + '|' + step2.place + '|' + (step2.npc || step2.button || '')) : '';
        if (key2 && key2 !== key) {
          client.log(`  目标不在本房间（${notTarget}），任务已刷新，重新规划`);
          continue;
        }
        level++;
        client.log(`  ↻ 「${tgt}」未在「${step.place}」出现，升级恢复策略 L${level}（不弃单）`);
        await recover(client, step, level);
        continue;
      }
    }
    else if (act.type === 'kill') await doKill(client, act.id, act.name || step.npc);

    stuck = 0;   // 成功推进过一步就清零（卡顿只升级策略，不弃单）
  }
  client.log('  ⏱ 本轮时间切片用完，任务仍在进行中，稍后继续推进（不弃单）');
  return false;
}

/**
 * 跑完一个角色的全部悬赏
 * @param {MudClient} client
 * @param {{refreshLimit?:number, maxAccept?:number}} opts
 */
async function runXuanshang(client, opts = {}) {
  const refreshLimit = opts.refreshLimit !== undefined ? opts.refreshLimit : 2;
  const maxAccept = opts.maxAccept || 3;

  await client.stopState();
  const tg = await client.goto('任务阁顶层');
  if (!tg) client.log('⚠ 任务阁顶层进不去，改走远程操作（task xuanshang 各处可用）');

  // 先做完进行中的任务（不放弃）
  const st0 = await client.send('task xuanshang', { quiet: 700, max: 4000 });
  let done = 0, failed = 0, accepts = 0, guard = 0;
  const counted = new Set();
  const taskTries = new Map();   // 同一单最多推进几次，防止每次重试都重置截止时间导致假死

  if (/(状态：\s*(进行中|可提交))|线索已经齐备|请打开个人悬赏提交/.test(st0.plain)) {
    const step = parseNext(st0.plain);
    const leftRaw = (step && Number.isFinite(step.secLeft)) ? step.secLeft : 600;
    const left = Math.min(leftRaw, 12 * 60);
    client.log(`发现进行中的任务，剩余 ${left} 秒，先完成它`);
    const ok = await runTask(client, Date.now() + (left + 10) * 1000);
    if (ok) { done++; counted.add('接手任务'); }
    client.log(ok ? '进行中任务已完成' : '进行中任务未能完成');
  }

  while (accepts < maxAccept && guard++ < 200) {
    if (client.stopped) { client.log('已停止'); break; }
    const st = await client.send('task xuanshang', { quiet: 650, max: 3800 });

    if (/(状态：\s*(进行中|可提交))|线索已经齐备|请打开个人悬赏提交/.test(st.plain)) {
      const step = parseNext(st.plain);
      // 单次推进切片上限 12 分钟：面板没写倒计时时会默认 99 分钟，那样一挂就挂死整槽。
      const leftRaw = (step && Number.isFinite(step.secLeft)) ? step.secLeft : 600;
      const left = Math.min(leftRaw, 12 * 60);
      const nm = (st.plain.match(/【个人悬赏】[★]*\s*([^\s状]+)/) || [])[1] || '进行中任务';
      const tries = (taskTries.get(nm) || 0) + 1;
      taskTries.set(nm, tries);
      // 底线：不弃单。只有任务自己到期（剩余时间归零）才算结束。
      if (left <= 0) {
        const chk = await client.send('task xuanshang', { quiet: 650, max: 3500 });
        const cp = (chk.plain || '').replace(/\s+/g, ' ');
        if (!/状态：\s*(进行中|可提交)/.test(cp) && !/下一步：/.test(cp)) {
          client.log(`「${nm}」已不在进行中，继续接单`);
          continue;
        }
        client.log(`「${nm}」剩余时间归零，等服务器结算`);
        await sleep(3000);
        continue;
      }
      client.log(`推进进行中任务「${nm}」（剩 ${left}s，第 ${tries} 次尝试）`);
      const ok = await runTask(client, Date.now() + (left + 10) * 1000);
      if (ok) { if (!counted.has(nm)) { done++; counted.add(nm); } }
      else if (left <= 5 && !counted.has(nm)) { failed++; counted.add(nm); }
      client.log(`=== 本单${ok ? '完成' : '未完成'}（累计 完成${done} 失败${failed}）===`);
      await sleep(1200);
      continue;
    }

    const bd = parseBoard(st.plain);
    if (bd.used !== null && bd.used >= 3) { client.log('今日次数已用完'); break; }
    const taking = bd.board.filter(b => b.state === '接取');
    if (!taking.length) { client.log('榜单无可接任务：' + st.plain.slice(0, 100)); break; }

    let best = taking.reduce((a, b) => b.stars > a.stars ? b : a);

    // 刷新：整角色上限 refreshLimit 次，已有 3 星就不刷
    while (best.stars < 3 && bd.refreshed < refreshLimit) {
      client.log(`刷新（${bd.refreshed + 1}/${refreshLimit}），当前最高 ${'★'.repeat(best.stars)}`);
      await client.send('task xuanshang refresh', { quiet: 700, max: 3800 });
      const st2 = await client.send('task xuanshang', { quiet: 650, max: 3800 });
      const bd2 = parseBoard(st2.plain);
      bd.refreshed = bd2.refreshed;
      const t2 = bd2.board.filter(b => b.state === '接取');
      if (!t2.length) break;
      best = t2.reduce((a, b) => b.stars > a.stars ? b : a);
    }

    client.log(`接单 #${best.idx}: ${'★'.repeat(best.stars)} ${best.name}`);
    const acc = await client.send('task xuanshang accept ' + best.idx, { quiet: 650, max: 3500 });
    if (!/领取/.test(acc.plain) && !/自行前往/.test(acc.plain)) {
      client.log('  接单失败：' + acc.plain.slice(-60));
      break;
    }
    accepts++;
    const ok = await runTask(client, Date.now() + 9.5 * 60 * 1000);
    if (ok) { done++; counted.add(best.name); }
    else if (!counted.has(best.name)) { failed++; counted.add(best.name); }
    client.log(`=== 本单${ok ? '完成' : '未完成'}（累计 完成${done} 失败${failed}）===`);
    await sleep(1500);
  }

  client.log(`全部结束：完成 ${done}，失败 ${failed}`);
  return { done, failed };
}

window.MUD.xuanshang = { runXuanshang, runTask, parseBoard, parseNext, atGoalCheck, parseStars };

})();

// 页内 UI：底部菜单「其他」旁插入「悬赏」按钮 + 脚本设置风格面板
(function () {
  if (window.__JHBOT_UI__) return;
  window.__JHBOT_UI__ = true;
  const { PageClient } = window.MUD.pageClient;
  const { runXuanshang } = window.MUD.xuanshang;

  let client = null;
  let running = false;
  let refreshLimit = 2;
  const logLines = [];

  /* ---------------- 样式 ---------------- */
  const css = `
  #jh-mask{position:fixed;inset:0;z-index:999990;background:rgba(0,0,0,.45);display:none;}
  #jh-panel{position:fixed;z-index:999991;left:50%;top:50%;transform:translate(-50%,-50%);
    width:min(92vw,520px);max-height:84vh;display:none;flex-direction:column;
    background:#efe9dd;border:1px solid #b9b2a2;border-radius:6px;
    box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;
    font:13px/1.5 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#333;}
  #jh-panel.open{display:flex;}
  .jh-head{display:flex;align-items:center;gap:8px;padding:10px 14px;
    border-bottom:1px solid #cfc8b8;background:linear-gradient(180deg,#f3eee3,#e9e2d2);}
  .jh-ico{width:18px;height:18px;border-radius:3px;background:#3f9c35;color:#fff;
    display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;}
  .jh-title{font-size:15px;font-weight:700;color:#2f7a2f;letter-spacing:1px;}
  .jh-x{margin-left:auto;width:26px;height:26px;display:flex;align-items:center;justify-content:center;
    color:#c0392b;font-size:20px;font-weight:700;cursor:pointer;line-height:1;}
  .jh-body{display:flex;flex-direction:column;gap:1px;overflow-y:auto;min-height:0;background:#2f2f2f;}
  .jh-row{display:flex;align-items:center;gap:10px;padding:9px 12px;background:#2f2f2f;
    border-bottom:1px solid #3d3d3d;color:#d8d8d8;}
  .jh-label{width:74px;flex:none;color:#bdbdbd;font-size:12.5px;}
  .jh-opts{display:flex;gap:14px;flex-wrap:wrap;}
  .jh-opt{display:flex;align-items:center;gap:5px;color:#cfcfcf;cursor:pointer;font-size:12.5px;user-select:none;}
  .jh-opt .dot{width:12px;height:12px;border-radius:50%;border:2px solid #6a6a6a;box-sizing:border-box;}
  .jh-opt.on{color:#4ade4a;}
  .jh-opt.on .dot{border-color:#4ade4a;background:radial-gradient(circle,#4ade4a 0 3px,transparent 3.5px);}
  .jh-val{margin-left:auto;color:#4ade4a;font-size:12.5px;}
  .jh-nav-row{display:grid;grid-template-columns:74px minmax(0,1fr) auto;gap:10px;}
  .jh-input{width:100% !important;min-width:0;background:#242424;border:1px solid #454545;border-radius:3px;
    color:#e0e0e0;padding:6px 8px;font-size:12.5px;outline:none;}
  .jh-go{width:auto !important;white-space:nowrap;background:#2b2b2b;border:1px solid #4a4a4a;border-radius:3px;color:#cfe8c9;
    padding:6px 12px;font-size:12.5px;cursor:pointer;}
  .jh-log{flex:1;min-height:150px;margin:0;padding:9px 11px;background:#242424;color:#b9c9b9;
    font:11.5px/1.6 ui-monospace,Menlo,monospace;overflow-y:auto;white-space:pre-wrap;word-break:break-all;}
  .jh-log .ok{color:#5fd39a}.jh-log .err{color:#f08a7c}.jh-log .warn{color:#e6c46a}.jh-log .dim{color:#8a97a8}
  .jh-foot{display:flex;gap:10px;padding:10px 14px;background:#e9e2d2;border-top:1px solid #cfc8b8;justify-content:center;}
  .jh-btn{border:none;border-radius:4px;padding:9px 26px;font-size:13.5px;font-weight:600;
    letter-spacing:1px;cursor:pointer;color:#fff;transition:filter .15s;}
  .jh-btn:active{filter:brightness(.92);}
  .jh-btn.primary{background:#3f9c35;box-shadow:0 2px 6px rgba(63,156,53,.35);}
  .jh-btn.danger{background:#a5443a;}
  .jh-btn[disabled]{opacity:.45;}
  .jh-menu-btn{position:relative;}
  .jh-time{width:76px !important;flex:none;text-align:center;padding:5px 6px !important;font-size:12px;}
  .jh-timer-next{margin-left:auto;color:#e6c46a;font-size:12px;white-space:nowrap;}
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------------- 面板 DOM ---------------- */
  const mask = document.createElement('div');
  mask.id = 'jh-mask';
  const panel = document.createElement('div');
  panel.id = 'jh-panel';
  const VER = window.JH_VER || '';
  panel.innerHTML = `
    <div class="jh-head">
      <span class="jh-ico">悬</span>
      <span class="jh-title">悬赏脚本 <i style="font-style:normal;font-size:11px;color:#8a8577;font-weight:400" id="jh-ver"></i></span>
      <span class="jh-x" id="jh-x">×</span>
    </div>
    <div class="jh-body">
      <div class="jh-row">
        <span class="jh-label">刷新次数</span>
        <span class="jh-opts" id="jh-refresh"></span>
      </div>
      <div class="jh-row">
        <span class="jh-label">定时</span>
        <span class="jh-opt" id="jh-timer-on" title="每天到点自动开始跑悬赏"><i class="dot"></i>启用</span>
        <input class="jh-input jh-time" id="jh-timer-time" placeholder="05:05" maxlength="5">
        <span class="jh-timer-next" id="jh-timer-next"></span>
      </div>
      <div class="jh-row">
        <span class="jh-label">当前状态</span>
        <span class="jh-val" id="jh-state">就绪</span>
      </div>
      <div class="jh-row jh-nav-row">
        <span class="jh-label">前往</span>
        <input class="jh-input" id="jh-nav" placeholder="地点或 NPC 名，如 钱庄 / 蒲元">
        <button class="jh-go" id="jh-go">前往</button>
      </div>
      <pre class="jh-log" id="jh-log"></pre>
    </div>
    <div class="jh-foot">
      <button class="jh-btn primary" id="jh-run">开始跑悬赏</button>
      <button class="jh-btn danger" id="jh-stop" disabled>停止</button>
    </div>`;
  document.body.appendChild(mask);
  document.body.appendChild(panel);
  { const v = document.getElementById('jh-ver'); if (v) v.textContent = VER ? 'v' + VER : ''; }

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  // 刷新次数选项
  const refBox = $('jh-refresh');
  [0, 1, 2, 3].forEach(n => {
    const el = document.createElement('span');
    el.className = 'jh-opt' + (n === refreshLimit ? ' on' : '');
    el.innerHTML = `<i class="dot"></i>${n}`;
    el.onclick = () => {
      refreshLimit = n;
      [...refBox.children].forEach((c, i) => c.classList.toggle('on', i === n));
    };
    refBox.appendChild(el);
  });

  function renderLog() {
    const box = $('jh-log');
    box.innerHTML = logLines.map(s => {
      let cls = '';
      if (/✓|你完成了/.test(s)) cls = 'ok';
      else if (/✗|失败|错误|超时/.test(s)) cls = 'err';
      else if (/⚠|受阻|未找到|未推进/.test(s)) cls = 'warn';
      else if (/^\[/.test(s)) cls = 'dim';
      return cls ? `<span class="${cls}">${esc(s)}</span>` : esc(s);
    }).join('\n');
    box.scrollTop = box.scrollHeight;
  }
  function addLog(s) {
    logLines.push(s);
    if (logLines.length > 300) logLines.shift();
    renderLog();
  }
  function setState(s) { $('jh-state').textContent = s; }

  function ensureClient() {
    if (!client) {
      client = new PageClient({ onLog: addLog });
      client.onFight = v => setState(v ? '战斗中' : (running ? '跑单中' : '就绪'));
    }
    return client;
  }
  function connected() {
    return !!(window.GameClient && window.GameClient.Connected && window.GameClient.Connected());
  }

  function openPanel() {
    mask.style.display = 'block';
    panel.classList.add('open');
    renderTimer();
    if (!window.__jhDiag) {
      window.__jhDiag = true;
      const pc = window.MUD.pageClient;
      if (!pc.hooked) pc.hook();
      addLog(`诊断 GameClient=${!!window.GameClient} SendCommand=${!!window.SendCommand} hooked=${window.MUD.pageClient.hooked}`);
    }
  }
  function closePanel() {
    mask.style.display = 'none';
    panel.classList.remove('open');
  }
  $('jh-x').onclick = closePanel;
  mask.onclick = closePanel;

  /* ---------------- 底部菜单按钮 ---------------- */
  function syncMenuButton() {
    const list = document.querySelector('.jhmud-menu-list');
    if (!list) return;
    let btn = document.getElementById('jh-menu-btn');
    if (btn && btn.parentNode === list) return;
    if (btn) btn.remove();
    btn = document.createElement('span');
    btn.id = 'jh-menu-btn';
    btn.setAttribute('data-name', '悬赏');
    btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openPanel(); });
    list.appendChild(btn);
  }
  syncMenuButton();
  let moTimer = 0;
  new MutationObserver(() => {
    clearTimeout(moTimer);
    moTimer = setTimeout(syncMenuButton, 300);
  }).observe(document.body, { childList: true, subtree: true });
  let tries = 0;
  const retry = setInterval(() => {
    syncMenuButton();
    if (++tries > 40) clearInterval(retry);
  }, 1500);

  /* ---------------- 每日定时 ---------------- */
  const TKEY = 'jh.timer.v1';
  const defTimer = () => ({ on: false, at: '05:05', last: '' });
  let T = (() => {
    try { return Object.assign(defTimer(), JSON.parse(localStorage.getItem(TKEY) || '{}')); }
    catch (e) { return defTimer(); }
  })();
  const saveT = () => { try { localStorage.setItem(TKEY, JSON.stringify(T)); } catch (e) {} };
  const pad2 = n => String(n).padStart(2, '0');
  const nowHM = () => { const d = new Date(); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  const toMin = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim()); return m && +m[2] < 60 ? (+m[1]) * 60 + (+m[2]) : -1; };
  const GRACE_MIN = 180;   // 到点后 3 小时内开机才补跑，避免半夜启动突然开跑
  let waitLogged = false;

  function renderTimer() {
    const on = $('jh-timer-on'), inp = $('jh-timer-time'), next = $('jh-timer-next');
    on.classList.toggle('on', !!T.on);
    if (document.activeElement !== inp) inp.value = T.at;
    if (!T.on) { next.textContent = '未启用'; return; }
    const target = toMin(T.at);
    if (target < 0) { next.textContent = '格式 HH:MM'; return; }
    const cur = toMin(nowHM());
    if (T.last === today()) next.textContent = '今天已跑 · 明天 ' + T.at;
    else if (cur >= target) next.textContent = running ? '跑单中' : '等待触发…';
    else next.textContent = '下次 ' + T.at;
  }

  $('jh-timer-on').onclick = () => {
    T.on = !T.on;
    waitLogged = false;
    saveT(); renderTimer();
    addLog(`[定时] ${T.on ? '已启用，每天 ' + T.at + ' 自动跑' : '已关闭'}`);
  };
  $('jh-timer-time').onchange = () => {
    const v = $('jh-timer-time').value.trim();
    const m = toMin(v);
    if (m < 0 || m > 1439) { addLog('[定时] 时间要写成 HH:MM，如 05:05'); renderTimer(); return; }
    T.at = pad2(Math.floor(m / 60)) + ':' + pad2(m % 60);
    T.last = ''; waitLogged = false;
    saveT(); renderTimer();
    addLog('[定时] 改为每天 ' + T.at);
  };

  function timerTick() {
    if (!T.on || running) { renderTimer(); return; }
    const target = toMin(T.at), cur = toMin(nowHM());
    if (target < 0 || T.last === today() || cur < target) { renderTimer(); return; }
    if (cur - target > GRACE_MIN) {
      T.last = today(); saveT();
      addLog('[定时] 已过点超过 3 小时，今天不补跑');
      renderTimer(); return;
    }
    if (!connected()) {
      if (!waitLogged) { addLog('[定时] 到点了，等游戏连上再跑…'); waitLogged = true; }
      renderTimer(); return;
    }
    waitLogged = false;
    T.last = today(); saveT();
    addLog(`[定时] ${T.at} 到点，自动开始跑悬赏`);
    startRun('定时');
    renderTimer();
  }

  /* ---------------- 字体（由 App 原生「设置」弹窗控制；v1.51 起内置 5 个） ---------------- */
  const FKEY = 'jh.font.v1';

  // 内置字体：全部随 mud.js 内联（全量字符集）。顺序必须和
  // tools/patch_settings_font.py 的 FONT_LABELS 完全一致。
  const FONTS = {
    genshin: { family: 'JH-Genshin', label: 'Genshin Impact' },
    hsr: { family: 'MUD-MAIN', label: 'Honkai Star Rail', url: 'https://mud.local/assets/fonts/main.woff2', format: 'woff2' },
    harmony: { family: 'JH-Harmony', label: 'HarmonyOS Sans' },
    wqy: { family: 'JH-WQY', label: 'WenQuanYi' },
  };
  const FONT_KEYS = ['default', 'genshin', 'hsr', 'harmony', 'wqy'];

  const FONT_LABEL = { default: 'Default' };
  Object.keys(FONTS).forEach(k => { FONT_LABEL[k] = FONTS[k].label; });

  let fontKey = (() => { try { return localStorage.getItem(FKEY) || 'default'; } catch (e) { return 'default'; } })();
  fontKey = 'hsr'; // This build uses the bundled Star Rail font for every slot.

  let fontFaceKey = null;

  // 注入 @font-face（内置字体取 mud.js 里内联的 base64）
  // 只注入当前要用的那一个：全量字符集下单条 base64 就有 1~6 MB，
  // 全塞进一个 <style> 会凭空多出几十 MB 字符串（v1.51 改）。
  //
  // v1.53 关键改动：改用 Blob URL，不再往 CSS 里塞 data URI。
  // 踩过的坑：瘦金换成「超大字库」后 slim 有 5914 KB（base64 7.9 MB），
  // data URI 写法在 Android WebView 里静默失败——prefs 存了「瘦金」、下拉框也显示瘦金，
  // 但页面上仍是系统黑体。2190 KB 的旧瘦金能正常加载，548 KB 的 Mojangles 也行，
  // 说明撞上的是 data URI 的体积限制。Blob URL 没有这个限制。
  const blobCache = {};

  function fontUrl(key) {
    if (FONTS[key] && FONTS[key].url) return FONTS[key].url;
    if (blobCache[key]) return blobCache[key];
    const b64 = (window.JH_FONT_B64 || {})[key];
    if (!b64) return '';
    try {
      const bin = atob(b64);
      const n = bin.length;
      const u8 = new Uint8Array(n);
      for (let i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
      blobCache[key] = URL.createObjectURL(new Blob([u8], { type: 'font/woff2' }));
    } catch (e) {
      // 极端情况下 atob/Blob 不可用，退回 data URI（小字体仍能用）
      blobCache[key] = 'data:font/woff2;base64,' + b64;
    }
    return blobCache[key];
  }

  function ensureFontFace(key) {
    if (fontFaceKey === key) return;
    const prev = fontFaceKey;
    fontFaceKey = key;
    let st = document.getElementById('jh-font-face');
    if (!st) {
      st = document.createElement('style');
      st.id = 'jh-font-face';
      (document.head || document.documentElement).appendChild(st);
    }
    const f = FONTS[key];
    const url = fontUrl(key);
    st.textContent = (url && f) ?
      `@font-face{font-family:'${f.family}';font-display:swap;` +
      `src:url('${url}') format('${f.format || 'woff2'}');}` : '';
    // 切走后把上一个字体的 blob 释放掉，免得几 MB 的字体攒着不放
    if (prev && prev !== key && blobCache[prev] &&
        blobCache[prev].indexOf('blob:') === 0) {
      const old = blobCache[prev];
      delete blobCache[prev];
      setTimeout(function () { try { URL.revokeObjectURL(old); } catch (e) {} }, 3000);
    }
  }

  function applyFont(key, quiet) {
    // 没有对应字体数据（导入的字体还没被原生推送 / 旧版留下的 localStorage）时按默认处理。
    // 否则会把整页字体设成一个根本没 @font-face 的字族，图标也会跟着坏。
    if (key !== 'default' && !(FONTS[key] && FONTS[key].url) && !(window.JH_FONT_B64 || {})[key]) key = 'default';

    let st = document.getElementById('jh-font-apply');
    if (!st) {
      st = document.createElement('style');
      st.id = 'jh-font-apply';
      (document.head || document.documentElement).appendChild(st);
    }
    const f = FONTS[key];
    if (!f) {
      st.textContent = '';
      if (!quiet) addLog('[字体] 恢复系统默认字体');
      return;
    }
    ensureFontFace(key);
    // 游戏页面整体换字体；脚本面板自己保持系统字体/等宽，避免日志挤成一团。
    // 注意 1：游戏主题 CSS 里大量用「类选择器 + !important」锁字体，元素级选择器
    //   （html, body, body *）在 !important 同级下比不过类选择器，所以带 ID 提权。
    // 注意 2：游戏图标是 Glyphicons 图标字体的私有区字符（.glyphicon 类）。中文字体里
    //   没有这些码位，一旦被我们的 !important 覆盖掉 font-family，图标就变成空白方块。
    //   两条保险：① 回退链里保留图标字体名（按字符回退，缺字自动落到图标字体）；
    //            ② 用 :not() 把 .glyphicon 元素整体排除，让它们保持原样。
    const ICON = `"Glyphicons Halflings","FontAwesome","Font Awesome 5 Free",` +
      `"Font Awesome 6 Free","Material Icons","iconfont"`;
    const CHAIN = `'${f.family}', ${ICON}, -apple-system,"PingFang SC","Microsoft YaHei",sans-serif`;
    st.textContent =
      `html, body { font-family:${CHAIN} !important; }\n` +
      `html body *:not(#jh-panel):not(#jh-panel *):not(#jh-mask)` +
      `:not(#jh-log):not(#jh-log *)` +
      `:not(.glyphicon):not([class*="glyphicon-"])` +
      `:not(.fa):not([class*="fa-"])` +
      ` { font-family:${CHAIN} !important; }\n` +
      `#jh-panel, #jh-panel * { font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif !important; }\n` +
      `#jh-log, #jh-log * { font-family:ui-monospace,Menlo,Consolas,monospace !important; }`;
    if (document.fonts && document.fonts.load) {
      document.fonts.load('16px ' + f.family, '江湖行悬赏').then(faces => {
        const ok = faces && faces.length > 0;
        console.info('JHX_FONT_READY ' + JSON.stringify({loaded:!!ok,family:f.family,status:faces && faces[0] && faces[0].status,bodyFamily:getComputedStyle(document.body).fontFamily}));
        addLog(`[字体] ${f.label} ${ok ? '已生效' : '加载失败，请反馈'}`);
      }).catch(e => addLog('[字体] 加载失败：' + e.message));
    }
    if (!quiet) addLog(`[字体] 切换到 ${f.label}`);
  }

  applyFont(fontKey, true);   // 启动时恢复上次的选择，不打日志刷屏

  // 供原生「设置」弹窗的下拉框调用：按索引直接设置字体（0=默认，1~3=内置）
  window.JH_FONT_SET = function (idx) {
    const key = 'hsr';
    const changed = fontKey !== key;
    fontKey = key;
    try { localStorage.setItem(FKEY, key); } catch (e) {}
    applyFont(key, !changed);   // 打开设置时的初始回调不刷日志
    if (changed) addLog('[字体] 设置页选择 → ' + (FONT_LABEL[key] || '默认'));
  };

  /* ---------------- 行为 ---------------- */
  async function startRun(why) {
    if (running) return;
    if (!connected()) { addLog('未连接游戏，请先登录'); return; }
    const c = ensureClient();
    c.stopped = false;
    running = true;
    $('jh-run').disabled = true;
    $('jh-stop').disabled = false;
    setState('跑单中');
    addLog(`=== ${why === '定时' ? '定时触发 · ' : ''}开始跑悬赏（刷新 ${refreshLimit}）===`);
    try {
      await runXuanshang(c, { refreshLimit });
    } catch (e) {
      addLog('错误：' + e.message);
    }
    running = false;
    $('jh-run').disabled = false;
    $('jh-stop').disabled = true;
    setState('就绪');
    addLog('=== 结束 ===');
    renderTimer();
  }

  $('jh-run').onclick = () => startRun('手动');

  $('jh-stop').onclick = () => {
    if (client) client.stopped = true;
    addLog('正在停止…');
  };

  $('jh-go').onclick = async () => {
    const t = $('jh-nav').value.trim();
    if (!t) return;
    if (!connected()) { addLog('未连接游戏，请先登录'); return; }
    const c = ensureClient();
    $('jh-go').disabled = true;
    setState('寻路中');
    try {
      const r = await c.goto(t);
      addLog(r && r.room ? `到达 ${r.room.path} ${r.room.name || ''}` : `未能到达 ${t}`);
    } catch (e) {
      addLog('错误：' + e.message);
    }
    $('jh-go').disabled = false;
    setState('就绪');
  };

  /* ---------------- 启动定时轮询（不依赖面板是否打开） ---------------- */
  renderTimer();
  timerTick();
  setInterval(timerTick, 20000);
})();


// 炫彩流光名字（JS 驱动版，不用 CSS 动画/background-clip）v1.63
//   - 只改「自己那一行」：.room-item.self-room-item 里的 称号+等级+名字
//     渲染成彩虹流光（单字 span + rAF 逐帧 HSL + 同色辉光）。
//   - 页面其他地方（聊天、随从徽章、他人名字等）一律不动。
//
// 称号/等级学习（权威源）：游戏前端 create_roomitem() 把自己一行渲染成
//   .room-item.self-room-item > .item-name = "[n%] [VIP] 称号 等级 名字"
//   （服务器拼好的一串，名字可能被彩色标记拆成多段 span 甚至跨行）。
//   读该行文本 → 去掉 [n%] / VIP / 角色名 → 剩下的 token 就是称号/等级。
//
// 包裹核心：容器级富文本 —— 在自己行内跨文本节点定位名字/关键词区间，
//   逐节点落单字 span，波前相位用容器内全局字偏移（拆段/跨行也连成一条波）。
// 移动防闪烁：挂钩 Process.items / itemadd，房间列表整表重建后同步立即补包
//   （绘制前完成，无空窗）。
// 性能：视口外冻结（IntersectionObserver，滚出屏幕的流光字停止逐帧更新）+
//   后台/熄屏暂停整个动画循环。
// 名字来源：window.User.role.Name（SelectRole 成功后写入）；
//   兜底解析 document.title（OnConnect 时置为 "江湖行 [服务器] 角色名"）。
// 调试：window.JH_RAINBOW_DEBUG = { name, source, tokens, keys }。
(function () {
  if (window.__JH_RAINBOW__) return;
  window.__JH_RAINBOW__ = true;

  const CC = 'jh-fc';     // 单字 span
  const dbg = { name: '', source: '', tokens: 0, keys: '' };
  try { window.JH_RAINBOW_DEBUG = dbg; } catch (e) { }

  // ---------- 流光引擎：一个 rAF 循环驱动所有单字 ----------
  const chars = new Set();        // { el, i }  i = 行内全局字序（决定波前相位）
  let rafId = 0, last = 0;
  let pageVisible = true;

  // 视口外冻结：滚出屏幕的流光字停止逐帧更新，只保留最后一次颜色。
  let io = null;
  try {
    io = new IntersectionObserver(function (entries) {
      let anyOn = false;
      for (const en of entries) {
        en.target.__jhOn = en.isIntersecting;
        if (en.isIntersecting) anyOn = true;
      }
      if (anyOn) ensureAnim();                   // 全部滚出停转后，滚回来要自启
    }, { rootMargin: '60px' });
  } catch (e) { io = null; }

  function tick(ts) {
    rafId = 0;
    if (!pageVisible) return;                        // 后台/熄屏：整个循环停掉
    if (ts - last < 33) { rafId = requestAnimationFrame(tick); return; }  // ~30fps
    last = ts;
    let alive = 0;
    for (const c of chars) {
      if (!c.el.isConnected) { chars.delete(c); if (io) try { io.unobserve(c.el); } catch (e) { } continue; }
      if (c.el.__jhOn === false) continue;           // 视口外：冻结
      alive++;
      const hue = (((ts / 14 - c.i * 42) % 360) + 360) % 360;
      const lum = 60 + 10 * Math.sin(ts / 260 - c.i * 0.9);
      c.el.style.color = 'hsl(' + hue.toFixed(0) + ',95%,' + lum.toFixed(0) + '%)';
      c.el.style.textShadow = '0 0 4px hsla(' + hue.toFixed(0) + ',95%,60%,.75)';
    }
    if (alive) rafId = requestAnimationFrame(tick);
  }
  function ensureAnim() {
    if (!rafId && pageVisible && chars.size) rafId = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', function () {
    pageVisible = !document.hidden;
    if (pageVisible) ensureAnim();
  });

  // ---------- 过滤 ----------
  function excluded(el) {
    return !!(el && el.closest &&
      (el.closest('#jh-panel,#jh-mask') || el.closest('.' + CC)));
  }

  function charSpan(ch, idx) {
    const s = document.createElement('span');
    s.className = CC;
    s.textContent = ch;
    if (io) try { io.observe(s); } catch (e) { }
    chars.add({ el: s, i: idx });
    return s;
  }

  // ---------- 关键词（称号/等级） ----------
  let keywords = [];
  function setKeywords(list) {
    const out = [];
    for (const k of list) {
      if (!k || typeof k !== 'string') continue;
      const t = k.trim();
      if (!t || t.length > 8 || t === name) continue;
      if (!/^[\u4e00-\u9fa5A-Za-z0-9]+$/.test(t)) continue;      // 纯中文/字母/数字
      if (/^vip$/i.test(t)) continue;
      if (name && (t.indexOf(name) >= 0 || name.indexOf(t) >= 0)) continue;
      if (out.indexOf(t) < 0) out.push(t);
    }
    if (out.length) {
      keywords = out.slice(0, 2);
      dbg.keys = keywords.join('|');
    }
  }

  // ---------- 学习（权威源）：自己房间行的文本 ----------
  // "[n%] VIP 称号 等级 名字" → 去掉 [n%] / VIP / 名字 → 称号+等级
  function learnFromSelfRow() {
    if (keywords.length || !name) return;
    const el = document.querySelector('.room-item.self-room-item .item-name') ||
               document.querySelector('.room-item.self-room-item');
    if (!el) return;
    const txt = (el.textContent || '').replace(/\[\d+%\]/g, ' ');
    const i = txt.indexOf(name);
    if (i < 0) return;
    const head = txt.slice(0, i);
    const toks = head.trim().split(/[\s\u3000]+/)
      .filter(t => t && t.length <= 8 && /^[\u4e00-\u9fa5A-Za-z0-9]+$/.test(t) && !/^vip$/i.test(t));
    setKeywords(toks.slice(-2));
    if (keywords.length) dbg.source = 'selfrow';
  }

  // ---------- 学习兜底：属性面板标题（「称号 等级 名字（门派）」拼串） ----------
  function learnFromDialog() {
    if (keywords.length || !name) return;
    for (const el of document.querySelectorAll('.dialog-title')) {
      const txt = (el.textContent || '').trim();
      if (txt.indexOf(name) < 0 || txt.length > 60) continue;
      const s = txt.replace(/[（(][^）)]*[）)]/g, ' ');
      const toks = s.trim().split(/[\s\u3000]+/)
        .filter(t => t && t.length <= 8 && /^[\u4e00-\u9fa5A-Za-z0-9]+$/.test(t) && t !== name && name.indexOf(t) < 0);
      if (!toks.length) return;
      setKeywords(toks.slice(-2));
      dbg.source = 'dialog';
      return;
    }
  }

  // ---------- 容器级富文本包裹 ----------
  // 在容器内跨文本节点包裹 needle 的所有出现（相位 = 容器内全局字偏移）
  function wrapOccurrences(container, needle) {
    if (!needle || !container) return 0;
    const nodes = [];
    let text = '';
    const w = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    for (let t = w.nextNode(); t; t = w.nextNode()) {
      if (!t.nodeValue || excluded(t.parentElement)) continue;
      nodes.push({ t, start: text.length });
      text += t.nodeValue;
    }
    if (text.indexOf(needle) < 0) return 0;
    const hits = [];
    let p = text.indexOf(needle);
    while (p >= 0 && hits.length < 10) {
      hits.push([p, p + needle.length]);
      const next = text.indexOf(needle, p + needle.length);
      if (next < 0) break;
      p = next;
    }
    let wrapped = 0;
    for (const [s, e] of hits) {
      for (const { t, start } of nodes) {
        const end = start + t.nodeValue.length;
        if (end <= s || start >= e) continue;
        const val = t.nodeValue;
        const from = Math.max(s, start) - start;   // 本节点内的命中区间
        const to = Math.min(e, end) - start;
        const frag = document.createDocumentFragment();
        if (from > 0) frag.appendChild(document.createTextNode(val.slice(0, from)));
        for (let i = from; i < to; i++) frag.appendChild(charSpan(val[i], start + i));
        if (to < val.length) frag.appendChild(document.createTextNode(val.slice(to)));
        t.parentNode.replaceChild(frag, t);
        wrapped += to - from;
      }
    }
    return wrapped;
  }

  // 只包自己行的 .item-name（称号+等级+名字都在这里）。
  // 不碰整行：行内的 .item-status-bar（称号/buff 小绿徽章）在 .item-name
  // 外面，徽章文字若与称号关键词相同（如 [人间烟火]）也不会被波及。
  function wrapSelfRow() {
    if (!name) return 0;
    const row = document.querySelector('.room-item.self-room-item');
    if (!row) return 0;
    const box = row.querySelector('.item-name') || row;
    if (box.querySelector('.jh-rb-done')) return 0;
    let n = wrapOccurrences(box, name);
    for (const k of keywords) n += wrapOccurrences(box, k);
    const mark = document.createElement('span');     // 处理标记
    mark.className = 'jh-rb-done';
    mark.style.display = 'none';
    box.appendChild(mark);
    ensureAnim();
    dbg.tokens = chars.size;
    return n;
  }

  // ---------- 移动防闪烁：挂钩房间列表渲染 ----------
  // 每次移动/换房 Process.items() 会整表重建房间行（empty+重建），已包裹的
  // 单字 span 被销毁。挂钩渲染函数，重建返回后同步立即补包（绘制前完成，
  // 无空窗，肉眼无闪烁）。
  function hookRenderer() {
    const P = window.Process;
    if (!P || P.__jhRbHooked) return;
    let ok = false;
    if (typeof P.items === 'function') {
      const origItems = P.items;
      P.items = function (room) {
        const r = origItems.apply(this, arguments);
        try { wrapSelfRow(); } catch (e) { }
        return r;
      };
      ok = true;
    }
    if (typeof P.itemadd === 'function') {
      const origAdd = P.itemadd;
      P.itemadd = function (data) {
        const r = origAdd.apply(this, arguments);
        try { wrapSelfRow(); } catch (e) { }
        return r;
      };
      ok = true;
    }
    if (ok) P.__jhRbHooked = true;
  }

  // 换角色 / 登出再登：撤掉全部流光，重置学习，等新名字绑定后重包
  function clearAll() {
    for (const c of chars) { try { c.el.style.color = ''; c.el.style.textShadow = ''; } catch (e) { } }
    chars.clear();
    keywords = [];
    dbg.keys = '';
    for (const s of document.querySelectorAll('.' + CC)) {
      const p = s.parentNode;
      if (!p) continue;
      p.replaceChild(document.createTextNode(s.textContent), s);
    }
    document.querySelectorAll('.jh-rb-done').forEach(el => el.remove());
    try { document.body.normalize(); } catch (e) { }
  }

  function readName() {
    try {
      const r = window.User && window.User.role;
      if (r && r.Name) return { n: String(r.Name).trim(), src: 'User' };
    } catch (e) { }
    try {
      const m = /^江湖行(?:\s+\S+)?\s+(.+)$/.exec(String(document.title || '').trim());
      if (m && m[1].trim()) return { n: m[1].trim(), src: 'title' };
    } catch (e) { }
    return null;
  }

  function bindName() {
    hookRenderer();
    const hit = readName();
    if (!hit || !hit.n || hit.n === name) return;
    if (name) clearAll();
    name = hit.n;
    dbg.name = name; dbg.source = hit.src;
    learnFromSelfRow();
    wrapSelfRow();
    dbg.tokens = chars.size;
  }

  setInterval(bindName, 1500);
  setInterval(function () {          // 学习/补包兜底（自己行出现的时间不定）
    if (!name) return;
    try { learnFromSelfRow(); } catch (e) { }
    try { learnFromDialog(); } catch (e) { }
    try { wrapSelfRow(); } catch (e) { }
  }, 2000);
})();

})();
/* 江湖行 · 自动答题（页内模块 v4）
 * 由 build_quiz_module.js 生成，勿手改
 * 设计原则：
 *   1. 提交优先走 SendCommand 直发选项 cmd（不依赖合成点击，WebView 更可靠）
 *   2. 判定用增量轮询，识别「正确 / 错误 / 超时 / 无判」四类
 *   3. 入口双通道：底部菜单 + 右下角浮动按钮（低分辨率下菜单列表可能不渲染）
 *   4. 只用 ES5 语法（旧 WebView 没有 includes / matchAll）
 */
(function () {
  'use strict';
  if (window.__JHQUIZ__) return;
  window.__JHQUIZ__ = true;

  // ================= 求解器 =================
  var Solver = (function () {
// 江湖行答题 · 二级/三级「生成式题族」解答器
// 用法: const {solve, pick} = require('./solver'); solve(题干) -> 候选答案数组; pick(题干, 选项数组) -> 选项索引

const SEQ = {
  五行: ['木', '火', '土', '金', '水'],
  天干: '甲乙丙丁戊己庚辛壬癸'.split(''),
  地支: '子丑寅卯辰巳午未申酉戌亥'.split(''),
  生肖: '鼠牛虎兔龙蛇马羊猴鸡狗猪'.split(''),
  六方: ['东', '南', '西', '北', '上', '下'],
  字牌: '梅兰竹菊琴棋书画风月云雪'.split(''),
};

const norm = s => String(s == null ? '' : s)
  .replace(/<[^>]+>/g, '')
  .replace(/[\s\u3000]/g, '')
  .replace(/[，,]/g, '，')
  .trim();

const numOf = s => {
  const m = String(s).match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
};

function rot(seq, from, step) {
  const i = seq.indexOf(from);
  if (i < 0) return null;
  return seq[((i + step) % seq.length + seq.length) % seq.length];
}

// ---------- 各题族 ----------
function fWuxing(q) {
  const m = q.match(/从\s*([木火土金水])\s*(?:往后走|后移|顺数|往后数)\s*(\d+)\s*步/);
  if (!m) return null;
  return rot(SEQ.五行, m[1], +m[2]);
}

function fTiangan(q) {
  const m = q.match(/从\s*([甲乙丙丁戊己庚辛壬癸])\s*(?:往后数|后移|顺数|往后走)\s*(\d+)\s*位/);
  if (!m) return null;
  return rot(SEQ.天干, m[1], +m[2]);
}

function fDizhi(q) {
  const m = q.match(/从\s*([子丑寅卯辰巳午未申酉戌亥])\s*(?:往后数|后移|顺数|往后走)\s*(\d+)\s*位/);
  if (!m) return null;
  return rot(SEQ.地支, m[1], +m[2]);
}

function fShengxiao(q) {
  const m = q.match(/从\s*([鼠牛虎兔龙蛇马羊猴鸡狗猪])\s*(?:开始往后数|往后数|后移|顺数|往后走)\s*(\d+)\s*位/);
  if (!m) return null;
  return rot(SEQ.生肖, m[1], +m[2]);
}

function fLiufang(q) {
  const m = q.match(/从\s*([东南西北上下])\s*(?:起顺数|顺数|往后数|往后走|后移)\s*(\d+)\s*格/);
  if (!m) return null;
  return rot(SEQ.六方, m[1], +m[2]);
}

function fZipai(q) {
  const m = q.match(/从\s*([梅兰竹菊琴棋书画风月云雪])\s*(?:后移|往后走|顺数|往后数)\s*(\d+)\s*位/);
  if (!m) return null;
  return rot(SEQ.字牌, m[1], +m[2]);
}

function fJiaocheng(q) {
  const m = q.match(/(\d+)\s*里[\s\S]*?(\d+)\s*里/);
  if (!m) return null;
  return String(Math.abs(+m[1] - +m[2])) + '里';
}

function fShulie(q) {
  const nums = (q.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  // 去掉题号里的数字（形如 第3-52题）
  const body = q.replace(/第\s*\d+\s*[-－]\s*\d+\s*[题回条]?/g, '');
  const arr = (body.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const a = arr.slice(0, 5);
  if (a.length < 3) return null;
  const d1 = a[1] - a[0], d2 = a[2] - a[1];
  if (Math.abs(d1 - d2) < 1e-9) return String(a[a.length - 1] + d1);      // 等差
  if (a[0] !== 0 && Math.abs(a[1] / a[0] - a[2] / a[1]) < 1e-9) {          // 等比
    const r = a[1] / a[0];
    return String(a[a.length - 1] * r);
  }
  return null;
}

function fTouzi(q) {
  const m = q.match(/掷出\s*(\d+)[\s\S]*?掷出\s*(\d+)/);
  if (!m) return null;
  return String(+m[1] + +m[2]);
}

function fZhangfang(q) {
  const m = q.match(/(\d+)\s*个[\s\S]*?每袋装\s*(\d+)\s*个/);
  if (!m) return null;
  return String(+m[1] % +m[2]) + '个';
}

function fChaboshi(q) {
  const m = q.match(/(\d+)\s*只[\s\S]*?每只吐\s*(\d+)\s*片[\s\S]*?吹走\s*(\d+)\s*片/);
  if (!m) return null;
  return String(+m[1] * +m[2] - +m[3]) + '片';
}

function fAnhao(q) {
  const m = q.match(/牌记\s*(\d+)[\s\S]*?牌记\s*(\d+)/);
  if (!m) return null;
  return String(+m[1] + +m[2]);
}

function fTiesuanpan(q) {
  const m = q.match(/两倍\s*(\d+)\s*加\s*(\d+)\s*再减\s*(\d+)/);
  if (!m) return null;
  return String(2 * +m[1] + +m[2] - +m[3]);
}

function fDanshuang(q) {
  const m = q.match(/数字\s*(\d+)/);
  if (!m) return null;
  return (+m[1]) % 2 === 0 ? '青门' : '黑门';
}

function fFenzhou(q) {
  // 分粥怪题：78 碗粥平均分给 5 桌，每桌至少几碗？ → floor(78/5)=15
  const m = q.match(/(\d+)\s*碗粥平均分给\s*(\d+)\s*桌/);
  if (!m) return null;
  const a = +m[1], b = +m[2];
  if (!b) return null;
  if (/至少|最少/.test(q)) return String(Math.floor(a / b)) + '碗';
  if (/最多/.test(q)) return String(Math.floor(a / b)) + '碗';
  return String(Math.floor(a / b)) + '碗';
}

// ---------- 新版题族（2026-11 服务器更新后新增） ----------

// 排队座位：N 人从左到右排坐，给约束求「从左数第N座是谁」
function fPaidui(q) {
  // 人数不写死：3~6 人皆可（今日题面均为 4 人，留余量防出题器扩容）
  const seatM = q.match(/^([^。]{2,60}?)在[^。]{0,18}?排坐/);
  if (!seatM) return null;
  const names = seatM[1].split('、').map(s => s.trim()).filter(s => s && s.length <= 8);
  if (names.length < 3 || names.length > 6) return null;
  const ask = q.match(/从左数第\s*([一二三四五六1-6])\s*座/);
  if (!ask) return null;
  const CN = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6 };
  const want = CN[ask[1]] || parseInt(ask[1], 10);
  const n = names.length;
  if (!want || want > n) return null;
  const idxOf = s => names.indexOf(String(s || '').trim());

  // 收集约束：p[i] = names[i] 的座位（0 起）
  const rules = [];
  let m;
  const reL = /(?:^|[。，、；：])\s*([^，。、；：]{1,8}?)最左/g;
  while ((m = reL.exec(q))) { const i = idxOf(m[1]); if (i >= 0) rules.push(p => p[i] === 0); }
  const reR = /(?:^|[。，、；：])\s*([^，。、；：]{1,8}?)最右/g;
  while ((m = reR.exec(q))) { const i = idxOf(m[1]); if (i >= 0) rules.push(p => p[i] === n - 1); }
  // 紧挨：A 紧挨 B 右侧 → p[A] = p[B] + 1
  const reA = /([^，。、；：]{1,8}?)紧挨([^，。、；：]{1,8}?)([左右])侧/g;
  while ((m = reA.exec(q))) {
    const a = idxOf(m[1]), b = idxOf(m[2]);
    if (a < 0 || b < 0) continue;
    const d = m[3] === '右' ? 1 : -1;
    rules.push(p => p[a] === p[b] + d);
  }
  // 相对：A 在 B 左边/右边（不要求相邻）；左边 = 座位号更小
  const reRel = /([^，。、；：]{1,8}?)在([^，。、；：]{1,8}?)(左边|右边)/g;
  while ((m = reRel.exec(q))) {
    const a = idxOf(m[1]), b = idxOf(m[2]);
    if (a < 0 || b < 0) continue;
    rules.push(m[3] === '左边' ? (p => p[a] < p[b]) : (p => p[a] > p[b]));
  }
  // 指定座次：X 坐第二座
  const reS = /([^，。、；：]{1,8}?)坐第\s*([一二三四五六1-6])\s*座/g;
  while ((m = reS.exec(q))) {
    const i = idxOf(m[1]);
    if (i < 0) continue;
    const w = CN[m[2]] || parseInt(m[2], 10);
    rules.push(p => p[i] === w - 1);
  }
  if (!rules.length) return null;

  // 全排列枚举（4 人仅 24 种），取唯一解
  const base = [];
  for (let i = 0; i < n; i++) base.push(i);
  const perms = [];
  (function perm(rest, cur) {
    if (!rest.length) { perms.push(cur.slice()); return; }
    for (let i = 0; i < rest.length; i++) {
      const nx = rest.slice(0, i).concat(rest.slice(i + 1));
      cur.push(rest[i]); perm(nx, cur); cur.pop();
    }
  })(base, []);
  const sols = perms.filter(p => rules.every(f => f(p)));
  if (sols.length !== 1) return null;
  const who = sols[0].indexOf(want - 1);
  return who >= 0 ? names[who] : null;
}

// 买饼/找零：数量×单价，按「最多可买 / 应找 / 还差 / 应收」取结果
function fMaibing(q) {
  if (!/文/.test(q)) return null;
  const U = '碟块张个碗盏壶袋只枚条盒份包笼串';
  const priceM = q.match(new RegExp('每\\s*([碟块张个碗盏壶袋只枚条盒份包笼串])\\s*(\\d+)\\s*文'));
  if (!priceM) return null;
  const unit = priceM[1], p = +priceM[2];
  if (!p) return null;
  const holdM = q.match(/(?:共有|只有|手头有?|拿|带了?|仅有|身上有|付了?|给了?|递了?|掏了?|交了?)\s*(\d+)\s*文/);
  const hold = holdM ? +holdM[1] : null;
  const buyM = q.match(new RegExp('买\\s*(\\d+)\\s*[' + U + ']'));
  const cntM = q.match(new RegExp('(\\d+)\\s*[' + U + ']'));
  const n = buyM ? +buyM[1] : (cntM ? +cntM[1] : null);
  // 只问「最多能买几X」：持有 ÷ 单价
  if (/最多|至少|能买几|可买几|买几/.test(q) && hold !== null) {
    return String(Math.floor(hold / p)) + unit;
  }
  if (n === null) {
    if (hold !== null && /多少|几/.test(q)) return String(Math.floor(hold / p)) + unit;
    return null;
  }
  const total = n * p;
  if (hold !== null && /找/.test(q)) return String(hold - total) + '文';
  if (hold !== null && /差|补/.test(q)) return String(total - hold) + '文';
  if (/应收|应付|共需|要多少|多少文/.test(q)) return String(total) + '文';
  return null;
}

// 辨物：条目「X为A、B」，按「符合A与B / 不是A、同时符合B / 符合A、同时不是B」筛选
function fBianwu(q) {
  if (q.indexOf('请找') < 0) return null;
  const items = [];
  const re = /([^，。；：:、\s]{1,6}?)(?:为|是)([^、，。；：:]{1,8})、([^、，。；：:]{1,8})/g;
  let m;
  while ((m = re.exec(q))) items.push({ name: m[1].trim(), f: [m[2].trim(), m[3].trim()] });
  if (items.length < 3) return null;

  const tail = q.slice(q.indexOf('请找'));
  const pos = [], neg = [];
  const reNeg = /不是\s*([^、，。；：的]{1,8})/g;
  while ((m = reNeg.exec(tail))) neg.push(m[1].trim());
  const noNeg = tail.replace(/不是\s*[^、，。；：的]{1,8}/g, '');
  const rePos = /符合\s*([^，。；：的]+)/g;
  while ((m = rePos.exec(noNeg))) {
    m[1].split(/与|和|及|、/).forEach(x => {
      const v = x.replace(/^(同时|并且)/, '').trim();
      if (v) pos.push(v);
    });
  }
  if (!pos.length && !neg.length) return null;

  const hit = items.filter(it =>
    pos.every(p => it.f.indexOf(p) >= 0) && neg.every(nn => it.f.indexOf(nn) < 0));
  return hit.length === 1 ? hit[0].name : null;
}

// 直路往返：沿同一直线走两段，求终点离起点几步
function fLaiwang(q) {
  if (!/几步|多少步/.test(q)) return null;
  const m = q.match(/向\s*([东南西北])\s*[行走]\s*(\d+)\s*步[^。]{0,14}?向\s*([东南西北])\s*[^。]{0,4}?走\s*(\d+)\s*步/);
  if (!m) return null;
  const d1 = m[1], n1 = +m[2], d2 = m[3], n2 = +m[4];
  const opp = { 东: '西', 西: '东', 南: '北', 北: '南' };
  const v = d1 === d2 ? n1 + n2 : (opp[d1] === d2 ? Math.abs(n1 - n2) : null);
  if (v === null) return null;
  return String(v) + '步';
}

// 方位合成：多次「往X走N步」，求终点在起点哪一方
function fFangwei(q) {
  if (!/哪一方|哪个方位|什么方位/.test(q)) return null;
  const steps = [];
  const stepRe = /[向往]\s*([东南西北])\s*走\s*(\d+)\s*步/g;
  let sm;
  while ((sm = stepRe.exec(q))) steps.push(sm);
  if (!steps.length) return null;
  const D = { 东: [1, 0], 西: [-1, 0], 南: [0, -1], 北: [0, 1] };
  let x = 0, y = 0;
  for (const s of steps) { const d = D[s[1]]; x += d[0] * +s[2]; y += d[1] * +s[2]; }
  const ew = x > 0 ? '东' : (x < 0 ? '西' : '');
  const ns = y > 0 ? '北' : (y < 0 ? '南' : '');
  const out = ew + ns;
  return out || '原地';
}

const RULES = [
  ['排队座位', fPaidui],
  ['买饼找零', fMaibing],
  ['柜前辨物', fBianwu],
  ['直路往返', fLaiwang],
  ['方位合成', fFangwei],
  ['五行转盘', fWuxing],
  ['天干暗记', fTiangan],
  ['地支暗记', fDizhi],
  ['生肖转盘', fShengxiao],
  ['醉汉问路', fLiufang],
  ['字牌轮换', fZipai],
  ['脚程怪题', fJiaocheng],
  ['怪数列', fShulie],
  ['骰子怪问', fTouzi],
  ['怪账房', fZhangfang],
  ['茶博士怪算', fChaboshi],
  ['暗号铺', fAnhao],
  ['铁算盘', fTiesuanpan],
  ['单双门', fDanshuang],
  ['分粥怪题', fFenzhou],
];

// 返回候选答案（可能多个写法，按优先级）
function solve(question) {
  const q = norm(question);
  const out = [];
  for (const [, fn] of RULES) {
    let v = null;
    try { v = fn(q); } catch (e) { v = null; }
    if (v != null) {
      const s = String(v).trim();
      if (out.indexOf(s) < 0) out.push(s);
      // 数字类：附带纯数字候选
      const n = numOf(s);
      if (n !== null && String(n) !== s) {
        const plain = String(n);
        if (out.indexOf(plain) < 0) out.push(plain);
      }
    }
  }
  return out;
}

// 在选项里挑答案，返回 0-based 索引，找不到返回 -1
function pick(question, options) {
  const cands = solve(question);
  if (!cands.length || !options || !options.length) return -1;
  const opts = options.map(o => norm(typeof o === 'string' ? o : o.text));
  // 1) 完全一致
  for (const c of cands) {
    const i = opts.findIndex(o => o === norm(c));
    if (i >= 0) return i;
  }
  // 2) 数字相等
  for (const c of cands) {
    const n = numOf(c);
    if (n === null) continue;
    const i = opts.findIndex(o => {
      const on = numOf(o);
      return on !== null && Math.abs(on - n) < 1e-9;
    });
    if (i >= 0) return i;
  }
  // 3) 包含关系（选项去掉单位后含答案）
  for (const c of cands) {
    const cn = norm(c).replace(/[个片里点步位格文碗袋壶灯张块碟条只枚]/g, '');
    if (!cn) continue;
    const i = opts.findIndex(o => o.replace(/[个片里点步位格文碗袋壶灯张块碟条只枚]/g, '') === cn);
    if (i >= 0) return i;
  }
  return -1;
}
    return { solve: solve, pick: pick, FAMILIES: RULES.map(function (r) { return r[0]; }) };
  })();

  // ================= 常量与工具 =================
  var LS_ON = 'jhq_on';
  var LS_BANK = 'jhq_bank_cache';
  var LS_LEARN = 'jhq_learned';
  var LS_STAT = 'jhq_stat';
  var LS_DONE = 'jhq_done_date';
  var BANK_URL_DEFAULT = 'http://106.75.10.99/bank.js';

  function $(id) { return document.getElementById(id); }
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function loadJSON(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function pad2(n) { return String(n).length < 2 ? '0' + n : String(n); }
  function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function visible(el) {
    if (!el) return false;
    var st;
    try { st = getComputedStyle(el); } catch (e) { return false; }
    if (st.display === 'none' || st.visibility === 'hidden') return false;
    var r = el.getBoundingClientRect();
    return r.width > 5 && r.height > 5;
  }

  // ================= 状态 =================
  // 开关改会话级（sessionStorage）：同一号位页面重载可续跑（挂机不断），
  // 但共享版各号位 WebView 数据互相隔离，A 号位开跑不会再把别的号位
  // 一起自动带跑 —— 那会让同账号多页面并发发命令，被服务器互踢断线
  var enabled = (function () {
    try { return sessionStorage.getItem(LS_ON) === '1'; } catch (e) { return false; }
  })();
  var learned = loadJSON(LS_LEARN, {});
  var stat = loadJSON(LS_STAT, { date: todayStr(), right: 0, wrong: 0, over: 0, ask: 0, src: { book: 0, calc: 0, guess: 0 } });
  var doneDate = (function () { try { return localStorage.getItem(LS_DONE) || ''; } catch (e) { return ''; } })();
  var bank = {};
  var bankRemoteVer = '';
  var pending = null;
  var lastKey = '';
  var lastAt = 0;
  var logs = [];
  var startBlockedUntil = 0;
  var alreadyCount = 0;
  var lastStart = 0;
  var finished = false;      // 本轮是否已结束（额度用尽等）
  var timers = [];          // 所有定时器，销毁时统一清理
  var styleEl = null;       // 注入的样式节点
  var chatLen = -1;         // 聊天区长度基线，用来识别「今日已经参加过」
  function setT(fn, ms) { var id = setInterval(fn, ms); timers.push(id); return id; }

  if (stat.date !== todayStr()) {
    stat = { date: todayStr(), right: 0, wrong: 0, over: 0, ask: 0, src: { book: 0, calc: 0, guess: 0 } };
    saveJSON(LS_STAT, stat);
  }

  function addLog(s, kind) {
    var d = new Date();
    var line = '[' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + '] ' + s;
    logs.push({ t: line, k: kind || '' });
    if (logs.length > 120) logs.shift();
    renderLog();
    try { console.log('[答题] ' + s); } catch (e) { }
  }

  // ================= 题库 =================
  function bankLoadBuiltin() {
    var b = {"《天龙八部》中，木婉清的父亲是谁？":"段正淳","马夫人的名字叫马敏":"错","三无三不手包括：无孔不入、无微不至、无所不为":"错","张无忌从苍猿的腹中得到了《九阴真经》":"错","古龙小说中，陆小凤最有名的外貌特征是什么？":"四条眉毛","郭襄喜欢的大哥哥是杨过":"对","落英神剑掌、兰花拂穴手、弹指神通、玉箫剑法、漫天花雨、逍遥游都是桃花岛武功":"错","在《笑傲江湖》中，华山派弟子里有一个爱玩猴子的是谁？":"陆大有","中国第二长的河流是什么？":"黄河","杨过被郭芙砍掉了左臂":"错","十二生肖中排在第三位的是什么？":"虎","“桃花影落飞神剑”的下联是“谁家玉笛听落梅”":"错","东方不败最爱的是令狐冲":"错","风清扬长期隐居在华山什么地方？":"思过崖","杨过用的玄铁重剑三尺多长，共重一百多斤":"错","欧阳锋的蛇阵最怕尿":"对","在梅超风和陈玄风盗取九阴真经之后，黄药师挑断了所有弟子的脚筋":"错","神雕中的新五绝为东邪黄药师、西狂杨过、南僧一灯、北侠郭靖、中顽童周伯通":"对","每天可完成20个师门任务":"对","余沧海是哪个门派的掌门？":"青城派","周芷若的师父是谁？":"灭绝师太","欧阳锋练了假的《九阴真经》后武功全失":"错","《鹿鼎记》中韦小宝的恩师之一，曾经以内力帮助小宝驱除海公公所下的剧毒，又为天地会总舵主，他的名字叫什么？":"陈近南","郭靖的母亲叫李萍":"对","陆大有是被华山派大师兄劳德诺杀死的":"对","杨过跟小龙女相约十年后3月8日相见":"错","丹青生「江南四友」之一，好酒、擅书法、好剑，奉东方不败之命看守任我行":"错","重阳节的传统活动是什么？":"登高","日月神教总坛设在光明顶":"错","《倚天屠龙记》中当阿离从武青婴口中得知无忌坠崖而亡时，悲情难当。她不知其时，张无忌就在她身边，只不过用的是化名，他所用的化名是什么？":"曾阿牛","石破天在侠客岛一共喝了4碗腊八粥":"错","《天龙八部》中，阿朱最终死于谁的掌下？":"萧峰","黄眉僧与延庆太子下棋时，黄眉僧的第三步棋下在『平位』三路":"对","在《笑傲江湖》中，不戒大师的妻子是什么人？":"尼姑","华山派因为《葵花宝典》分裂为剑气二宗":"对","岳不群是剑宗后人":"错","雷雨作者曹雨":"错","在《笑傲江湖》中，衡山派刘正风在金盆洗手时向朝廷买了个什么官？":"参将","《乾坤大挪移》心法共有第七层，只有创作者自己练成第七层":"错","汉族是中国人口最多的民族对吗？":"对","华山派因为《辟邪剑谱》,分裂为剑气二宗":"错","《雪山飞狐》中结尾，苗人凤与胡斐比武，前者此招只使出一半，全身已被胡斐树刀罩住。胡斐一刀即能克敌制胜，但从此恐怕再无颜面对苗若兰，倘若不劈下去，提撩剑白鹤舒翅使全，丧命的人就是他。那最后这一刀砍下去了么？":"不知道","九阴真经上卷记载了九阴白骨爪、摧心掌等武功":"错","《鹿鼎记》中韦小宝出生的地方是哪里？":"青楼","在《笑傲江湖》中，令狐冲受伤后，仪琳为他去偷了什么？":"西瓜","越女阿青跟白猿初学剑法的年龄是14岁":"错","笑傲江湖曲是由曲洋和刘正风合奏":"对","裘千丈的孪生兄弟是裘千尺":"错","金庸武侠小说《倚天屠龙记》的男主角是谁？":"张无忌","明教总共有十枚圣火令":"错","黄裳是黄蓉的父亲":"错","右手大拇指—手太阴肺经—少商剑。特点：剑路雄劲，颇有石破天惊，风雨大至之势。":"对","在《笑傲江湖》中，黑白子是江南四友中的老几？":"老二","郭靖的“降龙十八掌”是乔峰教的":"错","独孤求败武功绝学是《独孤九剑》说明他一生中用过9把剑":"错","《书剑恩仇录》中，陈家洛和乾隆在身世上是什么关系？":"兄弟","降龙十八掌的第一招是“龙战于野”":"错","中国最长的河流是什么？":"长江","金蛇锥共有二十五枚":"错","绝情谷情花之毒除了解药外还可用断肠花草解毒":"对","地球围绕太阳转一圈是多长时间？":"一年","王语嫣的表哥是谁？":"慕容复","独孤求败一生共用过4把剑":"对","陈玄风是被江南七怪合杀死":"错","在《笑傲江湖》中，田伯光上华山找令狐冲前在什么地方做了一件案子，从而引岳氏夫妇下山？":"延安","任盈盈用清心普善咒为令狐冲疗伤":"对","张无忌将乾坤大挪移的心法练到了第6层":"对","彝族的传统节日是什么？":"火把节","《鸳鸯刀》中，鸳鸯刀隐藏的四字秘密是什么？":"仁者无敌","《鹿鼎记》中以下哪一个不是韦小宝的名头？":"御前带刀伺卫首领","张无忌在冰火岛上的义父是谁？":"谢逊","太阳系有几大行星？":"8大行星","洪凌波、无双都是李莫愁的徒弟":"对","中国人口最多的少数民族是哪个？":"壮族","洪七公和欧阳锋都死在华山之巅":"对","郭蓉是郭芙的妹妹":"错","黑风双煞是指铜尸梅超风铁尸陈玄风":"错","《倚天屠龙记》中倚天剑和屠龙刀两件天下无敌的利器在相互碰撞中双双折断，露出了里面的秘密：倚天剑中藏有《九阴真经》中，屠龙刀中藏的秘密是什么？":"《武穆遗书》","《天龙八部》十大恶人分别是：段延庆、扈三娘、南海鳄神和云中燕":"错","《倚天屠龙记》中，周芷若继承的是哪个门派掌门？":"峨眉派","一阳指配合先天功是蛤蟆功的克星":"对","独孤求败埋的第4柄是柄已腐朽的木剑":"对","明朝的开国皇帝是谁？":"朱元璋","在《笑傲江湖》中，在仙霞岭、廿八铺伏击恒山派的是什么人？":"嵩山派","独孤求败用的第一把剑是一柄青光闪闪的利剑":"对","《雪山飞狐》中，苗人凤的绰号是什么？":"金面佛","在《笑傲江湖》中，岳不群住处叫什么？":"有所不为轩","《倚天屠龙记》中，赵敏的蒙古名字是什么？":"敏敏特穆尔","《笑傲江湖》中，东方不败宠信的人是谁？":"杨莲亭","木婉清的母亲是谁？":"秦红棉","王重阳创立的门派是什么？":"全真教","在《笑傲江湖》中，笑傲江湖中嵩山派仙鹤手姓氏名谁？":"陆柏","朱聪从杨康身上偷的绣花鞋上的字是“招”“亲”俩字":"错","黄蓉在桃花岛养了5条娃娃鱼":"错","在《神雕侠侣》中，小龙女与杨过约定相见之日是几月初几？":"三月初七","陆大有是华山派弟子":"对","《天龙八部》中虚竹是少林寺的第二十七代弟子":"错","张无忌是明教33代教主":"错","韦小宝七个老婆分别是苏荃、方怡、建安公主、曾柔、沐剑屏、双儿、阿珂":"错","《鹿鼎记》中身经百战的大将军，号称满州第一勇士，并且是四大辅臣之一的人是谁？":"鳌拜","《白马啸西风》中的女主角是谁？":"李文秀","《天龙八部》中万劫谷谷口大树上刻着几个大字是什么字？":"姓段者入此谷杀无赦","在《笑傲江湖》中，林平之被任盈盈关在哪里？":"梅庄地下","段正淳有秦红棉,甘宝宝,阮星竹,康敏,王夫人，马夫人等6位情人":"错","郭靖的师父“江南七怪”主要来自哪里？":"嘉兴","欧阳锋练了假的《九阴真经》后武功尽失":"错","降龙十八掌第一招亢龙有悔":"对","《天龙八部》中，段誉在无量山洞中学到的内功是什么？":"北冥神功","在《笑傲江湖》中，莫大先生的剑藏在什么地方？":"胡琴之中","在《笑傲江湖》中，令狐冲在梅庄用的什么化名？":"风二中","在第一次侠客岛邀请时，共有三十七人赴约喝粥":"对","赵敏的手下阿三别名“秃头天王”":"错","裘千仞后来随一灯大师出家后的法号是什么？":"慈恩","古墓派孙婆婆被王处一错手杀死":"错","《鹿鼎记》中，神龙教教主是谁？":"洪安通","天山童姥30年返童1次":"对","中秋节的传统食物是什么？":"月饼","五岳剑派掌门分别是（嵩山派）左冷禅，（华山派）岳不群，（恒山派）莫大，（衡山派）定静师太，（泰山派）天门道人":"错","袁承志是哪部小说中的主角？":"碧血剑","傻姑姓曲，是曲灵风的女儿":"对","郭芙小时候喝过豹奶":"错","在《神雕侠侣》中，绰号“小东邪”的是谁？":"郭襄","左冷禅是哪个门派的掌门？":"嵩山派","中国有多少个民族？":"56个","老顽童最怕毒蛇":"对","《倚天屠龙记》中武当派大弟子宋远桥独子宋青书之所以误入歧途的原因是什么？":"单恋周芷若","在《神雕侠侣》中，忽必烈是拖雷的第几子？":"第4子","飞雪连天射白鹿，笑书神侠倚碧鸳是金庸的14部作品":"对","笑傲江湖里令狐冲和任盈盈琴箫合奏的曲子叫《清心普善咒》":"对","任我行最佩服的三个人是：方证大师、风清扬、东方不败":"对","玄铁重剑三尺多长，共重一百多斤":"错","杨过在思过崖遇到了独孤求败的大雕":"错","中国古代四大美女中羞花的是谁？":"杨玉环","丐帮第十七代帮主洪七公，第十八代帮主黄蓉，第十九代帮主鲁有脚":"错","白眉鹰王的本名是什么？":"殷天正","金庸武侠小说《天龙八部》的三大男主角是谁？":"乔峰段誉虚竹","瞬息千里是白驼山庄的武功":"对","奥运会几年举办一次？":"4年","阿朱和阿碧是亲生姐妹":"错","鸳鸯双刀一长一短鸳刀短，上刻仁者，鸯刀长，上刻无敌":"错","陈玄风、梅超风偷取《九阴真经》后，黄药师把他剩下的徒弟都打断了双腿":"错","丐帮第二十一代帮主是耶律齐":"对","田伯光的江湖绰号是什么？":"万里独行","《神雕侠侣》中，公孙止的女儿是谁？":"公孙绿萼","石破天是哪部小说中的主角？":"侠客行","在《笑傲江湖》中，曲洋是曲非烟的什么人？":"爷爷","裘千尺和公孙止的女儿是谁？":"公孙绿萼","武三通的两个儿子为别是武修文和武修武":"错","《倚天屠龙记》中王保保是赵敏的兄长":"对","二次华山论剑时间间隔为二十年":"错","中国历史上第一个统一的封建王朝是哪个？":"秦朝","张无忌的父亲是谁？":"张翠山","洪七公自称生平杀过二百三十一人":"对","古龙小说中，楚留香因盗术高明常被称为什么？":"盗帅","春节是农历几月几日？":"正月初一","《天龙八部》中，萧峰的亲生父亲是谁？":"萧远山","黄蓉一共有3个孩子：郭芙、郭襄、郭破虏":"对","小昭的母亲是哪位明教护教法王？":"紫衫龙王","独孤求败剑冢共埋了5把剑，代表独孤求败剑法5个阶段":"错","三国有哪三个国家？":"魏蜀吴","《倚天屠龙记》中明教四大护法“紫白金青”，其中白指的是殷天正，其外号是什么？":"白眉鹰王","《天龙八部》中段誉学会六脉神剑的时候是天龙寺大敌当前的时候，这时的敌人是谁？":"鸠摩智","《射雕英雄传》中黑风双煞从黄药师那偷的武功秘笈是什么？":"九阴真经","《鹿鼎记》中顺治因伤心宠妃逝世，在五台山出家做了和尚，他所处的寺院是哪个？":"清凉寺","《射雕英雄传》中“东邪西毒南帝北丐中神通”中的中神通指的是谁？":"王重阳","《天龙八部》中，虚竹破解的棋局叫什么？":"珍珑棋局","独孤求败剑冢埋的第1把剑是紫薇软剑":"错","郭靖和黄蓉是在桃花岛认识的":"错","《天龙八部》中段誉被闪电貂咬到，毒倒在地不能动弹时，以下哪种毒物没有爬进他的嘴巴？":"剧毒青蛇","《倚天屠龙记》中，明教光明左使是谁？":"杨逍","神医华佗发明的麻醉药叫什么？":"麻沸散","后金的建立者是谁？":"努尔哈赤","《鹿鼎记》中，阿珂的生父是谁？":"李自成","《天龙八部》中虚竹破解了珍珑棋局，从而获得一身功力，他的这身功力来自谁？":"无崖子","《笑傲江湖》中，岳灵珊最后嫁给谁？":"林平之","三无三不手的第三招是“无微不至”":"错","英白罗是华山岳不群的徒弟":"对","在《笑傲江湖》中，林平之的曾祖林远图出家时的法号是什么？":"渡元","在《笑傲江湖》中，令狐冲改扮的军官是什么职位？":"参将","青翼蝠王的本名是什么？":"韦一笑","《鹿鼎记》中与韦小宝称兄道弟的小玄子真实身份是什么？":"康熙皇帝","在《笑傲江湖》中，云南五仙教用什么方法给令狐冲输血？":"水蛭","《倚天屠龙记》中少林僧人圆真的真名叫什么？":"成昆","《鹿鼎记》中，天地会总舵主是谁？":"陈近南","天龙八部中虚竹是少林寺第三十七代弟子":"对","独孤求败四十岁之前用的是紫微软剑":"错","《侠客行》中，石破天常被人误认为谁？":"石中玉","2024年是十二生肖的什么年？":"龙年","《倚天屠龙记》中蝶谷医仙胡青牛的妻子亦为同门师妹，也是他一生的生死冤家，她的名字叫什么？":"王难姑","杨康和穆念慈生下一个儿子，并帮他取了个名字叫杨过":"对","《碧血剑》中，袁承志的父亲是谁？":"袁崇焕","林家的辟邪剑法传自哪位先祖？":"林远图","何铁手的铁手是指他的右手":"错","在《笑傲江湖》中，衡山派“回风落雁剑法”共有几招？":"36招","《天龙八部》中以下武功中哪个不是段誉所习的？":"化骨绵掌","《雪山飞狐》中，胡一刀最重要的对手是谁？":"苗人凤","莫大先生是哪个门派的掌门？":"衡山派","2008年奥运会在哪个城市举办？":"北京","《天龙八部》中，阿紫的师父是谁？":"丁春秋","《射雕英雄传》中“东邪西毒南帝北丐中神通”中的南帝指的是谁？":"一灯大师","黄河四鬼是候通海的徒弟":"错","《射雕英雄传》中“东邪西毒南帝北丐中神通”中的西毒指的是谁？":"欧阳锋","独孤九剑第四招为破剑式":"错","《天龙八部》中以下哪个女孩不是段正淳的女儿？":"阿碧","在《笑傲江湖》中，五岳剑派中恒山派哪位师太脾气最暴躁？":"定逸","杨不悔是杨过的女儿":"错","金轮法王擅使金、银、铜、铁、铝五轮，因此得到“五轮法王”、“金轮法王”等称号":"错","陈家洛是哪个组织的总舵主？":"红花会","中秋节是农历几月几日？":"八月十五","萧峰为救段誉，拿住慕容复的太阳穴，才让段誉逃过的那一笔之厄":"错","《碧血剑》中，袁承志的师父是谁？":"穆人清","梁子翁最拿手的暗器是“子午透骨钉”":"对","丐帮中至少要8袋弟子才算长老":"错","疯疯癫癫的欧阳锋死之前回复了记忆":"对","《天龙八部》中，最终揭露的“带头大哥”是谁？":"玄慈","《雪山飞狐》中胡一刀的夫人是怎么死的？":"自刎","《鹿鼎记》中神龙教教众平时对教主喊得最多的一句口号是什么？":"仙福永享","飞狐外传中七星海棠是天下第一毒物":"错","《天龙八部》中，王语嫣的母亲通常被称作什么？":"王夫人","古龙的七武器中最厉害的武器是拳头":"对","杨过的父亲是谁？":"杨康","独孤求败埋的第三把剑是紫微软剑":"错","《倚天屠龙记》中张无忌在蝴蝶谷为驱毒修行的武功是什么？":"九阳真经","宋朝的开国皇帝是谁？":"赵匡胤","在《神雕侠侣》中，武三通是一灯大师座下四大弟子中的哪一位？":"耕","右手食指—手阳明大肠经—商阳剑。特点：巧妙灵活，难以捉摸。":"对","《鹿鼎记》中海大富海公公让韦小宝去上书房寻找的一本书是什么书？":"四十二章经","在《神雕侠侣》中，西山一窟鬼和神雕侠约在哪里决斗？":"倒马坪","在《笑傲江湖》中，令狐冲和群豪被困少林寺，最后如何下山的？":"从密道下山","赵敏手下的阿三别名火头工坨":"对","《笑傲江湖》中，传授令狐冲独孤九剑的人是谁？":"风清扬","傣族的传统节日是什么？":"泼水节","杨过的师父是全真教的赵志平":"错","独孤求败埋的第二把剑是一个长石片条":"对","在《笑傲江湖》中，刘正风选在哪一个时刻洗手？":"午时","射雕中的江湖五绝为东海桃花岛的黄药师，西域白驼山的欧阳锋，南方大理国的段智兴，北方乞丐头洪七公，以及中央全真教的王重阳":"对","疯疯癫癫的欧阳锋死之前恢复了记忆":"对","孙婆婆是被王重阳杀死的":"错","郭芙和郭襄是孪生姐妹":"错","祖千秋的喝酒所用酒杯的理论，葡萄美酒配月光杯":"对","《鹿鼎记》中，韦小宝的母亲叫什么？":"韦春芳","黄药师居住的岛屿叫什么？":"桃花岛","俞岱岩依据张三丰所授之武功，自创的“虎爪绝户手”":"错","《天龙八部》中，虚竹原本是哪一派弟子？":"少林寺","在《神雕侠侣》中，为了阻挠郭靖返回襄阳，金轮法王射出五箭":"对","《倚天屠龙记》中明教的光明左使杨逍与峨眉派女侠纪晓芙所生的女儿叫什么？":"杨不悔","韦小宝在天地会中担任哪个堂的香主？":"青木堂","郭靖和欧阳克在桃花岛比武，左手使一招龙战于野，右手使一招亢龙有悔":"错","二次华山论剑，间隔时间二十年":"错","萧峰和段誉的年龄差距为十一年":"对","《倚天屠龙记》中，金毛狮王谢逊的义子是谁？":"张无忌","《倚天屠龙记》中明教四大护法“紫白金青”，其中紫指的是黛绮丝，其外号是什么？":"紫衫龙王","天山童姥第三次返老还童是在97岁":"错","在《笑傲江湖》中，田伯光被谁逼迫上华山请令狐冲？":"不戒","胡斐的父亲是谁？":"胡一刀","降龙十八掌第二招是飞龙在天。":"对","胡斐是哪部小说中的重要人物？":"飞狐外传","《倚天屠龙记》中明教四大护法“紫白金青”，其中青指的是韦一笑，其外号是什么？":"青翼蝠王","在《笑傲江湖》中，江南梅庄二庄主黑白子所练的纯阴功夫叫什么？":"玄天指","左手无名指—手少阳三焦经—关冲剑。特点：以拙滞古朴取胜。":"错","洪七公断了右手无名指":"错","三无三不手的第二招是“无所不为”":"错","七夕节又称为什么？":"乞巧节","江南七怪”中全金发死的最早":"错","在《笑傲江湖》中，令狐冲改扮的军官名叫什么？":"吴天德","“铜尸”梅超风和“铁尸”陈玄风都是黄药师的徒弟":"错","《倚天屠龙记》中，明教光明右使是谁？":"范遥","人体最大的器官是什么？":"皮肤","“冲灵剑法”令狐冲和岳灵珊合创,厉害无比":"错","韦小宝的七个老婆，他第一个遇见的是沐剑屏":"对","《书剑恩仇录》中，霍青桐的妹妹是谁？":"香香公主","《笑傲江湖》中，任我行长期被囚禁在哪里？":"西湖梅庄","成昆在少林寺出家时的法号是圆寂":"错","中国最高的山峰是什么？":"珠穆朗玛峰","韦小宝七个老婆中，他最喜欢阿珂":"错","《侠客行》中，侠客岛派出的张三李四合称什么？":"赏善罚恶二使","右手中指一手厥阴心包经一中冲剑，特点大开大阔，气势雄迈。":"对","小龙女所在的门派是什么？":"古墓派","独孤求败三十五岁时候用的是玄铁重剑":"对","《倚天屠龙记》中，张无忌后来成为哪个教派的教主？":"明教","虚竹的母亲是叶二娘":"对","明教的总坛在黑木崖":"错","紫衫龙王的本名是什么？":"黛绮丝","篮球比赛中一队有多少人？":"5人","冲灵剑法为冲虚道长所创":"错","《天龙八部》中段誉假扮慕容复解救丐帮的时候，看到墙壁上写有几个字是什么字？":"以彼之道还施彼身","在《笑傲江湖》中，田伯光凭着自己的一项什么本事救出被岳不群关起来的恒山弟子？":"嗅觉","裘千仞是裘千丈的哥哥":"错","丘处机在天罡北斗阵中占“天权”位":"对","《笑傲江湖》中，刘正风结交的日月神教长老是谁？":"曲洋","《射雕英雄传》中“东邪西毒南帝北丐中神通”中的东邪指的是谁？":"黄药师","《倚天屠龙记》中朱元璋的身份是什么？":"明教凤阳分坛坛主","郭襄的生日是十月十五":"错","成不忧、封不平、包不同都是华山剑宗后人":"错","第二次华山论剑王重阳武功天下第一":"错","明教共有十枚圣火令":"错","老不死是老头子的女儿":"对","尹志平是“长春子丘处机”的徒弟":"对","《侠客行》中，石清和闵柔夫妇来自哪个门派？":"玄素庄","《天龙八部》中苏星河摆下珍珑棋局的目的是什么？":"除掉丁春秋","郭靖会使的武功有：降龙十八掌，越女剑法，金龙鞭法，一阳指":"错","蒙古族的传统节日是什么？":"那达慕大会","独孤求败剑冢埋的第3把剑是无名利剑":"错","《天龙八部》中，段延庆在四大恶人中的称号是什么？":"恶贯满盈","在《笑傲江湖》中，令狐冲比岳灵珊大几岁？":"8岁","郭靖养了两只神雕故人称神雕大侠":"错","韦小宝的父亲是韦一笑":"错","《神雕侠侣》中，绝情谷谷主是谁？":"公孙止","赵敏被周芷若的九阴毒爪抓伤左肩近颈":"错","在《笑傲江湖》中，余沧海的师傅叫什么？":"长青子","胡斐是胡一刀的父亲":"错","独孤求败埋的第一把剑是紫微软剑":"错","《射雕英雄传》中，瑛姑心中念念不忘的人是谁？":"周伯通","乔峰曾任哪个帮派帮主？":"丐帮","水的沸点是多少摄氏度？":"100度","定闲师太是哪个门派的掌门？":"恒山派","仙人舞剑的两个人是无涯子、李秋水":"对","任盈盈在日月神教中的身份是什么？":"圣姑","《鹿鼎记》中以下哪个女孩不是韦小宝的老婆？":"陈圆圆","中国国花是什么？":"牡丹","宋青书最后被张无忌杀死":"错","岳灵珊被令狐冲打掉到山谷里的剑是“碧血剑”":"错","黄蓉师承“北丐”洪七公的三十路“打狗棒法”，并继承丐帮帮主之位，成为了丐帮创立以来第二位女帮主":"错","黄蓉在铁掌峰中了裘千尺的铁砂掌":"错","在《笑傲江湖》中，令狐冲自称站着打，在普天下武林之中，排名第几？":"第八十九名","《天龙八部》中天山童姥与李秋水的关系是什么？":"师姐妹","峨嵋派第二代掌门是灭绝师太":"错","水的分子式是什么？":"H2O","三无三不手第二招是无微不至":"错","《雪山飞狐》中外号雪山飞狐的人是谁？":"胡斐","《碧血剑》中，金蛇郎君的本名是什么？":"夏雪宜","《射雕英雄传》中“西毒”欧阳锋是欧阳克的什么人？":"父亲","段誉和乔峰喝酒作弊，酒从其食指流出":"错","张翠山的妻子是谁？":"殷素素","昆仑三圣何足道是琴圣、棋圣、剑圣":"对","韦小宝第一个遇见的人是沐剑屏":"对","《鹿鼎记》中韦小宝的老婆之一苏荃是什么教的教主夫人？":"神龙教","《射雕英雄传》天下五绝为：黄药师，欧阳锋，洪七公，段智兴，王重阳":"对","岳不群是哪个门派的掌门？":"华山派","独孤求败使用紫薇软剑误伤义士，后来把紫薇软剑埋在剑冢":"错","《神雕侠侣》中，郭襄后来创立了哪个门派？":"峨眉派","在《笑傲江湖》中，辟邪剑法共有多少招？":"72","端午节是为了纪念谁？":"屈原","唐朝的开国皇帝是谁？":"李渊","《九阴真经》分为上、中、下三卷":"错","《鹿鼎记》中，韦小宝效力的清朝皇帝是谁？":"康熙","郭靖少年时期主要成长在哪里？":"蒙古草原","《射雕英雄传》中“东邪西毒南帝北丐中神通”中的北丐指的是谁？":"洪七公","杜百当和易三娘是被周芷若害死的":"对","大理段氏最有代表性的指法是什么？":"一阳指","在《笑傲江湖》中，在华山思过崖顶上，令狐冲以什么剑法对岳灵珊的玉女剑十九式？":"青城松风剑法","游坦之头上的铁罩是阿紫帮他去掉的":"错","汉朝的开国皇帝是谁？":"刘邦","《天龙八部》中，苏星河的外号是什么？":"聪辩先生","《天龙八部》中星宿派的祖师是谁？":"丁春秋","《倚天屠龙记》中明教四大护法“紫白金青”，其中金指的是谢逊，其外号是什么？":"金毛狮王","《倚天屠龙记》中倚天剑和屠龙刀两件天下无敌的利器在相互碰撞中双双折断，露出了里面的秘密：屠龙刀中藏有《武穆遗书》中，倚天剑中藏的秘密是什么？":"《九阴真经》","中国古代四大美女中沉鱼的是谁？":"西施","在《神雕侠侣》中，小龙女与杨过约定多少年后相会？":"16年","在《神雕侠侣》中，潇湘子用的是什么武器？":"哭丧棒","桃谷仙分别为桃根仙、桃树仙、桃枝仙、桃叶仙丶桃花仙丶桃实仙":"错","陈玄风的练门在肚脐梅超风的练门在舌头":"对","《鹿鼎记》中被封为平西王的人是谁？":"吴三桂","东方不败修炼的秘籍是什么？":"葵花宝典","足球比赛中一队有多少人？":"11人","在《笑傲江湖》中，恒山派定逸、定闲两位师太是被谁所杀？":"岳不群","《天龙八部》中段正淳一共有六个女人":"对","十二生肖中排在第二位的是什么？":"牛","《雪山飞狐》中胡一刀为使苗人凤安心比武，居然夜里来回几百里用学了一天的苗家剑法杀了苗的仇家。这个仇家的名字叫什么？":"商剑鸣","中国古代四大美女中闭月的是谁？":"貂蝉","金庸武侠小说《射雕英雄传》的男主角是谁？":"郭靖","韦小宝抄鳌拜家,一共一百十万两银子，另外还有两串明珠，一只翡翠雕成的玉马、强力匕首和防弹背心":"错","穆念慈绣花鞋上的字是招亲":"错","穆念慈身上的绣花鞋上的字是“武”“亲”":"对","张三丰创立的门派是什么？":"武当派","中国古代四大发明是什么？":"造纸术印刷术指南针火药","在《笑傲江湖》中，下面谁没有参加围攻东方不败？":"任盈盈","《天龙八部》中，丁春秋创立的门派是什么？":"星宿派","岳不群、成不忧、封不平、卓不凡是师兄弟":"错","《倚天屠龙记》中，张无忌的母亲是谁？":"殷素素","傻姑是曲灵风的女儿":"对","张无忌是明教的第三十三代教主":"错","元朝的建立者是谁？":"忽必烈","古龙《多情剑客无情剑》的重要人物“小李探花”是谁？":"李寻欢","《笑傲江湖》中被撕成碎片的华山高手是丛不弃":"错","人体有多少块骨头？":"206块","在《笑傲江湖》中，魔教长老曲洋喜欢用什么乐器？":"瑶琴","在《笑傲江湖》中，任我行被东方不败关了多少年？":"十二年","陈玄风的练门在肚脐，梅超风的练门在舌头下面":"对","太阳系中最大的行星是什么？":"木星","《倚天屠龙记》中，屠龙刀内藏的兵书是什么？":"武穆遗书","中国的首都是哪里？":"北京","《射雕英雄传》中，洪七公曾任哪个帮派帮主？":"丐帮","孟星魂是流星蝴蝶剑里的人物":"对","杨过在断肠崖吟的“十年生死两茫茫”是苏东坡的词":"对","《连城诀》中，唐诗剑法牵涉到什么秘密？":"连城宝藏","黄药师考验郭靖欧阳克吹的曲子叫碧海潮生曲":"对","《天龙八部》中，慕容复一心想复兴哪个旧国？":"大燕","中国古代四大美女中落雁的是谁？":"王昭君","三无三不手是李莫愁自创的武功":"对","在《笑傲江湖》中，丹青生是江南四友中的老几？":"老四","“龙象般若功”是至高无上的护法神功，共分十层，功力成倍递增，越是往后，越难进":"错","金毛狮王的本名是什么？":"谢逊","《鹿鼎记》中假冒的皇太后真实身份是神龙教的教徒，奉命进宫寻找四十二章经，她的真名叫什么？":"毛东珠","梅超风、陈玄风、余沧海都会摧心掌":"对","《绝代双骄》中，花无缺出身于哪个地方？":"移花宫","端午节的传统食物是什么？":"粽子","《射雕英雄传》中，陆乘风居住的庄子叫什么？":"归云庄","金乌刀法是专门克制雪山剑法":"对","华山掌门岳不群最后被仪琳所杀":"对","《连城诀》中，狄云的师父是谁？":"戚长发","《笑傲江湖》中，令狐冲学到的剑法绝学是什么？":"独孤九剑","《倚天屠龙记》中张无忌在光明顶秘道中，为顺小昭之意学会的武功是什么？":"乾坤大挪移心法","中国面积最大的省级行政区是什么？":"新疆","金庸先生有十四部著名小说，组成一句对联，即“飞雪连天射白鹿，笑书神侠倚碧鸳”":"对","任盈盈的父亲是谁？":"任我行","金庸武侠小说《神雕侠侣》的男主角是谁？":"杨过","在《神雕侠侣》中，杨过在哪里得知父亲有关的事情？":"铁枪庙","乾坤大挪移心法有七层，张无忌练到了第七层":"错","中国历史上唯一的女皇帝是谁？":"武则天","《倚天屠龙记》中玄冥二老，一个叫“鹿杖客”，一个叫“鹤笔翁”，他们练成威名无人能及的武功叫什么？":"玄冥神掌","《笑傲江湖》中，任我行的女儿是谁？":"任盈盈","韦小宝最喜欢的人是阿珂":"错","《笑傲江湖》中，梅庄四友的老大是谁？":"黄钟公","杨过的“黯然消魂掌”共有16招":"错","林平之的外公叫王元霸":"对","天门道人是哪个门派的掌门？":"泰山派","令狐冲的授业师父是谁？":"岳不群","韦一笑是韦小宝的父亲":"错","端午节是农历几月几日？":"五月初五","《本草纲目》的作者是谁？":"李时珍","在《笑傲江湖》中，五霸冈之会后，有数十名江湖朋友被任盈盈发配到哪里了？":"蟠龙岛","金庸武侠小说《笑傲江湖》的男主角是谁？":"令狐冲","任盈盈用“清心普善咒曲”为令狐疗伤":"对","叶二娘是虚竹的母亲":"对","令狐冲和岳灵珊一起演奏《笑傲江湖》曲":"错","郭靖是梁山好汉郭啸天的后人":"错","清明节的传统活动是什么？":"扫墓","“桃谷仙”分别为桃根仙、桃树仙、桃枝仙、桃叶仙、桃花仙、桃实仙":"错","天山童姥30年返老还童一次":"对","在《笑傲江湖》中，令狐冲和群豪上少林寺救任盈盈，少林寺有何对策？":"坚壁清野","《倚天屠龙记》中年幼的张无忌随父母回到中原的途中目睹了父母双亡，同时他自己也被打伤，打伤张无忌的人是谁？":"玄冥二老","江南七怪死的最早的是全金发":"错","段誉和乔峰喝酒时作弊，酒从中指流出":"错","《天龙八部》四大恶人分别是：段延庆、扈三娘、南海鳄神和云中燕":"错","黄蓉的父亲是谁？":"黄药师","明教总坛设在黑木崖":"错","《连城诀》中，丁典深爱的人是谁？":"凌霜华","葵花宝典的作者是东方不败":"错","十二生肖中排在第一位的是什么？":"鼠","《天龙八部》中天山童姥控制三十六洞洞主、七十二岛岛主听其使唤，令人闻之丧胆的手法是什么？":"生死符","《天龙八部》中，游坦之后来在丐帮使用的名字是什么？":"庄聚贤","《神雕侠侣》中，杨过断臂后主要使用的兵器是什么？":"玄铁重剑","令狐冲口中的天下三毒是尼姑、金线蛇、砒霜":"对","独孤求败剑冢埋的第4把剑是腐朽的木剑":"对","在《神雕侠侣》中，金轮法王骗周伯通盗旗，在洞中暗藏了什么毒物？":"彩雪蛛","赵敏的神箭八雄都叫什么名字——赵一伤，钱二败，孙三毁，李四摧，周五输，吴破，郑七灭，王八公":"错","在《笑傲江湖》中，青城群弟子夤夜练剑练的是什么剑法？":"辟邪剑法","樵夫、阿林、书生、小宋在墙边从左到右排坐。樵夫最左，小宋紧挨樵夫右侧，书生最右。从左数第3座是谁？":"阿林","柜前辨物：庚袋为白色、无绳；丙袋为白色、有绳；己袋为红色、有绳；甲袋为红色、无绳；请找同时符合红色与无绳的一件。":"甲袋","沿同一直路从竹亭向北行3步，随后向南回走2步。终点离起点几步？":"1步","掌柜记账：客人点了2碟桂花糕，每碟5文，应收多少文？":"10文","由驿站出发，先往南走1步，再往南走3步。按固定方位看，终点位于起点的哪一方？":"南","柜前辨物：丁壶为凉茶、淡茶；甲壶为热茶、淡茶；己壶为凉茶、浓茶；庚壶为热茶、浓茶；请找同时符合热茶与浓茶的一件。":"庚壶","客人拿7文买2碟红豆糕，每碟3文，掌柜应找多少文？":"1文","按本轮所列特征选物：丙灯为红色、大号；己灯为红色、小号；甲灯为蓝色、小号；戊灯为蓝色、大号；请找同时符合蓝色与大号的一件。":"戊灯","客人共有8文，绿豆糕每碟4文，只买整碟，最多可买几碟？":"2碟","客人拿8文买2盏茉莉茶，每盏3文，掌柜应找多少文？":"2文","樵夫、小秦、老何、镖师在茶棚内从左到右排坐。樵夫最右，老何紧挨樵夫左侧，小秦最左。从左数第3座是谁？":"老何","镖师、阿林、老何、小秦在檐下从左到右排坐。小秦最右，镖师紧挨小秦左侧，阿林最左。从左数第3座是谁？":"镖师","行路辨方：从山亭向北走1步，再向北走2步。方向始终按东南西北，终点在山亭的哪一方？":"北","茶馆找零：梅花酥每块2文，买2块，付7文，应找回多少文？":"3文","茶馆购货：菊花茶每盏3文，带6文，不赊账，最多能买几盏？":"2盏","茶馆购货：绿豆糕每碟3文，带6文，不赊账，最多能买几碟？":"2碟","渔夫、小秦、阿林、阿云在茶棚内从左到右排坐。阿林最右，小秦紧挨阿林左侧，阿云最左。从左数第3座是谁？":"小秦","直路往返：从城门向东走7步，再向西走6步。终点与起点直线相隔几步？":"1步","直路往返：从石桥向东走1步，再向西走2步。终点与起点直线相隔几步？":"1步","直路往返：从渡口向南走3步，再向北走2步。终点与起点直线相隔几步？":"1步","茶馆算账：绿豆糕每碟4文，买2碟，共需付多少文？":"8文","小周、阿云、阿林、渔夫在柜台前从左到右排坐。阿林最左，阿云紧挨阿林右侧，渔夫最右。从左数第3座是谁？":"小周","柜前辨物：辛袋为红色、有绳；戊袋为白色、无绳；丁袋为红色、无绳；庚袋为白色、有绳；请找符合红色、同时不是无绳的一件。":"辛袋","按本轮所列特征选物：己牌为方形、木制；戊牌为方形、铜制；丙牌为圆形、铜制；乙牌为圆形、木制；请找同时符合方形与铜制的一件。":"戊牌","书生、樵夫、阿云、阿青在长案旁从左到右排坐。樵夫最左，书生紧挨樵夫右侧，阿青最右。从左数第2座是谁？":"书生","掌柜记账：客人点了3盏龙井茶，每盏6文，应收多少文？":"18文","行路辨方：从驿站向北走1步，再向北走3步。方向始终按东南西北，终点在驿站的哪一方？":"北","樵夫、渔夫、书生、阿林在柜台前从左到右排坐。书生紧挨樵夫右侧，阿林紧挨书生右侧，渔夫在阿林右边。从左数第2座是谁？":"书生","柜前辨物：乙袋为白色、无绳；戊袋为白色、有绳；己袋为红色、有绳；丁袋为红色、无绳；请找同时符合白色与无绳的一件。":"乙袋","买2张芝麻饼需按每张3文计，客人只有5文，还须补多少文？":"1文","柜前辨物：乙袋为白色、有绳；己袋为红色、无绳；丁袋为白色、无绳；甲袋为红色、有绳；请找同时符合红色与有绳的一件。":"甲袋","柜前辨物：甲袋为红色、无绳；丁袋为红色、有绳；己袋为白色、有绳；辛袋为白色、无绳；请找同时符合红色与无绳的一件。":"甲袋","行路辨方：从渡口向北走5步，再向东走2步。方向始终按东南西北，终点在渡口的哪一方？":"东北","茶馆算账：山泉茶每盏4文，买3盏，共需付多少文？":"12文","直路往返：从竹亭向北走3步，再向南走4步。终点与起点直线相隔几步？":"1步","小周、老何、渔夫、小秦在茶棚内从左到右排坐。小周最左，老何紧挨小周右侧，小秦最右。从左数第3座是谁？":"渔夫","茶馆购货：芝麻饼每张6文，带12文，不赊账，最多能买几张？":"2张","行路辨方：从林口向西走1步，再向南走2步。方向始终按东南西北，终点在林口的哪一方？":"西南","直路往返：从山亭向南走1步，再向北走2步。终点与起点直线相隔几步？":"1步","按本轮所列特征选物：戊袋为红色、有绳；丙袋为红色、无绳；辛袋为白色、无绳；甲袋为白色、有绳；请找符合红色、同时不是无绳的一件。":"戊袋","按本轮所列特征选物：甲壶为凉茶、淡茶；己壶为热茶、淡茶；丁壶为热茶、浓茶；庚壶为凉茶、浓茶；请找同时符合凉茶与浓茶的一件。":"庚壶","柜前辨物：辛灯为蓝色、小号；乙灯为红色、大号；庚灯为红色、小号；甲灯为蓝色、大号；请找同时符合红色与大号的一件。":"乙灯","沿同一直路从药铺向西行4步，随后向东回走2步。终点离起点几步？":"2步","茶馆找零：龙井茶每盏5文，买2盏，付13文，应找回多少文？":"3文","书生、小秦、老陈、小周在茶棚内从左到右排坐。老陈最右，小周紧挨老陈左侧，书生最左。从左数第2座是谁？":"小秦","小秦、阿青、老陈、樵夫在檐下从左到右排坐。阿青最右，小秦紧挨阿青左侧，老陈最左。从左数第3座是谁？":"小秦","按本轮所列特征选物：己灯为蓝色、大号；甲灯为红色、大号；乙灯为红色、小号；庚灯为蓝色、小号；请找同时符合蓝色与小号的一件。":"庚灯","老陈、阿林、阿青、阿云在墙边从左到右排坐。老陈坐第二座，阿云最右，阿林在阿青左边。从左数第3座是谁？":"阿青","直路往返：从石桥向北走4步，再向南走5步。终点与起点直线相隔几步？":"1步","直路往返：从牌坊向东走3步，再向西走4步。终点与起点直线相隔几步？":"1步","镖师、阿云、樵夫、小秦在墙边从左到右排坐。镖师最右，阿云紧挨镖师左侧，樵夫最左。从左数第3座是谁？":"阿云","柜前辨物：丙牌为圆形、木制；庚牌为圆形、铜制；甲牌为方形、木制；己牌为方形、铜制；请找符合方形、同时不是木制的一件。":"己牌","客人共有16文，绿豆糕每碟6文，只买整碟，最多可买几碟？":"2碟","茶馆算账：绿豆糕每碟8文，买4碟，共需付多少文？":"32文","茶馆找零：碧螺春每盏4文，买2盏，付11文，应找回多少文？":"3文","直路往返：从古井向南走5步，再向北走2步。终点与起点直线相隔几步？":"3步","樵夫、小周、阿青、书生在窗边从左到右排坐。阿青最左，小周紧挨阿青右侧，樵夫最右。从左数第2座是谁？":"小周","茶馆购货：菊花茶每盏5文，带10文，不赊账，最多能买几盏？":"2盏","柜前辨物：丁袋为白色、有绳；辛袋为白色、无绳；庚袋为红色、有绳；乙袋为红色、无绳；请找同时符合白色与无绳的一件。":"辛袋","柜前辨物：丁灯为红色、大号；甲灯为蓝色、小号；己灯为红色、小号；戊灯为蓝色、大号；请找同时符合蓝色与小号的一件。":"甲灯","茶馆补款：碧螺春每盏8文，买3盏，手头只有21文，还差多少文？":"3文","直路往返：从药铺向北走3步，再向南走7步。终点与起点直线相隔几步？":"4步","由城门出发，先往西走3步，再往西走2步。按固定方位看，终点位于起点的哪一方？":"西","茶馆算账：龙井茶每盏7文，买3盏，共需付多少文？":"21文","按本轮所列特征选物：己壶为热茶、淡茶；戊壶为凉茶、淡茶；丁壶为热茶、浓茶；乙壶为凉茶、浓茶；请找符合热茶、同时不是淡茶的一件。":"丁壶","书生、老何、小周、渔夫在长案旁从左到右排坐。书生最左，渔夫紧挨书生右侧，老何最右。从左数第3座是谁？":"小周","回族的传统节日是什么？":"开斋节","黄药师大徒弟：曲灵风，陈玄风，梅超风，乘风，冯默风，刘正风":"错","“飞雪连天射白鹿，笑书神侠倚碧鸳”中的“书”指哪部小说？":"书剑恩仇录","《射雕英雄传》中，铁掌帮帮主是谁？":"裘千仞","天干暗记第4-70题：十天干中，从戊 往后数 5 位是什么？":"癸","铁算盘第4-74题：两倍18 加 3 再减 7，得多少？":"32","分粥怪题第4-79题：41 碗粥平均分给 3 桌，每桌至少几碗？":"13碗","生肖转盘第4-136题：从猴 开始往后数 1 位，落在哪个生肖？":"鸡","字牌轮换第4-142题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从竹 后移 3 位是哪张？":"棋","字牌轮换第4-14题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从书 后移 1 位是哪张？":"画","天干暗记第4-150题：十天干中，从戊 往后数 5 位是什么？":"癸","分粥怪题第4-64题：89 碗粥平均分给 6 桌，每桌至少几碗？":"14碗","茶博士怪算第4-19题：18 只茶壶每只吐 9 片茶叶，又被风吹走 4 片，还剩几片？":"158片","脚程怪题第4-59回：卖茶人 从大理 走 48 里，胖捕快 走 24 里，相差多少里？":"24里","骰子怪问第4-77题：一枚骰子掷出 3，另一枚掷出 2，点数和是多少？":"5","生肖转盘第4-88题：从猴 开始往后数 1 位，落在哪个生肖？":"鸡","地支暗记第4-71题：十二地支中，从卯 往后数 1 位是什么？":"辰","五行转盘第4-89题：按木火土金水循环，从金 往后走 2 步是？":"木","五行转盘第4-73题：按木火土金水循环，从土 往后走 2 步是？":"水","单双门第4-60题：规矩说偶数走青门，奇数走黑门，数字 20 应走哪门？":"青门","铁算盘第4-58题：两倍21 加 8 再减 9，得多少？":"41","怪账房第4-98题：60 个竹签 每袋装 8 个，最后剩下几个？":"4个","生肖转盘第4-120题：从龙 开始往后数 1 位，落在哪个生肖？":"蛇","天干暗记第4-102题：十天干中，从庚 往后数 4 位是什么？":"甲","怪数列第4-116题：4，10，16，22，下一项是多少？":"28","地支暗记第4-55题：十二地支中，从亥 往后数 2 位是什么？":"丑","分粥怪题第4-95题：75 碗粥平均分给 10 桌，每桌至少几碗？":"7碗","暗号铺第4-129条：若赤 牌记 8，黄 牌记 5，两牌相加是多少？":"13","铁算盘第4-10题：两倍7 加 6 再减 6，得多少？":"14","地支暗记第4-23题：十二地支中，从卯 往后数 4 位是什么？":"未","暗号铺第4-17条：若黑 牌记 4，白 牌记 2，两牌相加是多少？":"6","地支暗记第4-7题：十二地支中，从亥 往后数 5 位是什么？":"辰","暗号铺第4-65条：若黑 牌记 7，白 牌记 2，两牌相加是多少？":"9","单双门第4-76题：规矩说偶数走青门，奇数走黑门，数字 75 应走哪门？":"黑门","醉汉问路第4-69题：六方顺序为东南西北上下，从南 起顺数 4 格，到哪一方？":"下","字牌轮换第4-30题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从云 后移 5 位是哪张？":"菊","分粥怪题第4-80题：52 碗粥平均分给 4 桌，每桌至少几碗？":"13碗","暗号铺第4-145条：若紫 牌记 6，青 牌记 8，两牌相加是多少？":"14","脚程怪题第4-27回：阿乙 从襄阳 走 20 里，铁算盘 走 24 里，相差多少里？":"4里","暗号铺第4-33条：若赤 牌记 2，黄 牌记 5，两牌相加是多少？":"7","怪账房第4-130题：51 个骰子 每袋装 8 个，最后剩下几个？":"3个","地支暗记第4-87题：十二地支中，从未 往后数 7 位是什么？":"寅","怪账房第4-66题：69 个茶盏 每袋装 8 个，最后剩下几个？":"5个","单双门第4-92题：规矩说偶数走青门，奇数走黑门，数字 41 应走哪门？":"黑门","生肖转盘第4-72题：从龙 开始往后数 1 位，落在哪个生肖？":"蛇","怪数列第4-20题：7，13，19，25，下一项是多少？":"31","分粥怪题第4-111题：38 碗粥平均分给 8 桌，每桌至少几碗？":"4碗","天干暗记第4-38题：十天干中，从丙 往后数 1 位是什么？":"丁","字牌轮换第4-46题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从竹 后移 3 位是哪张？":"棋","茶博士怪算第4-83题：30 只茶壶每只吐 3 片茶叶，又被风吹走 2 片，还剩几片？":"88片","怪账房第4-146题：13 个茶盏 每袋装 8 个，最后剩下几个？":"5个","骰子怪问第4-125题：一枚骰子掷出 3，另一枚掷出 2，点数和是多少？":"5","暗号铺第4-97条：若紫 牌记 3，青 牌记 8，两牌相加是多少？":"11","骰子怪问第5-29题：一枚骰子掷出 4，另一枚掷出 3，点数和是多少？":"7","分粥怪题第5-31题：82 碗粥平均分给 3 桌，每桌至少几碗？":"27碗","天干暗记第5-86题：十天干中，从乙 往后数 3 位是什么？":"戊","茶博士怪算第5-67题：7 只茶壶每只吐 10 片茶叶，又被风吹走 6 片，还剩几片？":"64片","铁算盘第5-58题：两倍22 加 9 再减 1，得多少？":"52","分粥怪题第5-79题：42 碗粥平均分给 6 桌，每桌至少几碗？":"7碗","脚程怪题第5-43回：蓝衣客 从洛阳 走 35 里，卖茶人 走 25 里，相差多少里？":"10里","铁算盘第5-138题：两倍7 加 18 再减 9，得多少？":"23","铁算盘第5-122题：两倍10 加 6 再减 2，得多少？":"24","铁算盘第5-42题：两倍2 加 14 再减 3，得多少？":"15","骰子怪问第5-13题：一枚骰子掷出 2，另一枚掷出 3，点数和是多少？":"5","暗号铺第5-97条：若青 牌记 4，赤 牌记 9，两牌相加是多少？":"13","醉汉问路第5-117题：六方顺序为东南西北上下，从西 起顺数 3 格，到哪一方？":"下","地支暗记第5-119题：十二地支中，从辰 往后数 6 位是什么？":"戌","五行转盘第5-57题：按木火土金水循环，从土 往后走 3 步是？":"木","生肖转盘第5-8题：从牛 开始往后数 3 位，落在哪个生肖？":"龙","单双门第5-108题：规矩说偶数走青门，奇数走黑门，数字 97 应走哪门？":"黑门","字牌轮换第5-62题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从画 后移 2 位是哪张？":"月","地支暗记第5-7题：十二地支中，从子 往后数 6 位是什么？":"午","字牌轮换第5-110题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从画 后移 2 位是哪张？":"月","怪数列第5-20题：8，15，22，29，下一项是多少？":"36","分粥怪题第5-64题：90 碗粥平均分给 9 桌，每桌至少几碗？":"10碗","字牌轮换第2-94题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从梅 后移 1 位是哪张？":"兰","脚程怪题第2-59回：阿乙 从襄阳 走 46 里，卖茶人 走 22 里，相差多少里？":"24里","五行转盘第2-41题：按木火土金水循环，从金 往后走 4 步是？":"土","天干暗记第2-134题：十天干中，从庚 往后数 1 位是什么？":"辛","怪数列第2-52题：1，5，9，13，下一项是多少？":"17","地支暗记第2-135题：十二地支中，从巳 往后数 2 位是什么？":"未","骰子怪问第2-45题：一枚骰子掷出 3，另一枚掷出 6，点数和是多少？":"9","醉汉问路第2-53题：六方顺序为东南西北上下，从南 起顺数 1 格，到哪一方？":"西","五行转盘第2-105题：按木火土金水循环，从土 往后走 4 步是？":"火","怪账房第2-114题：62 个药丸 每袋装 6 个，最后剩下几个？":"2个","茶博士怪算第2-3题：20 只茶壶每只吐 4 片茶叶，又被风吹走 2 片，还剩几片？":"78片","醉汉问路第2-101题：六方顺序为东南西北上下，从南 起顺数 4 格，到哪一方？":"下","暗号铺第2-129条：若紫 牌记 6，白 牌记 3，两牌相加是多少？":"9","铁算盘第2-106题：两倍10 加 8 再减 1，得多少？":"27","茶博士怪算第2-99题：24 只茶壶每只吐 4 片茶叶，又被风吹走 2 片，还剩几片？":"94片","天干暗记第2-102题：十天干中，从戊 往后数 2 位是什么？":"庚","铁算盘第2-90题：两倍13 加 13 再减 3，得多少？":"36","茶博士怪算第2-19题：16 只茶壶每只吐 7 片茶叶，又被风吹走 6 片，还剩几片？":"106片","地支暗记第2-87题：十二地支中，从巳 往后数 5 位是什么？":"戌","铁算盘第2-58题：两倍19 加 6 再减 7，得多少？":"37","脚程怪题第2-43回：铁算盘 从桃花岛 走 32 里，胖捕快 走 22 里，相差多少里？":"10里","天干暗记第2-38题：十天干中，从甲 往后数 4 位是什么？":"戊","第2档固定杂问：成语填空：掩耳盗什么？":"铃","茶博士怪算第2-51题：8 只茶壶每只吐 4 片茶叶，又被风吹走 2 片，还剩几片？":"30片","怪数列第2-116题：2，6，10，14，下一项是多少？":"18","五行转盘第2-57题：按木火土金水循环，从水 往后走 4 步是？":"金","怪数列第2-20题：5，9，13，17，下一项是多少？":"21","天干暗记第2-22题：十天干中，从戊 往后数 2 位是什么？":"庚","天干暗记第2-86题：十天干中，从壬 往后数 5 位是什么？":"丁","天干暗记第2-6题：十天干中，从壬 往后数 5 位是什么？":"丁","怪数列第3-52题：2，7，12，17，下一项是多少？":"22","第3档固定杂问：怪谜：什么门永远关不上？":"球门","地支暗记第3-87题：十二地支中，从午 往后数 6 位是什么？":"子","脚程怪题第3-27回：阿甲 从扬州 走 19 里，卖茶人 走 23 里，相差多少里？":"4里","骰子怪问第3-77题：一枚骰子掷出 2，另一枚掷出 1，点数和是多少？":"3","暗号铺第3-33条：若青 牌记 1，黑 牌记 4，两牌相加是多少？":"5","怪数列第2-132题：9，13，17，21，下一项是多少？":"25","第3档固定杂问：《神雕侠侣》中，小龙女长居何处？":"古墓","茶博士怪算第3-19题：17 只茶壶每只吐 8 片茶叶，又被风吹走 2 片，还剩几片？":"134片","五行转盘第3-41题：按木火土金水循环，从水 往后走 1 步是？":"木","生肖转盘第3-88题：从羊 开始往后数 7 位，落在哪个生肖？":"虎","天干暗记第3-6题：十天干中，从癸 往后数 1 位是什么？":"甲","第3档固定杂问：《倚天屠龙记》中，张三丰创立的门派是？":"武当派","铁算盘第3-58题：两倍20 加 7 再减 8，得多少？":"39","第3档固定杂问：诗句填空：谁知盘中餐，粒粒皆什么？":"辛苦","铁算盘第3-10题：两倍6 加 5 再减 5，得多少？":"12","五行转盘第2-9题：按木火土金水循环，从火 往后走 4 步是？":"木","地支暗记第2-39题：十二地支中，从巳 往后数 1 位是什么？":"午","怪账房第2-50题：74 个竹签 每袋装 6 个，最后剩下几个？":"2个","字牌轮换第2-78题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从风 后移 3 位是哪张？":"雪","单双门第2-92题：规矩说偶数走青门，奇数走黑门，数字 39 应走哪门？":"黑门","生肖转盘第2-40题：从马 开始往后数 5 位，落在哪个生肖？":"猪","暗号铺第2-49条：若黑 牌记 7，黄 牌记 6，两牌相加是多少？":"13","第2档固定杂问：成语填空：杯弓蛇什么？":"影","怪账房第2-2题：16 个骰子 每袋装 6 个，最后剩下几个？":"4个","茶博士怪算第2-35题：12 只茶壶每只吐 10 片茶叶，又被风吹走 4 片，还剩几片？":"116片","第2档固定杂问：诗句填空：举头望明月，低头思什么？":"故乡","醉汉问路第2-133题：六方顺序为东南西北上下，从北 起顺数 1 格，到哪一方？":"上","第2档固定杂问：《绝代双骄》中，小鱼儿长大的地方是？":"恶人谷","单双门第2-108题：规矩说偶数走青门，奇数走黑门，数字 94 应走哪门？":"青门","骰子怪问第2-61题：一枚骰子掷出 5，另一枚掷出 6，点数和是多少？":"11","茶博士怪算第2-131题：16 只茶壶每只吐 10 片茶叶，又被风吹走 4 片，还剩几片？":"156片","单双门第3-76题：规矩说偶数走青门，奇数走黑门，数字 74 应走哪门？":"青门","骰子怪问第3-13题：一枚骰子掷出 6，另一枚掷出 1，点数和是多少？":"7","脚程怪题第3-43回：瘦和尚 从少林寺 走 33 里，白衣客 走 23 里，相差多少里？":"10里","脚程怪题第3-91回：老书生 从终南山 走 25 里，胖捕快 走 23 里，相差多少里？":"2里","生肖转盘第3-24题：从兔 开始往后数 7 位，落在哪个生肖？":"狗","骰子怪问第2-77题：一枚骰子掷出 1，另一枚掷出 6，点数和是多少？":"7","地支暗记第3-7题：十二地支中，从戌 往后数 4 位是什么？":"寅","骰子怪问第3-93题：一枚骰子掷出 4，另一枚掷出 1，点数和是多少？":"5","暗号铺第3-97条：若黄 牌记 2，紫 牌记 7，两牌相加是多少？":"9","怪数列第3-4题：8，13，18，23，下一项是多少？":"28","生肖转盘第3-40题：从羊 开始往后数 7 位，落在哪个生肖？":"虎","暗号铺第3-65条：若白 牌记 6，赤 牌记 1，两牌相加是多少？":"7","骰子怪问第3-61题：一枚骰子掷出 6，另一枚掷出 1，点数和是多少？":"7","醉汉问路第3-21题：六方顺序为东南西北上下，从东 起顺数 5 格，到哪一方？":"下","骰子怪问第3-29题：一枚骰子掷出 2，另一枚掷出 1，点数和是多少？":"3","怪账房第3-98题：29 个铜钱 每袋装 7 个，最后剩下几个？":"1个","第3档固定杂问：成语填空：买椟还什么？":"珠","单双门第3-12题：规矩说偶数走青门，奇数走黑门，数字 32 应走哪门？":"青门","怪账房第3-18题：31 个铜钱 每袋装 7 个，最后剩下几个？":"3个","单双门第3-60题：规矩说偶数走青门，奇数走黑门，数字 19 应走哪门？":"黑门","字牌轮换第2-14题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从琴 后移 5 位是哪张？":"月","地支暗记第3-39题：十二地支中，从午 往后数 2 位是什么？":"申","茶博士怪算第3-83题：29 只茶壶每只吐 2 片茶叶，又被风吹走 6 片，还剩几片？":"52片","五行转盘第3-9题：按木火土金水循环，从土 往后走 1 步是？":"金","生肖转盘第3-56题：从猪 开始往后数 7 位，落在哪个生肖？":"马","怪数列第3-68题：9，14，19，24，下一项是多少？":"29","地支暗记第3-55题：十二地支中，从戌 往后数 1 位是什么？":"亥","第3档固定杂问：成语填空：指鹿为什么？":"马","第4档固定杂问：怪谜：什么东西越削越大？":"洞","醉汉问路第2-69题：六方顺序为东南西北上下，从下 起顺数 2 格，到哪一方？":"南","骰子怪问第2-29题：一枚骰子掷出 1，另一枚掷出 6，点数和是多少？":"7","第2档固定杂问：天干中的第一个是？":"甲","第2档固定杂问：《碧血剑》中，金蛇郎君本名是什么？":"夏雪宜","铁算盘第2-42题：两倍22 加 11 再减 9，得多少？":"46","怪数列第2-68题：8，12，16，20，下一项是多少？":"24","醉汉问路第2-21题：六方顺序为东南西北上下，从下 起顺数 4 格，到哪一方？":"北","醉汉问路第2-5题：六方顺序为东南西北上下，从南 起顺数 3 格，到哪一方？":"上","骰子怪问第2-13题：一枚骰子掷出 5，另一枚掷出 6，点数和是多少？":"11","地支暗记第2-119题：十二地支中，从丑 往后数 3 位是什么？":"辰","脚程怪题第2-107回：白衣客 从长安 走 38 里，阿乙 走 22 里，相差多少里？":"16里","单双门第2-12题：规矩说偶数走青门，奇数走黑门，数字 31 应走哪门？":"黑门","生肖转盘第2-72题：从虎 开始往后数 5 位，落在哪个生肖？":"羊","生肖转盘第2-88题：从马 开始往后数 5 位，落在哪个生肖？":"猪","铁算盘第2-138题：两倍4 加 15 再减 6，得多少？":"17","暗号铺第2-97条：若黑 牌记 1，黄 牌记 6，两牌相加是多少？":"7","暗号铺第2-113条：若赤 牌记 8，青 牌记 9，两牌相加是多少？":"17","第2档固定杂问：地支中的第一个是？":"子","怪数列第2-36题：3，7，11，15，下一项是多少？":"19","骰子怪问第2-109题：一枚骰子掷出 5，另一枚掷出 6，点数和是多少？":"11","怪数列第2-4题：7，11，15，19，下一项是多少？":"23","第2档固定杂问：二十四节气中，第一个节气是什么？":"立春","第3档固定杂问：《神雕侠侣》中，郭襄后来开创了哪个门派？":"峨眉派","五行转盘第3-57题：按木火土金水循环，从木 往后走 1 步是？":"火","天干暗记第3-86题：十天干中，从癸 往后数 1 位是什么？":"甲","单双门第3-92题：规矩说偶数走青门，奇数走黑门，数字 40 应走哪门？":"青门","醉汉问路第3-69题：六方顺序为东南西北上下，从东 起顺数 3 格，到哪一方？":"北","地支暗记第3-71题：十二地支中，从寅 往后数 7 位是什么？":"酉","铁算盘第3-90题：两倍14 加 14 再减 4，得多少？":"38","怪账房第3-50题：57 个木鱼 每袋装 7 个，最后剩下几个？":"1个","怪数列第3-100题：5，10，15，20，下一项是多少？":"25","铁算盘第3-26题：两倍3 加 17 再减 3，得多少？":"20","脚程怪题第3-75回：蓝衣客 从洛阳 走 11 里，阿乙 走 23 里，相差多少里？":"12里","铁算盘第3-74题：两倍17 加 19 再减 6，得多少？":"47","五行转盘第3-89题：按木火土金水循环，从土 往后走 1 步是？":"金","单双门第2-44题：规矩说偶数走青门，奇数走黑门，数字 52 应走哪门？":"青门","怪账房第2-82题：68 个骰子 每袋装 6 个，最后剩下几个？":"2个","铁算盘第2-122题：两倍7 加 3 再减 8，得多少？":"9","骰子怪问第2-93题：一枚骰子掷出 3，另一枚掷出 6，点数和是多少？":"9","暗号铺第2-17条：若赤 牌记 2，青 牌记 9，两牌相加是多少？":"11","地支暗记第2-71题：十二地支中，从丑 往后数 6 位是什么？":"未","脚程怪题第2-27回：白衣客 从长安 走 18 里，阿乙 走 22 里，相差多少里？":"4里","地支暗记第2-7题：十二地支中，从酉 往后数 3 位是什么？":"子","字牌轮换第2-30题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从风 后移 3 位是哪张？":"雪","字牌轮换第2-110题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从琴 后移 5 位是哪张？":"月","单双门第2-124题：规矩说偶数走青门，奇数走黑门，数字 60 应走哪门？":"青门","地支暗记第2-55题：十二地支中，从酉 往后数 7 位是什么？":"辰","醉汉问路第3-85题：六方顺序为东南西北上下，从上 起顺数 4 格，到哪一方？":"西","五行转盘第3-73题：按木火土金水循环，从火 往后走 1 步是？":"土","天干暗记第3-22题：十天干中，从己 往后数 3 位是什么？":"壬","第3档固定杂问：《射雕英雄传》中，洪七公最有代表性的掌法是什么？":"降龙十八掌","第3档固定杂问：成语填空：南辕北什么？":"辙","暗号铺第3-1条：若黄 牌记 5，紫 牌记 7，两牌相加是多少？":"12","醉汉问路第3-5题：六方顺序为东南西北上下，从西 起顺数 4 格，到哪一方？":"东","脚程怪题第3-59回：小道童 从华山 走 47 里，铁算盘 走 23 里，相差多少里？":"24里","暗号铺第2-65条：若赤 牌记 5，青 牌记 9，两牌相加是多少？":"14","地支暗记第2-103题：十二地支中，从酉 往后数 4 位是什么？":"丑","字牌轮换第3-94题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从兰 后移 2 位是哪张？":"菊","字牌轮换第3-78题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从月 后移 4 位是哪张？":"兰","醉汉问路第2-37题：六方顺序为东南西北上下，从北 起顺数 5 格，到哪一方？":"西","第3档固定杂问：怪谜：越洗越脏的东西是什么？":"水","醉汉问路第3-37题：六方顺序为东南西北上下，从上 起顺数 1 格，到哪一方？":"下","生肖转盘第2-24题：从虎 开始往后数 5 位，落在哪个生肖？":"羊","地支暗记第2-23题：十二地支中，从丑 往后数 2 位是什么？":"卯","铁算盘第2-26题：两倍2 加 16 再减 2，得多少？":"18","五行转盘第2-73题：按木火土金水循环，从木 往后走 4 步是？":"水","生肖转盘第2-104题：从狗 开始往后数 5 位，落在哪个生肖？":"兔","五行转盘第2-137题：按木火土金水循环，从水 往后走 4 步是？":"金","字牌轮换第2-46题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从梅 后移 1 位是哪张？":"兰","怪账房第2-34题：10 个药丸 每袋装 6 个，最后剩下几个？":"4个","脚程怪题第2-75回：胖捕快 从昆仑山 走 10 里，白衣客 走 22 里，相差多少里？":"12里","五行转盘第2-121题：按木火土金水循环，从金 往后走 4 步是？":"土","字牌轮换第2-62题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从琴 后移 5 位是哪张？":"月","第2档固定杂问：诗句填空：春眠不觉晓，处处闻啼什么？":"鸟","铁算盘第2-10题：两倍5 加 4 再减 4，得多少？":"10","暗号铺第2-1条：若黑 牌记 4，黄 牌记 6，两牌相加是多少？":"10","第2档固定杂问：《鹿鼎记》中，韦小宝称康熙为什么？":"小玄子","怪账房第2-66题：71 个酒杯 每袋装 6 个，最后剩下几个？":"5个","第2档固定杂问：诗句填空：床前明月光，疑是地上什么？":"霜","单双门第2-28题：规矩说偶数走青门，奇数走黑门，数字 86 应走哪门？":"青门","脚程怪题第2-11回：卖茶人 从大理 走 54 里，铁算盘 走 22 里，相差多少里？":"32里","生肖转盘第2-8题：从狗 开始往后数 5 位，落在哪个生肖？":"兔","骰子怪问第2-125题：一枚骰子掷出 1，另一枚掷出 6，点数和是多少？":"7","天干暗记第2-70题：十天干中，从丙 往后数 3 位是什么？":"己","生肖转盘第2-56题：从狗 开始往后数 5 位，落在哪个生肖？":"兔","怪数列第2-100题：4，8，12，16，下一项是多少？":"20","第2档固定杂问：成语填空：画蛇添什么？":"足","醉汉问路第2-117题：六方顺序为东南西北上下，从下 起顺数 5 格，到哪一方？":"上","怪账房第3-66题：70 个纸鹤 每袋装 7 个，最后剩下几个？":"0个","怪账房第3-82题：16 个灯笼 每袋装 7 个，最后剩下几个？":"2个","天干暗记第3-38题：十天干中，从乙 往后数 5 位是什么？":"庚","第3档固定杂问：《射雕英雄传》中，郭靖的母亲叫什么？":"李萍","醉汉问路第3-53题：六方顺序为东南西北上下，从西 起顺数 2 格，到哪一方？":"上","暗号铺第3-49条：若黄 牌记 8，紫 牌记 7，两牌相加是多少？":"15","茶博士怪算第3-67题：5 只茶壶每只吐 8 片茶叶，又被风吹走 2 片，还剩几片？":"38片","生肖转盘第3-8题：从猪 开始往后数 7 位，落在哪个生肖？":"马","脚程怪题第2-123回：铁算盘 从桃花岛 走 52 里，胖捕快 走 22 里，相差多少里？":"30里","五行转盘第3-25题：按木火土金水循环，从金 往后走 1 步是？":"水","脚程怪题第3-11回：老书生 从终南山 走 55 里，胖捕快 走 23 里，相差多少里？":"32里","字牌轮换第3-62题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从棋 后移 6 位是哪张？":"雪","第3档固定杂问：怪谜：白天跟人走，夜里常消失，最像什么？":"影子","茶博士怪算第3-99题：25 只茶壶每只吐 5 片茶叶，又被风吹走 4 片，还剩几片？":"121片","骰子怪问第3-45题：一枚骰子掷出 4，另一枚掷出 1，点数和是多少？":"5","怪账房第3-34题：44 个棋子 每袋装 7 个，最后剩下几个？":"2个","第4档固定杂问：怪谜：什么东西有牙却不能咬人？":"梳子","第4档固定杂问：《笑傲江湖》中，日月神教总坛在哪里？":"黑木崖","字牌轮换第2-126题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从风 后移 3 位是哪张？":"雪","茶博士怪算第2-83题：28 只茶壶每只吐 10 片茶叶，又被风吹走 4 片，还剩几片？":"276片","第2档固定杂问：成语填空：守株待什么？":"兔","醉汉问路第2-85题：六方顺序为东南西北上下，从北 起顺数 3 格，到哪一方？":"东","怪数列第2-84题：6，10，14，18，下一项是多少？":"22","铁算盘第2-74题：两倍16 加 18 再减 5，得多少？":"45","单双门第2-76题：规矩说偶数走青门，奇数走黑门，数字 73 应走哪门？":"黑门","第2档固定杂问：诗句填空：欲穷千里目，更上一层什么？":"楼","脚程怪题第2-91回：卖茶人 从大理 走 24 里，铁算盘 走 22 里，相差多少里？":"2里","第2档固定杂问：围棋标准棋盘通常是多少路？":"19路","生肖转盘第2-136题：从马 开始往后数 5 位，落在哪个生肖？":"猪","怪账房第2-18题：13 个茶盏 每袋装 6 个，最后剩下几个？":"1个","五行转盘第2-25题：按木火土金水循环，从土 往后走 4 步是？":"火","生肖转盘第2-120题：从虎 开始往后数 5 位，落在哪个生肖？":"羊","五行转盘第2-89题：按木火土金水循环，从火 往后走 4 步是？":"木","天干暗记第2-54题：十天干中，从庚 往后数 1 位是什么？":"辛","怪账房第2-98题：65 个茶盏 每袋装 6 个，最后剩下几个？":"5个","怪账房第2-130题：59 个竹签 每袋装 6 个，最后剩下几个？":"5个","天干暗记第2-118题：十天干中，从甲 往后数 4 位是什么？":"戊","暗号铺第2-33条：若紫 牌记 9，白 牌记 3，两牌相加是多少？":"12","暗号铺第2-81条：若紫 牌记 3，白 牌记 3，两牌相加是多少？":"6","茶博士怪算第2-115题：20 只茶壶每只吐 7 片茶叶，又被风吹走 6 片，还剩几片？":"134片","单双门第2-60题：规矩说偶数走青门，奇数走黑门，数字 18 应走哪门？":"青门","茶博士怪算第2-67题：4 只茶壶每只吐 7 片茶叶，又被风吹走 6 片，还剩几片？":"22片","第2档固定杂问：古龙小说中，盗帅通常指谁？":"楚留香","字牌轮换第3-46题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从兰 后移 2 位是哪张？":"菊","天干暗记第3-54题：十天干中，从辛 往后数 2 位是什么？":"癸","怪账房第3-2题：18 个灯笼 每袋装 7 个，最后剩下几个？":"4个","怪数列第3-20题：6，11，16，21，下一项是多少？":"26","暗号铺第3-17条：若白 牌记 3，赤 牌记 1，两牌相加是多少？":"4","单双门第3-28题：规矩说偶数走青门，奇数走黑门，数字 87 应走哪门？":"黑门","怪数列第3-84题：7，12，17，22，下一项是多少？":"27","地支暗记第3-23题：十二地支中，从寅 往后数 3 位是什么？":"巳","字牌轮换第3-14题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从棋 后移 6 位是哪张？":"雪","铁算盘第3-42题：两倍23 加 12 再减 1，得多少？":"57","生肖转盘第3-72题：从兔 开始往后数 7 位，落在哪个生肖？":"狗","怪数列第3-36题：4，9，14，19，下一项是多少？":"24","茶博士怪算第3-51题：9 只茶壶每只吐 5 片茶叶，又被风吹走 4 片，还剩几片？":"41片","字牌轮换第3-30题：字牌顺序为梅兰竹菊琴棋书画风月云雪，从月 后移 4 位是哪张？":"兰","天干暗记第3-70题：十天干中，从丁 往后数 4 位是什么？":"辛","单双门第3-44题：规矩说偶数走青门，奇数走黑门，数字 53 应走哪门？":"黑门","茶博士怪算第3-3题：21 只茶壶每只吐 5 片茶叶，又被风吹走 4 片，还剩几片？":"101片","暗号铺第3-81条：若青 牌记 4，黑 牌记 4，两牌相加是多少？":"8","茶博士怪算第3-35题：13 只茶壶每只吐 2 片茶叶，又被风吹走 6 片，还剩几片？":"20片","第4档固定杂问：《倚天屠龙记》中，小昭的母亲是谁？":"黛绮丝","第4档固定杂问：《天龙八部》中，虚竹后来掌管哪里？":"灵鹫宫","买2块杏仁饼需按每块4文计，客人只有5文，还须补多少文？":"3文","阿青、小秦、阿林、镖师在柜台前从左到右排坐。小秦最左，镖师紧挨小秦右侧，阿林最右。从左数第2座是谁？":"镖师","柜前辨物：甲牌为圆形、铜制；乙牌为方形、铜制；己牌为圆形、木制；丙牌为方形、木制；请找同时符合方形与木制的一件。":"丙牌","镖师、书生、小周、渔夫在长案旁从左到右排坐。渔夫最左，书生紧挨渔夫右侧，镖师最右。从左数第3座是谁？":"小周","茶馆补款：枣泥糕每块5文，买2块，手头只有8文，还差多少文？":"2文","樵夫、书生、老陈、渔夫在长案旁从左到右排坐。渔夫最左，樵夫紧挨渔夫右侧，老陈最右。从左数第2座是谁？":"樵夫","柜前辨物：己牌为方形、木制；丙牌为圆形、铜制；庚牌为方形、铜制；辛牌为圆形、木制；请找同时符合圆形与铜制的一件。":"丙牌","沿同一直路从竹亭向东行1步，随后向西回走3步。终点离起点几步？":"2步","由书屋出发，先往西走1步，再往北走1步。按固定方位看，终点位于起点的哪一方？":"西北","沿同一直路从竹亭向北行1步，随后向南回走3步。终点离起点几步？":"2步","由城门出发，先往东走1步，再往西走2步。按固定方位看，终点位于起点的哪一方？":"西","客人拿8文买2盏山泉茶，每盏3文，掌柜应找多少文？":"2文","柜前辨物：丁灯为蓝色、小号；己灯为蓝色、大号；丙灯为红色、小号；乙灯为红色、大号；请找同时符合红色与小号的一件。":"丙灯","买2盏山泉茶需按每盏2文计，客人只有3文，还须补多少文？":"1文","掌柜记账：客人点了2碟绿豆糕，每碟5文，应收多少文？":"10文","柜前辨物：甲壶为凉茶、浓茶；乙壶为凉茶、淡茶；丙壶为热茶、浓茶；丁壶为热茶、淡茶；请找同时符合热茶与浓茶的一件。":"丙壶","沿同一直路从茶棚向北行1步，随后向南回走2步。终点离起点几步？":"1步"};
    for (var k in b) if (b[k]) bank[k] = b[k];
  }
  function bankLoadCache() {
    var c = loadJSON(LS_BANK, null);
    if (c && c.data) for (var k in c.data) if (c.data[k]) bank[k] = c.data[k];
    if (c && c.ver) bankRemoteVer = c.ver;
  }
  function bankCount() { var n = 0; for (var k in bank) n++; return n; }

  // 远端 JSONP：用 script 标签加载，不受跨域限制
  var lastBankAt = 0;
  var bankLoading = false;
  function bankLoadRemote(force) {
    if (bankLoading) return;                                  // 别并发拉
    if (!force && Date.now() - lastBankAt < 30 * 60 * 1000) return;  // 30 分钟内拉过就跳过
    bankLoading = true;
    lastBankAt = Date.now();
    var url = BANK_URL_DEFAULT;
    try { url = localStorage.getItem('jhq_bank_url') || url; } catch (e) { }
    if (!url) return;
    var s = document.createElement('script');
    s.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now();
    s.onload = function () {
      var b = window.__JH_BANK__;
      var ver = window.__JH_BANK_VER__ || '';
      if (b) {
        var n = 0;
        for (var k in b) { if (b[k]) { bank[k] = b[k]; n++; } }
        bankRemoteVer = ver;
        saveJSON(LS_BANK, { ver: ver, data: b });
        addLog('远端题库 ' + n + ' 条（' + ver + '），合计 ' + bankCount(), 'ok');
        renderStat();                 // 题库数变了要刷新面板
      }
      bankLoading = false;
      try { s.parentNode.removeChild(s); } catch (e) { }
    };
    s.onerror = function () {
      bankLoading = false;
      addLog('远端题库拉取失败，用本地缓存 ' + bankCount() + ' 条', 'warn');
      try { s.parentNode.removeChild(s); } catch (e) { }
    };
    document.head.appendChild(s);
  }

  function lookup(q) {
    if (learned[q] !== undefined) return learned[q];
    if (bank[q] !== undefined) return bank[q];
    var key = function (s) {
      return String(s || '').replace(/[\s\u3000，。、；：？！“”‘’（）《》〈〉·—…,.;:?!"'()<>\[\]]/g, '');
    };
    var k = key(q);
    for (var kk in bank) if (key(kk) === k) return bank[kk];
    for (var k2 in learned) if (key(k2) === k2) return learned[k2];
    return undefined;
  }

  // ================= DOM 适配 =================
  function getQuiz() {
    var panel = document.querySelector('.popup-panel');
    if (!visible(panel)) return null;
    var content = panel.querySelector('.popup-content');
    if (!content) return null;
    var text = norm(content.innerText || content.textContent);
    var m = text.match(/〖\s*第\s*(\d+)\s*题\s*〗/);
    if (!m) return null;
    var qm = text.match(/〗\s*([\s\S]*?)\s*目前正确/);
    var q = qm ? qm[1].trim() : '';
    if (!q) return null;
    var spans = panel.querySelectorAll('.popup-footer span[cmd^="dati_answer"]');
    if (!spans.length) return null;
    var opts = [];
    for (var i = 0; i < spans.length; i++) {
      var el = spans[i];
      var cmd = el.getAttribute('cmd') || '';
      var idx = parseInt((cmd.match(/(\d+)\s*$/) || [])[1], 10);
      if (isNaN(idx)) continue;
      opts.push({
        el: el, cmd: cmd, idx: idx,
        text: norm(el.innerText || el.textContent).replace(/^\(\d+\)\s*/, '')
      });
    }
    if (!opts.length) return null;
    return { no: +m[1], q: q, opts: opts, key: m[1] + '|' + q.slice(0, 40) };
  }

  function submit(opt) {
    if (!connReady()) return null;   // 未就绪不发命令，answer 返回 false 留待下轮重试
    // 直发命令最稳：cmd 里已带题目令牌，不依赖 DOM 点击合成
    try {
      if (typeof window.SendCommand === 'function') { window.SendCommand(opt.cmd); return 'cmd'; }
    } catch (e) { }
    try { opt.el.click(); return 'click'; } catch (e) { }
    return null;
  }

  function chatBox() { return document.querySelector('.content-message'); }

  // 连接/角色是否就绪：游戏页 SendCommand 在 WS 未连上时不排队，而是直接发
  // Role/SelectRole；页面刚重载时角色为空 → 空选角请求 → 服务端 500 →
  // 外层熔断重载（见 repair.js 头部注释）。答题任何发命令前先确认就绪，
  // 避免在重连窗口期插命令打断重连。
  function connReady() {
    try { if (document.querySelector('#app .loader')) return false; } catch (e) { }
    try {
      var U = window.User;
      if (!U) return true;                        // 页面结构未知（如电脑端），不拦
      var r = U.role;
      if (!r || (r.Id == null && r.id == null)) return false;
    } catch (e) { return false; }
    return true;
  }
  function roomName() {
    var el = document.querySelector('.room-name');
    var t = el ? norm(el.textContent) : '';
    if (t) return t;
    // 页面没有独立房间名元素时，退而取聊天区最后一条「你来到了 X」
    var box = chatBox();
    if (!box) return '';
    var txt = box.innerText || box.textContent || '';
    var i = txt.lastIndexOf('你来到了');
    if (i < 0) return '';
    var m = txt.slice(i + 4).match(/^([^\s，。！？【】\n]{1,12})/);
    return m ? m[1] : '';
  }

  // ================= 答题 =================
  function pickAnswer(quiz) {
    var texts = [];
    for (var i = 0; i < quiz.opts.length; i++) texts.push(quiz.opts[i].text);

    var idx = Solver.pick(quiz.q, texts);
    if (idx >= 0) return { i: idx, src: 'calc' };

    var ans = lookup(quiz.q);
    if (ans !== undefined) {
      for (var j = 0; j < texts.length; j++) if (texts[j] === ans) return { i: j, src: 'book' };
      for (var k = 0; k < texts.length; k++) {
        if (texts[k].indexOf(ans) >= 0 || ans.indexOf(texts[k]) >= 0) return { i: k, src: 'book' };
      }
    }
    return { i: 0, src: 'guess' };
  }

  function answer(quiz) {
    var p = pickAnswer(quiz);
    var opt = quiz.opts[p.i];
    var box = chatBox();
    var how = submit(opt);
    if (!how) { addLog('提交失败，没找到可用通道', 'err'); return false; }

    pending = {
      no: quiz.no, q: quiz.q, chose: opt.text, src: p.src,
      at: Date.now(), len: box ? (box.innerText || '').length : 0
    };
    stat.ask++;
    stat.src[p.src]++;
    saveJSON(LS_STAT, stat);

    addLog('[' + (p.src === 'calc' ? '算' : p.src === 'book' ? '库' : '猜') + '] 第' + quiz.no + '题 '
      + quiz.q.slice(0, 20) + ' → ' + opt.text, p.src === 'guess' ? 'warn' : '');
    renderStat();
    return true;
  }

  function checkFeedback() {
    if (!pending) return;
    var box = chatBox();
    if (box) {
      var full = box.innerText || '';
      if (full.length > pending.len) {
        var seg = full.slice(pending.len);
        var reOk = new RegExp('第\\s*' + pending.no + '\\s*题回答正确');
        if (reOk.test(seg)) { onRight(); return; }
        if (/答题时间已过/.test(seg)) { onOver(); return; }
        var bad = new RegExp('第\\s*' + pending.no + '\\s*题[^\\n]{0,6}(回答错误|答错|不正确)').test(seg);
        var m = seg.match(/正确答案应该是[：:]\s*([^。\n]+)。?/);
        if (bad || m) { onWrong(m ? m[1].trim() : ''); return; }
      }
    }
    if (Date.now() - pending.at > 9000) {
      addLog('第' + pending.no + '题 9 秒无判定，按无判处理', 'warn');
      pending = null;
      renderStat();
    }
  }

  function onRight() {
    stat.right++;
    saveJSON(LS_STAT, stat);
    if (pending.src !== 'calc' && learned[pending.q] === undefined) {
      learned[pending.q] = pending.chose;
      saveJSON(LS_LEARN, learned);
    }
    addLog('   ✓ 正确（' + stat.right + '/' + stat.wrong + '）', 'ok');
    pending = null;
    renderStat();
  }

  function onWrong(ans) {
    stat.wrong++;
    if (ans) {
      learned[pending.q] = ans;
      saveJSON(LS_LEARN, learned);
      addLog('   ✗ 应为「' + ans + '」，已记住', 'err');
    } else {
      addLog('   ✗ 答错（服务器未公布答案）', 'err');
    }
    pending = null;
    renderStat();
  }

  function onOver() {
    stat.over++;
    saveJSON(LS_STAT, stat);
    addLog('   超时：答题时间已过', 'warn');
    pending = null;
    renderStat();
  }

  // 茶馆快捷寻路：直接用游戏自带的 JH_NPC 路由表，不自己算路径
  var TEA_STEPS = (function () {
    try {
      var npc = window.JH_NPC && window.JH_NPC['茶博士'];
      if (npc && npc.steps && npc.steps.length) return npc.steps.slice();
    } catch (e) { }
    return ['jh fam 0 start', 'go west', 'go south'];
  })();
  // 前置 stopstate：人物若在打坐/练功状态，直接走是走不动的
  var TEA_QUEUE = ['stopstate'].concat(TEA_STEPS);
  var trip = { on: false, i: 0, at: 0, round: 0, gaveUp: false };

  function tickTrip() {
    if (!enabled) { trip.on = false; return; }
    if (roomName().indexOf('茶馆') >= 0) {
      if (trip.on) { trip.on = false; addLog('已到茶馆', 'ok'); }
      return;
    }
    if (!trip.on) {
      if (trip.gaveUp) return;          // 放弃后不再自己重来，避免无限绕圈
      trip.on = true; trip.i = 0; trip.at = 0; trip.round = 0;
      addLog('不在茶馆，先停状态再按快捷路线前往…', 'dim');
    }
    var now = Date.now();
    if (now - trip.at < 1200) return;
    trip.at = now;
    if (trip.i >= TEA_QUEUE.length) {
      trip.i = 0;
      if (++trip.round >= 3) {
        trip.on = false;
        trip.gaveUp = true;
        addLog('寻路 3 轮仍未识别到茶馆（当前 ' + (roomName() || '未知') + '），已停止，请手动走进茶馆再点开始', 'warn');
        return;
      }
    }
    try {
      if (typeof window.SendCommand === 'function') window.SendCommand(TEA_QUEUE[trip.i]);
    } catch (e) { }
    trip.i++;
  }

  // ---------- 每日定时（照悬赏脚本的做法：到点自动开跑，一天一次） ----------
  var TKEY = 'jhq_timer';
  var T = loadJSON(TKEY, { on: false, at: '05:05', last: '' });
  var GRACE_MIN = 180;   // 到点后 3 小时内打开 App 才补跑，避免半夜突然开跑

  function toMin(x) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(x || '').trim());
    return (m && +m[2] < 60) ? (+m[1]) * 60 + (+m[2]) : -1;
  }
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }

  function renderTimer() {
    var info = $('jhq-tinfo'), btn = $('jhq-ton'), at = $('jhq-at');
    if (at && !at.__touched) at.value = T.at;
    if (btn) btn.textContent = T.on ? '停用' : '启用';
    if (!info) return;
    if (!T.on) { info.textContent = '未启用'; info.style.color = '#8a8071'; return; }
    if (T.last === todayStr()) { info.textContent = '今天已跑 · 明天 ' + T.at; info.style.color = '#7fd6a0'; return; }
    info.textContent = '每天 ' + T.at; info.style.color = '#e0bd6a';
  }

  function timerTick() {
    if (!T.on) return;
    if (T.last === todayStr()) return;
    var target = toMin(T.at);
    if (target < 0) return;
    var cur = nowMin();
    if (cur >= target && cur - target <= GRACE_MIN) {
      T.last = todayStr();
      saveJSON(TKEY, T);
      if (!enabled) setEnabled(true);
      addLog('定时到点，自动开始答题', 'ok');
      renderTimer();
    }
  }

  // ================= 调度 =================
  function setEnabled(v) {
    enabled = !!v;
    if (enabled) finished = false;
    try { sessionStorage.setItem(LS_ON, enabled ? '1' : '0'); } catch (e) { }
    renderCtl();
    if (!enabled) { addLog('已暂停', 'dim'); return; }
    bankLoadRemote(false);   // 开始时校验题库新鲜度（30 分钟内不重复拉）
    trip.gaveUp = false;
    trip.on = false;
    trip.round = 0;
    var room = roomName();
    addLog('已开始', 'ok');
    if (room.indexOf('茶馆') < 0) addLog('当前不在茶馆（' + (room || '未知') + '），自动前往中', 'warn');
  }

  // 结束本轮答题会话：跟悬赏脚本收尾一致 —— 停执行、复位状态、UI 回可再开始，不动 DOM 也不断连接
  function finish(reason) {
    enabled = false;
    finished = true;
    try { sessionStorage.setItem(LS_ON, '0'); } catch (e) { }
    pending = null;
    trip.on = false;
    trip.gaveUp = false;
    trip.round = 0;
    chatLen = -1;
    renderCtl();
    addLog('=== 结束 ===' + (reason ? '（' + reason + '）' : ''), 'ok');
  }

  // 盯聊天区新增内容，出现「今日已经参加过」类判词就结束并卸载
  function watchEnd() {
    var box = chatBox();
    if (!box) return;
    var full = box.innerText || '';
    if (chatLen < 0) { chatLen = full.length; return; }
    if (full.length <= chatLen) { if (full.length < chatLen) chatLen = full.length; return; }
    var seg = full.slice(chatLen);
    chatLen = full.length;
    if (/今日已经参加过|明天再来|次数已用完|已达上限|今日答题次数/.test(seg)) {
      finish('今日答题已结束');
    }
  }

  function tick() {
    if (!enabled) return;
    watchEnd();
    if (!enabled) return;          // 上面可能已经销毁，直接收工
    if (!connReady()) return;      // 连接/角色未就绪：一条命令都不发（防 500 熔断循环）
    checkFeedback();

    var quiz = getQuiz();
    if (quiz) {
      var now = Date.now();
      // 同一题 30 秒内不重复作答：服务器没及时推下一题时，避免空耗额度
      if (quiz.key === lastKey && now - lastAt < 30000) return;
      if (answer(quiz) === false) return;     // 提交没成功，允许下一轮重试
      lastKey = quiz.key;
      lastAt = now;
      return;
    }

    if (pending) return;                      // 刚提交，等判定
    if (Date.now() < startBlockedUntil) return;

    var room = roomName();
    if (room.indexOf('茶馆') < 0) { tickTrip(); return; }

    // 旧版这里曾对连续「已经在答题中」硬发 dati_answer 1 去顶服务端悬挂题：
    // 该分支实际是死代码（alreadyCount 从未累加），且硬推会消耗次数、加剧
    // 状态分歧，已整体移除。

    if (Date.now() - lastStart < 8000) return;
    lastStart = Date.now();
    try {
      if (typeof window.SendCommand === 'function') window.SendCommand('dati_start');
    } catch (e) { }
  }

  // ================= UI =================
  var CSS = ''
    + '#jhq-mask{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483646;'
    + 'background:rgba(0,0,0,.45);display:none}'
    + '#jhq-mask.open{display:block}'
    + '#jhq-panel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;'
    + 'width:320px;max-width:calc(100vw - 40px);max-height:72vh;display:none;flex-direction:column;'
    + 'border-radius:10px;overflow:hidden;background:#1b1813;border:1px solid #6d5a2e;'
    + 'box-shadow:0 10px 30px rgba(0,0,0,.65);'
    + 'font:13px/1.5 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#d8cfb8}'
    + '#jhq-panel.open{display:flex}'
    + '#jhq-panel .hd{display:flex;justify-content:space-between;align-items:center;padding:9px 11px;'
    + 'background:linear-gradient(180deg,#2a2418,#211c13);border-bottom:1px solid #4a3d20}'
    + '#jhq-panel .hd b{color:#e8cf8f;font-size:13px}'
    + '#jhq-panel .hd i{font-style:normal;font-size:11px;color:#7d7360;margin-left:5px}'
    + '#jhq-panel .x{cursor:pointer;color:#8a8071;font-size:16px;padding:0 3px}'
    + '#jhq-panel .bd{padding:9px 11px;overflow:auto;flex:1 1 auto}'
    + '.jhq-row{display:flex;gap:6px;margin-bottom:8px}'
    + '.jhq-btn{flex:1;padding:8px 0;border-radius:7px;border:1px solid #6d5a2e;background:#241f16;'
    + 'color:#e8cf8f;font:600 13px/1 -apple-system,"PingFang SC",sans-serif;cursor:pointer;user-select:none}'
    + '.jhq-btn.primary{border-color:#c9a24a;background:linear-gradient(180deg,#3a2f19,#2a2214);color:#f3dfa4}'
    + '.jhq-btn:disabled{opacity:.42}'
    + '.jhq-kv{display:flex;justify-content:space-between;font-size:12px;color:#a89a7d;padding:2px 0}'
    + '.jhq-kv b{color:#e8cf8f;font-weight:600}'
    + '#jhq-log{margin-top:7px;padding-top:7px;border-top:1px dashed #3a321f;height:150px;overflow:auto;'
    + 'font:11px/17px ui-monospace,Consolas,monospace;color:#a89a7d}'
    + '#jhq-log div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#jhq-log .ok{color:#7fd6a0}#jhq-log .err{color:#e8896f}#jhq-log .warn{color:#e0bd6a}#jhq-log .dim{color:#6f6754}'
    // 「扩展」选择菜单：两个功能各自独立弹窗
    + '#jhext-menu{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:2147483647;'
    + 'width:200px;display:none;border-radius:10px;overflow:hidden;background:#1b1813;border:1px solid #6d5a2e;'
    + 'box-shadow:0 8px 24px rgba(0,0,0,.7);font:13px/1.5 -apple-system,"PingFang SC",sans-serif}'
    + '#jhext-menu.open{display:block}'
    + '#jhext-menu .mi{padding:13px 14px;color:#e8cf8f;text-align:center;cursor:pointer;'
    + 'user-select:none;border-bottom:1px solid #2e2818;font-weight:600}'
    + '#jhext-menu .mi:last-child{border-bottom:0}'
    + '#jhext-menu .mi:active{background:#2a2418}'
    // 电脑端兜底入口（页面没有底部菜单时才出现）
    + '#jhq-fab{position:fixed;right:14px;bottom:26px;z-index:2147483646;width:46px;height:46px;'
    + 'border-radius:50%;background:rgba(28,22,14,.94);border:1px solid #a8853c;color:#e8cf8f;'
    + 'font:600 12px/46px -apple-system,"PingFang SC",sans-serif;text-align:center;cursor:pointer;'
    + 'box-shadow:0 3px 10px rgba(0,0,0,.5);user-select:none}'
    // 输入框（定时时间）
    + '.jhq-input{flex:1;min-width:0;background:#241f16;border:1px solid #6d5a2e;border-radius:7px;'
    + 'color:#e8cf8f;padding:7px 8px;font-size:12.5px;outline:none;text-align:center}'
    // 悬赏面板统一成同一套配色（只改外观，不动它的结构与逻辑）
    + '#jh-panel{background:#1b1813!important;border:1px solid #6d5a2e!important;'
    + 'border-radius:10px!important;color:#d8cfb8!important;box-shadow:0 10px 30px rgba(0,0,0,.65)!important}'
    + '#jh-panel .jh-head{background:linear-gradient(180deg,#2a2418,#211c13)!important;'
    + 'border-bottom:1px solid #4a3d20!important}'
    + '#jh-panel .jh-title{color:#e8cf8f!important}'
    + '#jh-panel .jh-ico{background:#8a6a2f!important;color:#1b1813!important}'
    + '#jh-panel .jh-x{color:#8a8071!important}'
    + '#jh-panel .jh-body{background:#1b1813!important}'
    + '#jh-panel .jh-row{background:#1b1813!important;border-bottom:1px solid #2e2818!important;color:#d8cfb8!important}'
    + '#jh-panel .jh-label{color:#a89a7d!important}'
    + '#jh-panel .jh-opt{color:#a89a7d!important}'
    + '#jh-panel .jh-opt.on{color:#7fd6a0!important}'
    + '#jh-panel .jh-opt .dot{border-color:#4a4230!important}'
    + '#jh-panel .jh-opt.on .dot{border-color:#7fd6a0!important;'
    + 'background:radial-gradient(circle,#7fd6a0 0 3px,transparent 3.5px)!important}'
    + '#jh-panel .jh-val{color:#e8cf8f!important}'
    + '#jh-panel .jh-input,#jh-panel .jh-go{background:#241f16!important;border:1px solid #6d5a2e!important;'
    + 'color:#e8cf8f!important;border-radius:7px!important}'
    + '#jh-panel .jh-log{background:#15120d!important;color:#a89a7d!important}'
    + '#jh-panel .jh-log .ok{color:#7fd6a0!important}'
    + '#jh-panel .jh-log .err{color:#e8896f!important}'
    + '#jh-panel .jh-log .warn{color:#e0bd6a!important}'
    + '#jh-panel .jh-log .dim{color:#6f6754!important}'
    + '#jh-panel .jh-foot{background:#1b1813!important;border-top:1px solid #4a3d20!important}'
    + '#jh-panel .jh-btn{background:#241f16!important;border:1px solid #6d5a2e!important;'
    + 'color:#e8cf8f!important;border-radius:7px!important}'
    + '#jh-panel .jh-btn.primary{background:linear-gradient(180deg,#3a2f19,#2a2214)!important;'
    + 'border-color:#c9a24a!important;color:#f3dfa4!important}'
    + '#jh-panel .jh-btn.danger{background:#3a1f1a!important;border-color:#8a4a3a!important;color:#e8a08f!important}'
    + '#jh-panel .jh-timer-next{color:#e0bd6a!important}'
    // 入口统一到「扩展」，原生底部「悬赏」按钮收起
    + '#jh-menu-btn{display:none!important}';

  function mountUI() {
    if (!document.body) return;
    if ($('jhq-panel')) return;

    var st = document.createElement('style');
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
    styleEl = st;

    var mask = document.createElement('div');
    mask.id = 'jhq-mask';
    mask.onclick = function () { closePanel(); };
    document.body.appendChild(mask);

    var panel = document.createElement('div');
    panel.id = 'jhq-panel';
    panel.innerHTML = ''
      + '<div class="hd"><div><b>自动答题</b><i id="jhq-ver"></i></div><span class="x">×</span></div>'
      + '<div class="bd">'
      + '  <div class="jhq-kv"><span>状态</span><b id="jhq-st">暂停</b></div>'
      + '  <div class="jhq-kv"><span>本轮</span><b id="jhq-round">0 题</b></div>'
      + '  <div class="jhq-kv"><span>对 / 错 / 超时</span><b id="jhq-score">0 / 0 / 0</b></div>'
      + '  <div class="jhq-kv"><span>来源 算 / 库 / 猜</span><b id="jhq-src">0 / 0 / 0</b></div>'
      + '  <div class="jhq-kv"><span>题库</span><b id="jhq-bank">0</b></div>'
      + '  <div class="jhq-kv"><span>每日定时</span><b id="jhq-tinfo">未启用</b></div>'
      + '  <div class="jhq-row">'
      + '    <input class="jhq-input" id="jhq-at" value="05:05" inputmode="numeric">'
      + '    <button class="jhq-btn" id="jhq-ton">启用</button>'
      + '  </div>'
      + '  <div class="jhq-row" style="margin-top:8px">'
      + '    <button class="jhq-btn primary" id="jhq-go">开始</button>'
      + '    <button class="jhq-btn" id="jhq-stop" disabled>暂停</button>'
      + '  </div>'
      + '  <div id="jhq-log"></div>'
      + '</div>';
    document.body.appendChild(panel);

    panel.querySelector('.hd .x').onclick = function () { closePanel(); };
    $('jhq-go').onclick = function () { setEnabled(true); };
    $('jhq-stop').onclick = function () { setEnabled(false); };
    $('jhq-ver').textContent = 'v4';

    // 选择菜单：点哪个开哪个窗，互不共用
    var menu = document.createElement('div');
    menu.id = 'jhext-menu';
    menu.innerHTML = ''
      + '<div class="mi" id="jhext-quiz">自动答题</div>'
      + '<div class="mi" id="jhext-xs">悬赏脚本</div>';
    document.body.appendChild(menu);
    $('jhext-quiz').onclick = function () { hideExtMenu(); openPanel(); };
    $('jhext-xs').onclick = function () { hideExtMenu(); openXuanshang(); };

    $('jhq-ton').onclick = function () {
      T.on = !T.on;
      if (T.on) {
        var v = ($('jhq-at').value || '').trim();
        if (toMin(v) < 0) { addLog('时间格式要 HH:MM', 'err'); T.on = false; }
        else { T.at = v; T.last = ''; }
      }
      saveJSON(TKEY, T);
      renderTimer();
      addLog(T.on ? '定时已启用：每天 ' + T.at : '定时已关闭', T.on ? 'ok' : 'dim');
    };
    $('jhq-at').oninput = function () { this.__touched = true; };

    renderCtl();
    renderStat();
    renderLog();
    renderTimer();
  }

  // 悬赏面板由 mud.js 自带，这里只负责唤起（mask + open 两步与它自己的 openPanel 一致）
  function openXuanshang() {
    var panel = document.getElementById('jh-panel');
    if (!panel) { addLog('悬赏面板未就绪', 'warn'); return; }
    var mask = document.getElementById('jh-mask');
    if (mask) mask.style.display = 'block';
    panel.classList.add('open');
  }

  function showExtMenu() {
    var m = $('jhext-menu');
    if (m) m.className = 'open';
    // 电脑端页面没有悬赏面板，把这个选项隐掉，避免点了没反应
    var xs = $('jhext-xs');
    if (xs) xs.style.display = document.getElementById('jh-panel') ? '' : 'none';
  }
  function hideExtMenu() { var m = $('jhext-menu'); if (m) m.className = ''; }
  function toggleExtMenu() {
    var m = $('jhext-menu');
    if (!m) return;
    if (m.className.indexOf('open') >= 0) hideExtMenu(); else showExtMenu();
  }
  function togglePanel() {
    var p = $('jhq-panel');
    if (!p) return;
    if (p.className.indexOf('open') >= 0) closePanel(); else openPanel();
  }
  function openPanel() {
    var m = $('jhq-mask'); if (m) m.className = 'open';
    var p = $('jhq-panel'); if (p) p.className = 'open';
  }
  function closePanel() {
    var m = $('jhq-mask'); if (m) m.className = '';
    var p = $('jhq-panel'); if (p) p.className = '';
  }

  function renderCtl() {
    var go = $('jhq-go'), stop = $('jhq-stop');
    if (go) go.disabled = enabled;
    if (stop) stop.disabled = !enabled;
    var s = $('jhq-st');
    if (s) {
      s.textContent = enabled ? '运行中' : (finished ? '已结束' : '暂停');
      s.style.color = enabled ? '#7fd6a0' : (finished ? '#7d7360' : '#e8cf8f');
    }
  }

  function renderStat() {
    var round = $('jhq-round');
    if (round) round.textContent = stat.ask + ' 题';
    var sc = $('jhq-score');
    if (sc) sc.textContent = stat.right + ' / ' + stat.wrong + ' / ' + stat.over;
    var sr = $('jhq-src');
    if (sr) sr.textContent = stat.src.calc + ' / ' + stat.src.book + ' / ' + stat.src.guess;
    var bk = $('jhq-bank');
    if (bk) bk.textContent = bankCount() + (bankRemoteVer ? '（' + bankRemoteVer + '）' : '');
  }

  function renderLog() {
    var box = $('jhq-log');
    if (!box) return;
    var html = '';
    for (var i = 0; i < logs.length; i++) {
      var it = logs[i];
      html += '<div class="' + it.k + '">' + it.t.replace(/</g, '&lt;') + '</div>';
    }
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
  }

  // ================= 启动 =================
  bankLoadBuiltin();
  bankLoadCache();
  addLog('模块就绪，内置题库 ' + bankCount() + ' 条', 'dim');

  // 底部游戏菜单也插一个「扩展」入口：浮动按钮在部分机型会被游戏 UI 挡住点击，双通道更稳
  var fabTries = 0;
  function syncMenu() {
    var list = document.querySelector('.jhmud-menu-list');
    if (!list) {
      // 电脑端页面没有底部菜单：退化成角落入口（仅当宿主显式开启）
      if (window.__JHQUIZ_FAB__ && !document.getElementById('jhq-fab') && ++fabTries > 3) {
        var fb = document.createElement('div');
        fb.id = 'jhq-fab';
        fb.textContent = '扩展';
        fb.onclick = function (e) { if (e) { e.stopPropagation(); } toggleExtMenu(); };
        document.body.appendChild(fb);
      }
      return;
    }
    if (document.getElementById('jhq-menu-btn')) return;
    var btn = document.createElement('span');
    btn.id = 'jhq-menu-btn';
    btn.setAttribute('data-name', '扩展');
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      toggleExtMenu();
    });
    // 紧跟游戏自带的「其他」项，没有就放末尾
    var anchor = null;
    for (var i = 0; i < list.children.length; i++) {
      var el = list.children[i];
      if ((el.textContent || '').replace(/\s+/g, '') === '其他') { anchor = el; break; }
    }
    if (anchor && anchor.nextSibling) list.insertBefore(btn, anchor.nextSibling);
    else list.appendChild(btn);

  }

  function boot() {
    mountUI();
    syncMenu();
    setT(syncMenu, 2000);
    // 游戏切页面可能重绘 DOM，把入口弄丢，定期补回去
    setT(function () { if (!document.getElementById('jhq-panel')) mountUI(); }, 3000);
    setT(tick, 500);
    setT(timerTick, 20000);
    renderTimer();
    timerTick();
    bankLoadRemote(true);
    if (doneDate === todayStr()) addLog('今日已完成过一轮', 'dim');
  }

  if (document.body) boot();
  else document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
})();

/* ================= 统一窗口：答题 / 悬赏 合并（v1.65） =================
 * 两个面板原本各自独立弹窗（#jhq-panel / #jh-panel），要来回点菜单。
 * 这里在外面套一层标签栏：同一个窗口顶部切换，且两者运行互斥。
 */
(function () {
  if (window.__JHU__) return;
  window.__JHU__ = 1;
  window.__JHU_V = '1.68';


  // ---- 统一两套面板的外观：同宽度、同头部、同行距、同配色 ----
  function injectCss() {
    if (document.getElementById('jhu-css')) return;
    var st = document.createElement('style');
    st.id = 'jhu-css';
    st.textContent = [
      // 遮罩彻底停用：多次出现"关了之后整屏点不动"，直接废掉这一层，
      // 关闭改由标题栏 × 负责，页面永远保持可点。
      '#jhq-mask,#jh-mask{display:none!important;pointer-events:none!important}',
      '#jh-mask.open,#jhq-mask.open{display:none!important}',
      '#jhq-panel,#jh-panel{width:min(92vw,440px)!important;max-width:min(92vw,440px)!important;',
      'max-height:78vh!important;left:50%!important;top:50%!important;',
      'transform:translate(-50%,-50%)!important;border-radius:10px!important;',
      'border:1px solid #6d5a2e!important;background:#1b1813!important;',
      'box-shadow:0 10px 30px rgba(0,0,0,.65)!important;color:#d8cfb8!important;',
      'overflow:hidden!important;box-sizing:border-box!important}',

      '#jhq-panel .hd,#jh-panel .jh-head{height:46px!important;padding:0 12px!important;',
      'display:flex!important;align-items:center!important;gap:8px!important;box-sizing:border-box!important;',
      'background:linear-gradient(180deg,#2a2418,#211c13)!important;',
      'border-bottom:1px solid #4a3d20!important}',
      '#jhq-panel .hd b,#jh-panel .jh-title{color:#e8cf8f!important;font-size:13px!important;',
      'font-weight:700!important;letter-spacing:0!important}',
      '#jhq-panel .hd i,#jh-panel #jh-ver{color:#7d7360!important;font-size:11px!important;',
      'font-style:normal!important;margin-left:5px!important}',
      // 关闭按钮：44×44 触控区，字号 24，颜色提亮，右边缘贴齐头部
      '#jhq-panel .x,#jh-panel .jh-x{margin-left:auto!important;color:#c8bda2!important;',
      'font-size:24px!important;font-weight:400!important;width:44px!important;height:44px!important;',
      'min-width:44px!important;min-height:44px!important;display:flex!important;',
      'align-items:center!important;justify-content:center!important;padding:0!important;',
      'margin-right:-8px!important;line-height:1!important;border-radius:8px!important;',
      'cursor:pointer!important;-webkit-tap-highlight-color:transparent!important}',
      '#jhq-panel .x:active,#jh-panel .jh-x:active{background:rgba(255,255,255,.10)!important}',
      '#jh-panel .jh-ico{width:18px!important;height:18px!important;border-radius:4px!important;',
      'background:#3a2f19!important;color:#e8cf8f!important;font-size:10px!important}',

      '#jhq-panel .bd{padding:9px 12px!important;overflow:auto!important;flex:1 1 auto!important}',
      '#jh-panel .jh-body{background:#1b1813!important;min-height:0!important;overflow-y:auto!important}',
      '#jh-panel .jh-row{background:transparent!important;border-bottom:1px solid rgba(255,255,255,.06)!important;',
      'color:#d8cfb8!important;padding:9px 12px!important;gap:10px!important}',
      '#jh-panel .jh-label{color:#a4a58c!important;font-size:12.5px!important}',
      '#jh-panel .jh-opt{color:#cfc6ad!important}',
      '#jh-panel .jh-input{background:#241f16!important;border:1px solid #6d5a2e!important;',
      'color:#e8e0cb!important;border-radius:7px!important}',
      '#jh-panel .jh-log{background:#14110c!important;color:#9d967f!important;',
      'border-top:1px solid #3a3223!important;padding:8px 12px!important;margin:0!important}',
      '#jh-panel .jh-foot{background:#1b1813!important;border-top:1px solid #4a3d20!important;',
      'padding:8px 12px!important;gap:8px!important}'
    ].join('');
    // 必须挂在 body 末尾：原样式在 body 里的 <style> 中，同等特异性下后出现的生效
    (document.body || document.documentElement).appendChild(st);
  }

  var cur = 'quiz';
  var tabs = null;
  var timer = null;

  function $(id) { return document.getElementById(id); }

  function bothReady() { return !!($('jhq-panel') && $('jh-panel')); }

  function buildTabs() {
    if (tabs) return tabs;
    tabs = document.createElement('div');
    tabs.id = 'jhu-tabs';
    tabs.style.cssText = 'display:flex;gap:6px;padding:8px 10px;flex:0 0 auto;'
      + 'border-bottom:1px solid rgba(214,183,119,.18);background:rgba(0,0,0,.18);';
    [['quiz', '自动答题'], ['xs', '悬赏脚本'], ['zs', '宗师脚本']].forEach(function (it) {
      var b = document.createElement('div');
      b.setAttribute('data-k', it[0]);
      b.textContent = it[1];
      b.style.cssText = 'flex:1;text-align:center;padding:7px 0;border-radius:8px;'
        + 'font-size:12px;cursor:pointer;user-select:none;transition:all .15s;';
      b.onclick = function (ev) {
        if (ev) { ev.stopPropagation(); }
        show(it[0]);
      };
      tabs.appendChild(b);
    });
    return tabs;
  }

  function paint() {
    if (!tabs) return;
    for (var i = 0; i < tabs.children.length; i++) {
      var b = tabs.children[i];
      var on = b.getAttribute('data-k') === cur;
      b.style.background = on ? 'rgba(214,183,119,.20)' : 'rgba(255,255,255,.05)';
      b.style.color = on ? '#e8cf8f' : '#8d8776';
      b.style.border = '1px solid ' + (on ? 'rgba(214,183,119,.55)' : 'transparent');
    }
  }

  // 直接借用面板自己的开关函数，避免我们再碰遮罩的 inline 样式
  function callOnclick(id) {
    var el = $(id);
    if (el && typeof el.onclick === 'function') { try { el.onclick(); return true; } catch (e) { } }
    return false;
  }
  function closeQuiz() { var x = document.querySelector('#jhq-panel .x'); if (x && x.onclick) { try { x.onclick(); } catch (e) { } } }
  function closeXs() { callOnclick('jh-x'); }
  function openQuizNative() { return callOnclick('jhext-quiz'); }
  function openXsNative() { return callOnclick('jhext-xs'); }

  /** 强制关干净：移除 open 类并清空行内样式，让 CSS 的 display:none 生效。
   *  注意：绝不能写 style.display='none'，否则行内样式会压住下次打开的类规则，
   *  结果是"面板开了但遮罩不显示"，点空白就关不掉。 */
  function hardClose() {
    ['jhq-panel', 'jh-panel'].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.remove('open'); el.style.display = ''; }
    });
    ['jhq-mask', 'jh-mask'].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.remove('open'); el.style.display = ''; }
    });
  }

  /** 兜底：面板没打开时，确保遮罩与面板都不留 inline display，避免挡住点击 */
  function reconcile() {
    var q = $('jhq-panel'), x = $('jh-panel');
    var qOpen = !!(q && q.className.indexOf('open') >= 0);
    var xOpen = !!(x && x.className.indexOf('open') >= 0);

    // 只清理"残留的可见状态"，绝不主动写 display:none
    if (q && !qOpen && q.style.display === 'flex') { q.style.display = ''; }
    if (x && !xOpen && x.style.display === 'flex') { x.style.display = ''; }
    var m1 = $('jhq-mask');
    if (m1 && !qOpen && m1.style.display === 'block') { m1.style.display = ''; m1.classList.remove('open'); }
    var m2 = $('jh-mask');
    if (m2 && !xOpen && m2.style.display === 'block') { m2.style.display = ''; }
  }

  function closeZs() {
    if (typeof window.__JH_ZS_CLOSE__ === 'function') { try { window.__JH_ZS_CLOSE__(); } catch (e) { } }
  }

  function show(k) {
    cur = (k === 'xs') ? 'xs' : (k === 'zs' ? 'zs' : 'quiz');
    var q = $('jhq-panel'), x = $('jh-panel');
    if (cur === 'zs') {
      closeQuiz();
      closeXs();
      if (typeof window.__JH_ZS_OPEN__ === 'function') {
        try { window.__JH_ZS_OPEN__(); } catch (e) { }
        var zp = $('zs2-panel'), head = zp && zp.querySelector('.zs2-head');
        if (zp) {
          var t = buildTabs();
          if (head && head.parentNode === zp) { zp.insertBefore(t, head.nextSibling); }
          else { zp.insertBefore(t, zp.firstChild); }
        }
      }
    } else if (cur === 'quiz') {
      closeXs();
      closeZs();
      openQuizNative();
      if (q) {
        q.classList.add('open');
        q.insertBefore(buildTabs(), q.firstChild);
      }
    } else {
      closeQuiz();
      closeZs();
      openXsNative();
      if (x) {
        x.classList.add('open');
        x.insertBefore(buildTabs(), x.firstChild);
      }
    }
    reconcile();
    paint();
    return cur;
  }

  function open(k) {
    if (!bothReady()) { return null; }
    return show(k || cur);
  }

  // ---- 互斥：同一时刻只允许一个在跑 ----
  function running() {
    var q = $('jhq-go'), x = $('jh-run');
    var qr = !!(q && q.disabled);
    var xr = !!(x && x.disabled);
    if (qr && !xr) return 'quiz';
    if (xr && !qr) return 'xs';
    if (qr && xr) return 'both';
    return null;
  }

  function lock(who) {
    var r = running();
    if (r && r !== who) {
      var other = (r === 'quiz') ? '答题' : (r === 'xs' ? '悬赏' : '另一个任务');
      try { alert(other + '正在运行，请先停止再启动'); } catch (e) { }
      return false;
    }
    return true;
  }

  function wrap(id, who) {
    var el = $(id);
    if (!el || el.__jhuWrapped) return;
    el.__jhuWrapped = 1;
    var old = el.onclick;
    el.onclick = function (ev) {
      if (!lock(who)) { if (ev) { ev.preventDefault(); ev.stopPropagation(); } return; }
      return old ? old.call(this, ev) : undefined;
    };
  }

  function bind() {
    wrap('jhq-go', 'quiz');
    wrap('jh-run', 'xs');
  }

  // 扩展入口直接弹统一窗口（不再走两级菜单）
  function bindEntry() {
    var fab = $('jhq-fab');
    if (fab) {
      fab.onclick = function (e) { if (e) { e.stopPropagation(); } open(); };
    }
    var mb = $('jhq-menu-btn');
    if (mb && !mb.__jhuEntry) {
      var clone = mb.cloneNode(true);
      clone.__jhuEntry = 1;
      clone.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); open();
      });
      mb.parentNode.replaceChild(clone, mb);
    }
  }

  function tick() {
    if (!bothReady()) { return; }
    injectCss();
    bind();
    bindEntry();

    // 遮罩已停用，不再绑定点击；每次 bind 顺手把它压掉，防止旧实例复现
    ['jhq-mask', 'jh-mask'].forEach(function (id) {
      var m = $(id);
      if (m) { m.style.display = 'none'; m.style.pointerEvents = 'none'; }
    });

    var cx = document.querySelector('#jhq-panel .x');
    if (cx && !cx.__jhuClose) {
      cx.__jhuClose = 1;
      cx.addEventListener('click', function () { setTimeout(hardClose, 0); });
    }
    var xx = $('jh-x');
    if (xx && !xx.__jhuClose) {
      xx.__jhuClose = 1;
      xx.addEventListener('click', function () { setTimeout(hardClose, 0); });
    }
    if (!timer) {
      // 每 2 秒自愈一次：万一遮罩残留挡住点击，这里会自动清掉
      timer = setInterval(function () { bind(); bindEntry(); reconcile(); }, 2000);
    }
  }

  var tries = 0;
  var wait = setInterval(function () {
    if (bothReady() || ++tries > 40) {
      clearInterval(wait);
      injectCss();
      tick();
      try { console.log('[统一窗口] 就绪'); } catch (e) { }
    }
  }, 500);

  window.JHU = { open: open, show: show, running: running };
/* 江湖行 · 宗师脚本 v8（飞行直飞版，v7 基础上迭代）
 * 文件：zongshi_module_v7.js
 * 用法：在 bot.js 主体之后、总 IIFE 结束前注入；依赖 window.MUD.world / window.MUD.pageClient
 * 内容：核心段（window.MUD.zongshi）+ UI 段（#zs2-panel，经 __JH_ZS_OPEN__ 挂进统一窗口）
 * 注意：两段各自 IIFE，可整体追加；重复注入由 __JH_ZONGSHI_V6__ / __JH_ZONGSHI_UI_V6__ 拦截。
 * v8：谣言 HTML 里带 fly_to -boss /fuben/zongshi/npc/<拼音>#<实例id> 直飞命令，
 *     读谣言时提取「地点→直飞命令」映射；挑战时飞行旗直飞优先，失败回落走路寻路。
 * 刷新规则：每天 06:30 / 10:30 / 14:30 / 18:30 / 22:30 共 5 波刷新四大宗师；
 *          每人每天每个宗师只能挑战一次（不能重复参战或协助），故每日上限 4/4。
 */
/* ================= 宗师模块（自 v1.63 移植） =================
 * 核心：读谣言 -> 按地点顺序挑战四大宗师 -> 以「本人宗师积分正向变动」判定成功
 * 含：地点缓存 / 今日 4/4 自动停止 / 死亡复活续战 / 已挑战记录 / 谣言 20 分钟过期
 * UI：独立面板 #zs2-panel，经 window.__JH_ZS_OPEN__/__JH_ZS_CLOSE__ 接入统一窗口 tab
 * 依赖：window.MUD.world(parsePlace/ROOMS)、window.MUD.pageClient(PageClient)
 * ============================================================ */
(function () {
  if (window.__JH_ZONGSHI_V6__) return;
  window.__JH_ZONGSHI_V6__ = true;
  window.__JH_ZONGSHI_V7__ = true;

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const clean = s => String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const { PageClient } = (window.MUD && window.MUD.pageClient) || {};
  const world = (window.MUD && window.MUD.world) || {};
  const parsePlace = world.parsePlace || (t => [t]);
  const BY_SHORT = world.BY_SHORT || {};
  const ROOMS = world.ROOMS || {};

  const MASTER_RE = /宗师|王重阳|重阳|金轮|法王|独孤|求败|东方不败|不败|中神通|剑魔|教主|蒙古国师/;
  const isMasterName = nm => MASTER_RE.test(String(nm || '').replace(/^Npc\s+/i, ''));
  const KNOWN = ['王重阳', '金轮法王', '独孤求败', '东方不败'];
  const ID_NAME_MAP = {
    wangchongyang: '王重阳', wangchongyang1: '王重阳', chongyang: '王重阳',
    jinlun: '金轮法王', jinlunfawang: '金轮法王',
    dugu: '独孤求败', duguqiubai: '独孤求败', qiubai: '独孤求败',
    dongfang: '东方不败', dongfangbubai: '东方不败', bubai: '东方不败',
  };

  /** 角色死亡 / 昏迷：只看「本轮窗口文本」，不累积，避免死亡判定永久为真 */
  const LOSE_RE = /你死了|你战败|你被.{0,12}(?:杀死|击败|打倒)|你现在昏迷不醒|昏迷不醒|你受伤过重|你已经死了|你已气绝/;
  /** 复活正向词：出现即认为已恢复 */
  const REVIVE_RE = /复活|重生|苏醒|清醒|重新站|天师符|还魂|起死回生|悠悠醒转/;

  // ---------------- 谣言缓存（v7：20 分钟过期 + 清空后不回流） ----------------
  const LS_RUMOR = 'zs.rumor.v2';
  const LS_CONSUMED = 'zs.rumor.consumed.v1';
  const RUMOR_TTL_MS = 20 * 60 * 1000;      // 读取成功后 20 分钟自动清空
  const CONSUMED_TTL_MS = 90 * 60 * 1000;   // 已消费签名保留 90 分钟
  let rumor = { places: [], text: '', at: 0, fly: {} };
  let nfCache = { rumor: '', places: [] };   // v8.5：本波已确认无宗师的地点（谣言变了就重置）
  let consumed = [];                        // [{sig, at}]
  let rumorClearSeq = 0;
  let _logSink = () => { };
  const clog = s => { try { _logSink(s); } catch (e) { } };

  /** 把任意 HTML/文本洗成「无标签、无空白」的连续串（折行免疫的关键） */
  function flat(s) {
    return String(s == null ? '' : s)
      .replace(/<[^>]*>/g, '')
      .replace(/&[a-zA-Z#0-9]+;/g, '')
      .replace(/\s+/g, '');
  }

  const BAD_WORDS = /绝世宗师|武林败类|请各位|大侠|侠仕|英雄|速速|速去|挑战|出手|相助|出现|出没|现身|一些|几个|听说|某人/;

  function parseRumor(text) {
    const s = flat(text);
    if (!s || s.indexOf('绝世宗师') < 0) return null;
    const chunks = [];
    for (const seg of s.split(/【[^】]{0,10}】/)) {
      if (!seg) continue;
      for (const c of seg.split(/(?=听说)/)) if (c) chunks.push(c);
    }
    const hits = [];
    for (const ck of chunks) {
      const sentence = ck.split(/[。！!；;]/)[0];
      if (sentence.indexOf('绝世宗师') < 0) continue;
      if (sentence.indexOf('武林败类') >= 0) continue;
      let m = sentence.match(/听说(.+?)(?:出现|出没|现身|降临|盘踞|来了|聚集)[^，、。！]{0,10}绝世宗师/);
      if (!m) m = sentence.match(/听说(.+?)绝世宗师/);
      if (!m) continue;
      let seg = m[1]
        .replace(/^[^：:]{0,12}[：:]/, '')
        .replace(/(?:出现了一些|出现了一|出现了|出没了一些|现身了|有一些|一些|几位|数位|了)$/, '')
        .trim();
      const places = [];
      for (const p of seg.split(/[、,，;；]/)) {
        const q = p.replace(/[（(].*?[）)]/g, '')
          .replace(/^(一些|几个|数位|一位|两名|有)/, '').trim();
        // v8.6h：不去重——4 个地名=4 个槽位，重复地名代表不同槽位的宗师（同名房各住一位）
        if (q.length >= 2 && !BAD_WORDS.test(q)) places.push(q);
      }
      if (places.length) hits.push({ line: sentence, places });
    }
    if (!hits.length) return null;
    return hits[hits.length - 1];
  }

  function saveRumor() {
    try { localStorage.setItem(LS_RUMOR, JSON.stringify(rumor)); } catch (e) { }
  }
  function loadConsumed() {
    try {
      const a = JSON.parse(localStorage.getItem(LS_CONSUMED) || '[]');
      if (Array.isArray(a)) consumed = a.filter(x => x && typeof x.sig === 'string' && typeof x.at === 'number');
    } catch (e) { consumed = []; }
    expireConsumed();
  }
  function saveConsumed() {
    try { localStorage.setItem(LS_CONSUMED, JSON.stringify(consumed)); } catch (e) { }
  }
  function expireConsumed() {
    const now = Date.now(), before = consumed.length;
    consumed = consumed.filter(x => now - x.at < CONSUMED_TTL_MS);
    if (consumed.length > 12) consumed = consumed.slice(-12);
    if (consumed.length !== before) saveConsumed();
  }
  function isConsumed(sig) { return !!sig && consumed.some(x => x.sig === sig); }
  function markConsumed(sig) {
    if (!sig) return;
    const now = Date.now();
    const hit = consumed.find(x => x.sig === sig);
    if (hit) hit.at = now;
    else consumed.push({ sig: sig, at: now });
    if (consumed.length > 12) consumed = consumed.slice(-12);
    saveConsumed();
  }
  /** 手动解除「已消费」（手动读取 / 手动开始时调用），允许读回当前聊天里的谣言 */
  function clearConsumed() { consumed = []; saveConsumed(); }

  // 脚本面板自己的日志/按钮里也含「绝世宗师」字样，整页兜底采集时可能把它
  // 当成新谣言读回（签名随日志增长不断变化 → 反复触发自动挑战），必须排除。
  const UI_NOISE_RE = /\[监控\]|\[读取\]|\[谣言\]|\[定时\]|\[自动监控\]|\[每日\]|\[复活\]|清空位置|读取最新谣言|开始挑战|宗师脚本|今日已切磋过|记入今日本人|位置信息已清空/;
  function feed(text) {
    const r = parseRumor(text);
    if (!r || !r.places.length) return false;
    const flyMap = extractFly(text);              // v8：同步提取直飞命令（可能为空对象）
    if (flyMap && Object.keys(flyMap).length) clog('[谣言] 已提取 ' + Object.keys(flyMap).length + ' 条飞行旗直飞命令');
    if (UI_NOISE_RE.test(r.line)) return false;
    expireConsumed();
    if (isConsumed(r.line)) return false;        // 已清空的旧谣言不再自动读回
    // 同一条谣言重复出现不刷新 at：20 分钟从「首次读取成功」算起
    if (r.line === rumor.text && rumor.places.length) return false;
    rumor = { places: r.places, text: r.line, at: Date.now(), fly: flyMap || {} };
    nfCache = { rumor: r.line, places: [] };      // v8.5：新谣言重置「本波无宗师」缓存
    saveRumor();
    markConsumed(r.line);
    return true;
  }

  /** 清空位置信息：挑战完 4 位 / 整波处理完 / 20 分钟到期 / 手动清空 */
  function clearRumor(reason) {
    if (rumor.text) markConsumed(rumor.text);
    rumor = { places: [], text: '', at: 0, fly: {} };
    nfCache = { rumor: '', places: [] };
    saveRumor();
    rumorClearSeq++;
    clog('[谣言] 位置信息已清空重置（' + reason + '）；等待新的「绝世宗师」谣言');
    return true;
  }
  /** 读取成功 20 分钟后自动清空（重复读同一条不会续期） */
  function expireRumor() {
    if (rumor.places.length && rumor.at > 0 && Date.now() - rumor.at >= RUMOR_TTL_MS) {
      return clearRumor('读取成功已超过 20 分钟');
    }
    return false;
  }
  function getRumorClearSeq() { return rumorClearSeq; }

  // ---------------- 宗师积分监听（v6：本人成功的唯一判据） ----------------
  // 真机实测（2026-12-16 截图）：胜利结算原文为
  //   「宗师积分结算成功：大师积分×1（王重阳）。」「大师积分：1点（当前总分：五点）」
  // 关键词是 宗师积分+大师积分 双词，增量符号是 ×N 不是 +N，总分用中文数字。
  const SCORE_KW_RE = /宗师积分|大师积分/;
  const SCORE_GAIN_RE = /宗师积分结算成功|(?:获得|得到|获取|增加|加了|奖励|提升|上涨|领取|入账|入袋|收获)[^。！!；;，,]{0,14}(?:宗师|大师)积分|(?:宗师|大师)积分[^。！!；;，,]{0,14}(?:增加|提升|上涨|加[了]?\d|[+＋×x✕]\s*\d|→\s*\d+)|(?:宗师|大师)积分[^\d]{0,8}[+＋]\s*\d+|\d+\s*点(?:宗师|大师)积分/;
  const SCORE_SELF_RE = /你|您|我|本人/;
  const SCORE_OTHER_RE = /抢先|抢刀|被.{0,10}(?:击败|杀死|抢)|其他玩家|别的玩家|某位玩家|他人/;

  let scoreEvents = [];       // {text, at}：从 OnData / Process 实时捕获
  let scoreWatchAt = 0;       // 本次 challengePlace 的观察起点
  let scoreBaseNum = Infinity;// 积分数值基线；取不到就禁用「数值变大」判据

  /** 从一段文本里判断「本人宗师积分正向变动」，返回命中的短句或 null */
  function scoreGainFrom(text) {
    const s = clean(text);
    if (!s || !SCORE_KW_RE.test(s)) return null;
    for (const seg of s.split(/[。！!；;\n]/)) {
      if (!SCORE_KW_RE.test(seg)) continue;
      if (!SCORE_GAIN_RE.test(seg)) continue;
      // 明显描述别人抢刀的广播，不算我的成功
      if (!SCORE_SELF_RE.test(seg) && SCORE_OTHER_RE.test(seg)) continue;
      return seg.trim().slice(0, 140);
    }
    return null;
  }
  /** 中文数字（真机总分「五点」）转数值 */
  function cnNum(s) {
    if (!s) return null;
    const D = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
    if (D[s] != null) return D[s];
    if (s === '十') return 10;
    const i = s.indexOf('十');
    if (i < 0) return null;
    const t = s.slice(0, i), o = s.slice(i + 1);
    return (t ? D[t] : 1) * 10 + (o ? (D[o] || 0) : 0);
  }
  /** 抽出当前积分总值用于前后比较；优先「当前总分」，其次「大师/宗师积分：N」 */
  function scoreNumber(text) {
    const s = clean(text);
    let m = s.match(/当前总分[：:\s]*([一二三四五六七八九十两]+|\d{1,7})\s*点?/);
    if (m) return /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : cnNum(m[1]);
    m = s.match(/(?:宗师|大师)积分[：:\s是为]*?(\d{1,7})/) || s.match(/(\d{1,7})\s*点?\s*(?:宗师|大师)积分/);
    return m ? parseInt(m[1], 10) : null;
  }
  /** 开启一轮观察：清空历史事件，记录当前积分数值基线 */
  function resetScoreWatch(baselineText) {
    scoreEvents = [];
    scoreWatchAt = Date.now();
    resetAlreadyWatch();
    const n = scoreNumber(baselineText);
    scoreBaseNum = (n == null) ? Infinity : n;
    return scoreWatchAt;
  }
  function pushScoreEvent(text) {
    const t = clean(text);
    if (!t || !SCORE_KW_RE.test(t)) return;
    scoreEvents.push({ text: t, at: Date.now() });
    if (scoreEvents.length > 200) scoreEvents.shift();
  }
  /** 综合判定：实时消息优先，其次房间信息文本，最后数值变大 */
  function findScoreGain(windowText) {
    const wt = clean(windowText || '');
    const evs = scoreEvents.filter(e => e.at >= scoreWatchAt);
    for (const e of evs) {
      const hit = scoreGainFrom(e.text);
      if (hit) return { text: hit, via: '聊天/系统消息' };
    }
    const hit2 = scoreGainFrom(wt);
    if (hit2) return { text: hit2, via: '房间信息' };
    if (scoreBaseNum !== Infinity) {
      const nums = evs.map(e => scoreNumber(e.text)).concat([scoreNumber(wt)]);
      for (const n of nums) {
        if (n != null && n > scoreBaseNum) {
          return { text: '宗师积分由 ' + scoreBaseNum + ' 增至 ' + n, via: '积分数值变动' };
        }
      }
    }
    return null;
  }
  /** 是否出现过任意「宗师积分」字样（仅用于诊断日志） */
  function hasScoreToken(windowText) {
    if (scoreEvents.some(e => e.at >= scoreWatchAt)) return true;
    return SCORE_KW_RE.test(clean(windowText || ''));
  }

  // ---------------- v7：房间内「今日已切磋过」红字 ----------------
  // 原文（截图里被折行拆开，故先 flat 去空白/标签再匹配）：
  // 「你今天已经与独孤求败切磋过了，明天再来吧；今日不能战，
  //   也不能参与其他侠士对该宗师的战斗。」
  // 属于房间信息（look / goto / kill 返回的 plain），也可能由全局消息钩子推送。
  const ALREADY_STRONG = /明天再来吧|今日不能战|不能参与其他侠士|对该宗师/;
  const ALREADY_WEAK = /今天(?:已经)?与[^，。；;！!]{0,20}(?:切磋|挑战|交手|比试|过招)过|今日已(?:经)?(?:挑战|切磋)过|已(?:经)?(?:与|和)[^，。；;！!]{0,20}(?:切磋|挑战)过/;
  function alreadyHit(text) {
    const s = flat(text);
    if (!s || !/宗师|切磋|挑战/.test(s)) return null;   // 必须处在宗师语境，避免误伤其它每日玩法
    const m = s.match(ALREADY_STRONG) || s.match(ALREADY_WEAK);
    return m ? m[0] : null;
  }
  /** 从「今天已经与X切磋过了」里抽出宗师名，用于排除上一位宗师的历史残留提示 */
  function alreadyName(text) {
    const s = flat(text);
    const m = s.match(/(?:今天|今日)(?:已经)?与([^，。；;！!]{0,20}?)(?:切磋|挑战|交手|比试|过招)过/);
    return m ? m[1] : '';
  }
  let alreadyEvents = [];       // {text, at}：命令间隙推送的系统消息
  let alreadyWatchAt = 0;
  function resetAlreadyWatch() { alreadyEvents = []; alreadyWatchAt = Date.now(); }
  function pushAlreadyEvent(text) {
    const t = clean(text);
    if (!t || !alreadyHit(t)) return;
    alreadyEvents.push({ text: t, at: Date.now() });
    if (alreadyEvents.length > 100) alreadyEvents.shift();
  }
  function findAlreadyFought(windowText, mLabel) {
    const check = (txt, via) => {
      const h = alreadyHit(txt);
      if (!h) return null;
      const nm = alreadyName(txt);
      // 提示里点名了别的宗师 → 属于历史残留，不是当前这位
      if (nm && mLabel && nm.indexOf(mLabel) < 0 && mLabel.indexOf(nm) < 0) return null;
      return { hit: h, name: nm, via: via };
    };
    for (const e of alreadyEvents) {
      if (e.at < alreadyWatchAt) continue;
      const r = check(e.text, '系统消息');
      if (r) return r;
    }
    return check(windowText, '房间信息');
  }

  // ---------------- 全量采集（多数据源） ----------------
  const DOM_SELS = [
    '.channel pre', '.container>.channel pre', '.content-message',
    '.message-list', '.chat-panel', '.dialog-content', '.content-room',
  ];

  function collect() {
    const texts = [], info = [];
    const add = (label, t) => {
      if (!t) return;
      texts.push(String(t));
      info.push({ src: label, len: String(t).length, hit: String(t).indexOf('绝世宗师') >= 0 });
    };
    try {
      const D = window.Dialog || (typeof Dialog !== 'undefined' ? Dialog : null);
      const ds = D && D.channel && D.channel.datas;
      if (Array.isArray(ds) && ds.length) {
        const arr = ds.map(it => (it && it[1] != null ? it[1] : it)).filter(Boolean);
        add('缓存', arr.join(''));
      } else info.push({ src: '缓存', len: 0, hit: false, miss: true });
    } catch (e) { info.push({ src: '缓存', len: 0, hit: false, err: 1 }); }
    for (const sel of DOM_SELS) {
      let nodes = [];
      try { nodes = Array.prototype.slice.call(document.querySelectorAll(sel) || []); } catch (e) { }
      if (!nodes.length) { info.push({ src: sel, len: 0, hit: false, miss: true }); continue; }
      let buf = '';
      for (const n of nodes) {
        try {
          if (n.closest && n.closest('#zs2-panel')) continue;   // 排除脚本面板自身
          buf += (n.innerText || '') + '\n' + (n.textContent || '') + '\n' + (n.innerHTML || '');
        } catch (e) { }
      }
      add(sel, buf);
    }
    try {
      let page = document.body.innerText || document.body.textContent || '';
      const own = document.getElementById && document.getElementById('zs2-panel');
      if (own && own.textContent) page = page.split(own.textContent).join('');
      add('整页', page);
    } catch (e) { }
    return { texts, info };
  }

  function readNow() {
    expireRumor();
    const { texts, info } = collect();
    let got = false;
    for (const t of texts) if (feed(t)) got = true;
    const places = rumor.places.slice();
    return {
      ok: got || places.length > 0, updated: got, places, info,
      textLen: texts.reduce((a, b) => a + b.length, 0),
    };
  }

  // ---------------- 被动通道（新谣言实时更新 + 宗师积分实时捕获） ----------------
  // v6.1 登录安全：登录/未连接阶段绝不包装 GameClient.OnData / Process，
  // 避免任何脚本逻辑介入登录协议。只有确认「已进入游戏」后才挂载被动钩子。
  function gameReady() {
    const gc = window.GameClient;
    if (gc && typeof gc.Connected === 'function') {
      let ok = false;
      try { ok = !!gc.Connected(); } catch (e) { }
      if (ok) return true;
      // Connected 为假但游戏内界面已出现（部分版本 Connected 滞后）也视为已进入游戏
      try {
        if (typeof document !== 'undefined' && document.querySelector &&
          document.querySelector('.content-message, .channel pre, .room-name, .room-item')) return true;
        const D = window.Dialog;
        if (D && D.channel && Array.isArray(D.channel.datas) && D.channel.datas.length) return true;
      } catch (e) { }
      return false;
    }
    // 该环境没有 Connected 接口（如部分老版本/测试环境）：沿用原有行为，不额外拦截
    return true;
  }
  function hookProtocol() {
    if (!gameReady()) return;
    const gc = window.GameClient;
    if (!gc || gc.__jhZsRumorHook) return;
    const orig = gc.OnData && gc.OnData.bind(gc);
    if (!orig) return;
    gc.OnData = function (o) {
      try {
        if (o) {
          const t = (o.content != null ? o.content : '') + ' ' +
            (o.text != null ? o.text : '') + ' ' + (o.msg != null ? o.msg : '');
          let js = '';
          try { js = JSON.stringify(o); } catch (e) { }
          if (/绝世宗师/.test(flat(t))) feed(t);
          else if (js && js.indexOf('绝世宗师') >= 0) feed(js);
          // v6：积分消息可能在两次命令之间推送，必须独立捕获
          let st = t;
          if (!SCORE_KW_RE.test(st)) st = js;
          if (st && SCORE_KW_RE.test(st)) pushScoreEvent(st);
          // v7：房间限制红字也可能在命令间隙推送
          pushAlreadyEvent(t);
          if (js) pushAlreadyEvent(js);
        }
      } catch (e) { }
      return orig(o);
    };
    if (typeof gc.Process === 'function') {
      const origP = gc.Process.bind(gc);
      gc.Process = function (raw) {
        try {
          const s = String(raw || '');
          if (s.indexOf('绝世宗师') >= 0) feed(s);
          if (SCORE_KW_RE.test(s)) pushScoreEvent(s);
          pushAlreadyEvent(s);
        } catch (e) { }
        return origP(raw);
      };
    }
    gc.__jhZsRumorHook = true;
  }

  function loadCache() {
    try {
      const c = JSON.parse(localStorage.getItem(LS_RUMOR) || '{}');
      if (c && Array.isArray(c.places) && c.places.length) {
        rumor = { places: c.places, text: String(c.text || ''), at: Number(c.at) || 0,
                  fly: (c.fly && typeof c.fly === 'object') ? c.fly : {} };
        // 老版本缓存没有时间戳：补上当前时间，20 分钟后照样会过期，避免永久残留
        if (!rumor.at) { rumor.at = Date.now(); saveRumor(); }
      }
    } catch (e) { }
  }

  // ---------------- 每日挑战记录（v6：只记本人宗师积分确认的成功） ----------------
  const LS_DAILY = 'zs.daily.v1';
  const DAILY_VER = 6;                  // 升级时清空旧版可能误记的记录
  const pad2 = n => String(n).padStart(2, '0');
  // 每日记录按自然日 0 点刷新。
  const GAME_DAY_OFFSET_MS = 0;
  const dayStr = d => { const g = new Date((d ? d.getTime() : Date.now()) - GAME_DAY_OFFSET_MS); return g.getFullYear() + '-' + pad2(g.getMonth() + 1) + '-' + pad2(g.getDate()); };
  let daily = { date: dayStr(new Date()), done: [], ver: DAILY_VER };   // done: [{key,name,at}]

  function saveDaily() { try { localStorage.setItem(LS_DAILY, JSON.stringify(daily)); } catch (e) { } }
  function rollDay() {
    const t = dayStr(new Date());
    if (daily.date !== t) { daily = { date: t, done: [], ver: DAILY_VER }; saveDaily(); }
  }
  function loadDaily() {
    try {
      const c = JSON.parse(localStorage.getItem(LS_DAILY) || 'null');
      const t = dayStr(new Date());
      if (c && c.date === t && Array.isArray(c.done) && c.ver === DAILY_VER) daily = c;
      else {
        if (c && Array.isArray(c.done) && c.done.length && c.ver !== DAILY_VER) {
          window.__JH_ZS_V6_RESET__ = true;   // UI 打开面板时提示
        }
        daily = { date: t, done: [], ver: DAILY_VER }; saveDaily();
      }
    } catch (e) { daily = { date: dayStr(new Date()), done: [], ver: DAILY_VER }; saveDaily(); }
  }
  function isDoneToday(key) { rollDay(); return daily.done.some(x => x.key === key); }
  // v8.2：宗师每天 06:30/10:30/14:30/18:30/22:30 五波刷新，算下一波时间用于日志提示
  const WAVE_HOURS = [6.5, 10.5, 14.5, 18.5, 22.5];
  function nextWaveStr() {
    const now = new Date();
    const cur = now.getHours() + now.getMinutes() / 60;
    for (const h of WAVE_HOURS) {
      if (h > cur) return pad2(Math.floor(h)) + ':' + pad2(Math.round((h % 1) * 60));
    }
    return '明日 06:30';
  }
  function getDaily() { rollDay(); return { date: daily.date, count: daily.done.length, done: daily.done.slice() }; }
  function clearDaily() {
    daily = { date: dayStr(new Date()), done: [], ver: DAILY_VER }; saveDaily();
    return getDaily();
  }
  /** 只有「本人宗师积分确认胜利」才调用 */
  function markDone(client, key, label) {
    rollDay();
    if (daily.done.some(x => x.key === key)) return false;
    daily.done.push({ key: key, name: label, at: Date.now() });
    saveDaily();
    client.log('  ★ 记入今日本人挑战成功：' + label + '（今日累计 ' + daily.done.length + '/4）');
    return true;
  }
  // 「地点文本 → 宗师身份」映射：宗师被打倒后当天不再出现在房间，
  // 记住映射即可在寻路之前直接判定「这地点今天已打过」，跳过、不白跑一趟。
  const LS_PLACE_MAP = 'zs.placeMaster.v1';
  let placeMasterMap = {};                 // { 地点文本: {key,name} }
  function loadPlaceMap() {
    try { placeMasterMap = JSON.parse(localStorage.getItem(LS_PLACE_MAP) || '{}') || {}; }
    catch (e) { placeMasterMap = {}; }
    // v8.6d：淘汰无波次标记的旧缓存（跨波失效的污染源）
    let dirty = false;
    Object.keys(placeMasterMap).forEach(k => {
      if (!placeMasterMap[k] || !placeMasterMap[k].wave) { delete placeMasterMap[k]; dirty = true; }
    });
    if (dirty) savePlaceMap();
  }
  function savePlaceMap() { try { localStorage.setItem(LS_PLACE_MAP, JSON.stringify(placeMasterMap)); } catch (e) { } }
  function rememberPlace(placeText, key, name) {
    // v8.6d：加波次标记——地点↔宗师映射只在同一条谣言（同一波）内可信，跨波会错位
    placeMasterMap[placeText] = { key: key, name: name, wave: (rumor && rumor.text) || '' };
    const ks = Object.keys(placeMasterMap);
    if (ks.length > 80) { ks.slice(0, ks.length - 80).forEach(k => delete placeMasterMap[k]); }
    savePlaceMap();
  }

  /** 宗师身份：优先用去#后的稳定 id，其次用识别出的名字 */
  function masterKey(found) {
    const base = String((found && found.id) || '').split('#')[0];
    if (base && base.length > 3) return 'id:' + base;
    return 'name:' + masterLabel(found);
  }
  /** 友好名：从 NPC 名字里认四位宗师，认不出再从 id 末段映射 */
  function masterLabel(found) {
    const nm = String((found && found.name) || '');
    const hit = KNOWN.find(k => nm.indexOf(k) >= 0);
    if (hit) return hit;
    const base = String((found && found.id) || '').split('#')[0];
    const seg = base.split('/').pop();
    if (ID_NAME_MAP[seg]) return ID_NAME_MAP[seg];
    return nm.replace(/^Npc\s*/i, '').replace(/[\[\]].*$/, '').trim().slice(0, 16) || seg || '未知宗师';
  }

  loadCache();
  loadDaily();
  loadPlaceMap();
  loadConsumed();
  expireRumor();                                    // 启动时清掉已过期的旧谣言
  hookProtocol();                                   // 内部有 gameReady 守卫：未登录时不注入
  setInterval(() => { try { expireRumor(); readNow(); } catch (e) { } }, 2500);
  setInterval(hookProtocol, 1500);                  // 登录成功后尽快补挂被动钩子

  // ---------------- v8：飞行旗直飞（对齐游戏自带叛徒/wordboss 的 fly_to -boss 模式） ----------------
  const FLY_MASTER = { dongfang: '东方不败', dugu: '独孤求败', jinlun: '金轮法王', wangchongyang: '王重阳' };
  const FLY_CMD_RE = /(?:^|、)([^、]{2,}?)-<cmd\s+cmd=['"]?(fly_to\s+-boss\s+\/fuben\/zongshi\/npc\/(dongfang|dugu|jinlun|wangchongyang)#\d*)['"][^>]*>([\s\S]*?)<\/cmd>/gi;
  const FLY_BARE_RE = /<cmd\s+cmd=['"]?(fly_to\s+-boss\s+\/fuben\/zongshi\/npc\/(dongfang|dugu|jinlun|wangchongyang)#\d*)['"][^>]*>([\s\S]*?)<\/cmd>/gi;
  const FLY_FAIL_RE = /你身上没有飞行旗|你想去的地方或目标已经消失|你想去的目标无法到达|任务信物已经消失|你想去的地方无法到达|无法用飞行旗到达|你现在正忙|专心战斗|你正在工作|没时间这么做/;
  const FLY_TEXT_RE = /fly_to\s+-boss\s+\/fuben\/zongshi\/npc\/(dongfang|dugu|jinlun|wangchongyang)#\d*/g;
  const FLY_FLAG_SHOP_CMD = 'shop /clone/shop/feixingqi 10';

  /** 从谣言原始 HTML 提取「地点 → fly_to 直飞命令」映射（同游戏 core-msg-武林叛徒 的解析方式） */
  function extractFly(raw) {
    const out = {};
    const s = String(raw == null ? '' : raw);
    if (s.indexOf('/fuben/zongshi/npc/') < 0) return out;
    const body = s.replace(/【[^】]{0,12}】/g, '').replace(/听说/g, '').replace(/出现了一些[\s\S]*$/, '');
    const push = (key, m2, py, nm) => {
      if (!out[key]) out[key] = {
        cmd: m2.replace(/\s+/g, ' ').trim(),
        pinyin: py,
        master: FLY_MASTER[py] || clean(nm) || py,
        instId: (m2.split('#')[1] || '')
      };
    };
    FLY_CMD_RE.lastIndex = 0;
    let m;
    while ((m = FLY_CMD_RE.exec(body))) push(clean(m[1]) || FLY_MASTER[m[3]] || m[3], m[2], m[3], m[4]);
    if (!Object.keys(out).length) {                  // 兜底一：无「地名-」前缀的 <cmd> 按宗师名记命令
      FLY_BARE_RE.lastIndex = 0;
      while ((m = FLY_BARE_RE.exec(body))) push(FLY_MASTER[m[2]] || m[2], m[1], m[2], m[3]);
    }
    if (!Object.keys(out).length) {                  // 兜底二：裸文本 fly_to 命令（无标签包裹）
      FLY_TEXT_RE.lastIndex = 0;
      while ((m = FLY_TEXT_RE.exec(body))) push(FLY_MASTER[m[1]] || m[1], m[0], m[1], '');
    }
    return out;
  }

  /** 谣言地点 → 直飞命令：精确键 → 互相包含 → 短名 → 按谣言地点顺序对齐 */
  function pickFly(placeText) {
    const fly = (rumor && rumor.fly) || {};
    const keys = Object.keys(fly);
    if (!keys.length) return null;
    const p = String(placeText || '').trim();
    if (fly[p]) return fly[p];
    let hit = keys.find(k => k.indexOf(p) >= 0 || p.indexOf(k) >= 0);
    if (!hit) {
      const sk = shortKey(p);
      if (sk) hit = keys.find(k => shortKey(k) === sk);
    }
    if (!hit) {
      const idx = (rumor.places || []).indexOf(p);
      if (idx >= 0 && keys[idx]) hit = keys[idx];
    }
    return hit ? fly[hit] : null;
  }

  /** v8.3：stopstate 停不掉「抄书/工作」类挂机（真机实测），兜底点工具栏「停止」按钮 */
  async function clickStopWorkButton() {
    try {
      const b = [...document.querySelectorAll('button,span,div,a')]
        .find(e => /^\s*停止\s*$/.test(e.textContent || '') && e.offsetParent);
      if (b) { b.click(); return true; }
    } catch (e) { }
    return false;
  }

  /** 飞行旗直飞 + 到场确认。返回 {ok, npc, room, plain, reason} */
  async function tryFlyTo(client, flyEntry) {
    if (!flyEntry || !flyEntry.cmd) return { ok: false, reason: 'no-fly-cmd' };
    try { await client.stopState(); } catch (e) { }        // 服务器拒绝「正忙/专心战斗」状态下飞行
    client.log('  ✈ 飞行旗直飞：' + flyEntry.cmd + '（目标：' + flyEntry.master + '）');
    let r = null;
    try { r = await client.send(flyEntry.cmd, { quiet: 800, max: 4000 }); } catch (e) { }
    let txt = clean(r && r.plain || '');
    if (FLY_FAIL_RE.test(txt)) {
      if (/你正在工作|没时间这么做/.test(txt)) {
        // 真机实测：stopstate 停不掉工作态，点工具栏「停止」按钮后重试一次
        client.log('  · 角色处于工作状态，尝试点「停止」结束工作');
        await clickStopWorkButton();
        await sleep(1500);
        try { r = await client.send(flyEntry.cmd, { quiet: 800, max: 4000 }); } catch (e) { }
        txt = clean(r && r.plain || '');
        if (FLY_FAIL_RE.test(txt)) return { ok: false, reason: (txt.replace(/\^\^[\s\S]*$/, '').trim().slice(0, 40) || 'fly-fail-work') };
      } else if (/你身上没有飞行旗/.test(txt)) {
        client.log('  · 飞行旗不足，尝试补购：' + FLY_FLAG_SHOP_CMD);
        try { await client.send(FLY_FLAG_SHOP_CMD, { quiet: 900, max: 4000 }); } catch (e) { }
        try { r = await client.send(flyEntry.cmd, { quiet: 800, max: 4000 }); } catch (e) { }
        txt = clean(r && r.plain || '');
        if (FLY_FAIL_RE.test(txt)) return { ok: false, reason: (txt.replace(/\^\^[\s\S]*$/, '').trim().slice(0, 40) || 'fly-fail-again') };
      } else {
        return { ok: false, reason: txt.replace(/\^\^[\s\S]*$/, '').trim().slice(0, 40) || 'fly-fail' };
      }
    }
    let lk = (r && r.npcs && r.npcs.length) ? r : null;
    if (!lk) { try { lk = await client.look(); } catch (e) { } }
    if (!lk) return { ok: false, reason: 'no-response' };
    const hit = findMasterNpc(lk.npcs);
    const plain = clean(lk.plain || '');
    if (!hit) {
      const reason = /今日已切磋过|今日已经切磋/.test(plain) ? 'already-fought-here' : 'master-not-in-room';
      return { ok: false, reason: reason, plain: plain };
    }
    return { ok: true, npc: hit, room: (lk.room && lk.room.path) || '', plain: plain };
  }

  // ---------------- 地点 → 全部同名候选房间 ----------------
  function shortKey(s) {
    return String(s || '').replace(/^(扬州|少林|武当|华山|峨眉|逍遥|丐帮|襄阳)[城派寺aro]*/, '')
      .replace(/[-－—]/g, '').trim();
  }
  function placeCandidates(placeText) {
    const scored = [];
    const add = (p, score) => {
      if (!p) return;
      const e = scored.find(x => x.path === p);
      if (e) { if (score > e.score) e.score = score; }
      else scored.push({ path: p, score });
    };
    const raw = String(placeText || '').trim();
    // v8.6g：parsePlace 能解析（学校限定精确 / 同名多间）→ 只走这些房间，不掺别的门派同名房
    // 实测：武当-金殿→xiaoyuan、少林-鼓楼小院→gulou、武当-广场→wudang/guangchang、
    //       逍遥-林间小道→5 间同名（xiaodao1-5）逐间走；解析不到（[]）才走模糊评分
    try {
      const pp = parsePlace(raw) || [];
      if (pp.length) return pp.slice();
    } catch (e) { }
    const parts = raw.split(/[-－—]/).map(s => s.trim()).filter(Boolean);
    const last = parts[parts.length - 1] || raw;
    const head2 = last.length >= 2 ? last.slice(0, 2) : last;
    try { (parsePlace(raw) || []).forEach(p => add(p, 100)); } catch (e) { }
    for (const part of parts) {
      try { (parsePlace(part) || []).forEach(p => add(p, part === last ? 92 : 70)); } catch (e) { }
    }
    for (const s of Object.keys(BY_SHORT)) {
      if (s === last || s === raw || s === shortKey(last)) (BY_SHORT[s] || []).forEach(p => add(p, 88));
      else if (s.length >= 2 && last.length >= 2 && (s.includes(last) || last.includes(s))) (BY_SHORT[s] || []).forEach(p => add(p, 55));
    }
    for (const path of Object.keys(ROOMS)) {
      const nm = ROOMS[path].name || '';
      const sh = nm.includes('-') ? nm.split('-').slice(1).join('-') : nm;
      if (sh === last || nm === last || nm.endsWith('-' + last)) { add(path, 85); continue; }
      if (last.length >= 2 && (nm.includes(last) || sh.includes(last))) { add(path, 60); continue; }
      if (head2.length >= 2 && (nm.includes(head2) || sh.includes(head2))) { add(path, 58); continue; }
      if (parts.some(pt => pt.length >= 2 && nm.startsWith(pt))) { add(path, 25); }
    }
    // v8.6f：精确命中（地点名直接解析到房间，score>=85）→ 宗师只在该房，空了就是死/被抢，
    // 不再扫同门派其它同名候选（避免整个门派乱跑）；精确解析不到才模糊扫全候选
    const high = scored.filter(x => x.score >= 85);
    const use = high.length ? high : scored;
    use.sort((a, b) => b.score - a.score);
    return use.map(x => x.path);
  }

  function findMasterNpc(npcs) {
    const list = npcs || [];
    let hit = list.find(n => isMasterName(n.name));
    if (hit) return hit;
    return list.find(n => /zongshi|宗师/i.test(String(n.id || ''))) || null;
  }

  /** 复活后重新定位当前宗师：优先直飞（v8），再当前房间，再回原房间，最后扫同名候选 */
  async function locateMaster(client, foundRoom, cands, flyEntry) {
    if (flyEntry && flyEntry.cmd) {
      const fr = await tryFlyTo(client, flyEntry);
      if (fr.ok && fr.npc) return { npc: fr.npc, plain: fr.plain };
    }
    let lk = null;
    try { lk = await client.look(); } catch (e) { }
    let hit = findMasterNpc(lk && lk.npcs);
    if (hit) return { npc: hit, plain: clean(lk && lk.plain || '') };
    const rooms = [foundRoom].concat((cands || []).slice(0, 6)).filter(Boolean);
    for (const p of rooms) {
      if (client.stopped) return null;
      let r = null;
      try { r = await client.goto(p); } catch (e) { }
      const ll = (r && r.npcs && r.npcs.length) ? r : await client.look();
      hit = findMasterNpc(ll && ll.npcs);
      if (hit) return { npc: hit, plain: clean(ll && ll.plain || '') };
    }
    return null;
  }

  /** 等待复活：连续 2 次能正常看到房间、且不再出现死亡/昏迷文本即认为恢复 */
  const LS_REVIVE = 'zs.revive.v1';
  function readReviveCmd() {
    try { return String(localStorage.getItem(LS_REVIVE) || '').trim(); } catch (e) { return ''; }
  }
  async function waitRevive(client, maxMs = 120000) {
    const start = Date.now();
    let stable = 0, cmdSent = false;
    const cmd = readReviveCmd();
    while (Date.now() - start < maxMs) {
      if (client.stopped) return false;
      if (cmd && !cmdSent) {
        cmdSent = true;
        try { await client.send(cmd, { quiet: 400, max: 2500 }); client.log('  · 已发送复活指令：' + cmd); } catch (e) { }
      }
      let lk = null;
      try { lk = await client.look(); } catch (e) { }
      const txt = clean(lk && lk.plain || '');
      const dead = LOSE_RE.test(txt);
      if (!dead && lk && lk.room) {
        stable++;
        if (REVIVE_RE.test(txt) || stable >= 2) {
          client.log('  ✓ 已复活（' + (REVIVE_RE.test(txt) ? '检测到复活提示' : '角色状态恢复正常') + '）');
          return true;
        }
      } else stable = 0;
      await sleep(1200);
    }
    client.log('  ⚠ 等待复活超时，仍尝试继续挑战当前宗师');
    return false;
  }

  /** 宗师消失后给积分消息留出延迟：多等几轮并继续收集房间信息 */
  async function settleAfterMasterGone(client, accPlain) {
    for (let i = 0; i < 4; i++) {
      const g = findScoreGain(accPlain);
      if (g) return g;
      if (client.stopped) return null;
      await sleep(1200);
      let lk = null;
      try { lk = await client.look(); } catch (e) { }
      accPlain += ' ' + clean(lk && lk.plain || '');
    }
    return findScoreGain(accPlain);
  }

  /** 一轮攻击：找到目标立即 kill，持续监控到 积分成功 / 我死亡 / 宗师消失 / 本轮超时 */
  async function fightOneRound(client, target, mLabel, opts = {}) {
    const fullId = String(target.id || '').trim();
    const baseId = fullId.split('#')[0];
    const killTargets = [];
    if (fullId) killTargets.push(fullId);
    if (baseId && baseId !== fullId && killTargets.indexOf(baseId) < 0) killTargets.push(baseId);
    if (!killTargets.length) killTargets.push(mLabel);

    const killOnce = async (idx) => {
      const t = killTargets[idx % killTargets.length];
      client.log('  → ' + (idx === 0 ? '立即叫杀' : '补发叫杀 ' + idx) + '：kill ' + t);
      return client.send('kill ' + t, { quiet: 400, max: 2500 });
    };

    const start = Date.now();
    let accPlain = '', resend = 0, goneCount = 0, sawFight = false;
    const first = await killOnce(0);       // 找到即发，无 wake / 无 sleep
    const firstPlain = clean(first && first.plain || '');
    accPlain += ' ' + firstPlain;
    const g0 = findScoreGain(accPlain);
    if (g0) return { type: 'score', gain: g0, plain: accPlain, sawFight };
    const a0 = findAlreadyFought(accPlain, mLabel);
    if (a0) return { type: 'already-fought', already: a0, plain: accPlain, sawFight };
    if (LOSE_RE.test(firstPlain)) return { type: 'dead', plain: accPlain, sawFight };

    while (Date.now() - start < (opts.maxMs || 70000)) {
      if (client.stopped) return { type: 'stopped', plain: accPlain, sawFight };
      await sleep(1200);
      let winText = '';
      // 每 4 秒无进展补一次：首次补救先解除挂机，再交替试 完整id / 去#id
      if (resend < 6 && Date.now() - start > (resend + 1) * 4000) {
        resend++;
        if (resend === 1 && client.wake) { try { await client.wake(); } catch (e) { } }
        const rs = await killOnce(resend);
        winText += ' ' + clean(rs && rs.plain || '');
        accPlain += winText;
      }
      if (client.inFight) sawFight = true;
      let lk = null;
      try { lk = await client.look(); } catch (e) { }
      const lkPlain = clean(lk && lk.plain || '');
      winText += ' ' + lkPlain;
      accPlain += ' ' + lkPlain;
      if (/战斗|攻击|回合|招|击中|伤害/.test(lkPlain)) sawFight = true;

      // ① 本人宗师积分变动 —— 唯一成功判据
      const g = findScoreGain(accPlain);
      if (g) return { type: 'score', gain: g, plain: accPlain, sawFight };

      // ①b v7：房间内「今日已切磋过」红字 → 记成功并跳到下一位
      const af = findAlreadyFought(accPlain, mLabel);
      if (af) return { type: 'already-fought', already: af, plain: accPlain, sawFight };

      // ② 我死了 —— 只看本轮窗口文本，交给会话层复活后继续打同一宗师
      if (LOSE_RE.test(winText)) return { type: 'dead', plain: accPlain, sawFight };

      // ③ 角色被传离宗师房间（有些版本死亡不写「你死了」，直接回城）
      //    → 按死亡处理，等待复活后重新寻路继续打同一位宗师，
      //      绝不能误判成「宗师已消失/被抢刀」。
      const allowed = opts.allowedRooms || [];
      const roomPath = lk && lk.room && lk.room.path;
      const displaced = !!(roomPath && allowed.length && !allowed.some(p =>
        roomPath === p || String(roomPath).startsWith(p) || String(p).startsWith(roomPath)));
      if (displaced) {
        client.log('  · 角色已离开宗师房间（疑似死亡回城），按死亡处理，复活后继续挑战当前宗师');
        return { type: 'dead', plain: accPlain, sawFight };
      }

      // ④ 宗师确实不在了（且我没死）—— 交给会话层结算是否被抢刀
      const roomOk = !!(lk && lk.room);
      const stillThere = (lk && lk.npcs || []).some(n =>
        String(n.id || '').split('#')[0] === baseId || isMasterName(n.name));
      if (roomOk) goneCount = stillThere ? 0 : goneCount + 1;
      else goneCount = 0;
      if (goneCount >= 3) return { type: 'gone', plain: accPlain, sawFight };
    }
    return { type: 'timeout', plain: accPlain, sawFight };
  }

  function winResult(mKey, mLabel, reason) {
    return { ok: true, win: true, reason, key: mKey, name: mLabel };
  }
  function loseResult(mKey, mLabel, reason) {
    return { ok: true, win: false, reason, key: mKey, name: mLabel };
  }
  function logScoreWin(client, g, mKey, mLabel) {
    client.log('  ✓ 检测到本人宗师积分变动（' + g.via + '）：' + g.text);
    markDone(client, mKey, mLabel);
    client.log('  ✓ 挑战成功，按地点顺序前往下一位');
  }
  /** v7：房间红字「今日已切磋过」→ 记入今日本人成功并跳过该宗师 */
  function settleAlready(client, plain, mKey, mLabel) {
    const a = findAlreadyFought(plain, mLabel);
    if (!a) return null;
    client.log('  ✓ 检测到「今日已切磋过」红字（' + a.via + '）：' + a.hit + (a.name ? '（' + a.name + '）' : ''));
    client.log('  ✓ 按每日限制记入成功并跳过该宗师，按地点顺序前往下一位');
    markDone(client, mKey, mLabel);
    return winResult(mKey, mLabel, 'already-fought');
  }

  /** 单个地点：反复挑战【同一位宗师】，死亡复活续战，直到宗师死亡 / 本人成功 */
  async function challengePlace(client, placeText, maxMs = 360000) {
    let found = null, foundRoom = null, foundPlain = '', flyEntry = null;

    // v8：飞行旗直飞快路径 —— 谣言带 fly_to 命令时优先，失败/没旗回落走路寻路
    flyEntry = ENABLE_FLY ? pickFly(placeText) : null;
    if (flyEntry) {
      const fr = await tryFlyTo(client, flyEntry);
      if (fr.ok && fr.npc) {
        found = fr.npc;
        foundRoom = fr.room || '';
        foundPlain = fr.plain;
        client.log('  ✓ 直飞命中：' + (found.name || '') + ' [' + (found.id || '') + ']' + (foundRoom ? ' @ ' + foundRoom : ''));
      } else {
        client.log('  ✈ 直飞未命中（' + (fr.reason || '房间无宗师') + '），回落走路寻路');
        // v8.3：直飞已到场但宗师不在，或目标实例已死/无法到达（真机实测：旧实例回「目标已经消失」）→ 走路无意义，直接放弃本地点
        if (fr.reason === 'master-not-in-room' || fr.reason === 'already-fought-here' ||
            /目标已经消失|无法到达|没有飞行旗|正在工作/.test(fr.reason || '')) {
          client.log('  ⊘ 直飞已到目标房间但宗师不在，跳过走路寻路，前往下一地点');
          return { ok: false, win: false, reason: 'not-found' };
        }
      }
    }

    const cands = placeCandidates(placeText);
    client.log('  地点「' + placeText + '」→ ' + (cands.length ? cands.slice(0, 6).join(' , ') + ' …共' + cands.length : '(无候选)'));
    if (!found && !cands.length) return { ok: false, win: false, reason: 'no-candidate' };
    // 宗师每波只在一个房间：候选全扫（v8.5 负缓存保证每波每地点只扫一遍）
    for (const p of (found ? [] : cands)) {
      if (client.stopped) return { ok: false, win: false, reason: 'stopped' };
      let r = null;
      try { r = await client.goto(p); } catch (e) { }
      if (!r) { client.log('  到不了 ' + p + '，试下一个同名地点'); continue; }
      let lk = (r.npcs && r.npcs.length) ? r : await client.look();
      found = findMasterNpc(lk.npcs);
      if (!found) { await sleep(500); lk = await client.look(); found = findMasterNpc(lk.npcs); }
      if (found) { foundRoom = p; foundPlain = clean(lk.plain || ''); break; }
      client.log('  ' + p + ' 没找到宗师，继续下一个同名地点');
    }
    if (!found) {
      client.log('  ✗ 该地点全部同名房间都没找到宗师');
      return { ok: false, win: false, reason: 'not-found' };
    }

    return fightMaster(client, found, foundRoom, foundPlain, flyEntry, placeText, cands, maxMs);
  }

  /** v8.6：从「找到宗师」开始的战斗段（走路/直飞两种模式共用） */
  async function fightMaster(client, found, foundRoom, foundPlain, flyEntry, placeText, cands, maxMs = 360000) {
    client.log('  ✓ 找到宗师：' + (found.name || '') + ' [' + (found.id || '') + '] @ ' + foundRoom);

    // ===== v6①：每日去重 —— 今天「本人成功」过的宗师按地点顺序跳过 =====
    rollDay();
    const mKey = masterKey(found), mLabel = masterLabel(found);
    rememberPlace(placeText, mKey, mLabel);
    if (isDoneToday(mKey)) {
      client.log('  ⊘ ' + mLabel + ' 今日本人已挑战成功，跳过，按地点顺序找下一位');
      return { ok: false, win: false, reason: 'already', key: mKey, name: mLabel };
    }

    // ===== v6②：开启宗师积分观察（以找到宗师时的房间信息为数值基线） =====
    resetScoreWatch(foundPlain);

    // v7：走到房间时游戏可能直接给出「今日已切磋过」红字，开战前先判一次
    const pre = settleAlready(client, foundPlain, mKey, mLabel);
    if (pre) return pre;

    const sessionStart = Date.now();
    const MAX_DEATHS = 24, MAX_MISSING = 3, MAX_ROUNDS = 60;
    let target = found, firstRound = true;
    let deaths = 0, missing = 0, rounds = 0;

    while (true) {
      if (client.stopped) return { ok: false, win: false, reason: 'stopped' };
      if (Date.now() - sessionStart > maxMs || ++rounds > MAX_ROUNDS) {
        const ar = settleAlready(client, '', mKey, mLabel);
        if (ar) return ar;
        client.log('  ⚠ 该宗师挑战超时（未确认本人宗师积分变动，不记入今日成功），继续下一个地点');
        return loseResult(mKey, mLabel, 'timeout');
      }

      // 后续轮次（复活 / 超时后）重新定位同一位宗师，刷新带 # 的实例 id
      if (!firstRound) {
        const loc = await locateMaster(client, foundRoom, cands, flyEntry);
        if (!loc) {
          const ar = settleAlready(client, '', mKey, mLabel);
          if (ar) return ar;
          missing++;
          const g = (missing === 1) ? await settleAfterMasterGone(client, '') : findScoreGain('');
          if (g) { logScoreWin(client, g, mKey, mLabel); return winResult(mKey, mLabel, 'score'); }
          if (missing >= MAX_MISSING) {
            client.log('  ⊘ 已确认宗师不在该地点，且未检测到本人宗师积分变动（疑似被其他玩家抢刀），不记入今日成功，按地点顺序前往下一位');
            return loseResult(mKey, mLabel, 'gone-no-score');
          }
          client.log('  · 暂未看到宗师，稍后重试本地点（不跳转）');
          await sleep(1200);
          continue;
        }
        missing = 0;
        target = loc.npc;
        client.log('  · 重新锁定当前宗师：' + (target.name || '') + ' [' + (target.id || '') + ']');
      }
      firstRound = false;

      const round = await fightOneRound(client, target, mLabel,
        { maxMs: 70000, allowedRooms: cands });

      if (round.type === 'stopped') return { ok: false, win: false, reason: 'stopped' };
      if (round.type === 'already-fought') {
        return settleAlready(client, round.plain, mKey, mLabel) || winResult(mKey, mLabel, 'already-fought');
      }
      if (round.type === 'score') {
        logScoreWin(client, round.gain, mKey, mLabel);
        return winResult(mKey, mLabel, 'score');
      }
      if (round.type === 'gone') {
        const ar = settleAlready(client, round.plain, mKey, mLabel);
        if (ar) return ar;
        const g = await settleAfterMasterGone(client, round.plain);
        if (g) { logScoreWin(client, g, mKey, mLabel); return winResult(mKey, mLabel, 'score'); }
        if (hasScoreToken(round.plain)) {
          client.log('  · 诊断：本轮出现过宗师积分字样，但未识别为本人正向变动，故不记入成功');
        }
        client.log('  ⊘ 宗师已死亡，但全程未检测到本人宗师积分变动（疑似被其他玩家抢刀），不记入今日成功，前往下一地点');
        return loseResult(mKey, mLabel, 'gone-no-score');
      }
      if (round.type === 'dead') {
        deaths++;
        if (deaths > MAX_DEATHS) {
          client.log('  ⚠ 死亡次数过多（' + deaths + ' 次），为防死循环暂停本地点，不记入今日成功');
          return loseResult(mKey, mLabel, 'too-many-deaths');
        }
        client.log('  ✗ 第 ' + deaths + ' 次角色死亡 → 等待复活，复活后继续挑战当前宗师「' + mLabel + '」（不跳到下一地点）');
        await waitRevive(client);
        client.log('  ✓ 继续挑战当前宗师「' + mLabel + '」，直至其死亡才前往下一个宗师地点');
        continue;
      }
      // 本轮超时：继续下一轮打同一个宗师
      client.log('  · 本轮未分胜负，继续攻击当前宗师「' + mLabel + '」');
    }
  }

  // ---------------- 直飞模式（用户已决定不做，开关关闭，代码保留备用） ----------------
  const ENABLE_FLY = false;   // 不做直飞：true 才启用飞行旗直飞
  // 真机实测：不带 id 的 fly_to -boss 直达宗师当前位置；宗师死亡/不在回「目标已经消失」。
  // ---------------- v8.6e：槽位规则（真机确认） ----------------
  // 谣言地点列表「按顺序」对应固定宗师（与地点名无关，位置每波随机洗牌）：
  //   槽位1=东方不败 槽位2=独孤求败 槽位3=金轮法王 槽位4=王重阳
  const SLOT_PY = ['dongfang', 'dugu', 'jinlun', 'wangchongyang'];
  const SLOT_NAME = { dongfang: '东方不败', dugu: '独孤求败', jinlun: '金轮法王', wangchongyang: '王重阳' };
  // v8.6i：击杀顺序（面板「击杀顺序」输入，逗号/顿号/箭头分隔宗师名；留空=谣言槽位顺序）
  const ORDER_ALIAS = {
    '东方不败': 'dongfang', '东方': 'dongfang', 'dongfang': 'dongfang',
    '独孤求败': 'dugu', '独孤': 'dugu', 'dugu': 'dugu',
    '金轮法王': 'jinlun', '金轮': 'jinlun', 'jinlun': 'jinlun',
    '王重阳': 'wangchongyang', 'wangchongyang': 'wangchongyang'
  };
  const DEFAULT_ORDER = SLOT_PY.slice().reverse();   // v8.6j：默认倒序 王重阳→金轮法王→独孤求败→东方不败
  function getSlotOrder() {
    try {
      const raw = String(localStorage.getItem('zs.order.v1') || '').trim();
      if (!raw) return DEFAULT_ORDER.slice();
      const arr = raw.split(/[,，、\s>→—\-]+/).map(x => ORDER_ALIAS[x.trim()]).filter(Boolean);
      const uniq = arr.filter((x, i) => arr.indexOf(x) === i);
      if (uniq.length === 4) return uniq;
    } catch (e) { }
    return DEFAULT_ORDER.slice();
  }

  const FLY_FIXED = [
    { pinyin: 'dongfang', master: '东方不败', cmd: 'fly_to -boss /fuben/zongshi/npc/dongfang' },
    { pinyin: 'dugu', master: '独孤求败', cmd: 'fly_to -boss /fuben/zongshi/npc/dugu' },
    { pinyin: 'jinlun', master: '金轮法王', cmd: 'fly_to -boss /fuben/zongshi/npc/jinlun' },
    { pinyin: 'wangchongyang', master: '王重阳', cmd: 'fly_to -boss /fuben/zongshi/npc/wangchongyang' },
  ];

  /** 直飞主模式：遍历四位宗师；直飞不可用（没旗等）返回 null → 调用方落回谣言走路模式 */
  async function flyChallengeAll(client, opts = {}) {
    rollDay();
    // v8.6c：直飞必须有实例id（真机实测：无 id 一律回「目标已经消失」，不能判宗师死亡）。
    // id 从谣言提取（rumor.fly，每次刷新都变）；没有带 id 的命令 → 整轮落回走路模式。
    const fly = (rumor && rumor.fly) || {};
    const list = FLY_FIXED.map(fm => {
      const key = Object.keys(fly).find(k => fly[k] && fly[k].pinyin === fm.pinyin);
      return key ? fly[key] : { cmd: fm.cmd, pinyin: fm.pinyin, master: fm.master, instId: '' };
    }).filter(e => e.instId);
    if (!list.length) {
      client.log('✈ 谣言未提供带实例id的直飞命令，直飞跳过，走走路寻路模式');
      return null;
    }
    const d0 = getDaily();
    client.log('=== ✈ 直飞模式：' + list.length + ' 条带id命令遍历（今日 ' + d0.count + '/4） ===');
    let done = 0, skipped = 0, robbed = 0, failed = 0;
    for (const fm of list) {
      if (client.stopped) break;
      const preKey = 'id:/fuben/zongshi/npc/' + fm.pinyin;
      if (!opts.force && isDoneToday(preKey)) {
        client.log('  ⊘ ' + fm.master + ' 今日已成功，跳过');
        skipped++;
        continue;
      }
      const fr = await tryFlyTo(client, fm);
      if (!fr.ok) {
        const reason = fr.reason || '';
        if (/没有飞行旗|正在工作/.test(reason)) {
          client.log('  ✈ 直飞不可用（' + reason.slice(0, 30) + '），整轮改走谣言地点模式');
          return null;
        }
        client.log('  ✈ ' + fm.master + ' 直飞未命中（' + reason.slice(0, 30) + '）——本波该宗师已死亡/不在，跳过');
        failed++;
        continue;
      }
      client.log('  ✓ 直飞命中：' + fm.master + (fr.room ? ' @ ' + fr.room : ''));
      const r = await fightMaster(client, fr.npc, fr.room || '', fr.plain || '',
        { cmd: fm.cmd, pinyin: fm.pinyin, master: fm.master, instId: fm.instId }, fm.master, [], 360000);
      if (r && r.win) done++;
      else if (r && r.reason === 'already') skipped++;
      else if (r && r.reason === 'gone-no-score') robbed++;
      else failed++;
      await sleep(1000);
      if (!opts.force && getDaily().count >= 4) break;
    }
    const dEnd = getDaily();
    client.log('=== 直飞轮结束：成功 ' + done + '，跳过 ' + skipped + '，被抢刀 ' + robbed + '，失败 ' + failed + '；今日累计 ' + dEnd.count + '/4 ===');
    const allDone = dEnd.count >= 4;
    if (allDone && rumor.text) clearRumor('直飞模式四位宗师均已成功');
    return { done, total: list.length, skipped, robbed, failed, daily: dEnd.count,
             stopped: allDone || !!client.stopped, cleared: allDone, mode: 'fly' };
  }

  /** 跑一整轮：按谣言地点顺序依次挑战，跳过今日本人已成功的宗师 */
  async function runZongshi(clientArg, opts = {}) {
    const client = clientArg;
    _logSink = s => client.log(s);
    // v0.1.3：激活码门禁（未激活不跑）
    if (!licActive()) {
      client.log('✗ 脚本未激活：请在面板输入激活码（本机机器码：' + machineCode() + '）');
      return { done: 0, total: 0, skipped: 0, daily: getDaily().count, inactive: true };
    }
    rollDay();
    expireRumor();
    if (!rumor.places.length) readNow();
    // 直飞已关闭（ENABLE_FLY=false）：只走谣言地点寻路
    if (ENABLE_FLY && !opts.places && !opts.noFly) {
      const flyRes = await flyChallengeAll(client, opts);
      if (flyRes) return flyRes;
      client.log('=== 直飞不可用，落回谣言地点走路模式 ===');
    }
    let places = opts.places && opts.places.length ? opts.places.slice() : rumor.places.slice();
    const startIdx = Math.max(0, opts.startIdx || 0);
    places = places.slice(startIdx);
    if (!places.length) {
      client.log('✗ 未获取到含「绝世宗师」的谣言地点。请点「读取最新谣言」，并把诊断日志发我。');
      return { done: 0, total: 0, skipped: 0, daily: getDaily().count };
    }

    const d0 = getDaily();
    client.log('=== 今日本人挑战成功 ' + d0.count + '/4：' + (d0.done.length ? d0.done.map(x => x.name).join('、') : '无') + ' [' + d0.date + '] ===');
    if (!opts.force && d0.count >= 4) {
      client.log('✓ 今日四位宗师均已由本人挑战成功，按每日限制跳过本轮（每人每天每宗师限挑战一次；下次宗师刷新：' + nextWaveStr() + '）。');
      clearRumor('四位宗师今日均已成功');
      return { done: 0, total: places.length, skipped: places.length, daily: d0.count, stopped: true, cleared: true };
    }

    client.log('=== 谣言地点（按顺序）：' + places.join(' → ') + ' ===');
    // v8.6i：击杀顺序 —— 4 槽位齐全且设置了自定义顺序时，按宗师顺序重排访问序列
    let visit = places.map((_, k) => startIdx + k);
    {
      const pref = getSlotOrder();
      if (rumor.places.length === 4 && startIdx === 0 && !opts.places) {
        const idxs = pref.map(py => SLOT_PY.indexOf(py)).filter(x => x >= 0);
        if (idxs.length === 4) {
          visit = idxs;
          const isDef = pref.join(',') === DEFAULT_ORDER.join(',');
          client.log('=== 击杀顺序（' + (isDef ? '默认倒序' : '自定义') + '）：' + pref.map(p => SLOT_NAME[p]).join(' → ') + ' ===');
        }
      }
    }
    let done = 0, skipped = 0, robbed = 0, failed = 0;
    for (let k = 0; k < visit.length; k++) {
      const i = visit[k];
      if (client.stopped) { client.log('已停止'); break; }
      client.log('--- 第 ' + (k + 1) + '/' + visit.length + ' 个地点：' + places[i] + ' ---');
      // v8.6e：槽位=固定宗师 —— 今日已成功的槽位直接跳过，连路都不用走
      const slotIdx = i;
      const slotPy = (rumor.places.length === 4) ? SLOT_PY[slotIdx] : '';
      if (!opts.force && slotPy && isDoneToday('id:/fuben/zongshi/npc/' + slotPy)) {
        client.log('  ⊘ 槽位' + (slotIdx + 1) + '＝' + SLOT_NAME[slotPy] + ' 今日已成功，直接跳过该地点（不用去）');
        skipped++;
        continue;
      }
      const known = placeMasterMap[places[i]];
      if (!opts.force && known && known.wave && known.wave === rumor.text && isDoneToday(known.key)) {
        client.log('  ⊘ ' + known.name + ' 今日本人已挑战成功，直接跳过，按地点顺序找下一位');
        skipped++;
        continue;
      }
      // v8.5：本波已确认无宗师的地点不再重扫（宗师死亡后要到下一波才刷新）
      const nfKey = slotIdx + '|' + places[i];
      if (!opts.force && nfCache.rumor === rumor.text && nfCache.places.indexOf(nfKey) >= 0) {
        client.log('  ⊘ 「' + places[i] + '」本波已确认无宗师，跳过重扫');
        skipped++;
        continue;
      }
      await client.stopState();
      const r = await challengePlace(client, places[i]);
      if (r && r.win) done++;
      else if (r && r.reason === 'already') skipped++;
      else if (r && r.reason === 'gone-no-score') robbed++;
      else failed++;
      if (r && r.reason === 'not-found' && nfCache.rumor === rumor.text && nfCache.places.indexOf(nfKey) < 0) {
        nfCache.places.push(nfKey);
      }
      await sleep(1000);
      // v7：四位宗师今日都已成功 → 立即停止本轮，不再前往剩余地点
      if (!opts.force && getDaily().count >= 4) {
        client.log('✓ 四位宗师今日均已挑战成功，按地点顺序停止本轮（不再前往剩余地点）');
        break;
      }
    }
    const dEnd = getDaily();
    client.log('=== 本轮结束：本人挑战成功 ' + done + '，跳过已挑战 ' + skipped + '，被抢刀/未确认 ' + robbed +
      '，未找到/超时/失败 ' + failed + '；今日累计 ' + dEnd.count + '/4 ===');
    const allDone = dEnd.count >= 4;
    const aborted = !!client.stopped;
    // 「四大宗师已全被人挑战完毕」：整波地点都有明确结论且没有超时/找不到
    const cleanWave = !aborted && failed === 0 && places.length >= 4 &&
      (done + skipped + robbed) >= places.length;
    if (allDone) {
      client.log('✓ 今日四位宗师已全部挑战成功，本轮停止；已清空位置信息，等待下次新谣言');
      clearRumor('四大宗师今日均已挑战成功');
    } else if (cleanWave) {
      client.log('✓ 本轮四大宗师已全部处理完毕（含被其他玩家挑战完毕），已清空位置信息');
      clearRumor('四大宗师已全被挑战完毕');
    }
    return { done, total: places.length, skipped, robbed, failed, daily: dEnd.count,
             stopped: allDone, cleared: allDone || cleanWave };
  }

  // ---------------- v0.1.3：激活码（机器码绑定 · 离线校验） ----------------
  const LIC_STORE = 'zs.license.v1';
  const LIC_SECRET = 'jhx-zs-2026-act-v1';
  /** 同步 SHA-256（纯 JS，小写 hex；不依赖 crypto.subtle，http 页面也能跑） */
  function sha256hex(ascii) {
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var bytes = [];
    for (var i = 0; i < ascii.length; i++) {
      var c = ascii.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) { bytes.push(192 | (c >> 6), 128 | (c & 63)); }
      else { bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 != 56) bytes.push(0);
    bytes.push(0, 0, 0, 0);
    bytes.push((bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);
    var H0 = H.slice();
    for (var off = 0; off < bytes.length; off += 64) {
      var w = new Array(64);
      for (var i2 = 0; i2 < 16; i2++) w[i2] = (bytes[off + i2 * 4] << 24) | (bytes[off + i2 * 4 + 1] << 16) | (bytes[off + i2 * 4 + 2] << 8) | bytes[off + i2 * 4 + 3];
      for (var i3 = 16; i3 < 64; i3++) {
        var s0 = rotr(w[i3 - 15], 7) ^ rotr(w[i3 - 15], 18) ^ (w[i3 - 15] >>> 3);
        var s1 = rotr(w[i3 - 2], 17) ^ rotr(w[i3 - 2], 19) ^ (w[i3 - 2] >>> 10);
        w[i3] = (w[i3 - 16] + s0 + w[i3 - 7] + s1) | 0;
      }
      var a = H0[0], b = H0[1], c = H0[2], d = H0[3], e = H0[4], f = H0[5], g = H0[6], h = H0[7];
      for (var i4 = 0; i4 < 64; i4++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i4] + w[i4]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H0[0] = (H0[0] + a) | 0; H0[1] = (H0[1] + b) | 0; H0[2] = (H0[2] + c) | 0; H0[3] = (H0[3] + d) | 0;
      H0[4] = (H0[4] + e) | 0; H0[5] = (H0[5] + f) | 0; H0[6] = (H0[6] + g) | 0; H0[7] = (H0[7] + h) | 0;
    }
    var out = '';
    for (var i5 = 0; i5 < 8; i5++) out += ('00000000' + (H0[i5] >>> 0).toString(16)).slice(-8);
    return out;
  }
  /** 本机机器码：设备稳定指纹（UA + 屏幕 + 语言）→ 12 位码 XXXX-XXXX-XXXX */
  function machineCode() {
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    var dim = (typeof screen !== 'undefined' ? (screen.width || 0) + 'x' + (screen.height || 0) : '');
    var lang = (typeof navigator !== 'undefined' && navigator.language) || '';
    var h = sha256hex('jhx-mc-v1|' + ua + '|' + dim + '|' + lang).toUpperCase();
    return h.slice(0, 4) + '-' + h.slice(4, 8) + '-' + h.slice(8, 12);
  }
  /** 机器码 → 激活码（作者侧 keygen 同算法：sha256('jhx-key-v1|机器码|SECRET') 前 12 位） */
  function activationForKey(mc) {
    var h = sha256hex('jhx-key-v1|' + String(mc || '').toUpperCase() + '|' + LIC_SECRET).toUpperCase();
    return h.slice(0, 4) + '-' + h.slice(4, 8) + '-' + h.slice(8, 12);
  }
  function normLic(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function checkKey(code) {
    var n = normLic(code);
    if (n.length !== 12) return false;
    return n === normLic(activationForKey(machineCode()));
  }
  function licActive() {
    try {
      var o = JSON.parse(localStorage.getItem(LIC_STORE) || '{}') || {};
      if (!o.code || o.mc !== machineCode()) return false;
      return normLic(o.code) === normLic(activationForKey(o.mc));
    } catch (e) { return false; }
  }

  window.MUD.zongshi = {
    runZongshi, challengePlace, parseRumor, placeCandidates, readNow, feed, flat, collect,
    tryFlyTo, pickFly, extractFly, flyChallengeAll,
    machineCode, activationForKey, checkKey, licActive, sha256hex,
    getDaily, clearDaily, isDoneToday, masterKey, masterLabel,
    // v6 诊断 / 测试接口
    pushScoreEvent, resetScoreWatch, findScoreGain, scoreGainFrom, scoreNumber, hasScoreToken,
    // v7 新增
    clearRumor, expireRumor, clearConsumed, getRumorClearSeq,
    alreadyHit, alreadyName, pushAlreadyEvent, findAlreadyFought, resetAlreadyWatch,
    get scoreEvents() { return scoreEvents.slice(); },
    get rumor() { return rumor; },
  };
})();

/* ============================================================
 * 宗师脚本 UI v8：5 组定时时段 + 谣言自动清空 + 今日 4/4 停止
 *
 * v7 配合核心 v7：
 *  - 定时由 1 组扩为 5 组独立「启用 + 起 + 止」，任一组命中即运行；
 *    旧 zs.timer.v1 的单时段自动迁移到第 1 组。
 *  - 谣言读取 20 分钟后自动清空；挑战完 4 位 / 整波被处理完也清空；
 *    面板加「清空位置」按钮，「读取最新谣言 / 开始挑战」可主动重新读取。
 *  - 今日四位宗师全部成功后自动监控停止读取，跨天自动恢复。
 *  - 房间红字「今日已切磋过」由核心记为成功并跳过该宗师。
 * v6 已保留：只按本人宗师积分记成功、死亡复活续战、复活指令、
 *   自动监控每 N 秒读取、按谣言地点顺序挑战。
 * ============================================================ */
(function () {
  if (window.__JH_ZONGSHI_UI_V6__) return;
  window.__JH_ZONGSHI_UI_V6__ = true;
  window.__JH_ZONGSHI_UI_V7__ = true;
  const { PageClient } = (window.MUD && window.MUD.pageClient) || {};
  const zs = (window.MUD && window.MUD.zongshi) || {};
  const { runZongshi, readNow } = zs;
  if (!PageClient || !runZongshi) return;

  let client = null, running = false;
  const logLines = [];
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  const css = `
  #zs2-mask{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:none;}
  #zs2-panel{position:fixed;z-index:2147483001;left:50%;top:50%;transform:translate(-50%,-50%);
    width:min(94vw,540px);max-height:86vh;display:none;flex-direction:column;
    background:#1b1813;border:1px solid #6d5a2e;border-radius:10px;overflow:hidden;
    box-shadow:0 18px 50px rgba(0,0,0,.65);
    font:13px/1.5 -apple-system,"PingFang SC",sans-serif;color:#d8cfb8;}
  #zs2-panel.open{display:flex;}
  .zs2-head{display:flex;align-items:center;gap:8px;padding:10px 13px;
    background:linear-gradient(180deg,#2a2418,#211c13);border-bottom:1px solid #4a3d20;}
  .zs2-ico{width:20px;height:20px;border-radius:4px;background:#a5443a;color:#fff;
    display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;}
  .zs2-title{font-size:14px;font-weight:700;color:#e8cf8f;letter-spacing:.5px;}
  .zs2-title i{font-style:normal;font-size:11px;color:#7d7360;font-weight:400;margin-left:4px;}
  .zs2-x{margin-left:auto;color:#8a8071;font-size:20px;cursor:pointer;line-height:1;}
  .zs2-body{padding:10px 13px;overflow:auto;flex:1 1 auto;background:#1b1813;}
  .zs2-row{display:flex;align-items:center;gap:8px;margin-bottom:9px;flex-wrap:wrap;}
  .zs2-label{width:66px;flex:none;color:#a89a7d;font-size:12.5px;}
  .zs2-places{flex:1;min-width:0;color:#e6a24a;font-size:12.5px;line-height:1.5;word-break:break-all;}
  .zs2-places.dim{color:#6f6754;}
  .zs2-opt{display:flex;align-items:center;gap:5px;color:#a89a7d;cursor:pointer;font-size:12.5px;user-select:none;flex:none;}
  .zs2-opt .dot{width:12px;height:12px;border-radius:50%;border:2px solid #4a4230;box-sizing:border-box;}
  .zs2-opt.on{color:#7fd6a0;}
  .zs2-opt.on .dot{border-color:#7fd6a0;background:radial-gradient(circle,#7fd6a0 0 3px,transparent 3.5px);}
  .zs2-input{flex:none;background:#241f16;border:1px solid #6d5a2e;border-radius:7px;
    color:#e8cf8f;padding:6px 8px;font-size:12.5px;outline:none;text-align:center;}
  .zs2-input::placeholder{color:#6f6754;}
  .zs2-unit{color:#a89a7d;font-size:12px;flex:none;}
  .zs2-next{margin-left:auto;color:#e0bd6a;font-size:11.5px;white-space:nowrap;}
  .zs2-hint{color:#7d7360;font-size:11px;line-height:1.5;margin:-2px 0 9px;padding-left:2px;}
  .zs2-btn{padding:7px 12px;border-radius:7px;border:1px solid #6d5a2e;background:#241f16;
    color:#e8cf8f;font:600 12.5px/1 -apple-system,"PingFang SC",sans-serif;cursor:pointer;user-select:none;}
  .zs2-btn.primary{border-color:#c9a24a;background:linear-gradient(180deg,#3a2f19,#2a2214);color:#f3dfa4;}
  .zs2-btn.danger{border-color:#8a4a3a;color:#e8a08f;}
  .zs2-btn:disabled{opacity:.42;}
  .zs2-mini{padding:4px 9px;font-size:11px;font-weight:400;flex:none;}
  #zs2-log{margin-top:4px;padding:8px 10px;border-top:1px dashed #3a321f;border-radius:6px;
    background:#15120d;height:190px;overflow:auto;color:#a89a7d;
    font:11px/17px ui-monospace,Consolas,monospace;}
  #zs2-log span{display:block;white-space:pre-wrap;word-break:break-all;}
  #zs2-log .ok{color:#7fd6a0}#zs2-log .err{color:#e8896f}#zs2-log .warn{color:#e0bd6a}#zs2-log .dim{color:#6f6754}
  .zs2-foot{display:flex;gap:9px;padding:10px 13px;background:#211c13;border-top:1px solid #4a3d20;justify-content:center;}
  `;
  const st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  const mask = document.createElement('div'); mask.id = 'zs2-mask';
  const panel = document.createElement('div'); panel.id = 'zs2-panel';
  panel.innerHTML = ''
    + '<div class="zs2-head"><span class="zs2-ico">宗</span>'
    + '<span class="zs2-title">宗师脚本<i>v8.1.2</i></span><span class="zs2-x" id="zs2-x">×</span></div>'
    + '<div class="zs2-body">'
    + '  <div class="zs2-row"><span class="zs2-label">挑战顺序</span><span class="zs2-places dim" id="zs2-places">未读取到谣言</span>'
    + '    <span class="zs2-btn zs2-mini" id="zs2-clearRumor">清空位置</span></div>'
    + '  <div class="zs2-row"><span class="zs2-label">本人成功</span>'
    + '    <span class="zs2-places dim" id="zs2-daily">暂无</span>'
    + '    <span class="zs2-btn zs2-mini" id="zs2-clear">清空</span></div>'
    + '  <div class="zs2-row">'
    + '    <span class="zs2-label">自动监控</span>'
    + '    <span class="zs2-opt" id="zs2-ton"><i class="dot"></i>启用</span>'
    + '    <span class="zs2-unit">每</span>'
    + '    <input class="zs2-input" id="zs2-interval" value="30" inputmode="numeric" maxlength="4" style="width:52px">'
    + '    <span class="zs2-unit">秒读取，读到宗师自动挑战</span>'
    + '  </div>'
    + '  <div class="zs2-row">'
    + '    <span class="zs2-label">定时</span>'
    + '    <span class="zs2-opt" id="zs2-won"><i class="dot"></i>仅时段内</span>'
    + '    <span class="zs2-unit">5 组，任一组命中即运行</span></div>'
    + '  <div class="zs2-row"><span class="zs2-label">时段 1</span>'
    + '    <span class="zs2-opt" id="zs2-w0on"><i class="dot"></i>启用</span>'
    + '    <input class="zs2-input" id="zs2-start" value="20:00" inputmode="numeric" maxlength="5" style="width:62px">'
    + '    <span class="zs2-unit">至</span>'
    + '    <input class="zs2-input" id="zs2-end" value="23:00" inputmode="numeric" maxlength="5" style="width:62px"></div>'
    + '  <div class="zs2-row"><span class="zs2-label">时段 2</span>'
    + '    <span class="zs2-opt" id="zs2-w1on"><i class="dot"></i>启用</span>'
    + '    <input class="zs2-input" id="zs2-s2" value="12:00" inputmode="numeric" maxlength="5" style="width:62px">'
    + '    <span class="zs2-unit">至</span>'
    + '    <input class="zs2-input" id="zs2-e2" value="13:00" inputmode="numeric" maxlength="5" style="width:62px"></div>'
    + '  <div class="zs2-row"><span class="zs2-label">时段 3</span>'
    + '    <span class="zs2-opt" id="zs2-w2on"><i class="dot"></i>启用</span>'
    + '    <input class="zs2-input" id="zs2-s3" value="00:00" inputmode="numeric" maxlength="5" style="width:62px">'
    + '    <span class="zs2-unit">至</span>'
    + '    <input class="zs2-input" id="zs2-e3" value="01:00" inputmode="numeric" maxlength="5" style="width:62px"></div>'
    + '  <div class="zs2-row"><span class="zs2-label">时段 4</span>'
    + '    <span class="zs2-opt" id="zs2-w3on"><i class="dot"></i>启用</span>'
    + '    <input class="zs2-input" id="zs2-s4" value="06:28" inputmode="numeric" maxlength="5" style="width:62px">'
    + '    <span class="zs2-unit">至</span>'
    + '    <input class="zs2-input" id="zs2-e4" value="06:40" inputmode="numeric" maxlength="5" style="width:62px"></div>'
    + '  <div class="zs2-row"><span class="zs2-label">时段 5</span>'
    + '    <span class="zs2-opt" id="zs2-w4on"><i class="dot"></i>启用</span>'
    + '    <input class="zs2-input" id="zs2-s5" value="22:28" inputmode="numeric" maxlength="5" style="width:62px">'
    + '    <span class="zs2-unit">至</span>'
    + '    <input class="zs2-input" id="zs2-e5" value="22:40" inputmode="numeric" maxlength="5" style="width:62px"></div>'
    + '  <div class="zs2-row">'
    + '    <span class="zs2-label">激活</span>'
    + '    <span class="zs2-unit" id="zs2-licst">…</span>'
    + '    <span class="zs2-unit">机器码</span>'
    + '    <span class="zs2-unit" id="zs2-licmc">?</span>'
    + '  </div>'
    + '  <div class="zs2-row">'
    + '    <span class="zs2-label">激活码</span>'
    + '    <input class="zs2-input" id="zs2-licin" placeholder="XXXX-XXXX-XXXX" style="width:170px;text-align:left">'
    + '    <button class="zs2-btn" id="zs2-licgo">激活</button>'
    + '  </div>'
    + '  <div class="zs2-row">'
    + '    <span class="zs2-label">复活指令</span>'
    + '    <input class="zs2-input" id="zs2-revive" placeholder="可留空" style="width:150px;text-align:left">'
    + '    <span class="zs2-unit">可选；留空则只等待自动 / 手动复活</span>'
    + '  </div>'
    + '  <div class="zs2-row">'
    + '    <span class="zs2-label">击杀顺序</span>'
    + '    <input class="zs2-input" id="zs2-order" placeholder="默认 王重阳,金轮法王,独孤求败,东方不败" style="width:200px;text-align:left">'
    + '    <span class="zs2-unit">逗号分隔宗师名；留空=谣言顺序</span>'
    + '  </div>'
    + '  <div class="zs2-hint">成功判定：只有「本人宗师/大师积分」增加才记成功（官方已改名大师积分），被抢刀不记；房间红字「今日已切磋过」也记成功并跳到下一位。死亡复活后继续打当前宗师。可设 5 组定时时段，任一组命中即运行；位置信息读取 20 分钟后自动清空，挑战完四位或整波被处理完也会清空，避免下一时段按旧地点找；今日四位全成功后本日停止自动挑战，跨天恢复。</div>'
    + '  <div class="zs2-row"><span class="zs2-label">读取状态</span><span class="zs2-next" id="zs2-next">未启用</span></div>'
    + '  <div class="zs2-row"><span class="zs2-label">状态</span><span class="zs2-places" id="zs2-state" style="flex:none">就绪</span></div>'
    + '  <div id="zs2-log"></div>'
    + '</div>'
    + '<div class="zs2-foot">'
    + '  <button class="zs2-btn" id="zs2-read">读取最新谣言</button>'
    + '  <button class="zs2-btn primary" id="zs2-run">开始挑战</button>'
    + '  <button class="zs2-btn danger" id="zs2-stop" disabled>停止</button>'
    + '</div>';
  document.body.appendChild(mask); document.body.appendChild(panel);

  function addLog(s) {
    logLines.push(s);
    if (logLines.length > 300) logLines.shift();
    renderLog();
    try { console.log('[宗师] ' + s); } catch (e) { }
  }
  function renderLog() {
    const box = $('zs2-log'); if (!box) return;
    box.innerHTML = logLines.map(s => {
      let cls = '';
      if (/✓|★|胜利|完成|读到|命中|已开启|自动开始|记入|已记入|宗师积分变动|大师积分结算|本人挑战成功|检测到本人/.test(s)) cls = 'ok';
      else if (/✗|失败|错误|超时|死亡|仍未读到/.test(s)) cls = 'err';
      else if (/⚠|⊘|未|跳过|到不了|读取|等待|监控|立即叫杀|补发|复活|继续挑战|重新锁定|宗师积分/.test(s)) cls = 'warn';
      else if (/^\[|^===|^---/.test(s)) cls = 'dim';
      return cls ? '<span class="' + cls + '">' + esc(s) + '</span>' : '<span>' + esc(s) + '</span>';
    }).join('');
    box.scrollTop = box.scrollHeight;
  }
  function setState(s) { const e = $('zs2-state'); if (e) e.textContent = s; }
  function renderPlaces() {
    const e = $('zs2-places'); if (!e) return;
    const p = zs.rumor && zs.rumor.places || [];
    if (p.length) {
      e.textContent = p.join(' → ');
      e.classList.remove('dim');
      const t = zs.rumor.at ? new Date(zs.rumor.at).toLocaleTimeString('zh-CN', { hour12: false }) : '';
      e.title = (t ? '读取于 ' + t + '\n' : '') + zs.rumor.text;
    } else { e.textContent = '未读取到谣言'; e.classList.add('dim'); e.title = ''; }
  }
  /** v6：今日本人成功记录（只认宗师积分变动确认的胜利） */
  function renderDaily() {
    const e = $('zs2-daily'); if (!e) return;
    let d = null;
    try { d = zs.getDaily && zs.getDaily(); } catch (err) { d = null; }
    if (!d) { e.textContent = '—'; e.title = ''; return; }
    const names = (d.done || []).map(x => x.name).join('、');
    e.textContent = (names || '暂无') + '（' + (d.count || 0) + '/4） · ' + d.date;
    e.classList.toggle('dim', !d.count);
    e.title = '仅统计检测到「本人宗师/大师积分」增加的挑战（被抢刀不记）\n' +
      ((d.done || []).map(x =>
        x.name + ' @ ' + new Date(x.at).toLocaleTimeString('zh-CN', { hour12: false })).join('\n') || '暂无记录');
  }
  function ensureClient() {
    if (!client) {
      client = new PageClient({ onLog: addLog });
      client.onFight = v => { if (!running) return; setState(v ? '战斗中' : '挑战中'); };
    }
    return client;
  }
  function connected() {
    return !!(window.GameClient && window.GameClient.Connected && window.GameClient.Connected());
  }

  function openPanel() {
    mask.style.display = 'block'; panel.classList.add('open');
    renderPlaces(); renderDaily(); renderTimer(); renderLic();
    if (window.__JH_ZS_V6_RESET__) {
      window.__JH_ZS_V6_RESET__ = false;
      addLog('[v6] 已升级为「按本人宗师积分确认成功」；为避免旧版把抢刀误记成成功，今日记录已自动清空，可重新挑战');
    }
    if (!window.__jhDiag5) {
      window.__jhDiag5 = true;
      const pc = window.MUD.pageClient;
      if (pc && !pc.hooked && typeof pc.hook === 'function') pc.hook();
      addLog('[诊断] GameClient=' + !!window.GameClient + ' SendCommand=' + !!window.SendCommand + ' hooked=' + (pc && pc.hooked));
    }
  }
  function closePanel() { mask.style.display = 'none'; panel.classList.remove('open'); }
  $('zs2-x').onclick = closePanel; mask.onclick = closePanel;

  $('zs2-clear').onclick = () => {
    try { zs.clearDaily && zs.clearDaily(); } catch (e) { addLog('✗ 清空失败：' + (e && e.message ? e.message : e)); return; }
    renderDaily();
    addLog('[每日] 已清空今日本人成功记录，可重新挑战四位宗师');
  };

  // 可选复活指令：与核心共用 zs.revive.v1，修改后立即生效
  const RKEY = 'zs.revive.v1';
  function loadRevive() {
    const el = $('zs2-revive'); if (!el) return;
    try { el.value = String(localStorage.getItem(RKEY) || ''); } catch (e) { el.value = ''; }
  }
  $('zs2-revive').onchange = () => {
    const v = $('zs2-revive').value.trim();
    try { localStorage.setItem(RKEY, v); } catch (e) { }
    addLog('[复活] ' + (v ? '死亡后将自动发送：' + v : '已清空复活指令（只等待游戏自动 / 手动复活）'));
  };
  // v0.1.3：激活码 UI
  function renderLic() {
    const st = $('zs2-licst'), mc = $('zs2-licmc'), inp = $('zs2-licin'), btn = $('zs2-licgo');
    if (!st) return;
    let a = false;
    try { a = !!(zs.licActive && zs.licActive()); } catch (e) { }
    st.textContent = a ? '✓ 已激活' : '✗ 未激活';
    st.style.color = a ? '#7fd6a0' : '#e8896f';
    if (mc) mc.textContent = (zs.machineCode && zs.machineCode()) || '?';
    if (inp) inp.style.display = a ? 'none' : '';
    if (btn) btn.style.display = a ? 'none' : '';
    if (a && inp) inp.value = '';
  }
  (function () {
    const btn = $('zs2-licgo'), inp = $('zs2-licin');
    if (!btn || !inp) return;
    btn.onclick = () => {
      const v = (inp.value || '').trim();
      let ok = false;
      try { ok = !!(zs.checkKey && zs.checkKey(v)); } catch (e) { }
      if (!ok) {
        addLog('[激活] ✗ 激活码不正确（机器码 ' + ((zs.machineCode && zs.machineCode()) || '?') + '）');
        return;
      }
      try { localStorage.setItem('zs.license.v1', JSON.stringify({ code: v.toUpperCase(), mc: zs.machineCode(), at: Date.now() })); } catch (e) { }
      renderLic();
      addLog('[激活] ✓ 激活成功，已绑定本机机器码 ' + zs.machineCode() + '，自动监控/挑战解锁');
    };
  })();

  // v8.6i：击杀顺序输入（与核心共用 zs.order.v1）
  (() => {
    const el = $('zs2-order');
    if (!el) return;
    try { el.value = String(localStorage.getItem('zs.order.v1') || ''); } catch (e) { }
    el.onchange = () => {
      const v = el.value.trim();
      try { localStorage.setItem('zs.order.v1', v); } catch (e) { }
      addLog('[顺序] ' + (v ? '已设击杀顺序：' + v + '（按宗师名校验，4 位齐全才生效）' : '已恢复默认击杀顺序（倒序：王重阳→金轮法王→独孤求败→东方不败）'));
    };
  })();

  // 手动「读取最新谣言」：保留诊断输出，便于排错
  $('zs2-read').onclick = () => {
    try { zs.clearConsumed && zs.clearConsumed(); } catch (e) { }
    let r;
    try { r = readNow(); } catch (e) { addLog('✗ 读取异常：' + (e && e.message ? e.message : e)); return; }
    renderPlaces();
    const p = (r && r.places) || [];
    addLog('[读取] 扫描 ' + ((r && r.info && r.info.length) || 0) + ' 个数据源，共 ' + ((r && r.textLen) || 0) + ' 字');
    if (r && r.info) for (const it of r.info) {
      addLog('  · ' + it.src + '：' + it.len + '字 ' + (it.hit ? '命中✓' : (it.miss ? '容器不存在' : '无宗师词')));
    }
    if (p.length) {
      addLog('[谣言] 读到 ' + p.length + ' 个地点：' + p.join(' → '));
      addLog('  原文：' + (zs.rumor && zs.rumor.text || '').slice(0, 90));
    } else {
      addLog('✗ 仍未读到。请把以上诊断截图发我。');
    }
  };

  /* ---------------- 配置（沿用 zs.timer.v1，旧单时段自动迁移为 3 组） ---------------- */
  const TKEY = 'zs.timer.v1';
  const pad2 = n => String(n).padStart(2, '0');
  const nowHM = () => { const d = new Date(); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  const toMin = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim()); return m && +m[2] < 60 ? (+m[1]) * 60 + (+m[2]) : -1; };
  const defTimer = () => ({
    // v0.1.1 正式版：新机默认开箱即用（自动监控开、五波时段全开）
    on: true, windowOn: true, interval: 30,
    start: '10:28', end: '10:40', lastRumor: '',
    windows: [
      { on: true, start: '10:28', end: '10:40' },
      { on: true, start: '14:28', end: '14:40' },
      { on: true, start: '18:28', end: '18:40' },
      { on: true, start: '06:28', end: '06:40' },   // 06:30 波
      { on: true, start: '22:28', end: '22:40' },   // 22:30 波
    ],
  });
  let rawTimer = {};
  try { rawTimer = JSON.parse(localStorage.getItem(TKEY) || '{}') || {}; } catch (e) { rawTimer = {}; }
  let T = Object.assign(defTimer(), rawTimer);
  // v8：旧配置没有 windows 字段 → 把单时段搬到「时段 1」；有 N 组则保留并补齐到 5 组
  if (!Array.isArray(rawTimer.windows) || !rawTimer.windows.length) {
    T.windows = [
      { on: !!T.windowOn, start: T.start || '10:28', end: T.end || '10:40' },
      { on: true, start: '14:28', end: '14:40' },
      { on: true, start: '18:28', end: '18:40' },
      { on: true, start: '06:28', end: '06:40' },
      { on: true, start: '22:28', end: '22:40' },
    ];
  }
  T.windows = (Array.isArray(T.windows) ? T.windows : []).slice(0, 5).map(w => ({
    on: !!w.on,
    start: toMin(w.start) >= 0 ? String(w.start) : '20:00',
    end: toMin(w.end) >= 0 ? String(w.end) : '23:00',
  }));
  // 补齐到 5 组：缺的时段 4/5 用两波刷新时间默认启用
  const PAD_WIN = [
    { on: false, start: '20:00', end: '23:00' },
    { on: false, start: '12:00', end: '13:00' },
    { on: false, start: '00:00', end: '01:00' },
    { on: true, start: '06:28', end: '06:40' },
    { on: true, start: '22:28', end: '22:40' },
  ];
  while (T.windows.length < 5) T.windows.push(Object.assign({}, PAD_WIN[T.windows.length]));
  const syncOld = () => { T.start = T.windows[0].start; T.end = T.windows[0].end; };
  syncOld();
  if (typeof T.interval !== 'number' || T.interval < 5 || T.interval > 3600) T.interval = 30;
  let lastAutoRumor = T.lastRumor || '';
  let nextReadAt = 0, noRumorLogged = false;
  const saveT = () => {
    T.lastRumor = lastAutoRumor;
    try { localStorage.setItem(TKEY, JSON.stringify(T)); } catch (e) { }
  };
  const activeWindows = () => T.windows.filter(w => w.on);
  const windowsText = () => {
    const l = activeWindows().map(w => w.start + '–' + w.end);
    return l.length ? l.join('、') : '未设置时段';
  };
  function windowAt(w, cur) {
    const s2 = toMin(w.start), e2 = toMin(w.end);
    if (s2 < 0 || e2 < 0 || cur < 0) return false;
    return e2 < s2 ? (cur >= s2 || cur <= e2) : (cur >= s2 && cur <= e2);
  }
  function inWindow() {
    const cur = toMin(nowHM());
    const list = activeWindows();
    if (!list.length || cur < 0) return true;   // 没设有效时段 → 不限制，避免锁死
    return list.some(w => windowAt(w, cur));
  }
  const intervalMs = () => Math.max(5, Math.min(3600, T.interval || 30)) * 1000;

  function renderTimer() {
    const on = $('zs2-ton'), won = $('zs2-won'), iv = $('zs2-interval'), next = $('zs2-next');
    if (!on) return;
    on.classList.toggle('on', !!T.on);
    if (won) won.classList.toggle('on', !!T.windowOn);
    if (iv && document.activeElement !== iv) iv.value = String(T.interval);
    for (let i = 0; i < 5; i++) {
      const w = T.windows[i];
      const onEl = $('zs2-w' + i + 'on');
      const sEl = $(i === 0 ? 'zs2-start' : 'zs2-s' + (i + 1));
      const eEl = $(i === 0 ? 'zs2-end' : 'zs2-e' + (i + 1));
      if (onEl) onEl.classList.toggle('on', !!w.on);
      if (sEl && document.activeElement !== sEl) sEl.value = w.start;
      if (eEl && document.activeElement !== eEl) eEl.value = w.end;
    }
    if (!next) return;
    if (!T.on) { next.textContent = '未启用'; return; }
    if (T.windowOn) {
      if (!activeWindows().length) { next.textContent = '每' + T.interval + '秒 · 未设时段(全天)'; return; }
      next.textContent = inWindow() ? '每' + T.interval + '秒 · 时段内监控中' : '等待 ' + windowsText();
    } else next.textContent = '每' + T.interval + '秒 · 全天监控';
  }

  $('zs2-ton').onclick = () => {
    T.on = !T.on; noRumorLogged = false; nextReadAt = 0; saveT(); renderTimer();
    addLog('[自动监控] ' + (T.on
      ? '已开启：每' + T.interval + '秒自动读取，读到宗师自动挑战' + (T.windowOn ? '（仅 ' + windowsText() + '）' : '（全天）')
      : '已关闭'));
  };
  $('zs2-won').onclick = () => {
    T.windowOn = !T.windowOn;
    if (T.windowOn && !T.on) { T.on = true; noRumorLogged = false; nextReadAt = 0; }
    saveT(); renderTimer();
    addLog('[定时] ' + (T.windowOn
      ? '已启用：仅在 ' + windowsText() + ' 内自动监控（已自动开启读取）'
      : '已关闭：改为全天自动监控'));
  };
  $('zs2-interval').onchange = () => {
    const v = parseInt($('zs2-interval').value, 10);
    if (!v || v < 5 || v > 3600) { addLog('[自动监控] 间隔请填 5–3600 秒'); renderTimer(); return; }
    T.interval = v; nextReadAt = 0; saveT(); renderTimer();
    addLog('[自动监控] 读取间隔设为每 ' + v + ' 秒');
  };
  // 5 组时段：开关 + 起止时间
  for (let i = 0; i < 5; i++) {
    const onEl = $('zs2-w' + i + 'on');
    if (onEl) onEl.onclick = () => {
      T.windows[i].on = !T.windows[i].on;
      if (T.windows[i].on && !T.windowOn) { T.windowOn = true; if (!T.on) T.on = true; }
      noRumorLogged = false; nextReadAt = 0; syncOld(); saveT(); renderTimer();
      addLog('[定时] 时段 ' + (i + 1) + (T.windows[i].on ? '启用' : '停用') + '：' +
        T.windows[i].start + '–' + T.windows[i].end + '；当前生效：' + windowsText());
    };
    const bind = (el, key) => {
      if (!el) return;
      el.onchange = () => {
        const v = el.value.trim(), m = toMin(v);
        if (m < 0) { addLog('[定时] 时段 ' + (i + 1) + ' 时间写成 HH:MM'); renderTimer(); return; }
        T.windows[i][key] = pad2(Math.floor(m / 60)) + ':' + pad2(m % 60);
        syncOld(); nextReadAt = 0; saveT(); renderTimer();
        addLog('[定时] 时段 ' + (i + 1) + ' 设为 ' + T.windows[i].start + '–' + T.windows[i].end);
      };
    };
    bind($(i === 0 ? 'zs2-start' : 'zs2-s' + (i + 1)), 'start');
    bind($(i === 0 ? 'zs2-end' : 'zs2-e' + (i + 1)), 'end');
  }
  // 手动清空位置信息（保留「已消费」保护，需再点读取才会读回当前谣言）
  const crBtn = $('zs2-clearRumor');
  if (crBtn) crBtn.onclick = () => {
    try { zs.clearRumor && zs.clearRumor('手动清空'); }
    catch (e) { addLog('✗ 清空位置失败：' + (e && e.message ? e.message : e)); return; }
    lastAutoRumor = ''; noRumorLogged = false; nextReadAt = 0; saveT();
    renderPlaces();
    addLog('[谣言] 已手动清空位置；点「读取最新谣言」可重新读取当前聊天里的谣言');
  };

  function doAutoRead() {
    let r;
    try { r = readNow(); } catch (e) { addLog('[监控] 读取异常：' + (e && e.message ? e.message : e)); return; }
    renderPlaces();
    const p = (r && r.places) || [];
    const sig = (zs.rumor && zs.rumor.at ? zs.rumor.at + '|' : '') +
      ((zs.rumor && zs.rumor.text) || p.join('|'));
    if (p.length) {
      noRumorLogged = false;
      if (sig && sig !== lastAutoRumor) {
        if (!connected()) { addLog('[监控] 读到宗师谣言，但游戏未连接，稍后重试'); return; }
        lastAutoRumor = sig; saveT();
        addLog('[监控] ' + nowHM() + ' 自动读到 ' + p.length + ' 个宗师地点：' + p.join(' → '));
        addLog('[监控] 检测到新宗师谣言 → 自动开始挑战');
        startRun('自动');
      }
    } else if (!noRumorLogged) {
      noRumorLogged = true;
      addLog('[监控] 已开始每' + T.interval + '秒自动读取，等待含「绝世宗师」的谣言…');
    }
  }

  let lastRumorClearSeq = (zs.getRumorClearSeq ? zs.getRumorClearSeq() : 0);
  function monitorTick() {
    if (running) { setState('挑战中'); renderTimer(); return; }
    // v0.1.3：未激活不自动读/不自动打
    try { if (zs.licActive && !zs.licActive()) { setState('未激活 · 等待输入激活码'); renderTimer(); return; } } catch (e) { }
    // 核心清空了位置信息（20 分钟到期 / 挑战完四位）→ 重置自动读取状态
    const seq = zs.getRumorClearSeq ? zs.getRumorClearSeq() : 0;
    if (seq !== lastRumorClearSeq) {
      lastRumorClearSeq = seq;
      lastAutoRumor = ''; noRumorLogged = false; nextReadAt = 0; saveT();
      renderPlaces();
      addLog('[谣言] 位置信息已自动清空，等待新的「绝世宗师」谣言');
    }
    if (!T.on) { setState('就绪'); nextReadAt = 0; renderTimer(); return; }
    // v7：今日四位宗师全成功 → 本日停止自动挑战，跨天自动恢复
    let dAll = null;
    try { dAll = zs.getDaily && zs.getDaily(); } catch (e) { }
    if (dAll && dAll.count >= 4) {
      setState('今日四位宗师已全部挑战成功 · 明日自动重置');
      nextReadAt = 0; renderTimer(); return;
    }
    if (T.windowOn && !inWindow()) {
      setState('等待时段 ' + windowsText());
      nextReadAt = 0;
      renderTimer(); return;
    }
    const left = Math.max(0, Math.ceil((nextReadAt - Date.now()) / 1000));
    setState(left ? '监控中 · 下次读取 ' + left + 's' : '监控中 · 正在读取…');
    renderTimer();
    if (Date.now() < nextReadAt) return;
    nextReadAt = Date.now() + intervalMs();
    doAutoRead();
  }

  async function startRun(why) {
    if (running) return;
    if (!zs.licActive || !zs.licActive()) { addLog('✗ 未激活：请先输入激活码（机器码 ' + ((zs.machineCode && zs.machineCode()) || '?') + '）'); return; }
    if (!connected()) { addLog('未连接游戏，请先登录'); return; }
    if (!zs.rumor || !zs.rumor.places.length) {
      readNow();
      // 手动开始是明确意图：若位置被自动清空过，允许读回当前聊天里的谣言
      if ((!zs.rumor || !zs.rumor.places.length) && zs.clearConsumed) { zs.clearConsumed(); readNow(); }
      renderPlaces();
    }
    if (!zs.rumor || !zs.rumor.places.length) { addLog('还没有宗师谣言地点'); return; }
    const sig = zs.rumor.text || zs.rumor.places.join('|');
    lastAutoRumor = sig; saveT();
    const c = ensureClient();
    c.stopped = false; running = true;
    $('zs2-run').disabled = true; $('zs2-stop').disabled = false;
    setState('挑战中');
    const tag = why === '手动' ? '手动开始' : (why === '定时' ? '定时触发' : '自动监控触发');
    addLog('=== ' + tag + ' · 按谣言地点顺序开始挑战 ===');
    try { await runZongshi(c, {}); }
    catch (e) { addLog('错误：' + (e && e.message ? e.message : e)); }
    running = false;
    renderDaily();
    $('zs2-run').disabled = false; $('zs2-stop').disabled = true;
    setState('就绪'); addLog('=== 结束 ==='); renderTimer();
  }
  $('zs2-run').onclick = () => startRun('手动');
  $('zs2-stop').onclick = () => { if (client) client.stopped = true; addLog('正在停止…'); };

  /* ---------- 合并进「扩展」菜单 ---------- */
  function addExtItem() {
    const menu = $('jhext-menu'); if (!menu) return false;
    if ($('jhext-zs')) return true;
    const mi = document.createElement('div');
    mi.className = 'mi'; mi.id = 'jhext-zs'; mi.textContent = '宗师脚本';
    mi.onclick = () => {
      menu.className = '';
      const m = $('jhext-mask'); if (m) m.className = '';
      openPanel();
    };
    menu.appendChild(mi);
    return true;
  }
  let extTries = 0;
  const extTimer = setInterval(() => { if (addExtItem() || ++extTries > 60) clearInterval(extTimer); }, 500);
  addExtItem();

  loadRevive(); renderLic();
  renderLog(); renderPlaces(); renderDaily(); renderTimer(); monitorTick();
  setInterval(monitorTick, 1000);
  setInterval(() => { if (panel.classList.contains('open')) { renderPlaces(); renderDaily(); } }, 3000);

  // 统一窗口（v1.65）的 tab 栏需要能开关本面板，故对外暴露最小接口。
  window.__JH_ZS_OPEN__ = openPanel;
  window.__JH_ZS_CLOSE__ = closePanel;
  window.__JH_ZS_OPENED__ = () => panel.classList.contains('open');
})();


})();
