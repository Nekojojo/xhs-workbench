/* 2026-12-01 real-time data */

var hotspots = [
  {
    "id": 1,
    "title": "两融保证金下调至80%今日落地，账户实操三问三答",
    "source": "东方财富",
    "heat": 95,
    "tier": "一级",
    "biz": "规则解读",
    "link": "https://finance.eastmoney.com/a/202612013943334056.html",
    "titles": [
      "两融保证金降到80%了，融资账户到底能多用多少钱",
      "今天起融资门槛降了，新手最该搞懂这3件事",
      "两融新规首日，我用大白话讲清保证金80%是啥意思",
      "融资保证金下调，别急着上杠杆，先看懂这几点",
      "两融账户实操变了，这份白话版指南请收好"
    ],
    "tags": [
      "两融",
      "融资融券",
      "保证金",
      "券商",
      "投资科普"
    ],
    "framework": "科普一图流（是什么→怎么用→注意什么）"
  },
  {
    "id": 2,
    "title": "创业板做市商渐行渐近：20家券商加速筹备",
    "source": "东方财富",
    "heat": 90,
    "tier": "一级",
    "biz": "规则解读",
    "link": "https://finance.eastmoney.com/a/202611303943087343.html",
    "titles": [
      "创业板要有做市商了，做市商到底是干什么的",
      "一分钟搞懂做市商：你的买卖单背后多了谁",
      "创业板做市商来了，普通投资者会感受到什么变化",
      "20家券商抢跑做市，做市商制度一文讲透",
      "做市商是不是来割韭菜的，先搞懂这3点"
    ],
    "tags": [
      "创业板",
      "做市商",
      "交易规则",
      "券商",
      "科普"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 3,
    "title": "历时20个月，湘财并购大智慧终止，券商+金融科技重组折戟",
    "source": "东方财富",
    "heat": 86,
    "tier": "一级",
    "biz": "券商业务",
    "link": "https://finance.eastmoney.com/a/202611293942454740.html",
    "titles": [
      "券商并购也会黄，湘财+大智慧这20个月发生了什么",
      "并购终止不罕见，看懂券商重组背后的门道",
      "历时20个月终止，券商并购的门道和坑",
      "湘财并购大智慧折戟，普通人能看懂什么",
      "券商整合潮里，为什么有的成了有的黄了"
    ],
    "tags": [
      "券商并购",
      "湘财证券",
      "重组",
      "证券行业",
      "科普"
    ],
    "framework": "避坑清单式"
  },
  {
    "id": 4,
    "title": "首批T类基金份额正式落地，基金投顾迈入新阶段",
    "source": "东方财富",
    "heat": 84,
    "tier": "一级",
    "biz": "ETF基金",
    "link": "https://finance.eastmoney.com/a/202612013943330176.html",
    "titles": [
      "基金多了一个T类份额，和A类C类到底差在哪",
      "T类份额是什么，买基金前先分清这几类份额",
      "基金份额又多一种，新手选购避坑指南",
      "一文讲透T类份额：投顾费怎么收更划算",
      "买基金总被费用绕晕，这篇份额科普请收藏"
    ],
    "tags": [
      "基金",
      "基金份额",
      "投顾",
      "理财科普",
      "基金费用"
    ],
    "framework": "避坑清单式"
  },
  {
    "id": 5,
    "title": "证监会将推首批场外股债恒定比例指数基金",
    "source": "东方财富",
    "heat": 82,
    "tier": "一级",
    "biz": "ETF基金",
    "link": "https://finance.eastmoney.com/a/202611293942522847.html",
    "titles": [
      "股债恒定比例指数基金要来了，是什么新鲜品种",
      "新基金类型来了：股债各半的指数基金怎么理解",
      "场外也能定投股债均衡，这个新品值得关注",
      "一文看懂股债恒定比例指数基金",
      "保守型投资者看过来，股债平衡基金新选择"
    ],
    "tags": [
      "指数基金",
      "股债均衡",
      "定投",
      "基金",
      "科普"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 6,
    "title": "公募REITs上市产品满百只，蓄力万亿级市场",
    "source": "东方财富",
    "heat": 83,
    "tier": "一级",
    "biz": "数据排行",
    "link": "https://finance.eastmoney.com/a/202611303943324490.html",
    "titles": [
      "REITs上市产品满100只了，普通人能不能买",
      "公募REITs破百，一文看懂这个分红型品种",
      "REITs是啥，用收租的逻辑搞懂它",
      "REITs满百只，新手入场前先看这3点",
      "想靠REITs收分红，先搞懂这几点"
    ],
    "tags": [
      "REITs",
      "公募基金",
      "分红",
      "理财",
      "科普"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 7,
    "title": "个人养老金四周年：开户热缴存冷，堵点在哪",
    "source": "东方财富",
    "heat": 81,
    "tier": "一级",
    "biz": "投教科普",
    "link": "https://finance.eastmoney.com/a/202611263940896611.html",
    "titles": [
      "个人养老金四周年：开户的人多，真正缴存的人少",
      "个人养老金值不值得缴，四周年数据说真话",
      "开户不等于缴存，个人养老金的坑和机会",
      "个人养老金满四年，税优和收益算给你看",
      "个人养老金怎么缴更划算，一篇讲透"
    ],
    "tags": [
      "个人养老金",
      "税优",
      "养老规划",
      "理财",
      "攻略"
    ],
    "framework": "攻略步骤式"
  },
  {
    "id": 8,
    "title": "可转债投资适当性风险提示密集发布，新手如何避雷",
    "source": "东方财富",
    "heat": 80,
    "tier": "一级",
    "biz": "避坑防诈",
    "link": "https://finance.eastmoney.com/a/202611303943024654.html",
    "titles": [
      "可转债不是稳赚的，适当性风险提示看懂了吗",
      "可转债新手最容易踩的3个坑",
      "可转债投资前，先满足这些条件",
      "可转债风险提示密集，小白入场前必看",
      "为什么现在买可转债要先过适当性关"
    ],
    "tags": [
      "可转债",
      "适当性",
      "风险提示",
      "避坑",
      "投资科普"
    ],
    "framework": "避坑清单式"
  },
  {
    "id": 9,
    "title": "A股宽基ETF霸榜亚洲ETF净流入榜",
    "source": "东方财富",
    "heat": 78,
    "tier": "二级",
    "biz": "ETF基金",
    "link": "https://finance.eastmoney.com/a/202611303943232980.html",
    "titles": [
      "A股宽基ETF登顶亚洲净流入榜，资金在买什么",
      "宽基ETF是什么，为什么资金持续涌入",
      "亚洲ETF净流入榜，A股宽基霸榜说明了啥",
      "想跟资金抄作业，先搞懂宽基ETF",
      "宽基ETF成资金主战场，新手怎么选"
    ],
    "tags": [
      "宽基ETF",
      "ETF",
      "资金流向",
      "指数基金",
      "科普"
    ],
    "framework": "数据卡片式"
  },
  {
    "id": 10,
    "title": "头部宽基ETF规模翻倍",
    "source": "东方财富",
    "heat": 77,
    "tier": "二级",
    "biz": "ETF基金",
    "link": "https://finance.eastmoney.com/a/202612013943401162.html",
    "titles": [
      "头部宽基ETF规模翻倍，普通人该怎么参与",
      "宽基ETF规模翻倍背后的3个信号",
      "ETF越买越大，新手定投首选宽基",
      "宽基ETF规模翻倍，这份选择指南请收好",
      "为什么越来越多人把钱放进宽基ETF"
    ],
    "tags": [
      "宽基ETF",
      "定投",
      "指数基金",
      "规模",
      "理财"
    ],
    "framework": "数据卡片式"
  },
  {
    "id": 11,
    "title": "6只ETF 11月累计净流入均超400亿",
    "source": "东方财富",
    "heat": 76,
    "tier": "二级",
    "biz": "数据排行",
    "link": "https://finance.eastmoney.com/a/202612013943585841.html",
    "titles": [
      "11月净流入超400亿的6只ETF，是哪些",
      "资金疯狂涌入这6只ETF，值得跟吗",
      "ETF净流入榜单，看懂资金真实动向",
      "6只ETF单月吸金400亿，这份榜单怎么读",
      "从ETF资金榜看懂市场风向"
    ],
    "tags": [
      "ETF",
      "资金流入",
      "榜单",
      "数据",
      "理财"
    ],
    "framework": "合集榜单式"
  },
  {
    "id": 12,
    "title": "第一创业证券总裁离任，券商高管变动频现",
    "source": "东方财富",
    "heat": 70,
    "tier": "二级",
    "biz": "券商业务",
    "link": "https://finance.eastmoney.com/a/202611303943153377.html",
    "titles": [
      "又一家券商总裁离任，高管变动说明了什么",
      "券商高管变动频现，投资者需要关注吗",
      "第一创业总裁离任，券商人事更迭背后",
      "券商高管换血潮，普通投资者怎么看",
      "从券商高管变动读懂行业冷暖"
    ],
    "tags": [
      "券商",
      "高管变动",
      "第一创业",
      "证券行业",
      "观察"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 13,
    "title": "中邮证券打造邮政特色精品投行",
    "source": "东方财富",
    "heat": 69,
    "tier": "二级",
    "biz": "券商业务",
    "link": "https://finance.eastmoney.com/a/202612013943334985.html",
    "titles": [
      "中邮证券要走特色投行路，券商差异化怎么玩",
      "邮政背景的券商长什么样",
      "券商差异化竞争，特色投行是个啥",
      "中邮证券特色投行，看懂券商新打法",
      "小券商突围记：特色投行是什么路线"
    ],
    "tags": [
      "中邮证券",
      "投行",
      "券商",
      "差异化",
      "行业观察"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 14,
    "title": "东莞证券营业部遭警示",
    "source": "东方财富",
    "heat": 72,
    "tier": "二级",
    "biz": "避坑防诈",
    "link": "https://finance.eastmoney.com/a/202611303942881829.html",
    "titles": [
      "券商营业部也会被警示，投资者注意什么",
      "营业部被警示，普通投资者该警惕哪些事",
      "选券商营业部，这几条红线要看清",
      "券商营业部警示背后，投资者避坑指南",
      "从营业部警示看懂合规红线"
    ],
    "tags": [
      "券商",
      "营业部",
      "合规",
      "避坑",
      "投资者保护"
    ],
    "framework": "避坑清单式"
  },
  {
    "id": 15,
    "title": "百亿基金经理光环失灵，新基金发行失败",
    "source": "东方财富",
    "heat": 74,
    "tier": "二级",
    "biz": "ETF基金",
    "link": "https://finance.eastmoney.com/a/202612013943235264.html",
    "titles": [
      "百亿基金经理也翻车，新基金发行失败说明什么",
      "别迷信基金经理光环，选基金看这几点",
      "去年亚军今年发行失败，选基金的正确姿势",
      "基金经理光环失灵，新手选基金避坑指南",
      "为什么不能只跟明星基金经理"
    ],
    "tags": [
      "基金经理",
      "选基金",
      "避坑",
      "理财",
      "基金"
    ],
    "framework": "避坑清单式"
  },
  {
    "id": 16,
    "title": "高分红REITs近一年分配近130亿",
    "source": "东方财富",
    "heat": 75,
    "tier": "二级",
    "biz": "数据排行",
    "link": "https://finance.eastmoney.com/a/202611303942553024.html",
    "titles": [
      "REITs一年分红130亿，分红型产品怎么选",
      "REITs分红这么稳，适合长期持有吗",
      "想靠REITs吃分红，先看懂分配规则",
      "REITs近一年分红130亿，这份数据怎么读",
      "高分红REITs，普通人能不能上车"
    ],
    "tags": [
      "REITs",
      "分红",
      "稳健理财",
      "资产配置",
      "科普"
    ],
    "framework": "数据卡片式"
  },
  {
    "id": 17,
    "title": "30家基金公司扎堆小红书，KOS矩阵成投教新打法",
    "source": "证券时报",
    "heat": 85,
    "tier": "常青",
    "biz": "券商案例",
    "link": "https://www.stcn.com/article/detail/4359453.html",
    "titles": [
      "30家基金公司涌进小红书，金融机构也做博主了",
      "富小紫、伴读金融，机构小红书账号怎么火",
      "基金公司KOS矩阵，金融机构内容营销新玩法",
      "金融机构开小红书号，这套打法值得学",
      "小红书金融内容爆了，券商能抄什么作业"
    ],
    "tags": [
      "小红书",
      "KOS",
      "基金公司",
      "内容营销",
      "券商案例"
    ],
    "framework": "攻略步骤式"
  },
  {
    "id": 18,
    "title": "国元证券斩获上证金理财两项大奖",
    "source": "国元证券",
    "heat": 80,
    "tier": "常青",
    "biz": "券商案例",
    "link": "https://www.gyzq.com.cn/a/20261130/65434596.html",
    "titles": [
      "国元证券连拿投顾+投教双奖，券商怎么做投资者教育",
      "最佳投顾团队+最佳投教，国元证券的双轮打法",
      "券商投教怎么做出口碑，国元证券给出样本",
      "从金理财奖看券商投教的新方向",
      "券商财富管理转型，国元证券的获奖密码"
    ],
    "tags": [
      "国元证券",
      "投教",
      "投顾",
      "券商案例",
      "财富管理"
    ],
    "framework": "攻略步骤式"
  },
  {
    "id": 19,
    "title": "申万宏源理性投资伴我行：投教做成带得走的能力",
    "source": "中国证券报",
    "heat": 78,
    "tier": "常青",
    "biz": "券商案例",
    "link": "https://www.cs.com.cn/ssgs/07/2026/11/24/detail_2026112410054327.html",
    "titles": [
      "申万宏源把投教做成系列活动，券商投教新样板",
      "理性投资伴我行，券商投教怎么接地气",
      "券商投教活动怎么做才不走过场",
      "申万宏源投教三站，给券商的内容启示",
      "投教也能做出口碑，申万宏源的做法"
    ],
    "tags": [
      "申万宏源",
      "投教",
      "理性投资",
      "券商案例",
      "活动"
    ],
    "framework": "攻略步骤式"
  },
  {
    "id": 20,
    "title": "国投证券打造红色投教品牌，让投教有记忆点",
    "source": "证券日报",
    "heat": 76,
    "tier": "常青",
    "biz": "券商案例",
    "link": "http://www.zqrb.cn/jrjg/quanshang/2026-11-23/A1795421251865.html",
    "titles": [
      "国投证券红色投教品牌，券商投教差异化样本",
      "投教要有记忆点，国投证券怎么做",
      "券商投教品牌化，红色投教的新思路",
      "从国投证券看投教如何做出辨识度",
      "券商投教如何不流于形式，国投给出答案"
    ],
    "tags": [
      "国投证券",
      "投教品牌",
      "券商案例",
      "差异化",
      "红色投教"
    ],
    "framework": "攻略步骤式"
  },
  {
    "id": 21,
    "title": "券商12月金股密集出炉，教你读懂金股名单怎么看",
    "source": "东方财富妙想",
    "heat": 84,
    "tier": "二级",
    "biz": "投教科普",
    "link": "https://www.stcn.com/article/detail/4360405.html",
    "mx": true,
    "titles": [
      "券商12月金股出炉，这份名单到底该怎么读",
      "别把券商金股当荐股，先学会怎么看",
      "券商金股名单是啥，普通人能参考吗",
      "12家券商金股出炉，教你读懂背后的逻辑",
      "看懂券商金股，先避开这3个误区"
    ],
    "tags": [
      "券商金股",
      "研报",
      "方法论",
      "投资科普",
      "避坑"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 22,
    "title": "券业并购提速，地域资源整合成主线",
    "source": "东方财富妙想",
    "heat": 82,
    "tier": "二级",
    "biz": "券商业务",
    "link": "http://dz.jjckb.cn/www/pages/webpage2009/html/2026-11/30/content_120178.htm",
    "mx": true,
    "titles": [
      "券业并购提速，地域整合这条主线怎么理解",
      "券商并购潮背后，地域资源整合是关键词",
      "券商整合提速，普通投资者关注什么",
      "券业并购地图，看懂地域整合逻辑",
      "为什么券商都在忙着并购整合"
    ],
    "tags": [
      "券商并购",
      "行业整合",
      "证券行业",
      "观察",
      "科普"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 23,
    "title": "ETF资金流向：可转债ETF净流入11.84亿，宽基ETF净流出156亿",
    "source": "东方财富妙想",
    "heat": 78,
    "tier": "二级",
    "biz": "数据排行",
    "link": "https://finance.jrj.com.cn/2026/12/01085759329126.shtml",
    "mx": true,
    "titles": [
      "ETF资金流向：一边净流入一边净流出说明了什么",
      "从ETF资金流向看懂市场情绪",
      "可转债ETF吸金，宽基ETF流出，怎么解读",
      "ETF资金流向怎么读，新手必看",
      "资金在ETF里搬家，这份流向图看懂了吗"
    ],
    "tags": [
      "ETF",
      "资金流向",
      "可转债",
      "宽基",
      "数据"
    ],
    "framework": "数据卡片式"
  },
  {
    "id": 24,
    "title": "融资余额重回2.1万亿上方，单日增加86.73亿",
    "source": "东方财富妙想",
    "heat": 77,
    "tier": "二级",
    "biz": "融资融券",
    "link": "https://finance.jrj.com.cn/2026/11/30090059318015.shtml",
    "mx": true,
    "titles": [
      "融资余额回到2.1万亿，这个指标怎么读",
      "融资余额是什么，为什么值得关注",
      "两融资金动向，新手看懂这一个指标就够",
      "融资余额单日增加86亿，情绪回暖了吗",
      "融资融券数据怎么读，一文讲清"
    ],
    "tags": [
      "融资余额",
      "两融",
      "资金面",
      "数据",
      "科普"
    ],
    "framework": "数据卡片式"
  },
  {
    "id": 25,
    "title": "千亿元规模ETF增至6只",
    "source": "东方财富妙想",
    "heat": 76,
    "tier": "常青",
    "biz": "ETF基金",
    "link": "https://jrj.wuhan.gov.cn:443/ztzl_57/xyrd/dcczbsc/202611/t20261109_2876500.shtml",
    "mx": true,
    "titles": [
      "千亿ETF已经有6只了，都长什么样",
      "千亿ETF俱乐部扩容，普通人能买吗",
      "什么是千亿ETF，规模大意味着什么",
      "6只千亿ETF，各自靠什么跑出来",
      "规模千亿的ETF，值不值得长期定投"
    ],
    "tags": [
      "ETF",
      "千亿规模",
      "指数基金",
      "定投",
      "科普"
    ],
    "framework": "合集榜单式"
  },
  {
    "id": 26,
    "title": "宽基ETF规模持续飙升，6只触顶千亿",
    "source": "东方财富妙想",
    "heat": 76,
    "tier": "二级",
    "biz": "ETF基金",
    "link": "https://www.cls.cn/detail/2527075",
    "mx": true,
    "titles": [
      "宽基ETF规模飙升，谁在跑步入场",
      "6只宽基ETF触顶千亿，资金在买什么",
      "宽基ETF为什么越来越受欢迎",
      "宽基ETF规模膨胀，新手该怎么选",
      "宽基ETF成香饽饽，看懂背后的逻辑"
    ],
    "tags": [
      "宽基ETF",
      "规模",
      "资金",
      "指数",
      "科普"
    ],
    "framework": "数据卡片式"
  },
  {
    "id": 27,
    "title": "国投证券完成证券行业最大金额并购项目",
    "source": "东方财富妙想",
    "heat": 75,
    "tier": "二级",
    "biz": "券商业务",
    "link": "https://www.sdic.com.cn/cn/rmtzx/xwzx/jtdt/webinfo/2026/11/1795428876689295.htm",
    "mx": true,
    "titles": [
      "国投证券操刀行业最大并购，券商投行实力怎么排",
      "证券行业最大并购项目，国投证券怎么做成的",
      "从最大并购项目看懂券商投行能力",
      "券商并购服务，国投证券的样本",
      "券商投行的硬实力，从这单并购看出来"
    ],
    "tags": [
      "国投证券",
      "并购",
      "投行",
      "券商",
      "行业观察"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 28,
    "title": "东吴证券115亿收购东海证券过会",
    "source": "东方财富妙想",
    "heat": 78,
    "tier": "二级",
    "biz": "券商业务",
    "link": "http://www.sac.net.cn/hydt/202611/t20261120_82825.html",
    "mx": true,
    "titles": [
      "东吴115亿收购东海过会，券商并购又进一步",
      "东吴+东海战略整合，同省跨市并购样本",
      "券商并购过会，普通投资者关心什么",
      "东吴收购东海，看懂券商整合逻辑",
      "券商整合潮再下一城，东吴东海怎么整合"
    ],
    "tags": [
      "券商并购",
      "东吴证券",
      "东海证券",
      "整合",
      "科普"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 29,
    "title": "中金吸收合并东兴、信达落地",
    "source": "东方财富妙想",
    "heat": 77,
    "tier": "二级",
    "biz": "券商业务",
    "link": "https://k.sina.com.cn/article_5953189932_162d6782c067055crq.html",
    "mx": true,
    "titles": [
      "中金吸收合并东兴信达，券商并购又一单",
      "中金系整合落地，券商格局怎么变",
      "中金合并东兴信达，看懂这三家的整合",
      "券商并购中金样本，规模有多大",
      "中金吸收合并，普通投资者该怎么看"
    ],
    "tags": [
      "中金公司",
      "券商并购",
      "整合",
      "证券行业",
      "科普"
    ],
    "framework": "科普一图流"
  },
  {
    "id": 30,
    "title": "两市ETF两融余额变化，融资融券科普",
    "source": "东方财富妙想",
    "heat": 74,
    "tier": "常青",
    "biz": "融资融券",
    "link": "https://www.stcn.com/article/detail/4331239.html",
    "mx": true,
    "titles": [
      "ETF两融余额是什么，普通投资者要关心吗",
      "两融余额变动，这个数据怎么读",
      "ETF也能融资融券，风险在哪",
      "两融余额科普，新手避坑必读",
      "融资融券数据，看懂了再谈杠杆"
    ],
    "tags": [
      "两融",
      "融资融券",
      "ETF",
      "风险教育",
      "科普"
    ],
    "framework": "科普一图流"
  }
];

var topicPlans = [
  {
    "name": "两融保证金下调，融资账户实操全攻略",
    "stars": 5,
    "viral": 92,
    "hotTitle": "两融保证金降到80%，你的融资额度变了没",
    "eduTopic": "融资融券规则解读",
    "eduCategory": "实操技能",
    "direction": "两融新规落地后，从保证金、可用额度、风险提示三个维度讲清融资账户实操变化",
    "persona": "券商营业部投顾",
    "type": "图文",
    "titles": [
      "两融保证金下调首日，三问三答看懂你的账户",
      "融资门槛降了，但别急着上杠杆",
      "两融新规实操指南，先收藏再看"
    ],
    "imgStyle": "清新卡片+账户示意",
    "copyStyle": "口语化、分点、有数据",
    "framework": "攻略步骤式",
    "compliance": "不荐股、不预测行情，仅做规则科普与风险提示",
    "complianceNote": "强调杠杆风险，提示投资者审慎",
    "time": "12月1日晚间",
    "relatedHotId": 1
  },
  {
    "name": "一分钟搞懂做市商制度",
    "stars": 4,
    "viral": 85,
    "hotTitle": "创业板要有做市商了，做市商是干嘛的",
    "eduTopic": "交易规则科普",
    "eduCategory": "基础知识",
    "direction": "用买卖撮合的小例子讲清做市商、流动性、买卖价差",
    "persona": "券商投教专员",
    "type": "图文",
    "titles": [
      "一分钟搞懂做市商，别再以为它是来割韭菜的",
      "做市商制度白话版，收藏这篇就够",
      "创业板做市商来了，3个变化要知道"
    ],
    "imgStyle": "一图流示意图",
    "copyStyle": "通俗类比、短句",
    "framework": "科普一图流",
    "compliance": "仅科普交易机制，不涉及行情判断",
    "complianceNote": "避免暗示做市商利好利空",
    "time": "12月1日",
    "relatedHotId": 2
  },
  {
    "name": "可转债适当性门槛，新手避坑清单",
    "stars": 5,
    "viral": 90,
    "hotTitle": "可转债不是稳赚的，这3个坑别踩",
    "eduTopic": "适当性与风险教育",
    "eduCategory": "风险教育",
    "direction": "梳理可转债适当性要求、强赎/回售风险、价格波动风险，做避坑清单",
    "persona": "券商投教专员",
    "type": "图文",
    "titles": [
      "可转债新手避坑清单，收藏防踩雷",
      "为什么买可转债要先过适当性关",
      "可转债这3个风险，90%新手不知道"
    ],
    "imgStyle": "红黑警示卡片",
    "copyStyle": "结论先行、逐条列出",
    "framework": "避坑清单式",
    "compliance": "不做收益承诺，如实提示风险",
    "complianceNote": "强调不构成投资建议",
    "time": "12月1日",
    "relatedHotId": 8
  },
  {
    "name": "基金T类份额 vs A类C类，选对不花冤枉钱",
    "stars": 4,
    "viral": 86,
    "hotTitle": "基金T类份额上线，A类C类T类怎么选",
    "eduTopic": "基金费用与份额",
    "eduCategory": "实操技能",
    "direction": "对比A/C/T类份额的费率结构、适用场景，给出选购建议",
    "persona": "基金投顾",
    "type": "图文",
    "titles": [
      "基金份额A/C/T别再傻傻分不清",
      "T类份额是啥，费用算给你看",
      "买基金前先分清份额，少花冤枉钱"
    ],
    "imgStyle": "对比表格卡片",
    "copyStyle": "表格对比、算账",
    "framework": "攻略步骤式",
    "compliance": "仅科普份额与费用，不推荐具体产品",
    "complianceNote": "提示以基金合同为准",
    "time": "12月2日",
    "relatedHotId": 4
  },
  {
    "name": "个人养老金缴存全流程教学",
    "stars": 5,
    "viral": 89,
    "hotTitle": "个人养老金怎么缴最划算，手把手教你",
    "eduTopic": "个人养老金实操",
    "eduCategory": "实操技能",
    "direction": "从开户、缴存、选产品、抵税四步讲全流程，附常见问题",
    "persona": "券商理财经理",
    "type": "图文",
    "titles": [
      "个人养老金缴存手把手教程，四步搞定",
      "个人养老金抵税怎么算，这篇讲透",
      "个人养老金四周年，别再只开户不缴存"
    ],
    "imgStyle": "步骤流程图",
    "copyStyle": "分步骤、有截图感",
    "framework": "教程分步式",
    "compliance": "不承诺收益，客观说明税优政策",
    "complianceNote": "提示以税务部门政策为准",
    "time": "12月2日",
    "relatedHotId": 7
  },
  {
    "name": "公募REITs分红逻辑一张图",
    "stars": 4,
    "viral": 84,
    "hotTitle": "REITs靠什么分红，一张图看懂",
    "eduTopic": "REITs基础知识",
    "eduCategory": "基础知识",
    "direction": "用收租类比讲清REITs的收益来源、分红逻辑与风险",
    "persona": "券商投教专员",
    "type": "图文",
    "titles": [
      "REITs是啥，用收租逻辑一眼看懂",
      "REITs分红从哪来，一张图讲清",
      "公募REITs破百只，先搞懂再上车"
    ],
    "imgStyle": "一张图科普",
    "copyStyle": "类比、图解",
    "framework": "科普一图流",
    "compliance": "不预测分红水平，如实提示价格波动风险",
    "complianceNote": "强调分红不保本",
    "time": "12月3日",
    "relatedHotId": 6
  },
  {
    "name": "宽基ETF千亿俱乐部榜单盘点",
    "stars": 4,
    "viral": 83,
    "hotTitle": "6只千亿ETF大盘点，新手该关注谁",
    "eduTopic": "ETF品类科普",
    "eduCategory": "基础知识",
    "direction": "盘点6只千亿ETF的跟踪指数、规模、特点，做成合集榜单",
    "persona": "券商投顾",
    "type": "图文",
    "titles": [
      "千亿ETF俱乐部大盘点，收藏这一篇",
      "6只千亿ETF各有什么特点",
      "宽基ETF规模榜，新手怎么选"
    ],
    "imgStyle": "榜单卡片",
    "copyStyle": "榜单式、数据化",
    "framework": "合集榜单式",
    "compliance": "仅做品类科普，不荐基",
    "complianceNote": "避免点名推荐具体产品",
    "time": "12月3日",
    "relatedHotId": 25
  },
  {
    "name": "券商小红书KOS账号拆解（抄作业）",
    "stars": 5,
    "viral": 91,
    "hotTitle": "富小紫、伴读金融火了，券商能抄什么作业",
    "eduTopic": "券商内容营销打法",
    "eduCategory": "券商案例",
    "direction": "拆解基金公司小红书KOS账号的人设、选题、结构，提炼券商可复用的打法",
    "persona": "新媒体运营负责人",
    "type": "图文",
    "titles": [
      "30家基金公司涌进小红书，这套打法券商可抄",
      "富小紫17万粉拆解，券商KOS怎么做",
      "金融机构小红书爆款，抄作业指南"
    ],
    "imgStyle": "账号截图+拆解标注",
    "copyStyle": "拆解式、可执行",
    "framework": "攻略步骤式",
    "compliance": "内容须经合规审核，员工账号须备案",
    "complianceNote": "强调持证员工+合规审核底线",
    "time": "12月1日",
    "relatedHotId": 17
  },
  {
    "name": "券商投教活动怎么做出口碑（国元样本）",
    "stars": 4,
    "viral": 82,
    "hotTitle": "国元证券投教双奖，凭什么",
    "eduTopic": "投教品牌建设",
    "eduCategory": "券商案例",
    "direction": "拆解国元证券投顾+投教双奖背后的体系化打法，给分支机构可借鉴的动作清单",
    "persona": "分支机构负责人",
    "type": "图文",
    "titles": [
      "券商投教怎么做出口碑，国元给了样本",
      "投教不走过场，国元证券的3个动作",
      "从金理财奖拆解券商投教打法"
    ],
    "imgStyle": "案例拆解卡片",
    "copyStyle": "拆解+清单",
    "framework": "攻略步骤式",
    "compliance": "引用公开获奖信息，不夸大宣传",
    "complianceNote": "避免暗示业绩或收益",
    "time": "12月2日",
    "relatedHotId": 18
  },
  {
    "name": "融资余额数据怎么读（数据卡片）",
    "stars": 4,
    "viral": 80,
    "hotTitle": "融资余额回到2.1万亿，这个指标怎么读",
    "eduTopic": "两融数据解读",
    "eduCategory": "基础知识",
    "direction": "把融资余额、融资净买入等指标做成数据卡片，教新手读懂资金面情绪",
    "persona": "券商投顾",
    "type": "图文",
    "titles": [
      "融资余额是什么，新手看懂这一个指标就够",
      "两融资金动向，数据卡片一图读懂",
      "融资余额单日增86亿，情绪回暖了吗"
    ],
    "imgStyle": "数据卡片可视化",
    "copyStyle": "数据化、图卡",
    "framework": "数据卡片式",
    "compliance": "仅解读公开数据，不做涨跌预判",
    "complianceNote": "避免把资金面数据解读为买卖信号",
    "time": "12月3日",
    "relatedHotId": 24
  }
];

var viralContent = [
  {
    "title": "🔥A股下周大事件（11.30-12.4）！",
    "platform": "券商案例",
    "author": "江海证券小白鲸",
    "viralScore": 80,
    "likes": 446,
    "collects": 312,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "江海证券小白鲸",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6b0a64f40000000023010725",
    "analysis": "江海证券小白鲸用「科普」切入，点赞446，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 1
  },
  {
    "title": "AI短剧：从漫剧走向长剧与电影",
    "platform": "券商案例",
    "author": "国金证券",
    "viralScore": 76,
    "likes": 130,
    "collects": 91,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "国金证券",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6ad097900000000012038178",
    "analysis": "国金证券用「科普」切入，点赞130，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 2
  },
  {
    "title": "一文读懂“算力金属”（图文）",
    "platform": "券商案例",
    "author": "招商证券财经社牛养成记",
    "viralScore": 76,
    "likes": 169,
    "collects": 118,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "招商证券财经社牛养成记",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6a8d515100000000100291a4",
    "analysis": "招商证券财经社牛养成记用「读懂」切入，点赞169，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 3
  },
  {
    "title": "这样证券开户，一年多省几千！",
    "platform": "券商案例",
    "author": "广发证券",
    "viralScore": 92,
    "likes": 4209,
    "collects": 2946,
    "category": "攻略",
    "bizLine": "券商业务",
    "tags": [
      "广发证券",
      "攻略"
    ],
    "link": "https://www.xiaohongshu.com/explore/66014c58000000000d00d8ec",
    "analysis": "广发证券用「攻略」切入，点赞4209，是券商官方号在攻略类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「新手如何/怎么XX」，正文分步骤卡片讲解，结尾引导关注。",
    "id": 4
  },
  {
    "title": "🔥11月底反攻，盯紧算力国产替代！",
    "platform": "小红书",
    "author": "江海证券小白鲸",
    "viralScore": 76,
    "likes": 133,
    "collects": 93,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "江海证券小白鲸",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6b09747f000000002a00d25c",
    "analysis": "江海证券小白鲸用「科普」切入，点赞133，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 5
  },
  {
    "title": "🔥年末行情重点：2026跨年妖启动！",
    "platform": "小红书",
    "author": "江海证券小白鲸",
    "viralScore": 76,
    "likes": 117,
    "collects": 81,
    "category": "数据卡片",
    "bizLine": "投教",
    "tags": [
      "江海证券小白鲸",
      "数据卡片"
    ],
    "link": "https://www.xiaohongshu.com/explore/6af3017100000000180281b3",
    "analysis": "江海证券小白鲸用「数据卡片」切入，点赞117，是券商官方号在数据卡片类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「XX日历/数据盘点」，图表化呈现，做成可收藏卡片。",
    "id": 6
  },
  {
    "title": "要站在光里，首先要弄懂「光」是什么",
    "platform": "小红书",
    "author": "国金证券",
    "viralScore": 88,
    "likes": 1949,
    "collects": 1364,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "小红书",
      "光模块",
      "诗意钩子",
      "国金证券"
    ],
    "link": "https://www.xiaohongshu.com/explore/69e7539b0000000022025b7c",
    "analysis": "国金证券用「科普」切入，点赞1949，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 7
  },
  {
    "title": "全剧杀青｜长红客栈的故事，即将开启",
    "platform": "小红书",
    "author": "国金证券",
    "viralScore": 88,
    "likes": 1833,
    "collects": 1283,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "国金证券",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6adb0881000000003101f629",
    "analysis": "国金证券用「科普」切入，点赞1833，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 8
  },
  {
    "title": "一分钟搞懂“永续债”",
    "platform": "小红书",
    "author": "招商证券财经社牛养成记",
    "viralScore": 76,
    "likes": 154,
    "collects": 107,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "招商证券财经社牛养成记",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6a4ca355000000000f01daf8",
    "analysis": "招商证券财经社牛养成记用「一分钟」切入，点赞154，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 9
  },
  {
    "title": "什么是“CAPEX（资本性支出）？",
    "platform": "小红书",
    "author": "招商证券财经社牛养成记",
    "viralScore": 92,
    "likes": 3983,
    "collects": 2788,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "招商证券财经社牛养成记",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6a869aaa0000000035017be2",
    "analysis": "招商证券财经社牛养成记用「科普」切入，点赞3983，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 10
  },
  {
    "title": "突然发现要和喜欢炒股的人当朋友",
    "platform": "小红书",
    "author": "东方财富",
    "viralScore": 88,
    "likes": 1678,
    "collects": 1174,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "东方财富",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/699ebe0600000000230394d7",
    "analysis": "东方财富用「科普」切入，点赞1678，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 11
  },
  {
    "title": "炒股人有自己的恨海情天😭",
    "platform": "小红书",
    "author": "东方财富",
    "viralScore": 84,
    "likes": 844,
    "collects": 590,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "东方财富",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6ae85ede000000002d002e43",
    "analysis": "东方财富用「科普」切入，点赞844，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 12
  },
  {
    "title": "被问爆！国泰海通新客开户福利香到哭😭",
    "platform": "小红书",
    "author": "国泰海通超人说",
    "viralScore": 76,
    "likes": 244,
    "collects": 170,
    "category": "攻略",
    "bizLine": "券商业务",
    "tags": [
      "国泰海通超人说",
      "攻略"
    ],
    "link": "https://www.xiaohongshu.com/explore/68aff2e8000000001b031dca",
    "analysis": "国泰海通超人说用「攻略」切入，点赞244，是券商官方号在攻略类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「新手如何/怎么XX」，正文分步骤卡片讲解，结尾引导关注。",
    "id": 13
  },
  {
    "title": "3800守得住？",
    "platform": "小红书",
    "author": "国泰海通超人说",
    "viralScore": 76,
    "likes": 174,
    "collects": 121,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "国泰海通超人说",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/69cf794000000000230069db",
    "analysis": "国泰海通超人说用「科普」切入，点赞174，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 14
  },
  {
    "title": "大宗商品筑底，周期行情要来了？",
    "platform": "小红书",
    "author": "国泰海通超人说",
    "viralScore": 76,
    "likes": 154,
    "collects": 107,
    "category": "数据卡片",
    "bizLine": "投教",
    "tags": [
      "国泰海通超人说",
      "数据卡片"
    ],
    "link": "https://www.xiaohongshu.com/explore/6a8e9cde0000000025013067",
    "analysis": "国泰海通超人说用「数据卡片」切入，点赞154，是券商官方号在数据卡片类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「XX日历/数据盘点」，图表化呈现，做成可收藏卡片。",
    "id": 15
  },
  {
    "title": "🔥江海证券组合家重磅福利",
    "platform": "小红书",
    "author": "江海证券组合家",
    "viralScore": 76,
    "likes": 148,
    "collects": 103,
    "category": "科普",
    "bizLine": "券商业务",
    "tags": [
      "江海证券组合家",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/68a8536f000000001c010bda",
    "analysis": "江海证券组合家用「科普」切入，点赞148，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 16
  },
  {
    "title": "给J人一些P人震撼🫨",
    "platform": "小红书",
    "author": "东方财富",
    "viralScore": 76,
    "likes": 108,
    "collects": 75,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "东方财富",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6b05644b0000000026025344",
    "analysis": "东方财富用「科普」切入，点赞108，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 17
  },
  {
    "title": "股市上车指南📝｜新手如何购买第一支股票🥳",
    "platform": "小红书",
    "author": "东方财富证券",
    "viralScore": 92,
    "likes": 4074,
    "collects": 2851,
    "category": "攻略",
    "bizLine": "投教",
    "tags": [
      "东方财富证券",
      "攻略"
    ],
    "link": "https://www.xiaohongshu.com/explore/6757a768000000000603abf6",
    "analysis": "东方财富证券用「指南」切入，点赞4074，是券商官方号在攻略类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「新手如何/怎么XX」，正文分步骤卡片讲解，结尾引导关注。",
    "id": 18
  },
  {
    "title": "股市小白必看，K线的常见形态❗️",
    "platform": "小红书",
    "author": "同花顺研习社",
    "viralScore": 92,
    "likes": 3179,
    "collects": 2225,
    "category": "攻略",
    "bizLine": "投教",
    "tags": [
      "同花顺研习社",
      "攻略"
    ],
    "link": "https://www.xiaohongshu.com/explore/68ea1cda000000000401063a",
    "analysis": "同花顺研习社用「必看」切入，点赞3179，是券商官方号在攻略类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「新手如何/怎么XX」，正文分步骤卡片讲解，结尾引导关注。",
    "id": 19
  },
  {
    "title": "不算不知道👀一算吓一跳 低佣到底能省多少❓",
    "platform": "小红书",
    "author": "东方财富证券",
    "viralScore": 84,
    "likes": 944,
    "collects": 660,
    "category": "科普",
    "bizLine": "投教",
    "tags": [
      "东方财富证券",
      "科普"
    ],
    "link": "https://www.xiaohongshu.com/explore/6732f872000000001b02bc7a",
    "analysis": "东方财富证券用「科普」切入，点赞944，是券商官方号在科普类内容里的已验证样本，可借鉴其选题与结构。",
    "template": "标题「一分钟搞懂/大白话看懂XX」，正文「是什么→为什么→怎么看」三段式，配一张图。",
    "id": 20
  }
];
