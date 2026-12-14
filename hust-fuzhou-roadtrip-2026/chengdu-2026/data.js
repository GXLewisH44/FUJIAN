/* 成都行程的公开信息；不包含订单号、证件号和座位信息。 */
window.CHENGDU_TRIP = {
  version: 1,
  revision: 2,
  checked: '2026-12-14',
  hotel: '你好酒店（成都天府广场地铁站博物馆店）',
  sources: [
    ['广汉天气 · 中国天气网', 'https://www.weather.com.cn/weather/101272003.shtml'],
    ['都江堰天气 · 中国天气网', 'https://www.weather.com.cn/weather/101270111.shtml'],
    ['成都天气 · 中国天气网', 'https://www.weather.com.cn/weather/101270101.shtml'],
    ['三星堆预约、开放与交通 · 官网', 'https://www.sxd.cn/Guide'],
    ['三星堆旅游直通车1号线 · 车来了', 'https://cdn.www.chelaile.net.cn/routes/chengdu/sanxingduilvyouzhitongche-1-haoxian'],
    ['春熙路至三星堆直通车 · 携程', 'https://huodong.ctrip.com/ottd-activity/dest/t102695697.html'],
    ['都江堰门票 · 官方旅游门户', 'https://www.djy517.com/online.html?channelCode=mpyd'],
    ['犀浦至离堆公园 · 车票查询', 'https://trains.ctrip.com/TrainBooking/xipu-liduigongyuan/dongche/'],
    ['武侯祠开放与票务 · 官网', 'https://wuhouci.net.cn/'],
    ['为你钟情 · 地址与营业参考', 'https://gs.ctrip.com/html5/you/foods/fooddetail/104/5245365.html'],
    ['天府机场公交专线1号线 · 车来了', 'https://cdn.www.chelaile.net.cn/routes/chengdu/tianfuguojijichanggongjiaozhuanxian-1-haoxian'],
    ['成都轨道交通 · 官网', 'https://www.chengdurail.com/'],
    ['市区公交1路 · 线路参考', 'https://www.icauto.com.cn/chuxing/bl_138.html'],
    ['成都博物馆参观指南 · 官网', 'https://www.cdmuseum.com/zhinan/'],
    ['成都博物馆预约说明 · 官方公告', 'https://www.cdmuseum.com/xinwen/202507/4050.html'],
    ['成都博物馆免费参观说明 · 本地宝', 'https://m.cd.bendibao.com/tour/212763.shtm?src=amap'],
    ['安顺廊桥夜景 · 成都日报', 'https://news.chengdu.cn/2026/0505/69f93d398f007a160c6331e4.shtml'],
    ['武侯祠官方票务预约说明', 'https://whpwm.cdwuhouci.cn/index']
  ],
  bookings: [
    { id: 'museum', badge: '最优先 · 付费门票', title: '三星堆：12月18日下午，约14:00入馆', detail: '现在已在预约窗口内，先查18日下午可售时段。每天20:00放票，可提前5天预约；按实际票面时段入馆。成人72元；符合条件的本科及以下学生36元。门票确认后再配11:30左右去程、17:30左右回程直通车。', url: 'https://www.sxd.cn/Guide' },
    { id: 'cdmuseum', badge: '现在预约 · 常设展免费', title: '成都博物馆：12月18日上午最早可用时段', detail: '通过“成都博物馆”官方微信公众号预约，可提前14天；18日已在窗口内。目标09:10—10:40看常设展，选能覆盖这段的入馆时段。无需买讲解套餐，收费特展不含在本次计划。带预约证件原件；未核验余票。', url: 'https://www.cdmuseum.com/zhinan/' },
    { id: 'water', badge: '建议现在买 · 付费门票', title: '都江堰景区：12月19日上午', detail: '成人80元、符合条件的学生40元；通过“青城山都江堰”“悦游都江堰”官方公众号或授权渠道实名购票。景区内水利工程要票；南桥、灌县古城开放街区不另买门票。', url: 'https://www.djy517.com/online.html?channelCode=mpyd' },
    { id: 'temple', badge: '建议现在买 · 付费门票', title: '武侯祠文物区：12月20日上午', detail: '官方实行14天预售，20日已在窗口内。官网或“成都武侯祠”官方公众号实名购票；成人50元、符合资格半价25元。09:00开馆，建议留两小时；锦里不另买文物区票。', url: 'https://whpwm.cdwuhouci.cn/index' },
    { id: 'sxd-bus', badge: '另买交通票', title: '三星堆：往返直通车', detail: '核对12月18日约11:30春熙路去程、约17:30返程。这里仅为选车目标，非已确认班次。参考单程25元；准确站点、运营方以所购产品为准。交通票不包含博物馆门票。', url: 'https://huodong.ctrip.com/ottd-activity/dest/t102695697.html' },
    { id: 'rail', badge: '另买交通票', title: '都江堰：犀浦 ⇄ 离堆公园', detail: '去程优先约09:20；回程改选17:30—18:00附近可售班次，给成都夜游留时间。本站时刻仍是计划窗口，不是已核验车次。若返程只能更晚，宽窄或江边二选一；去程返程一起买。', url: 'https://www.12306.cn/' },
    { id: 'cafe', title: '为你钟情：确认营业与楼层', detail: '平台参考：大科甲巷25号4楼、12:00—23:00。老店信息可能变化，出发前通过商家页面确认。', url: 'https://gs.ctrip.com/html5/you/foods/fooddetail/104/5245365.html' },
    { id: 'luggage', title: '酒店：行李寄存与晚到入住', detail: '确认18日上午到店寄存、20日退房后寄存。18日夜游后可能约22:00才办入住，先跟前台说明并核对保留房间规则。两晚已订共463元；提前入住不默认包含。' },
    { id: 'night', title: '武汉：23:50落地后的接驳', detail: '出机场可能已跨到21日凌晨。出行前查夜间机场巴士目的地和运营情况，并安排最后一段回住处交通。' }
  ],
  transport: [
    { title: '三星堆往返', label: '默认推荐 · 直通车', lead: '从已订酒店出发，少折返比只看高铁运行时间更有用。', choices: [
      { name: '春熙路旅游直通车1号线', recommended: true, fare: '约27—29元 / 单程', time: '约120—160分钟', changes: '酒店至春熙路后直达景区', detail: '直通车参考25元，另加市区接驳2—4元；车程约90分钟，再计步行、候车。先到酒店放行李后，不必折返成都东。', link: 'https://cdn.www.chelaile.net.cn/routes/chengdu/sanxingduilvyouzhitongche-1-haoxian' },
      { name: '地铁＋动车＋广汉13路', fare: '预算25—35元 / 单程', time: '约130—180分钟', changes: '两次换乘，受动车时刻影响', detail: '酒店到成都东，再到广汉北、换公交。价格和总时长为规划估算；若到成都东后直接转车、行李可妥善处理，可能更快。此方案作直通车不合适时的备选。', link: 'https://www.12306.cn/' }
    ] },
    { title: '都江堰往返', label: '默认推荐 · 地铁＋城际', lead: '犀浦换乘城际到离堆公园，出站即可步行串联古城和南桥。', choices: [
      { name: '2号线＋犀浦至离堆公园城际', recommended: true, fare: '约15—16元 / 单程', time: '约100—130分钟', changes: '犀浦换乘一次，另需购买铁路票', detail: '地铁预算5—6元，城际参考10元；城际约25—35分钟。总时间包含酒店步行、地铁、约30分钟候车及到古城的步行。', link: 'https://trains.ctrip.com/TrainBooking/xipu-liduigongyuan/dongche/' },
      { name: '市区至都江堰景区直通车', fare: '当日询价', time: '规划预留120—180分钟', changes: '按产品站点直达，班次可能少', detail: '本次未核验到12月19日可靠的具体报价和返程班次，不据此承诺更便宜或更快。除非购票页总价、班次都更合适，否则保持地铁＋城际。', link: 'https://www.djy517.com/' }
    ] },
    { title: '天府机场T2', label: '默认推荐 · 地铁', lead: '取行李后从天府广场出发，避免为了机场大巴再绕回春熙路。', choices: [
      { name: '1号线＋火车南站换18号线', recommended: true, fare: '预算10—15元 / 单程', time: '预留100—120分钟', changes: '换乘一次，含步行至T2', detail: '18号线乘坐开往天府机场方向的列车，核对终点和停站；不为等直达车错过可用普线。17:15左右出发，最迟17:30离店，目标19:30前到T2。', link: 'https://www.chengdurail.com/' },
      { name: '春熙路机场专线1号线', fare: '白天参考15元＋市区接驳', time: '预留100—140分钟', changes: '先去春熙路，可能受道路拥堵影响', detail: '若结束游览时已在春熙路且行李在身边，可考虑直达大巴；本行程要先回酒店取行李，因此不作为默认。票价和站点临行复核。', link: 'https://cdn.www.chelaile.net.cn/routes/chengdu/tianfuguojijichanggongjiaozhuanxian-1-haoxian' }
    ] }
  ],
  days: [
    { id: 'd18', date: '2026-12-18', weekday: '周五', short: '成博＋三星堆', title: '两座馆，一晚灯火。', subtitle: '成博精华参观，三星堆主馆，春熙路夜游', city: '广汉', weather: '小雨转阴', temperature: '2—6℃', icon: 'rain', start: '07:55', color: 'bronze', deadline: 1050, deadlineLabel: '17:30前到返程乘车点；按实际班次提前候车', warningStop: 'sxd-return', note: '第一天上午可以插入成都博物馆，但只安排常设展精华约90分钟。需要火车基本准点、成博早场和三星堆下午时段都能预约；不把排队与车次延误当作零。', tips: ['若10:00还没进入成博，或11:30前赶不上直通车，优先保住已约三星堆；成博改到20日09:00—10:30，武侯祠约11:15—13:15，咖啡馆顺延并跳过下午机动段。该备选需重约成博、按地图复核时间。', '成博90分钟只看感兴趣的常设展，不加收费特展和长讲解；三星堆主馆约3小时，不再加修复馆。', '返程直通车直接到春熙路吃饭、逛太古里，再回酒店入住，减少来回跑；雨大或累了可跳过夜游。'], stops: [
      { id: 'hotel18', name: '酒店寄存行李＋快早餐', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '地铁2号线＋步行', travel: 45, stay: 20, detail: '成都东出站乘2号线到天府广场，目标08:40到酒店。先寄存大件、吃简餐；45分钟含出站与接驳，是估算。若列车或前台延误，成博缩短或改期，不硬赶。', cost: '地铁预算4—6元' },
      { id: 'cdmuseum18', name: '成都博物馆 · 常设展精华', place: '成都博物馆 小河街1号', mode: '从酒店步行', travel: 10, earliest: '09:00', stay: 90, detail: '目标09:10—10:40参观。馆在天府广场西侧，距酒店步行预留10分钟；09:00开馆，预约上午最早可用入馆时段。常设展免费，优先看成都历史文化陈列，挑感兴趣部分，不追求全馆看完。', cost: '常设展免费；必须提前实名预约', important: true },
      { id: 'bus18', name: '去春熙路，候直通车', place: '春熙路 三星堆旅游直通车1号线', mode: '步行或2号线＋步行', travel: 30, stay: 20, detail: '成博10:40左右离开，预留30分钟到春熙路乘车点，再留20分钟候车。约11:30发车只是选车目标，须以购票页班次与准确站点为准。', cost: '接驳预算2—4元' },
      { id: 'sxd-lunch', name: '直达三星堆＋简午饭', place: '三星堆博物馆', city: '广汉', mode: '三星堆旅游直通车', travel: 110, stay: 25, detail: '车程参考约90分钟，额外留20分钟路况余量；计划约13:20抵达。午饭从简，早点备水和零食。若所购班次更晚，先重新算能否留足3小时看展。', cost: '直通车参考25元' },
      { id: 'sxd', name: '三星堆主馆', place: '三星堆博物馆', city: '广汉', mode: '步行入馆', travel: 5, earliest: '14:00', stay: 180, detail: '14:00—17:00看主馆是本次计划窗口，按预约票实际允许时段入馆。留约3小时看面具、大立人、神树；不加修复馆。常规17:00停止检票、18:00闭馆；返程车先买好。', cost: '成人72元；符合条件学生36元', important: true },
      { id: 'sxd-return', name: '返回直通车乘车点', place: '三星堆博物馆 公共交通停车场', city: '广汉', mode: '步行＋候车', travel: 15, stay: 15, detail: '主馆约17:00结束，17:15到站，争取17:30左右可售返程班次；不是已核验班次。若只有更早班次，提前离馆；准确站点按运营方凭证。', cost: '往返分别核对运营方' },
      { id: 'spring18-return', name: '回春熙路，吃晚饭', place: '成都春熙路步行街', mode: '返程直通车＋短步行', travel: 110, stay: 45, detail: '直接回春熙路吃饭，省掉先回酒店再出门的折返。目标19:20左右到，具体受返程班次和路况影响。', cost: '直通车参考25元；餐饮另计' },
      { id: 'night18', name: '春熙路步行街、IFS、太古里', place: '成都远洋太古里', mode: '步行串联', travel: 10, stay: 60, detail: '计划20:15—21:15夜逛，三处在同一片区，步行串联。逛街和外观拍照无需门票或预约；商场、屋顶及店铺按各自营业规则。下雨就在商场内多待，或跳过直接回酒店。', cost: '开放街区免费；购物与饮品另计', optional: true },
      { id: 'hotel18-return', name: '回酒店办理入住', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '步行或2号线＋步行', travel: 25, stay: 15, detail: '目标约21:40回到酒店。上午寄存时先说明晚到入住；若想先洗澡，可先回酒店，再根据体力决定是否夜游，需额外计往返时间。', cost: '市区接驳预算2—4元' }
    ] },
    { id: 'd19', date: '2026-12-19', weekday: '周六', short: '都江堰＋成都夜景', title: '白天看水，夜里看城。', subtitle: '提前返城，宽窄巷子接安顺廊桥、九眼桥', city: '都江堰', weather: '小雨转多云', temperature: '0—6℃', icon: 'cloud', start: '08:00', color: 'river', deadline: 1080, deadlineLabel: '优先17:30—18:00附近返程班次；按实际票面时间调整', warningStop: 'rail19-return', note: '都江堰主线仍保留四小时左右，南桥改看白天、不再等蓝眼泪，争取晚饭前后回成都。晚上先逛宽窄，再到锦江边；返城晚则只选一组，不能为凑点赶末班地铁。', tips: ['这天夜景较多，但都可跳过：若20:30后才到宽窄，删江边；若更想安顺与九眼桥，直接跳过宽窄。', '若想保留都江堰蓝眼泪：将南桥最早开始改18:00、停留45分钟，再按实际返程车票重算；回成都只选宽窄或江边一组，累了就回酒店。', '羽绒服、围巾、手套、防滑鞋；若夜间持续下雨或风大，删江边夜游。景区内部观光车可选，预留10—20元，以现场票价为准。'], stops: [
      { id: 'xipu19', name: '犀浦站换乘城际', place: '犀浦站', mode: '地铁2号线往犀浦', travel: 50, stay: 30, detail: '从天府广场坐2号线直达犀浦。地铁票不包含铁路，提前在12306买犀浦至离堆公园；预留30分钟候车、核验。', cost: '地铁预算5—6元' },
      { id: 'rail19', name: '到离堆公园站', place: '离堆公园站', city: '都江堰', mode: '成灌城际', travel: 35, stay: 10, detail: '约09:20发车是选车目标，并非真实班次承诺。优先买离堆公园站，方便步行到古城；若只买到都江堰站，需要额外公交接驳。', cost: '城际参考10元' },
      { id: 'lunch19', name: '仰天窝广场＋早午饭', place: '仰天窝广场', city: '都江堰', mode: '步行', travel: 15, stay: 45, detail: '路过广场可拍照，不进熊猫基地。入景区前吃热饭，准备热水和少量零食，避免在江边饿着等餐。', cost: '餐饮按食量点一人份' },
      { id: 'water19', name: '都江堰水利工程景区', place: '都江堰景区 离堆公园大门', city: '都江堰', mode: '步行；观光车可选', travel: 10, stay: 245, detail: '离堆大门入，重点走伏龙观／宝瓶口、飞沙堰、鱼嘴、安澜索桥；体力允许再加二王庙。原路或按现场开放路线出园，未核实开放的栈道不强行走。', cost: '成人80元；符合条件学生40元', important: true },
      { id: 'town19', name: '灌县古城＋早晚饭', place: '灌县古城', city: '都江堰', mode: '步行', travel: 15, stay: 40, detail: '景区出来后吃热饭、古城短逛；早晚饭约15:35—16:15，晚上宽窄再按需要补小吃。若想慢慢逛古城，可加时，但需要相应删减成都夜游。', cost: '古城街区不另买景区票' },
      { id: 'bridge19', name: '南桥白天短逛 · 可删', place: '都江堰南桥', city: '都江堰', mode: '步行', travel: 10, stay: 20, detail: '约16:25—16:45看南桥与江水，不等亮灯，把晚间留给成都。想看蓝眼泪可在编辑里设最早开始18:00、停留45分，并删减返城夜景；18:00也不是亮灯保证。', cost: '开放街区免费，无需夜游套票', optional: true },
      { id: 'rail19-return', name: '离堆公园站候车返程', place: '离堆公园站', city: '都江堰', mode: '步行＋候车', travel: 20, stay: 30, detail: '模型约17:35发车只是选车目标，优先查17:30—18:00附近可售班次，实际以12306为准。若只能更晚返城，成都夜景就选宽窄或江边一组；不要把这里当成已订车次。', cost: '返程票提前买' },
      { id: 'xipu19-return', name: '回到犀浦，换地铁', place: '犀浦站', mode: '城际＋换乘', travel: 35, stay: 10, detail: '到犀浦按现场指引换2号线，核对地铁运行时间。不要把其他日期的最后一班车当作当天保证。', cost: '城际参考10元' },
      { id: 'wide19', name: '宽窄巷子夜逛 · 可删', place: '成都宽窄巷子', mode: '2号线到通惠门＋步行', travel: 40, stay: 45, detail: '犀浦坐2号线到通惠门，再步行进巷子；目标19:00—19:45闲逛、小吃。街区本身无需预约门票，茶馆、演出单独消费。若返城晚，只选这里或江边一组。', cost: '街区免费；地铁预算5—6元', optional: true },
      { id: 'anshun19', name: '安顺廊桥、合江亭夜景 · 可删', place: '成都安顺廊桥 合江亭', mode: '2号线到东门大桥＋步行', travel: 40, travelByOrigin: { 'xipu19-return': 70 }, stay: 30, detail: '宽窄后从通惠门乘2号线到东门大桥，再步行到江边，目标20:25—20:55看桥与倒影。若跳过宽窄，自动改按犀浦直达预留70分钟；手动改过路程则保留手填值。照明以当天为准；走公共步道，不订游船、不要求进酒吧。', cost: '公共街区夜景免费；地铁预算2—4元', optional: true },
      { id: 'nine19', name: '沿锦江走到九眼桥 · 可删', place: '成都九眼桥', mode: '有江边前站则步行，否则地铁接步行', travel: 15, travelByOrigin: { wide19: 65, 'xipu19-return': 75 }, stay: 25, detail: '从安顺廊桥沿江走向九眼桥，约21:10—21:35拍照散步；两座桥不是同一座。若跳过安顺，则按前一实际停靠点重新预留接驳时间。雨大、步道湿滑或太晚就跳过，直接回酒店。', cost: '公共步道免费，酒吧消费自选', optional: true },
      { id: 'hotel19', name: '回酒店休息', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '公交或2号线返天府广场，按实际地点择优', travel: 35, travelByOrigin: { wide19: 25, 'xipu19-return': 50 }, stay: 0, detail: '目标约22:10到酒店；实时地图核对回程路线和地铁末班。若跳过部分夜景，回店接驳按前一实际停靠点调整。前面延误时21:30左右就开始返店，不临时等最后一班地铁。', cost: '市区接驳预算2—4元' }
    ] },
    { id: 'd20', date: '2026-12-20', weekday: '周日', short: '武侯祠与市区', title: '红墙、老歌和成都。', subtitle: '上午武侯祠，下午为你钟情，晚上返汉', city: '成都', weather: '晴', temperature: '0—10℃', icon: 'sun', start: '08:20', color: 'red', deadline: 1170, deadlineLabel: '19:30前到天府机场T2；21:50航班', warningStop: 'airport20', note: '晴天留给武侯祠庭院和城市街拍。咖啡馆午后去，返程前留出取行李、去机场的完整缓冲。', tips: ['咖啡馆平台参考12:00开门，实际营业和楼层出发前再确认。', '逛慢了先缩短锦里和太古里，保留武侯祠、咖啡馆、机场缓冲。', '武汉23:50落地后可能跨到21日凌晨，夜间巴士与最后一段回住处单独确认。'], stops: [
      { id: 'checkout20', name: '退房，行李寄存在前台', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '酒店内', travel: 0, stay: 15, detail: '带身份证、充电宝及当天用品轻装出门；确认行李领取凭证和前台位置。', cost: '两晚已订合计463元' },
      { id: 'temple20', name: '武侯祠', place: '成都武侯祠博物馆', mode: '优先公交1路＋步行', travel: 45, earliest: '09:00', stay: 120, detail: '优先从酒店步行到附近盐市口站，乘1路往高朋公交站方向，在武侯祠（锦里）下车；出门用实时地图核对方向、站点和候车时间。市区短途先看直达公交，可减少折返春熙路转地铁的换乘。含步行候车预留45分钟，入馆后留两小时。', cost: '公交预算2元；成人门票50元', important: true },
      { id: 'jinli20', name: '锦里短逛 · 可删', place: '成都锦里古街', mode: '步行', travel: 5, stay: 35, detail: '武侯祠旁顺路看一段，不把午饭和购物排成必须完成的清单。若时间晚了，可将停留改为0。', cost: '街区游览，不另计景区票', optional: true },
      { id: 'lunch20', name: '回春熙路，吃午饭', place: '成都春熙路', mode: '地铁或公交，按实时导航', travel: 40, stay: 45, detail: '一人旅行可选担担面、抄手、钟水饺或一人份川菜，优先就近、不排长队。', cost: '餐饮预算已含在总预算' },
      { id: 'cafe20', name: '为你钟情咖啡馆', place: '为你钟情咖啡馆 大科甲巷25号', mode: '步行', travel: 10, earliest: '12:00', stay: 80, detail: '平台地址：大科甲巷25号4楼，营业参考12:00—23:00。预留听歌、喝咖啡和拍照时间；出发前确认仍在此营业。', cost: '咖啡甜点预算40—70元', important: true },
      { id: 'ifs20', name: '市区补逛或休息 · 机动时间', place: '成都远洋太古里', mode: '就近步行', travel: 10, stay: 70, detail: '春熙路与太古里已安排第一晚，今天不必重复打卡。这段用于白天补拍、休息，或给18日未能完成的成博参观挪时间；若补成博，需重排上午武侯祠并先跳过本段，不能简单把两小时全加进下午。', cost: '购物另计；可整段跳过', optional: true },
      { id: 'luggage20', name: '回酒店取行李＋早晚饭', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '步行或2号线', travel: 25, stay: 30, detail: '默认计划约16:40到店，留30分钟取行李、吃简餐，17:10左右离店。最迟17:30从酒店出发；若时间紧，饭改为机场吃。', cost: '市区接驳预算2—4元' },
      { id: 'south20', name: '火车南站，换18号线', place: '火车南站地铁站', mode: '地铁1号线', travel: 35, stay: 15, detail: '天府广场乘1号线到火车南站，站内换18号线。等车和换乘预留15分钟；不要为等某班直达车错过合适普线。', cost: '至机场地铁合计预算10—15元' },
      { id: 'airport20', name: '天府机场T2出发层', place: '成都天府国际机场T2航站楼', mode: '18号线＋航站楼步行', travel: 65, stay: 0, detail: '在天府机场1号2号航站楼站下车，按指引到T2。19:30前到出发层是计划硬截止；21:50起飞，航司值机、托运截止以订单和当天通知为准。', cost: 'MU2612，天府T2至武汉T3', important: true }
    ] }
  ]
};
