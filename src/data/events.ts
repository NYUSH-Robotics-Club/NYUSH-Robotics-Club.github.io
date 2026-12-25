import type { LocalizedText } from './text';

/**
 * 社团的赛事与活动记录。中英双语。
 *
 * 关键设计：**奖项挂在比赛下面**，不单独成表。
 * 一场比赛可以拿多个奖（RoboMaster 江苏站就拿了三个），
 * 拆成两条数据会让「这场比赛打了什么、拿了什么」对不上。
 * 页面按时间倒序渲染，新的在前。
 */

/** 这条记录属于哪支队伍，或社团层面 */
export type EventTeam = 'vexu' | 'robomaster' | 'club';

/** 赛事记录（打了比赛）还是社团活动（工作坊、讲座、参访） */
export type EventKind = 'competition' | 'club';

/** 一场比赛里拿到的某个奖 */
export interface EventAward {
  /** 名次：二等奖 / Promising Award … */
  prize: LocalizedText;
  /** 赛项：3V3 对抗赛 —— 步兵机器人 … */
  name: LocalizedText;
  /** 补充说明：组别、赛站、参赛规模 … */
  detail?: LocalizedText;
  /** 赛季最好成绩，页面上会用强调色点出来 */
  top?: boolean;
}

export interface SpeakerInfo {
  name: LocalizedText;
  affiliation: LocalizedText;
  linkLabel?: string;
  linkHref?: string;
}

export interface ClubEvent {
  /** 稳定 id，用作 React key */
  id: string;
  team: EventTeam;
  kind: EventKind;
  /** 展示用的时间描述 */
  date: LocalizedText;
  /** 机器可读的起始日期（ISO 8601），同时用于排序 */
  dateISO: string;
  title: LocalizedText;
  /** 这场比赛的奖项；没拿奖就省略 */
  awards?: readonly EventAward[];
  /** 排名或单场比赛结果。与奖项分开呈现。 */
  ranking?: LocalizedText;
  rankingLabel?: LocalizedText;
  match?: LocalizedText;
  /** 可选的缩略图焦点，原图在灯箱中完整显示 */
  focus?: string;
  /** 卡片配图；暂无合适照片时留空 */
  img?: string;
  /**
   * 同一张图的 700px 宽变体。
   * 卡片在桌面端只占几百像素，没有它浏览器会去下 1400px 那张。
   */
  imgSmall?: string;
  imgW?: number;
  imgH?: number;
  imgAlt?: LocalizedText;
  /** 同一活动的其他照片，紧跟主图在灯箱中显示。 */
  extraPhotos?: readonly { src: string; alt: LocalizedText }[];
  body: readonly LocalizedText[];
  speaker?: SpeakerInfo;
  /** 详情链接，与图片按钮分离 */
  to?: string;
}

export const EVENTS = [
  {
    id: 'vex-u-istemn-2026',
    team: 'vexu',
    kind: 'competition',
    date: { en: 'Dec 17–20, 2026', zh: '2026年12月17–20日' },
    dateISO: '2026-12-17',
    title: {
      en: '2026–27 VEX Robotics iSTEMn Signature Event\u00a0–\u00a0VEX\u00a0U',
      zh: '2026–27 赛季 VEX 机器人 iSTEMn 国际签名赛 · 大学组',
    },
    ranking: { en: '8th', zh: '第 8 名' },
    rankingLabel: { en: 'Highest ranking during the event', zh: '赛中最高排名' },
    img: '/images/events/2026-2027/vex-u-istemn.webp',
    imgSmall: '/images/events/2026-2027/vex-u-istemn-700.webp',
    imgW: 1400,
    imgH: 1034,
    imgAlt: {
      en: 'VEX U team members holding the NYUSH1 banner at the iSTEMn Signature Event',
      zh: 'VEX U 队员手持 NYUSH1 横幅在 iSTEMn 国际签名赛现场合影',
    },
    body: [
      {
        en: 'Eight club members took part in our first VEX U event of the season. Two of them volunteered as judges. At the time, our team ranked 46th in the VEX U World Skills Standings.',
        zh: '本赛季首场 VEX U 比赛，我们有 8 名社员到场，其中 2 人担任志愿裁判。当时，我们在 VEX U 世界技能榜上排名第 46。',
      },
    ],
  },
  {
    id: 'robomaster-unnc-2026',
    team: 'robomaster',
    kind: 'club',
    date: { en: 'Nov 26–29, 2026', zh: '2026年11月26–29日' },
    dateISO: '2026-11-26',
    title: { en: 'RoboMaster Exchange at UNNC', zh: '宁波诺丁汉大学 RoboMaster 交流活动' },
    focus: '50% 0%',
    img: '/images/events/2026-2027/unnc.webp',
    imgSmall: '/images/events/2026-2027/unnc-700.webp',
    imgW: 1080,
    imgH: 1350,
    imgAlt: {
      en: 'Group photo and workshop snapshots from the visit to UNNC’s RoboMaster team',
      zh: '宁波诺丁汉大学 RoboMaster 交流活动海报上的合影和工作间照片',
    },
    body: [
      {
        en: 'Over Thanksgiving break, seven of us spent three days on campus at the University of Nottingham Ningbo China (UNNC). We met with about ten members of their RoboMaster team to compare how we build our robots and prepare for matches.',
        zh: '感恩节假期，7 名社员到访宁波诺丁汉大学。在校期间的三天里，我们与该校约 10 名队员交流了机器人搭建方法和 RoboMaster 备赛经验。',
      },
    ],
  },
  {
    id: 'robot-building-workshop-2026',
    team: 'club',
    kind: 'club',
    date: { en: 'Nov 20, 2026', zh: '2026年11月20日' },
    dateISO: '2026-11-20',
    title: { en: 'Build Your Own Robot: Hands-on Robotics', zh: '动手搭建机器人工作坊' },
    focus: '50% 44%',
    img: '/images/events/2026-2027/workshop.webp',
    imgSmall: '/images/events/2026-2027/workshop-700.webp',
    imgW: 1098,
    imgH: 1464,
    imgAlt: {
      en: 'Students assembling a wheeled robot together at a workbench',
      zh: '同学们在工作台前一起组装轮式机器人',
    },
    extraPhotos: [{
      src: '/images/events/2026-2027/workshop-poster.webp',
      alt: {
        en: 'Workshop poster showing students at different stages of the robot build',
        zh: '工作坊海报记录了同学们搭建机器人的不同步骤',
      },
    }],
    body: [
      {
        en: 'About 20 students built robots from start to finish with help from our mechanical team. They worked through a series of individual and group tasks, completing every challenge.',
        zh: '约 20 名同学在机械组成员的指导下，动手体验了搭建机器人的全过程。大家既要独立完成个人任务，也要分工协作，最终完成了全部挑战。',
      },
    ],
  },
  {
    id: 'design-mechanics-2026',
    team: 'club',
    kind: 'club',
    date: { en: 'Nov 19, 2026', zh: '2026年11月19日' },
    dateISO: '2026-11-19',
    title: { en: 'Introduction to Robotics: Design & Mechanics', zh: '机器人入门讲座：设计与机械原理' },
    img: '/images/events/2026-2027/mechanics.webp',
    imgSmall: '/images/events/2026-2027/mechanics-700.webp',
    imgW: 1400,
    imgH: 933,
    imgAlt: {
      en: 'Tim explaining a design change with a projected model of a robot',
      zh: 'Tim 对照投影中的机器人模型讲解如何改进设计',
    },
    extraPhotos: [{
      src: '/images/events/2026-2027/mechanics-poster.webp',
      alt: {
        en: 'Design and Mechanics poster with photos from the talk and a list of topics',
        zh: '设计与机械原理讲座海报，附现场照片和讲座主题',
      },
    }],
    body: [
      {
        en: 'Tim, who leads our mechanical team, walked about 15 students through the basics of mechanical structures, 3D printing and robot design. After the half-hour talk, we kept the conversation going over bubble tea.',
        zh: '机械组负责人 Tim 用半小时为约 15 名同学介绍了常见机械结构、3D 打印基础和机器人设计流程。讲座结束后，大家一边喝奶茶一边继续交流。',
      },
    ],
  },
  {
    id: 'magnolia-house-2026',
    team: 'club',
    kind: 'club',
    date: { en: 'Nov 16, 2026', zh: '2026年11月16日' },
    dateISO: '2026-11-16',
    title: { en: 'Robot Test Drives at Magnolia House', zh: 'Magnolia House 机器人试驾与活动推介' },
    focus: '50% 63%',
    img: '/images/events/2026-2027/magnolia-demo.webp',
    imgSmall: '/images/events/2026-2027/magnolia-demo-700.webp',
    imgW: 1014,
    imgH: 1352,
    imgAlt: {
      en: 'Students watching a robot in front of the club table at Magnolia House',
      zh: '同学们在 Magnolia House 的社团展台前观看机器人演示',
    },
    extraPhotos: [{
      src: '/images/events/2026-2027/magnolia-group.webp',
      alt: {
        en: 'Club members posing with the robot at the Magnolia House table',
        zh: '社员在 Magnolia House 展台前与机器人合影',
      },
    }],
    body: [
      {
        en: 'Around 35 students stopped by our table at Magnolia House over lunch. We introduced our upcoming events and handed over the controls so students could try driving a robot we had just built.',
        zh: '午餐时间，约 35 名同学来到我们在 Magnolia House 的展台。我们介绍了接下来的活动，还把遥控器交给同学们，让大家试驾刚搭好的机器人。',
      },
    ],
  },
  {
    id: 'all-member-meeting-2026',
    team: 'club',
    kind: 'club',
    date: { en: 'Oct 15, 2026', zh: '2026年10月15日' },
    dateISO: '2026-10-15',
    title: { en: 'NYUSH Robotics Club All-Member Meeting', zh: '机器人社全员大会' },
    focus: '50% 31%',
    img: '/images/events/2026-2027/all-member-meeting.webp',
    imgSmall: '/images/events/2026-2027/all-member-meeting-700.webp',
    imgW: 1080,
    imgH: 1350,
    imgAlt: {
      en: 'Members holding the NYU Shanghai Robotics Club flag at the all-member meeting',
      zh: '全员大会上，社员们手持上海纽约大学机器人社社旗合影',
    },
    body: [
      {
        en: 'About 30 members came together for our fall meeting. Our president reviewed safety practices for day-to-day work, then we got to know each other over pizza and bubble tea.',
        zh: '约 30 名社员参加了秋季全员大会。社长讲解了日常活动中的安全注意事项，随后大家一起吃披萨、喝奶茶，认识新伙伴。',
      },
    ],
  },
  {
    id: 'club-fair-2026',
    team: 'club',
    kind: 'club',
    date: { en: 'Sep 10, 2026', zh: '2026年9月10日' },
    dateISO: '2026-09-10',
    title: { en: '2026 Fall Club Fair', zh: '2026 秋季社团招新会' },
    img: '/images/events/2026-2027/club-fair.webp',
    imgSmall: '/images/events/2026-2027/club-fair-700.webp',
    imgW: 1206,
    imgH: 798,
    imgAlt: {
      en: 'Club members with RoboMaster and VEX U robots at the fall fair booth',
      zh: '秋季招新会上，社员与展台上的 RoboMaster 和 VEX U 机器人合影',
    },
    extraPhotos: [{
      src: '/images/events/2026-2027/club-fair-robot.webp',
      alt: {
        en: 'A visitor photographing a robot carrying a purple Club Fair sign',
        zh: '同学正在拍摄挂着紫色招新会标牌的机器人',
      },
    }],
    body: [
      {
        en: 'We brought robots from both RoboMaster and VEX U to the fall Club Fair. Visitors got a close look at the robots as we walked them through the two competitions with posters we made for the fair.',
        zh: '秋季招新会上，我们把 RoboMaster 和 VEX U 两支战队的机器人都带到了展台。来往的同学可以近距离观察机器人，社员们也结合自制海报介绍了两项比赛。',
      },
    ],
  },
  {
    id: 'rmul-2026-jiangsu',
    team: 'robomaster',
    kind: 'competition',
    date: { en: 'Mar 27–29, 2026', zh: '2026年3月27–29日' },
    dateISO: '2026-03-27',
    title: {
      en: 'RoboMaster University League 2026 – Jiangsu Station',
      zh: 'RoboMaster 2026 机甲大师高校联盟赛 · 江苏站',
    },
    focus: '50% 78%',
    img: '/images/robomaster-team.webp',
    imgSmall: '/images/robomaster-team-700.webp',
    imgW: 1400,
    imgH: 1050,
    imgAlt: {
      en: 'United Force with the club banner and their robots at the RoboMaster 2026 Jiangsu Station',
      zh: 'RoboMaster 2026 江苏站，联合力量队员与社团旗帜和三台机器人合影',
    },
    awards: [
      {
        prize: { en: 'Second Prize', zh: '二等奖' },
        name: { en: '3v3 Combat — Infantry Robot', zh: '3V3 对抗赛 —— 步兵机器人' },
        detail: { en: 'Individual robot award, non-A-tier division', zh: '机器人竞技奖，非甲级组' },
        top: true,
      },
      {
        prize: { en: 'Third Prize', zh: '三等奖' },
        name: { en: '3v3 Combat', zh: '3V3 对抗赛' },
        detail: { en: 'Match placement, non-A-tier division', zh: '比赛名次，非甲级组' },
      },
      {
        prize: { en: 'Third Prize', zh: '三等奖' },
        name: { en: 'Infantry Combat', zh: '步兵对抗赛' },
        detail: { en: 'Match placement', zh: '比赛名次' },
      },
    ],
    body: [
      {
        en: 'The 25th National University Robot Competition — RoboMaster 2026 University League (Jiangsu Station) was held at the Jiangyin Gymnasium from March 27 to 29, 2026, bringing together nearly 40 university teams from across the country. Our team, United Force (联合力量), fielded infantry, hero and sentry robots.',
        zh: '第二十五届全国大学生机器人大赛 RoboMaster 2026 机甲大师高校联盟赛（江苏站）于 2026 年 3 月 27 日至 29 日在江阴市体育馆举行，共有来自全国近 40 所高校的队伍参赛。我们的「联合力量」战队带着步兵、英雄和哨兵机器人出战。',
      },
    ],
  },
  {
    id: 'sjtu-vex-u-2026',
    team: 'vexu',
    kind: 'competition',
    date: { en: 'Jan 24–25, 2026', zh: '2026年1月24–25日' },
    dateISO: '2026-01-24',
    title: { en: 'VEX U Competition – SJTU', zh: 'VEX U 上海交大站比赛' },
    match: { en: 'Win against SMP2', zh: '战胜 SMP2' },
    img: '/images/events/2025-2026/sjtu.webp',
    imgSmall: '/images/events/2025-2026/sjtu-700.webp',
    imgW: 1400,
    imgH: 933,
    imgAlt: {
      en: 'NYU Shanghai’s VEX U robot on the field at Shanghai Jiao Tong University',
      zh: '上海交大站的上纽大 VEX U 机器人',
    },
    body: [
      {
        en: 'At Shanghai Jiao Tong University, we faced several teams over two days. Between matches we adjusted our strategy and worked on timing and coordination on the field.',
        zh: '在上海交通大学的两天赛程里，我们与多支队伍交手，在每场比赛后调整战术，磨合操作节奏与场上配合。',
      },
    ],
  },
  {
    id: 'vex-asian-open-xian-2026',
    team: 'vexu',
    kind: 'competition',
    date: { en: 'Jan 1–3, 2026', zh: '2026年1月1–3日' },
    dateISO: '2026-01-01',
    title: {
      en: 'VEX Robotics Asian Open Grand Finals – Xi’an',
      zh: 'VEX 机器人亚洲公开赛总决赛 · 西安',
    },
    ranking: { en: '7th in Asia', zh: '亚洲区第 7' },
    img: '/images/events/2025-2026/vex-asian-open-xian.webp',
    imgSmall: '/images/events/2025-2026/vex-asian-open-xian-700.webp',
    imgW: 1400,
    imgH: 1050,
    imgAlt: {
      en: 'VEX Robotics Asian Open Grand Finals in Xi’an',
      zh: '西安 VEX 机器人亚洲公开赛总决赛现场',
    },
    body: [
      {
        en: 'Nearly 700 teams took part in the 2025–26 finals in Xi’an. After months of refining the hardware, software and strategy, our VEX U team beat CZTU and HITSZ7 in the group stage and faced the US team BAD in the elimination rounds.',
        zh: '2025–26 赛季西安总决赛有近 700 支队伍参赛。经过数月的硬件优化、软件开发和战术打磨，我们在 VEX U 组别的小组赛中先后战胜 CZTU 和 HITSZ7，晋级淘汰赛后对阵美国战队 BAD。',
      },
    ],
  },
  {
    id: 'vex-u-beijing-2025',
    team: 'vexu',
    kind: 'competition',
    date: { en: 'Dec 18–21, 2025', zh: '2025年12月18–21日' },
    dateISO: '2025-12-18',
    title: { en: 'VEX U Competition – Beijing', zh: 'VEX U 北京站比赛' },
    img: '/images/events/2025-2026/vex-u-beijing.webp',
    imgSmall: '/images/events/2025-2026/vex-u-beijing-700.webp',
    imgW: 1400,
    imgH: 997,
    imgAlt: { en: 'VEX U competition in Beijing', zh: 'VEX U 北京站比赛现场' },
    body: [
      {
        en: 'We missed a podium finish in Beijing. The matches exposed weaknesses in our hardware and controls. Testing and tuning both systems after the event made the robot more reliable.',
        zh: '北京站我们没能登上领奖台。比赛暴露了硬件和控制系统的短板，赛后我们逐项测试和调整，改善了机器人的稳定性。',
      },
    ],
  },
  {
    id: 'vex-asia-open-2025',
    team: 'vexu',
    kind: 'competition',
    date: { en: 'Dec 29, 2024 – Jan 1, 2025', zh: '2024年12月29日 – 2025年1月1日' },
    dateISO: '2024-12-29',
    title: { en: 'VEX Asia Open Signature Event', zh: 'VEX 机器人亚洲公开赛国际签名赛' },
    awards: [
      {
        prize: { en: 'Second Prize', zh: '二等奖' },
        name: { en: 'VEX U division', zh: 'VEX U 组别' },
        detail: {
          en: 'Over 500 teams from China, Macao, Hong Kong, the US, Singapore and the UAE',
          zh: '来自中国、澳门、香港、美国、新加坡和阿联酋的 500 余支队伍参赛',
        },
        top: true,
      },
    ],
    img: '/images/2024_VEX_Asia_Open_Signaure_Event/DSC07467.webp',
    imgSmall: '/images/2024_VEX_Asia_Open_Signaure_Event/DSC07467-700.webp',
    imgW: 1400,
    imgH: 933,
    imgAlt: {
      en: 'The club at the VEX Asia Open Signature Event',
      zh: '社团在 VEX 机器人亚洲公开赛国际签名赛现场',
    },
    body: [
      {
        en: 'Both NYU Shanghai teams advanced from the group stage.',
        zh: '上海纽约大学的两支队伍均从小组赛出线。',
      },
    ],
  },
  {
    id: 'sjtu-vex-elite-invitational-2024',
    team: 'vexu',
    kind: 'competition',
    date: { en: 'Dec 22, 2024', zh: '2024年12月22日' },
    dateISO: '2024-12-22',
    title: { en: 'SJTU VEX Elite Invitational Competition', zh: '上海交通大学 VEX 精英邀请赛' },
    awards: [
      {
        prize: { en: 'Promising Award', zh: '潜力奖' },
        name: { en: 'VEX U division', zh: 'VEX U 组别' },
        detail: {
          en: '29 teams from 17 universities including SJTU, XJTU, Tongji and HIT Shenzhen',
          zh: '上海交大、西安交大、同济、哈工大（深圳）等 17 所高校的 29 支队伍参赛',
        },
        top: true,
      },
    ],
    img: '/images/2024-vex-elite-invitational/dsc06769.webp',
    imgSmall: '/images/2024-vex-elite-invitational/dsc06769-700.webp',
    imgW: 1400,
    imgH: 933,
    imgAlt: {
      en: 'The club receiving the Promising Award at SJTU',
      zh: '社团在上海交大领取潜力奖',
    },
    body: [
      {
        en: 'We competed in the university division at Shanghai Jiao Tong University.',
        zh: '社团队员在上海交通大学参加了大学组比赛。',
      },
    ],
  },
  {
    id: 'sjtu-prof-lecture-2025',
    team: 'club',
    kind: 'club',
    date: { en: 'Dec 8, 2025', zh: '2025年12月8日' },
    dateISO: '2025-12-08',
    title: { en: 'SJTU Professor Lecture', zh: '上海交大教授讲座' },
    focus: '50% 32%',
    img: '/images/events/2025-2026/sjtu-prof-lecture.webp',
    imgSmall: '/images/events/2025-2026/sjtu-prof-lecture-700.webp',
    imgW: 1080,
    imgH: 1350,
    imgAlt: {
      en: 'Poster for Professor Chuntao Leng’s robotics seminar at NYU Shanghai',
      zh: '冷春涛教授在上海纽约大学举办的机器人讲座海报',
    },
    body: [
      {
        en: 'On Dec 8, 2025, the Robotics Club hosted an academic seminar featuring Professor Chuntao Leng from Shanghai Jiao Tong University. In his lecture, “Robots, Science and Technology Innovation Practice,” he discussed recent advances in robotics, emerging trends, and the integration of engineering education with innovation practice. Drawing on his experience mentoring championship robotics teams, he shared insights on talent cultivation and engineering training, providing participants with valuable academic and practical perspectives on robotics research and education.',
        zh: '2025 年 12 月 8 日，社团举办了学术讲座，主讲人是上海交通大学冷春涛教授。他以《机器人科技创新实践》为题，介绍了机器人领域的最新进展与趋势，以及工程教育如何与创新实践结合。结合他带队参加机器人竞赛的经验，他分享了人才培养和工程训练方面的做法，给在场同学提供了学术与实践两方面的视角。',
      },
    ],
  },
  {
    id: '3d-printing-workshop-2025',
    team: 'club',
    kind: 'club',
    date: { en: 'Nov 6, 2025', zh: '2025年11月6日' },
    dateISO: '2025-11-06',
    title: { en: '3D Printing Workshop', zh: '3D 打印工作坊' },
    img: '/images/events/2025-2026/3d-printing-workshop.webp',
    imgSmall: '/images/events/2025-2026/3d-printing-workshop-700.webp',
    imgW: 1400,
    imgH: 837,
    imgAlt: {
      en: 'Poster for the club’s 3D printing workshop',
      zh: '社团 3D 打印工作坊海报',
    },
    body: [
      {
        en: 'More than 20 children joined us for a hands-on introduction to 3D printing. After learning how a printer builds a model, they designed their own creations.',
        zh: '20 多名小朋友参加了工作坊。了解 3D 打印机如何制作模型后，他们动手设计了自己的作品。',
      },
    ],
  },
  {
    id: 'usst-friendly-match-2025',
    team: 'club',
    kind: 'club',
    date: { en: 'Oct 15, 2025', zh: '2025年10月15日' },
    dateISO: '2025-10-15',
    title: { en: 'USST Friendly Match', zh: '上海理工大学友谊赛' },
    img: '/images/events/2025-2026/usst-friendly-match.webp',
    imgSmall: '/images/events/2025-2026/usst-friendly-match-700.webp',
    imgW: 1400,
    imgH: 1050,
    imgAlt: {
      en: 'Friendly robotics match with the USST Robotics Club',
      zh: '与上海理工大学机器人社的友谊赛',
    },
    body: [
      {
        en: 'On Oct 15, 2025, our robotics club hosted a friendly robotics competition with the University of Shanghai for Science and Technology (USST) Robotics Club to promote academic exchange and collaboration. The event included team-based competitions and a mini-lecture by the USST club president on programming and algorithm design. Members from both universities exchanged ideas and strengthened connections, laying the foundation for future joint projects and collaborations.',
        zh: '2025 年 10 月 15 日，我们与上海理工大学机器人社联合举办了一场友谊赛，推动两校之间的交流与合作。活动包括分组对抗，以及由上理工社长带来的编程与算法设计小型讲座。两校成员交流了想法，也加深了联系，为今后的联合项目打好了基础。',
      },
    ],
  },
  {
    id: 'embodied-spatial-intelligence-talk',
    team: 'club',
    kind: 'club',
    date: { en: 'Apr 18, 2025', zh: '2025年4月18日' },
    dateISO: '2025-04-18',
    title: {
      en: 'Embodied Spatial Intelligence: Bridging Perception, Reasoning, and Action',
      zh: '具身空间智能：连接感知、推理与行动',
    },
    img: '/images/chen-feng-talk.webp',
    imgSmall: '/images/chen-feng-talk-700.webp',
    imgW: 1131,
    imgH: 681,
    imgAlt: {
      en: 'Prof. Chen Feng presenting on embodied spatial intelligence',
      zh: '陈锋教授讲解具身空间智能',
    },
    body: [
      {
        en: 'This talk introduces how machines learn to see, understand, and interact with the world in ways similar to humans. It explores embodied spatial intelligence, where agents build robust environmental representations to complete navigation and manipulation tasks. Topics included spatial mapping, unknown environment exploration, understanding human intention, and robot learning from human activity videos.',
        zh: '这场讲座介绍机器如何像人一样去看、去理解、去和环境互动。内容围绕具身空间智能展开：智能体如何建立对环境的表征，从而完成导航和操作任务。涉及空间建图、未知环境探索、人类意图理解，以及从人类活动视频中学习机器人操作。',
      },
    ],
    speaker: {
      name: { en: 'Prof. Chen Feng', zh: '陈锋教授' },
      affiliation: {
        en: 'Director of AI4CE Lab, NYU. NSF CAREER Awardee.',
        zh: '纽约大学 AI4CE 实验室主任，NSF CAREER 奖获得者。',
      },
      linkLabel: 'ai4ce.github.io',
      linkHref: 'https://ai4ce.github.io',
    },
  },
  {
    id: 'lenovo-field-trip-2024',
    team: 'club',
    kind: 'club',
    date: { en: 'Nov 15, 2024', zh: '2024年11月15日' },
    dateISO: '2024-11-15',
    title: { en: 'Field Trip: Robotics Club | Lenovo Future Center', zh: '参访：联想未来中心' },
    img: '/images/group-photo.webp',
    imgSmall: '/images/group-photo-700.webp',
    imgW: 1400,
    imgH: 933,
    imgAlt: {
      en: 'Club members on a field trip to the Lenovo Future Center',
      zh: '社团成员参访联想未来中心',
    },
    body: [
      {
        en: 'On November 15, 2024, members of the NYU Shanghai Robotics Club visited the Lenovo Future Center in Shanghai. During the trip, students explored cutting-edge technologies in AI, robotics, and smart manufacturing. The field trip offered valuable industry exposure and sparked meaningful discussions on the future of robotics.',
        zh: '2024 年 11 月 15 日，社团成员参访了位于上海的联想未来中心。同学们近距离了解了人工智能、机器人和智能制造方面的最新技术。这次参访让大家接触到产业一线的做法，也引发了不少关于机器人未来的讨论。',
      },
    ],
  },
  {
    id: 'involvement-fair-2024',
    team: 'club',
    kind: 'club',
    date: { en: 'Sep 12, 2024', zh: '2024年9月12日' },
    dateISO: '2024-09-12',
    title: { en: '2024 Fall Involvement Fair', zh: '2024 秋季社团招新会' },
    img: '/images/involvement-fair/involvement-fair-1.webp',
    imgSmall: '/images/involvement-fair/involvement-fair-1-700.webp',
    imgW: 1400,
    imgH: 933,
    imgAlt: {
      en: 'Robotics Club booth at the 2024 Fall Involvement Fair',
      zh: '2024 秋季招新会上的机器人社摊位',
    },
    body: [
      {
        en: 'On September 12, 2024, the Robotics Club participated in the Fall Involvement Fair held at NYU Shanghai’s Qiantan campus. Club members showcased past projects, upcoming events, and the vision of the club to dozens of interested students and faculty. The fair served as a strong recruiting opportunity, welcoming a new wave of robotics enthusiasts into our community.',
        zh: '2024 年 9 月 12 日，社团参加了在上纽大前滩校区举办的秋季招新会。社员向到场的同学和老师展示了过往项目、接下来的活动安排，以及社团的方向。这次招新为我们带来了一批新的机器人爱好者。',
      },
    ],
    to: '/past-event-involvementfair',
  },
] as const satisfies readonly ClubEvent[];

// 将战队和赛事 ID 绑定，让 tsc 能发现引用错误或误删的记录。
type Entry = (typeof EVENTS)[number];
export type EventId<T extends EventTeam = EventTeam> = Extract<Entry, { team: T }>['id'];

export type PhotoId<T extends EventTeam> = Extract<Entry, { team: T; img: string }>['id'];
export type ResultId<T extends EventTeam> = Extract<Entry, { team: T } & (
  { awards: readonly EventAward[] } | { ranking: LocalizedText } | { match: LocalizedText }
)>['id'];

export function eventById(id: EventId): ClubEvent {
  return EVENTS.find(event => event.id === id)!;
}

export const timeline: ClubEvent[] = [...EVENTS].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
