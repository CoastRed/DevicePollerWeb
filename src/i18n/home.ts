import type { Locale, PageKey } from '../config/routes';
import type { FaqItem } from './common';

export type DownloadKey = 'winInstaller' | 'winPortable' | 'linux' | 'macArm' | 'macX64' | 'android';

export interface PlatformAction {
  label: string;
  style: 'primary' | 'ghost';
  download?: DownloadKey;
  page?: PageKey;
}

export interface PlatformPanel {
  id: 'win' | 'mac' | 'linux' | 'tablet' | 'phone' | 'ios';
  tabLabel: string;
  badge: string;
  badgeClass: string;
  title: string;
  text: string;
  items: string[];
  image?: string;
  imageAlt?: string;
  phone?: boolean;
  actions: PlatformAction[];
}

export interface HomeTableRow {
  cells: { text: string; mono?: boolean }[];
}

export interface HomeCopy {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    slogan: string;
    download: string;
    features: string;
    meta: string;
    imageAlt: string;
  };
  pain: {
    heading: string;
    intro: string;
    traditionalTitle: string;
    traditional: string[];
    deviceTitle: string;
    device: string[];
  };
  features: {
    heading: string;
    intro: string;
    cards: {
      badge: string;
      badgeClass: string;
      title: string;
      items: string[];
      caption: string;
      page: PageKey;
      linkLabel: string;
    }[];
    shotAlts: [string, string];
  };
  simulator: {
    heading: string;
    intro: string;
    imageAlt: string;
    caption: string;
    cards: { title: string; text: string }[];
    tableAria: string;
    tableHead: string[];
    tableRows: { cells: { text: string; mono?: boolean }[] }[];
    note: string;
    linkLabel: string;
  };
  monitor: {
    heading: string;
    intro: string;
    imageAlt: string;
    caption: string;
    linkLabel: string;
  };
  platforms: {
    heading: string;
    intro: string;
    aria: string;
    panels: PlatformPanel[];
    notePrefix: string;
    noteLink: string;
    noteSuffix: string;
  };
  types: {
    heading: string;
    intro: string;
    dataAria: string;
    dataHead: string[];
    dataRows: HomeTableRow[];
    functionAria: string;
    functionHead: string[];
    functionRows: HomeTableRow[];
  };
  workflow: {
    heading: string;
    intro: string;
    steps: { title: string; text: string }[];
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  cta: {
    heading: string;
    text: string;
    download: string;
    releases: string;
  };
  uaTemplate: string;
}

const sharedImages = {
  plc: '/screenshots/plc-client.png',
  socket: '/screenshots/socket-session.png',
  serial: '/screenshots/serial-debug.png',
  simulator: '/screenshots/simulator.png',
  monitor: '/screenshots/monitor.png',
  tablet: '/screenshots/tablet.png',
  phone: '/screenshots/phone-connections.png',
};

export const homeCopy: Record<Locale, HomeCopy> = {
  zh: {
    hero: {
      eyebrow: 'DevicePoller v{version} · 跨平台工控联调调试',
      title: '一套工具，搞定 PLC、网络与串口联调',
      lead: '面向工控与嵌入式工程师：Modbus TCP/RTU 主站读写与轮询监视、多 PLC 点位集中监控、内置从站模拟器，加上 TCP/UDP 网络调试与 RS-232/RS-485 串口调试。连接、点位与脚本沉淀在同一个工程数据库里，现场调试不用再在几个工具之间来回切换。',
      slogan: 'Poll your devices, hear them talk.',
      download: '免费下载',
      features: '查看功能',
      meta: 'Windows / Linux / macOS 桌面全功能 · Android 手机与平板可现场调试 · 中英双语界面 · 单个 SQLite 工程数据库',
      imageAlt: 'DevicePoller 桌面端 PLC 客户端管理界面：连接列表、手动读写与轮询监视',
    },
    pain: {
      heading: '现场调试，常常要在多个工具之间来回切换',
      intro: '寄存器值要去主站工具看，串口报文要去串口助手抓，网络联调再换一个 Socket 工具。三份配置、三种保存方式，换台电脑就得重配一遍。',
      traditionalTitle: '传统组合方式',
      traditional: [
        '主站、串口、网络三个工具各管一摊，配置互不相通',
        '工程不可复用，换电脑、换人就要重新建连接和点位',
        '自动回复、定时发送等能力要靠人工值守或另找工具',
        '现场没有真实设备时，上位机联调无处可调',
      ],
      deviceTitle: 'DevicePoller（一套工程）',
      device: [
        'PLC、网络、串口三大模块同属一个工程，统一 SQLite 数据库',
        '连接、监控点位、模拟器与脚本随工程整体迁移',
        '快捷指令、定时发送、规则自动回复共用同一套脚本引擎',
        '内置 PLC 模拟器，没有真实设备也能先把上位机调通',
      ],
    },
    features: {
      heading: '三大能力模块',
      intro: '导航按「PLC → 通信调试（网络调试 / 串口调试）→ 设置」组织：先把设备连上读到值，再深入到原始报文与脚本联调。',
      cards: [
        {
          badge: 'PLC 调试',
          badgeClass: '',
          title: '主站读写、点位监控、从站模拟',
          items: [
            'Modbus TCP / RTU 多连接并行，连接内手动读写与周期轮询监视',
            '功能码 01/02/03/04 读四区，05/15 写线圈、06/16 写保持寄存器',
            '多 PLC 点位集中监控：分组、标签筛选、批量添加点位',
            '一键写入脚本：多步编排、顺序执行、执行前整体校验',
          ],
          caption: '桌面端与 Android 均可用；RTU 主站需串口，仅桌面端',
          page: 'modbus',
          linkLabel: '了解 Modbus 调试',
        },
        {
          badge: '网络调试',
          badgeClass: 'purple',
          title: 'TCP / UDP 收发与规则自动回复',
          items: [
            'TCP Server、TCP Client、UDP 多会话独立运行',
            '文本与 HEX 双模式收发，UTF-8 / GBK / ASCII 编码，毫秒时间戳与流量统计',
            '快捷指令、定时发送、规则自动回复（匹配 + 回复模板）',
            '日志导出、发送文件、实时落盘，脚本可导入导出复用',
          ],
          caption: '桌面端与 Android 均可用；浏览器端无原生网络能力',
          page: 'socket',
          linkLabel: '了解 Socket 调试',
        },
        {
          badge: '串口调试 · 仅桌面端',
          badgeClass: 'amber',
          title: 'RS-232 / RS-485 排障与仿真回复',
          items: [
            '波特率、数据位、校验位、停止位与流控全参数配置，端口友好名枚举（如 CH340）',
            'DTR/RTS 实时控制、Break 信号，CTS/DSR/CD 状态灯',
            '超时分帧、按换行分帧，UTF-8 / GBK / ASCII 编码',
            '自动附加 CRC16-Modbus 等六种校验与结束符；断线自动重连、热插拔感知',
          ],
          caption: 'Windows / Linux / macOS 桌面端；Android / iOS 不提供串口入口',
          page: 'serial',
          linkLabel: '了解串口调试',
        },
      ],
      shotAlts: [
        'DevicePoller 网络调试会话界面：TCP 客户端会话、收发内容区与发送选项',
        'DevicePoller 串口调试界面空态：串口会话列表与新建串口入口',
      ],
    },
    simulator: {
      heading: '没有真实 PLC，也能先把上位机调通',
      intro: '内置 Modbus 从站模拟器（TCP / RTU），多实例并行、单个 PLC 内可配置多个从站。点位按真实设备配置从站号、区、地址、数据类型与字序；长期自动规则让数值按范围或给定集合随机变化，条件触发流程可实现点位间的联动时序。',
      imageAlt: 'DevicePoller PLC 模拟器界面：虚拟 PLC 列表、标签筛选与右侧模拟器配置表单',
      caption: 'PLC 模拟器：虚拟 PLC 列表与新建配置（协议、绑定地址、端口、字序、响应从站上限）',
      cards: [
        {
          title: '与上位机互联',
          text: 'Modbus TCP 先在本机调通连接与轮询（默认 127.0.0.1:502），RTU 再经 USB 转 RS-485 或虚拟串口对（com0com / socat）对接，参数与上位机逐项对齐。',
        },
        {
          title: '数据可脚本驱动',
          text: '随机变化规则模拟传感器波动；条件触发流程按顺序写入并支持延迟，触发瞬间固定捕获源值，适合联动信号与时序验证。',
        },
        {
          title: '多从站错号易排查',
          text: '启动时按「响应从站上限」预注册从站号，误配的从站号会返回全零数据而非断开连接，便于快速定位配置问题。',
        },
      ],
      tableAria: '模拟器点位示意表（演示数据）',
      tableHead: ['点位', '从站', '区', '地址', '数据类型', '当前值（演示数据）'],
      tableRows: [
        { cells: [{ text: '罐区温度' }, { text: '1' }, { text: '保持寄存器' }, { text: '40001', mono: true }, { text: 'Float32', mono: true }, { text: '25.4' }] },
        { cells: [{ text: '泵运行状态' }, { text: '1' }, { text: '线圈' }, { text: '00001', mono: true }, { text: 'Bool', mono: true }, { text: 'true' }] },
        { cells: [{ text: '罐区压力' }, { text: '2' }, { text: '输入寄存器' }, { text: '30010', mono: true }, { text: 'UInt16', mono: true }, { text: '1024' }] },
        { cells: [{ text: '流量累计' }, { text: '2' }, { text: '保持寄存器' }, { text: '40020', mono: true }, { text: 'UInt32', mono: true }, { text: '88213' }] },
      ],
      note: '上表为演示数据，仅示意点位结构；实际以应用内 PLC 模拟器页配置为准。请勿将模拟器监听地址暴露到生产网络。',
      linkLabel: '查看 PLC 模拟器',
    },
    monitor: {
      heading: '跨 PLC 的点位，汇到一页盯住',
      intro: 'PLC 点位监控把不同连接的关键点位集中到一个视图：按标签筛选、按名称搜索，全部开始 / 全部停止一键切换；配合一键写入脚本，批量改值也能按顺序执行并整体校验。',
      imageAlt: 'DevicePoller PLC 点位监控界面：新增监控点位表单与分组列表',
      caption: 'PLC 点位监控：选择连接后添加监控点位（从站号、功能码、地址、数量、数据类型、标签）',
      linkLabel: '查看 Modbus 点位监控能力',
    },
    platforms: {
      heading: '桌面三平台全功能，手机平板随手可用',
      intro: '五端共用一套界面与业务逻辑，按设备档位呈现：桌面与平板用多栏布局，手机用列表到详情的栈式结构。平台差异只在能力入口：串口与 RTU 主站仅桌面端，Android 提供 TCP 连接、网络调试与点位编辑。',
      aria: '选择平台',
      panels: [
        {
          id: 'win', tabLabel: 'Windows', badge: 'Windows x64 · 桌面端', badgeClass: 'green', title: '安装或绿色运行',
          text: 'Setup.exe 按用户安装、无需管理员权限，并创建桌面与开始菜单快捷方式；也提供解压即用的绿色包。',
          items: ['桌面全功能：PLC 主站（TCP / RTU）、点位监控、模拟器、网络调试、串口调试', 'Modbus 多连接并行，连接内手动读写与周期轮询监视', '支持应用内自动更新，设置页可手动检查'],
          image: sharedImages.plc, imageAlt: 'DevicePoller Windows 桌面端 PLC 客户端界面',
          actions: [{ label: '下载安装包', style: 'primary', download: 'winInstaller' }, { label: '下载绿色版', style: 'ghost', download: 'winPortable' }],
        },
        {
          id: 'mac', tabLabel: 'macOS', badge: 'macOS · arm64 / x64', badgeClass: 'green', title: '安装包与便携版',
          text: 'Apple Silicon（arm64）与 Intel（x64）分别提供安装包。当前未签名、未公证，首次打开需在系统设置中允许。',
          items: ['桌面全功能，与 Windows / Linux 为同一套界面与能力', '串口调试取 /dev/cu.* 设备，打不开设备时先核对驱动与权限', '支持应用内自动更新'],
          image: sharedImages.plc, imageAlt: 'DevicePoller macOS 桌面端 PLC 客户端界面',
          actions: [{ label: '下载 arm64 安装包', style: 'primary', download: 'macArm' }, { label: '下载 x64 安装包', style: 'ghost', download: 'macX64' }],
        },
        {
          id: 'linux', tabLabel: 'Linux', badge: 'Linux x64', badgeClass: 'green', title: 'AppImage 直接运行',
          text: '下载 AppImage 后赋予执行权限即可运行：chmod +x DevicePoller-linux-x64.AppImage。自包含发布，无需预装 .NET 运行时。',
          items: ['桌面全功能，与 Windows / macOS 为同一套界面与能力', '串口枚举 /dev/ttyUSB*、/dev/ttyACM* 等设备；权限不足时需把账号加入 dialout / uucp 组', '支持应用内自动更新'],
          image: sharedImages.plc, imageAlt: 'DevicePoller Linux 桌面端 PLC 客户端界面',
          actions: [{ label: '下载 AppImage', style: 'primary', download: 'linux' }],
        },
        {
          id: 'tablet', tabLabel: 'Android 平板', badge: 'Android 平板 · ≥600 dp', badgeClass: '', title: '与桌面一致的布局',
          text: '平板档复用桌面布局，横屏不浪费宽度，触控目标放大，柜边可直接新建、编辑与调试。',
          items: ['PLC 客户端、点位监控、模拟器、网络调试（含编辑）', '仅提供 TCP 连接与网络调试，无串口入口', '无应用内自动更新，升级时下载新版 APK 覆盖安装'],
          image: sharedImages.tablet, imageAlt: 'Android 平板端 DevicePoller 桌面布局界面',
          actions: [{ label: '下载通用 APK', style: 'primary', download: 'android' }],
        },
        {
          id: 'phone', tabLabel: 'Android 手机', badge: 'Android 手机 · <600 dp', badgeClass: '', title: '列表到详情，随手操作',
          text: '手机用顶栏 + 底部 Tab，按「列表 → 详情」组织，编辑能力保留。',
          items: ['可新建 / 编辑 / 删除连接、会话、监控点位与快捷指令', '连接详情可读写与轮询，卡片菜单直接操作', '仅提供 TCP 连接与网络调试，无串口入口；升级请覆盖安装新版 APK'],
          image: sharedImages.phone, imageAlt: 'Android 手机端 PLC 客户端管理连接列表', phone: true,
          actions: [{ label: '下载通用 APK', style: 'primary', download: 'android' }],
        },
        {
          id: 'ios', tabLabel: 'iOS', badge: 'iOS', badgeClass: 'amber', title: '暂不支持',
          text: 'iOS 版暂未提供安装包。需要移动端时可使用 Android 版。', items: [], actions: [{ label: '查看全部下载', style: 'ghost', page: 'download' }],
        },
      ],
      notePrefix: '桌面端自动更新只覆盖桌面安装；Android 升级请下载新版 APK 覆盖安装（签名一致，可保留工程数据）。浏览器端另有 WASM 站点包，通信调试分组隐藏，见',
      noteLink: '下载页',
      noteSuffix: '。',
    },
    types: {
      heading: '类型与字序，按真实设备对齐',
      intro: '读写、监控点位与模拟器点位使用同一套类型化模型，解决多寄存器组合与字节序联调中最易出错的部分。',
      dataAria: '支持的数据类型表', dataHead: ['数据类型', '占用寄存器', '说明'],
      dataRows: [
        { cells: [{ text: 'Bool', mono: true }, { text: '1（位区）' }, { text: '线圈 / 离散输入' }] },
        { cells: [{ text: 'Int16 / UInt16', mono: true }, { text: '1' }, { text: '16 位整数' }] },
        { cells: [{ text: 'Int32 / UInt32 / Float32', mono: true }, { text: '2' }, { text: '32 位整数与单精度浮点' }] },
        { cells: [{ text: 'Int64 / UInt64 / Float64', mono: true }, { text: '4' }, { text: '64 位整数与双精度浮点' }] },
      ],
      functionAria: '支持的功能码与字序表', functionHead: ['功能码 / 配置', '操作'],
      functionRows: [
        { cells: [{ text: '01 / 02 / 03 / 04', mono: true }, { text: '读线圈 / 离散输入 / 保持寄存器 / 输入寄存器' }] },
        { cells: [{ text: '05 / 15', mono: true }, { text: '写线圈（单 / 多）' }] },
        { cells: [{ text: '06 / 16', mono: true }, { text: '写保持寄存器（单 / 多）' }] },
        { cells: [{ text: '字序' }, { text: 'ABCD / BADC / CDAB / DCBA', mono: true }] },
        { cells: [{ text: '校验（网络 / 串口）' }, { text: 'CRC16-Modbus / CRC16-CCITT / CRC16-X25 / Sum8 / XorBcc / LRC', mono: true }] },
      ],
    },
    workflow: {
      heading: '四步完成一次联调', intro: '从建连接到验证上位机显示，全程在一个工程内完成，不额外引入转换工具。',
      steps: [
        { title: '建连接', text: '新建 Modbus TCP/RTU 连接，或网络、串口会话，参数创建即锁定，状态一目了然。' },
        { title: '读写与轮询', text: '连接内按功能码手动读写，并以可配周期轮询监视，结果表格实时刷新。' },
        { title: '点位集中监控', text: '把跨 PLC 的关键点位汇到监控页，按标签筛选，随时跑一键写入脚本。' },
        { title: '模拟器联调', text: '启动从站模拟器与点位脚本，在无真实设备时验证上位机逻辑与报警。' },
      ],
    },
    faq: {
      heading: '常见问题',
      items: [
        { q: 'DevicePoller 免费吗？源码开放吗？', paragraphs: ['免费使用，全部功能可用，无需账号。源码已随主仓库在 GitHub 公开（含桌面、移动与浏览器端工程，可浏览和下载）；安装包统一托管在该仓库的 Releases，应用内自动更新与官网下载为同一来源。'] },
        { q: '它和 Modbus Poll 是什么关系？能替代吗？', paragraphs: ['DevicePoller 的主站读写与轮询监视覆盖日常 Modbus 联调核心操作，并额外提供点位监控、从站模拟器、网络与串口调试及脚本自动回复。若只是偶尔读几个寄存器，两者都可胜任；若常同时处理 PLC、串口与网络设备，一套工程会更省事。'] },
        { q: '支持哪些操作系统？移动端能用吗？', paragraphs: ['桌面端支持 Windows、Linux、macOS，三端功能相同（串口仅限桌面端）。Android 手机与平板已适配，可新建和编辑连接、会话、点位与快捷指令，但仅提供 TCP 方式、无串口入口。iOS 当前版本未提供安装包。'] },
        { q: 'Android 怎么安装？会自动更新吗？', paragraphs: ['从下载页获取通用 APK（arm64 + arm）直接侧载安装即可。Android 端不提供应用内自动更新，升级时下载新版本 APK 覆盖安装；由于签名一致，可保留原有工程数据。'] },
        { q: 'macOS 下载后打不开怎么办？', paragraphs: ['当前 macOS 包未进行签名与公证，下载后首次安装会被系统拦截。请打开「终端」，执行下面命令移除隔离标记，然后重新双击安装：', '如果文件不在「下载」文件夹，或下载的是 Intel 版，请将路径与文件名替换为实际的包名。也可以在「系统设置 → 隐私与安全性」中允许打开。'], code: 'xattr -d com.apple.quarantine ~/Downloads/DevicePoller-osx-arm64-Setup.pkg' },
        { q: '工程配置保存在哪里？', paragraphs: ['工程统一保存在单个 SQLite 数据库中（Windows 为 %AppData%\\DevicePoller\\DevicePoller.db，Linux/macOS 为 ~/.config/DevicePoller/，Android 为应用沙箱目录）。应用更新只替换程序目录，不影响工程数据。'] },
        { q: '没有 PLC 硬件，能先做联调吗？', paragraphs: ['可以。用内置 PLC 模拟器启动 Modbus TCP（默认 127.0.0.1:502）或 RTU 实例，按上位机期望配置点位、数据类型与字序，手工改值或用点位脚本自动变化即可验证上位机显示与写入逻辑。请勿把模拟器监听地址暴露到生产网络。'] },
      ],
    },
    cta: {
      heading: '免费下载 DevicePoller v{version}',
      text: 'Windows、Linux、macOS 桌面与 Android 均可获取；桌面端安装后可在设置页开启启动时自动检查更新。',
      download: '前往下载页', releases: '查看更新记录',
    },
    uaTemplate: '免费下载 {platform} 版',
  },
  en: {
    hero: {
      eyebrow: 'DevicePoller v{version} · cross-platform industrial commissioning',
      title: 'One toolkit for PLC, serial and network debugging',
      lead: 'Built for automation and embedded engineers: Modbus TCP/RTU client read/write and polling, centralized PLC point monitoring, a built-in slave simulator, plus TCP/UDP network debugging and RS-232/RS-485 serial diagnostics. Connections, points and scripts stay in one project database, so field work does not require jumping between separate tools.',
      slogan: 'Poll your devices, hear them talk.',
      download: 'Free Download',
      features: 'Explore Features',
      meta: 'Full-featured Windows / Linux / macOS desktop apps · Android phones and tablets · Chinese and English UI · one SQLite project database',
      imageAlt: 'DevicePoller desktop PLC client showing the connection list, manual read/write controls and polling monitor',
    },
    pain: {
      heading: 'Field commissioning often means switching between several tools',
      intro: 'Register values live in a master tool, serial traffic goes to a serial assistant, and network testing needs yet another socket tool. Three configurations and three storage models have to be recreated whenever you change machines.',
      traditionalTitle: 'Separate tools',
      traditional: [
        'Master, serial and network tools each keep their own configuration',
        'Projects cannot be reused, so connections and points are rebuilt for another PC or engineer',
        'Automatic replies and timed sends require manual supervision or another utility',
        'Without physical hardware on site, host-side integration has nowhere to run',
      ],
      deviceTitle: 'DevicePoller (one project)',
      device: [
        'PLC, network and serial modules share one project and one SQLite database',
        'Connections, monitor points, simulators and scripts move with the project',
        'Quick commands, timed sends and rule replies use the same script engine',
        'The built-in PLC simulator lets you validate the host before real hardware arrives',
      ],
    },
    features: {
      heading: 'Three core capability areas',
      intro: 'The navigation follows PLC → communication debugging (network / serial) → settings: connect and read values first, then work with traffic and reusable scripts.',
      cards: [
        {
          badge: 'PLC debugging', badgeClass: '', title: 'Master I/O, point monitoring and slave simulation',
          items: ['Modbus TCP / RTU connections in parallel with manual I/O and cyclic polling', 'Read coils, inputs and registers with 01/02/03/04; write with 05/15/06/16', 'Centralized multi-PLC point monitoring with groups, tags and bulk point creation', 'One-click write scripts with ordered steps and validation before execution'],
          caption: 'Available on desktop and Android; the RTU master requires a serial port and is desktop-only', page: 'modbus', linkLabel: 'Explore Modbus debugging',
        },
        {
          badge: 'Network debugging', badgeClass: 'purple', title: 'TCP / UDP traffic and rule-based auto replies',
          items: ['Independent TCP Server, TCP Client and UDP sessions', 'Text and HEX modes, UTF-8 / GBK / ASCII encoding, millisecond timestamps and traffic statistics', 'Quick commands, timed sends and rule-based automatic replies with templates', 'Log export, file sending, live disk logging and reusable JSON scripts'],
          caption: 'Available on desktop and Android; the browser build has no native network access', page: 'socket', linkLabel: 'Explore socket debugging',
        },
        {
          badge: 'Serial debugging · desktop only', badgeClass: 'amber', title: 'RS-232 / RS-485 diagnostics and simulated replies',
          items: ['Full baud, data, parity, stop and flow-control settings with friendly port names such as CH340', 'Live DTR/RTS control, Break signal and CTS/DSR/CD status indicators', 'Timeout and newline framing with UTF-8 / GBK / ASCII encoding', 'CRC16-Modbus and five other checksum options, terminators, auto reconnect and USB hot-plug detection'],
          caption: 'Windows / Linux / macOS desktop only; Android and iOS do not expose serial ports', page: 'serial', linkLabel: 'Explore serial debugging',
        },
      ],
      shotAlts: [
        'DevicePoller network debugging session with a TCP client connection, send/receive areas and send options',
        'DevicePoller serial debugging screen with the session list and new serial session action',
      ],
    },
    simulator: {
      heading: 'Bring up the host before a real PLC is available',
      intro: 'The built-in Modbus slave simulator supports TCP and RTU, multiple parallel instances and multiple slave units inside one virtual PLC. Configure each point with a real-device slave address, area, address, data type and word order. Random-value rules and conditional scripts reproduce changing values and linked timing sequences.',
      imageAlt: 'DevicePoller PLC simulator showing virtual PLCs, tag filtering and the simulator configuration form',
      caption: 'PLC simulator: virtual PLC list and new instance settings (protocol, bind address, port, word order and slave limit)',
      cards: [
        { title: 'Connect to a host', text: 'Validate Modbus TCP locally first (default 127.0.0.1:502). For RTU, connect through a USB-to-RS-485 adapter or virtual serial pair such as com0com / socat and match the host parameters.' },
        { title: 'Drive values with scripts', text: 'Random-range or value-set rules simulate sensor changes. Conditional scripts run ordered writes with optional delays and capture the source value at trigger time for sequence testing.' },
        { title: 'Diagnose slave mismatches', text: 'Slave IDs are pre-registered up to the configured response limit, so a misconfigured slave ID returns zero data instead of dropping the connection and is easier to locate.' },
      ],
      tableAria: 'Example simulator points (demonstration data)',
      tableHead: ['Point', 'Slave', 'Area', 'Address', 'Data type', 'Example value'],
      tableRows: [
        { cells: [{ text: 'Tank temperature' }, { text: '1' }, { text: 'Holding register' }, { text: '40001', mono: true }, { text: 'Float32', mono: true }, { text: '25.4' }] },
        { cells: [{ text: 'Pump running' }, { text: '1' }, { text: 'Coil' }, { text: '00001', mono: true }, { text: 'Bool', mono: true }, { text: 'true' }] },
        { cells: [{ text: 'Tank pressure' }, { text: '2' }, { text: 'Input register' }, { text: '30010', mono: true }, { text: 'UInt16', mono: true }, { text: '1024' }] },
        { cells: [{ text: 'Total flow' }, { text: '2' }, { text: 'Holding register' }, { text: '40020', mono: true }, { text: 'UInt32', mono: true }, { text: '88213' }] },
      ],
      note: 'The table contains demonstration data and only illustrates the point structure. Actual settings come from the PLC simulator page. Do not expose simulator listeners to a production network.',
      linkLabel: 'Explore the PLC simulator',
    },
    monitor: {
      heading: 'Watch points from multiple PLCs on one page',
      intro: 'PLC point monitoring collects critical points from different connections into one view. Filter by tag, search by name, start or stop all groups together, and run ordered one-click write scripts with validation.',
      imageAlt: 'DevicePoller PLC point monitor showing the add-point form and grouped point list',
      caption: 'PLC point monitoring: choose a connection and add points by slave ID, function code, address, quantity, data type and tag',
      linkLabel: 'Explore Modbus point monitoring',
    },
    platforms: {
      heading: 'Full-featured desktop apps and practical mobile access',
      intro: 'All five builds share the interface and business logic while adapting to the device: multi-column desktop and tablet layouts, and a list-to-detail stack on phones. Capability differences are explicit: serial and RTU master modes are desktop-only, while Android supports TCP connections, network debugging and point editing.',
      aria: 'Choose a platform',
      panels: [
        {
          id: 'win', tabLabel: 'Windows', badge: 'Windows x64 · Desktop', badgeClass: 'green', title: 'Installer or portable build',
          text: 'The per-user Setup.exe needs no administrator rights and creates desktop and Start menu shortcuts. A portable archive is also available.',
          items: ['Full desktop feature set: PLC master (TCP / RTU), point monitoring, simulator, network debugging and serial debugging', 'Parallel Modbus connections with manual I/O and cyclic polling', 'Built-in automatic updates with a manual check in settings'],
          image: sharedImages.plc, imageAlt: 'DevicePoller Windows desktop PLC client',
          actions: [{ label: 'Download installer', style: 'primary', download: 'winInstaller' }, { label: 'Download portable', style: 'ghost', download: 'winPortable' }],
        },
        {
          id: 'mac', tabLabel: 'macOS', badge: 'macOS · arm64 / x64', badgeClass: 'green', title: 'Installer builds',
          text: 'Separate installers cover Apple Silicon (arm64) and Intel (x64). Packages are currently unsigned and notarization pending, so allow them in System Settings on first launch.',
          items: ['Full desktop capability with the same interface as Windows and Linux', 'Serial debugging enumerates /dev/cu.* devices; verify drivers and permissions if a port will not open', 'Built-in automatic updates'],
          image: sharedImages.plc, imageAlt: 'DevicePoller macOS desktop PLC client',
          actions: [{ label: 'Download arm64 installer', style: 'primary', download: 'macArm' }, { label: 'Download x64 installer', style: 'ghost', download: 'macX64' }],
        },
        {
          id: 'linux', tabLabel: 'Linux', badge: 'Linux x64', badgeClass: 'green', title: 'Run the AppImage directly',
          text: 'Make the AppImage executable and run it: chmod +x DevicePoller-linux-x64.AppImage. The build is self-contained and needs no preinstalled .NET runtime.',
          items: ['Full desktop capability with the same interface as Windows and macOS', 'Serial ports include /dev/ttyUSB* and /dev/ttyACM*; add your user to dialout / uucp if access is denied', 'Built-in automatic updates'],
          image: sharedImages.plc, imageAlt: 'DevicePoller Linux desktop PLC client',
          actions: [{ label: 'Download AppImage', style: 'primary', download: 'linux' }],
        },
        {
          id: 'tablet', tabLabel: 'Android tablet', badge: 'Android tablet · ≥600 dp', badgeClass: '', title: 'Desktop-style layout',
          text: 'Tablets reuse the desktop layout, use landscape width effectively and enlarge touch targets for commissioning beside the cabinet.',
          items: ['PLC client, point monitoring, simulator and network debugging with editing', 'TCP connections and network debugging only; no serial entry point', 'No in-app automatic updates; install a newer APK to upgrade'],
          image: sharedImages.tablet, imageAlt: 'DevicePoller on an Android tablet using the desktop-style layout',
          actions: [{ label: 'Download universal APK', style: 'primary', download: 'android' }],
        },
        {
          id: 'phone', tabLabel: 'Android phone', badge: 'Android phone · <600 dp', badgeClass: '', title: 'List-to-detail mobile workflow',
          text: 'Phones use a top bar and bottom tabs with a list → detail structure while keeping editing available.',
          items: ['Create, edit and delete connections, sessions, monitor points and quick commands', 'Read, write and poll from connection details and use card menus directly', 'TCP connections and network debugging only; no serial entry point; install a newer APK to upgrade'],
          image: sharedImages.phone, imageAlt: 'DevicePoller on an Android phone showing the PLC client connection list', phone: true,
          actions: [{ label: 'Download universal APK', style: 'primary', download: 'android' }],
        },
        {
          id: 'ios', tabLabel: 'iOS', badge: 'iOS', badgeClass: 'amber', title: 'Not available yet',
          text: 'A signed iOS package is not currently available. Use the Android build when mobile access is needed.', items: [], actions: [{ label: 'View all downloads', style: 'ghost', page: 'download' }],
        },
      ],
      notePrefix: 'Automatic updates cover desktop installations only. Android upgrades use a newer APK with the same signature and keep project data. A WASM browser site package is also available, with communication debugging hidden; see the',
      noteLink: 'download page',
      noteSuffix: '.',
    },
    types: {
      heading: 'Data types and word order aligned with real devices',
      intro: 'Read/write tools, monitor points and simulator points use the same typed model, covering multi-register values and byte order where commissioning errors commonly occur.',
      dataAria: 'Supported data types', dataHead: ['Data type', 'Registers', 'Usage'],
      dataRows: [
        { cells: [{ text: 'Bool', mono: true }, { text: '1 (bit area)' }, { text: 'Coil / discrete input' }] },
        { cells: [{ text: 'Int16 / UInt16', mono: true }, { text: '1' }, { text: '16-bit integer' }] },
        { cells: [{ text: 'Int32 / UInt32 / Float32', mono: true }, { text: '2' }, { text: '32-bit integer or single-precision float' }] },
        { cells: [{ text: 'Int64 / UInt64 / Float64', mono: true }, { text: '4' }, { text: '64-bit integer or double-precision float' }] },
      ],
      functionAria: 'Supported function codes and word order', functionHead: ['Function / setting', 'Operation'],
      functionRows: [
        { cells: [{ text: '01 / 02 / 03 / 04', mono: true }, { text: 'Read coils / discrete inputs / holding registers / input registers' }] },
        { cells: [{ text: '05 / 15', mono: true }, { text: 'Write single / multiple coils' }] },
        { cells: [{ text: '06 / 16', mono: true }, { text: 'Write single / multiple holding registers' }] },
        { cells: [{ text: 'Word order' }, { text: 'ABCD / BADC / CDAB / DCBA', mono: true }] },
        { cells: [{ text: 'Checksums (network / serial)' }, { text: 'CRC16-Modbus / CRC16-CCITT / CRC16-X25 / Sum8 / XorBcc / LRC', mono: true }] },
      ],
    },
    workflow: {
      heading: 'Commission in four steps', intro: 'Everything from opening a connection to validating host behavior stays in one project.',
      steps: [
        { title: 'Create a connection', text: 'Create Modbus TCP/RTU connections or network and serial sessions. Parameters lock on creation and status stays visible.' },
        { title: 'Read, write and poll', text: 'Use manual function-code operations and configurable cyclic polling with live result updates.' },
        { title: 'Monitor points centrally', text: 'Collect critical points from multiple PLCs, filter by tag and run one-click write scripts at any time.' },
        { title: 'Validate with the simulator', text: 'Run the slave simulator and point scripts to verify host logic and alarms before real equipment is available.' },
      ],
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        { q: 'Is DevicePoller free? Is it open source?', paragraphs: ['DevicePoller is free to use, all features are available and no account is required. The source code is publicly viewable in the main GitHub repository, including the desktop, mobile and browser projects. Installers are hosted in that repository’s Releases, and in-app updates use the same source as website downloads.'] },
        { q: 'How does DevicePoller compare with Modbus Poll?', paragraphs: ['DevicePoller covers common Modbus master read/write and polling workflows, and adds point monitoring, a slave simulator, network and serial debugging, plus scripted replies. Either tool can handle occasional register reads; when PLC, serial and network work happen together, a single project is more convenient.'] },
        { q: 'Which operating systems are supported?', paragraphs: ['Windows, Linux and macOS run the full desktop feature set; serial debugging is desktop-only. Android phones and tablets can create and edit connections, sessions, points and quick commands, with TCP transport and no serial entry point. A signed iOS package is not currently available.'] },
        { q: 'How do I install Android builds, and do they update automatically?', paragraphs: ['Download the universal APK (arm64 + arm) from the download page and sideload it. Android has no in-app automatic update; install the newer APK over the existing app. The signing identity stays consistent, so project data is preserved.'] },
        { q: 'What should I do if macOS blocks the downloaded package?', paragraphs: ['Current macOS packages are unsigned and notarization pending, so the system blocks first launch. Open Terminal, run the command below to remove the quarantine flag, then open the package again:', 'If the file is not in Downloads or you use the Intel build, replace the path and filename with the actual package name. You can also allow it in System Settings → Privacy & Security.'], code: 'xattr -d com.apple.quarantine ~/Downloads/DevicePoller-osx-arm64-Setup.pkg' },
        { q: 'Where are project settings stored?', paragraphs: ['Projects are stored in one SQLite database: %AppData%\\DevicePoller\\DevicePoller.db on Windows, ~/.config/DevicePoller/ on Linux and macOS, and the app sandbox on Android. Application updates replace program files without touching project data.'] },
        { q: 'Can I commission the host without PLC hardware?', paragraphs: ['Yes. Start a Modbus TCP simulator (default 127.0.0.1:502) or an RTU instance, configure points, data types and word order to match the host, then edit values manually or let point scripts change them. Do not expose simulator listeners to a production network.'] },
      ],
    },
    cta: {
      heading: 'Download DevicePoller v{version}',
      text: 'Available for Windows, Linux, macOS and Android. Desktop releases can check for updates automatically after installation.',
      download: 'Go to Downloads', releases: 'View Release Notes',
    },
    uaTemplate: 'Download for {platform}',
  },
};

export function getHomeCopy(locale: Locale): HomeCopy {
  return homeCopy[locale];
}
