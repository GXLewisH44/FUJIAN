/* 成都行程的公开信息；不包含订单号、证件号和座位信息。 */
window.CHENGDU_TRIP = {
  version: 1,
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
    ['市区公交1路 · 线路参考', 'https://www.icauto.com.cn/chuxing/bl_138.html']
  ],
  bookings: [
    { id: 'museum', title: '三星堆：12月18日下午门票', detail: '优先查下午入馆时段；每天20:00放票，可提前5天预约。先拿到门票，再确定直通车。成人72元；符合条件的本科及以下学生36元。', url: 'https://www.sxd.cn/Guide' },
    { id: 'sxd-bus', title: '三星堆：往返直通车', detail: '核对12月18日春熙路去程、约17:00返程。参考单程25元；准确站点、运营方和班次以所购产品为准，不混用不同公司的票。', url: 'https://huodong.ctrip.com/ottd-activity/dest/t102695697.html' },
    { id: 'rail', title: '都江堰：犀浦 ⇄ 离堆公园', detail: '查询12月19日约09:20去程、19:30以后较早的返程。这里只是选车时间目标，未核验当天车次及余票。返程与去程一起买。', url: 'https://www.12306.cn/' },
    { id: 'water', title: '都江堰景区门票', detail: '成人80元、符合条件的学生40元，按官方当前票务说明；现场优惠及开放路段出发前复核。', url: 'https://www.djy517.com/online.html?channelCode=mpyd' },
    { id: 'temple', title: '武侯祠：12月20日上午', detail: '官网当前09:00—18:00开放，17:00停售；成人50元。建议留足两小时。', url: 'https://wuhouci.net.cn/' },
    { id: 'cafe', title: '为你钟情：确认营业与楼层', detail: '平台参考：大科甲巷25号4楼、12:00—23:00。老店信息可能变化，出发前通过商家页面确认。', url: 'https://gs.ctrip.com/html5/you/foods/fooddetail/104/5245365.html' },
    { id: 'luggage', title: '酒店：两次行李寄存', detail: '确认18日上午到店寄存、20日退房后寄存。两晚已订共463元；提前入住要问前台，不默认包含。' },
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
    { id: 'd18', date: '2026-12-18', weekday: '周五', short: '三星堆', title: '雨天，走进古蜀。', subtitle: '先放行李，再从春熙路一车直达', city: '广汉', weather: '小雨转阴', temperature: '2—6℃', icon: 'rain', start: '07:55', color: 'bronze', deadline: 1050, deadlineLabel: '17:30前到返程乘车点；末班以当天运营为准', warningStop: 'sxd-return', note: '三星堆放18日：看展以室内为主，把更适合户外的一天留给都江堰。遇小雨仍可正常按计划看展；园区与换乘路段要打伞。', tips: ['必带：身份证、预约证件、折叠伞。', '主馆优先，修复馆有余力再看；讲解按现场官方渠道选择。', '夜间不再安排必去景点，晚饭后回酒店休息。'], stops: [
      { id: 'hotel18', name: '酒店寄存行李＋早餐', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '地铁＋步行', travel: 50, stay: 35, detail: '成都东出站乘2号线往犀浦方向，在天府广场下车。已订18、19日两晚，早到只默认寄存，不默认可入住。', cost: '地铁预算4—6元' },
      { id: 'bus18', name: '春熙路直通车乘车点', place: '春熙路 三星堆旅游直通车1号线', mode: '步行或2号线＋步行', travel: 30, stay: 20, detail: '酒店至春熙路站点预留30分钟，另留20分钟候车。导航只作找方向，最终按所购产品发送的准确站点候车。', cost: '接驳预算2—4元' },
      { id: 'sxd-lunch', name: '直达三星堆＋午饭', place: '三星堆博物馆', city: '广汉', mode: '三星堆旅游直通车', travel: 110, stay: 35, detail: '参考车程约90分钟，额外留20分钟路况余量。这里10:10左右发车只是计划目标，不是已确认班次。不要把交通票当作博物馆门票。', cost: '直通车参考25元' },
      { id: 'sxd', name: '三星堆主馆', place: '三星堆博物馆', city: '广汉', mode: '步行入馆', travel: 5, earliest: '13:00', stay: 210, detail: '以预约票实际允许的时段入馆。预留3.5小时，看青铜大立人、面具、神树；想听讲解可在馆内官方服务台咨询。常规17:00停止检票、18:00闭馆。', cost: '成人72元；符合条件学生36元', important: true },
      { id: 'sxd-return', name: '返回直通车乘车点', place: '三星堆博物馆 公共交通停车场', city: '广汉', mode: '步行＋候车', travel: 15, stay: 20, detail: '主馆约16:30离开，按已买的返程班次提前到站。不同运营方可能使用不同站点，以上车凭证为准；不套用暑期延时末班。', cost: '往返分别核对运营方' },
      { id: 'hotel18-return', name: '回酒店入住、晚饭', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '直通车＋市区接驳', travel: 125, stay: 60, detail: '直通车回春熙路，再步行或乘地铁回酒店。雨夜不加赶场项目，酒店附近吃一人份冒菜、川菜或面食即可。', cost: '直通车参考25元＋市区接驳' }
    ] },
    { id: 'd19', date: '2026-12-19', weekday: '周六', short: '都江堰', title: '沿江走，等一场蓝。', subtitle: '地铁＋城际，白天看水、傍晚逛古城', city: '都江堰', weather: '小雨转多云', temperature: '0—6℃', icon: 'cloud', start: '08:00', color: 'river', deadline: 1170, deadlineLabel: '到站时间需跟随你实际购买的返程车票调整', warningStop: 'rail19-return', note: '19日比18日转好，但“小雨转多云”不等于保证下午无雨。按有短时小雨准备，景区保留4小时以上，南桥夜景可删。', tips: ['羽绒服、围巾、薄手套、防滑鞋；江边久站更冷。', '若雨一直不停：保留宝瓶口、飞沙堰、鱼嘴，减少山上台阶，取消等夜景。', '观光车是景区内可选省脚力项目，与市区直通车不同；预留10—20元，以现场票价、站点为准。'], stops: [
      { id: 'xipu19', name: '犀浦站换乘城际', place: '犀浦站', mode: '地铁2号线往犀浦', travel: 50, stay: 30, detail: '从天府广场坐2号线直达犀浦。地铁票不包含铁路，提前在12306买犀浦至离堆公园；预留30分钟候车、核验。', cost: '地铁预算5—6元' },
      { id: 'rail19', name: '到离堆公园站', place: '离堆公园站', city: '都江堰', mode: '成灌城际', travel: 35, stay: 10, detail: '约09:20发车是选车目标，并非真实班次承诺。优先买离堆公园站，方便步行到古城；若只买到都江堰站，需要额外公交接驳。', cost: '城际参考10元' },
      { id: 'lunch19', name: '仰天窝广场＋早午饭', place: '仰天窝广场', city: '都江堰', mode: '步行', travel: 15, stay: 45, detail: '路过广场可拍照，不进熊猫基地。入景区前吃热饭，准备热水和少量零食，避免在江边饿着等餐。', cost: '餐饮按食量点一人份' },
      { id: 'water19', name: '都江堰水利工程景区', place: '都江堰景区 离堆公园大门', city: '都江堰', mode: '步行；观光车可选', travel: 10, stay: 245, detail: '离堆大门入，重点走伏龙观／宝瓶口、飞沙堰、鱼嘴、安澜索桥；体力允许再加二王庙。原路或按现场开放路线出园，未核实开放的栈道不强行走。', cost: '成人80元；符合条件学生40元', important: true },
      { id: 'town19', name: '灌县古城＋热晚饭', place: '灌县古城', city: '都江堰', mode: '步行', travel: 15, stay: 100, detail: '从景区出来逛古城，找室内店吃饭、喝热饮。把这段当作休息，雨大时可延长室内停留、缩短夜景。', cost: '古城街区不另买景区票' },
      { id: 'bridge19', name: '南桥夜景 · 可删', place: '都江堰南桥', city: '都江堰', mode: '步行', travel: 10, earliest: '18:00', stay: 45, detail: '18:00是计划到达目标，不是已核实的亮灯时间。照明受天气、检修和当天安排影响；未亮灯或太冷就提前走。按返程车票，至少提前45分钟离开南桥。', cost: '开放街区观景，不另买夜游套票', optional: true },
      { id: 'rail19-return', name: '离堆公园站候车返程', place: '离堆公园站', city: '都江堰', mode: '步行＋候车', travel: 20, stay: 30, detail: '计划约19:35发车，实际必须替换成已购车次。优先选择19:30后较早的可售班次；若无合适车次就提前返程、删夜景，不靠临时抢末班。', cost: '返程票提前买' },
      { id: 'xipu19-return', name: '回到犀浦，换地铁', place: '犀浦站', mode: '城际＋换乘', travel: 35, stay: 10, detail: '到犀浦按现场指引换2号线，核对地铁运行时间。不要把其他日期的最后一班车当作当天保证。', cost: '城际参考10元' },
      { id: 'hotel19', name: '回酒店休息', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '地铁2号线＋步行', travel: 50, stay: 0, detail: '天府广场下车。晚到就不再安排加餐打卡，留体力给第二天武侯祠。', cost: '地铁预算5—6元' }
    ] },
    { id: 'd20', date: '2026-12-20', weekday: '周日', short: '武侯祠与市区', title: '红墙、老歌和成都。', subtitle: '上午武侯祠，下午为你钟情，晚上返汉', city: '成都', weather: '晴', temperature: '0—10℃', icon: 'sun', start: '08:20', color: 'red', deadline: 1170, deadlineLabel: '19:30前到天府机场T2；21:50航班', warningStop: 'airport20', note: '晴天留给武侯祠庭院和城市街拍。咖啡馆午后去，返程前留出取行李、去机场的完整缓冲。', tips: ['咖啡馆平台参考12:00开门，实际营业和楼层出发前再确认。', '逛慢了先缩短锦里和太古里，保留武侯祠、咖啡馆、机场缓冲。', '武汉23:50落地后可能跨到21日凌晨，夜间巴士与最后一段回住处单独确认。'], stops: [
      { id: 'checkout20', name: '退房，行李寄存在前台', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '酒店内', travel: 0, stay: 15, detail: '带身份证、充电宝及当天用品轻装出门；确认行李领取凭证和前台位置。', cost: '两晚已订合计463元' },
      { id: 'temple20', name: '武侯祠', place: '成都武侯祠博物馆', mode: '优先公交1路＋步行', travel: 45, earliest: '09:00', stay: 120, detail: '优先从酒店步行到附近盐市口站，乘1路往高朋公交站方向，在武侯祠（锦里）下车；出门用实时地图核对方向、站点和候车时间。市区短途先看直达公交，可减少折返春熙路转地铁的换乘。含步行候车预留45分钟，入馆后留两小时。', cost: '公交预算2元；成人门票50元', important: true },
      { id: 'jinli20', name: '锦里短逛 · 可删', place: '成都锦里古街', mode: '步行', travel: 5, stay: 35, detail: '武侯祠旁顺路看一段，不把午饭和购物排成必须完成的清单。若时间晚了，可将停留改为0。', cost: '街区游览，不另计景区票', optional: true },
      { id: 'lunch20', name: '回春熙路，吃午饭', place: '成都春熙路', mode: '地铁或公交，按实时导航', travel: 40, stay: 45, detail: '一人旅行可选担担面、抄手、钟水饺或一人份川菜，优先就近、不排长队。', cost: '餐饮预算已含在总预算' },
      { id: 'cafe20', name: '为你钟情咖啡馆', place: '为你钟情咖啡馆 大科甲巷25号', mode: '步行', travel: 10, earliest: '12:00', stay: 80, detail: '平台地址：大科甲巷25号4楼，营业参考12:00—23:00。预留听歌、喝咖啡和拍照时间；出发前确认仍在此营业。', cost: '咖啡甜点预算40—70元', important: true },
      { id: 'ifs20', name: 'IFS、太古里 · 弹性停留', place: '成都远洋太古里', mode: '步行', travel: 10, stay: 70, detail: '咖啡馆后顺路逛街拍照；若前面延误，优先压缩这段，不压缩机场时间。', cost: '购物另计', optional: true },
      { id: 'luggage20', name: '回酒店取行李＋早晚饭', place: '你好酒店 成都天府广场地铁站博物馆店', mode: '步行或2号线', travel: 25, stay: 30, detail: '默认计划约16:40到店，留30分钟取行李、吃简餐，17:10左右离店。最迟17:30从酒店出发；若时间紧，饭改为机场吃。', cost: '市区接驳预算2—4元' },
      { id: 'south20', name: '火车南站，换18号线', place: '火车南站地铁站', mode: '地铁1号线', travel: 35, stay: 15, detail: '天府广场乘1号线到火车南站，站内换18号线。等车和换乘预留15分钟；不要为等某班直达车错过合适普线。', cost: '至机场地铁合计预算10—15元' },
      { id: 'airport20', name: '天府机场T2出发层', place: '成都天府国际机场T2航站楼', mode: '18号线＋航站楼步行', travel: 65, stay: 0, detail: '在天府机场1号2号航站楼站下车，按指引到T2。19:30前到出发层是计划硬截止；21:50起飞，航司值机、托运截止以订单和当天通知为准。', cost: 'MU2612，天府T2至武汉T3', important: true }
    ] }
  ]
};
