import type { Locale, PageKey } from '../config/routes';
import type { FaqItem } from '../i18n/common';

export type FeatureKey = Extract<PageKey, 'modbus' | 'plcSimulator' | 'serial' | 'socket'>;

export interface FeatureCopy {
  eyebrow: string;
  h1: string;
  lead: string;
  breadcrumb: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilities: { title: string; text: string }[];
  screenshot: string;
  screenshotAlt: string;
  screenshotCaption: string;
  workflowTitle: string;
  workflowIntro: string;
  workflow: { title: string; text: string }[];
  notesTitle: string;
  notes: string[];
  faqTitle: string;
  faqs: FaqItem[];
  relatedTitle: string;
  related: FeatureKey[];
  ctaTitle: string;
  ctaText: string;
}

export const featureKeys: FeatureKey[] = ['modbus', 'plcSimulator', 'serial', 'socket'];

export const features: Record<Locale, Record<FeatureKey, FeatureCopy>> = {
  zh: {
    modbus: {
      eyebrow: 'PLC 调试 · Modbus 主站',
      h1: 'Modbus TCP/RTU 调试工具',
      lead: 'DevicePoller 面向 Modbus 主站联调：同一工程内管理多个 TCP/RTU 连接，按功能码手动读写，使用可配周期轮询监视，并把跨 PLC 的关键点位集中到一页。',
      breadcrumb: 'Modbus 调试',
      capabilitiesTitle: '从单次读写到跨 PLC 点位监控',
      capabilitiesIntro: '覆盖日常 Modbus 主站联调链路，并把寄存器读写、轮询和点位值放在同一个工程模型中。',
      capabilities: [
        { title: 'TCP / RTU 多连接主站', text: 'Modbus TCP 与 RTU 连接可并行管理。连接内按功能码 01/02/03/04 读取四类区域，使用 05/15 写线圈、06/16 写保持寄存器，并根据真实设备选择数据类型与字序。' },
        { title: '周期轮询与结果查看', text: '为连接配置轮询周期、地址范围、启停状态与值格式，结果表格持续刷新。手动读写与轮询监视位于同一连接上下文，便于对照原始返回值和工程值。' },
        { title: '跨 PLC 点位与一键写入', text: '从不同连接选择点位，按分组、标签和名称筛选，统一开始或停止监控；一键写入脚本支持多步编排、顺序执行和运行前整体校验。' },
      ],
      screenshot: '/screenshots/plc-client.png',
      screenshotAlt: 'DevicePoller Modbus TCP 主站连接界面，显示连接列表、手动读写区和轮询结果表',
      screenshotCaption: 'Modbus TCP/RTU 主站连接、手动读写与轮询监视位于同一个连接视图。',
      workflowTitle: '一次 Modbus 联调的典型流程',
      workflowIntro: '先确认通信和地址映射，再做持续监视与批量写入。',
      workflow: [
        { title: '建立并核对连接', text: '配置 TCP 地址端口或 RTU 串口参数，确认设备在线后按目标区域执行一次手动读取。' },
        { title: '验证类型与字序', text: '结合寄存器组合、数据类型和 ABCD/BADC/CDAB/DCBA 字序核对工程值，避免把字节序问题误判为设备故障。' },
        { title: '开启轮询与点位监控', text: '设置轮询周期和范围，将关键点加入监控分组；需要批量改值时使用带前置校验的一键写入脚本。' },
      ],
      notesTitle: '平台范围与选型说明',
      notes: [
        '桌面端 Windows、Linux、macOS 均支持 Modbus TCP 与 RTU；Android 提供 TCP 连接和点位能力，不提供串口，因此不支持 RTU 主站。',
        '如果只需要偶尔读取几个寄存器，通用 Modbus 主站工具也能完成任务；当 PLC 读写、网络调试、串口调试与模拟器需要共享工程与脚本时，DevicePoller 的一体化工作流更有价值。',
      ],
      faqTitle: 'Modbus 调试常见问题',
      faqs: [
        { q: 'DevicePoller 能替代 Modbus Poll 吗？', paragraphs: ['DevicePoller 的主站读写和轮询监视覆盖常见 Modbus 联调操作，并额外提供点位监控、从站模拟器、网络与串口调试。若只是偶尔读写几个寄存器，两类工具都能胜任；若现场经常同时处理 PLC、串口和网络设备，用一套工程更省切换成本。'] },
        { q: '支持哪些 Modbus 功能码？', paragraphs: ['支持 01 读线圈、02 读离散输入、03 读保持寄存器、04 读输入寄存器，以及 05 写单线圈、15 写多线圈、06 写单保持寄存器、16 写多保持寄存器。'] },
        { q: 'Android 端可以调试 Modbus RTU 吗？', paragraphs: ['不可以。Android 版提供 TCP 连接、点位监控、模拟器和网络调试，但无串口入口，因此 RTU 主站仅限 Windows、Linux 与 macOS 桌面端。'] },
        { q: '没有 Modbus 从站设备时怎么测试？', paragraphs: ['可使用内置 PLC 模拟器创建 Modbus TCP 从站（默认 127.0.0.1:502）或 RTU 从站，并按主站期望配置从站号、区域、地址、数据类型与字序。'] },
      ],
      relatedTitle: '相关调试能力',
      related: ['plcSimulator', 'serial'],
      ctaTitle: '下载 DevicePoller，开始 Modbus 联调',
      ctaText: '支持 Windows、Linux、macOS 与 Android，安装包直达 GitHub Releases。',
    },
    plcSimulator: {
      eyebrow: 'PLC 模拟器 · Modbus 从站',
      h1: 'Modbus TCP/RTU PLC 模拟器',
      lead: '没有真实 PLC 时，在 DevicePoller 内启动虚拟 PLC 和 Modbus 从站：配置真实点位结构、动态数值与条件触发流程，先把上位机读写、显示和报警逻辑验证清楚。',
      breadcrumb: 'PLC 模拟器',
      capabilitiesTitle: '让虚拟设备按现场点位结构工作',
      capabilitiesIntro: '模拟器并非只回固定值：它复用主站与点位监控的类型化模型，支持多从站和脚本驱动。',
      capabilities: [
        { title: '多实例与多从站', text: '在一个工程中并行创建多个虚拟 PLC，每个实例绑定地址、端口、字序和响应从站上限，并可在单个 PLC 内配置多个 Modbus 从站。' },
        { title: '按真实设备建模', text: '为点位设置从站号、线圈/寄存器区域、协议地址、数据类型与字序，支持 Bool、16/32/64 位整数及 Float32/Float64，使上位机的解析结果与现场一致。' },
        { title: '自动变化与联动流程', text: '长期规则可按范围或给定集合随机更新点位值；条件触发脚本支持顺序写入、延迟步骤和触发瞬间的值捕获，用于验证联动信号与变化时序。' },
      ],
      screenshot: '/screenshots/simulator.png',
      screenshotAlt: 'DevicePoller PLC 模拟器界面，显示虚拟 PLC 列表、筛选栏和从站配置表单',
      screenshotCaption: '虚拟 PLC 列表与模拟器配置，点位规则和触发流程在同一工程内维护。',
      workflowTitle: '用模拟器完成无硬件联调',
      workflowIntro: '先让通信通起来，再逐步加入真实感更强的数据变化。',
      workflow: [
        { title: '创建协议实例', text: '本机验证优先选择 Modbus TCP，默认 127.0.0.1:502；RTU 可通过 USB 转 RS-485 或虚拟串口对与上位机连接。' },
        { title: '录入点位与类型', text: '按上位机工程配置从站号、功能区、地址、数据类型和字序，快速核对寄存器组合与字节序。' },
        { title: '加入变化和联动', text: '为传感器类点位设置随机范围，为状态和联动信号设置条件触发脚本，再观察上位机显示、写入和报警逻辑。' },
      ],
      notesTitle: '平台范围与网络边界',
      notes: [
        '桌面端支持 Modbus TCP 与 RTU 模拟器，Android 支持 TCP 场景；RTU 需要串口，仅桌面端提供。',
        '模拟器监听地址应仅绑定本机或受控测试网络。请勿将模拟器端口暴露到生产网络或公网。',
      ],
      faqTitle: 'PLC 模拟器常见问题',
      faqs: [
        { q: '没有真实 PLC，也能联调上位机吗？', paragraphs: ['可以。创建 Modbus TCP 或 RTU 从站并按上位机要求配置点位后，可用手工改值或点位脚本驱动数值，验证上位机的读取、写入、显示和报警逻辑。'] },
        { q: '怎么和 Modbus RTU 上位机对接？', paragraphs: ['桌面端可通过 USB 转 RS-485 适配器或虚拟串口对（如 com0com、socat）连接。两侧的串口参数必须逐项一致，点位从站号、区域和地址也要对齐。'] },
        { q: '点位数值如何持续变化？', paragraphs: ['可为点位配置随机变化规则，在指定范围或给定值集合中更新；条件触发流程还能按顺序写入、加入延迟，并在触发时捕获源值，用于联动和时序验证。'] },
        { q: '可以把模拟器暴露到生产网络吗？', paragraphs: ['不可以。模拟器用于开发和测试，监听地址应限制在本机或可信测试网络，不应暴露到生产网络或公网。'] },
      ],
      relatedTitle: '相关调试能力',
      related: ['modbus', 'serial'],
      ctaTitle: '下载 DevicePoller，使用内置 PLC 模拟器',
      ctaText: '无需单独安装模拟器，下载后即可在同一个工程里配置从站和点位。',
    },
    serial: {
      eyebrow: '串口调试 · 仅桌面端',
      h1: 'RS-232 / RS-485 串口调试助手',
      lead: 'DevicePoller 为桌面端工程师提供完整串口调试工作区：从端口参数、控制线和分帧方式，到 HEX/文本收发、校验、日志与自动重连，都集中在同一个工程内。',
      breadcrumb: '串口调试',
      capabilitiesTitle: '覆盖 RS-232 / RS-485 现场排障细节',
      capabilitiesIntro: '串口联调往往卡在参数、控制线或分帧边界；工具把这些设置显式呈现，便于逐项核对。',
      capabilities: [
        { title: '完整串口参数与控制线', text: '配置波特率、数据位、校验位、停止位与流控，端口列表显示 USB 转串口设备的友好名称（如 CH340）。可实时切换 DTR/RTS、触发 Break，并查看 CTS、DSR、CD 状态。' },
        { title: '分帧、编码与校验', text: '支持超时分帧（默认 20 ms）、按换行分帧和原始块读取，提供 UTF-8、GBK、ASCII 编码，以及 CRC16-Modbus、CRC16-CCITT、CRC16-X25、Sum8、XorBcc、LRC 等发送校验与结束符设置。' },
        { title: '自动化收发与稳定连接', text: '使用快捷指令、定时发送、文件发送和规则回复完成重复交互；日志可导出或实时落盘，断线后自动重连并感知 USB 热插拔。' },
      ],
      screenshot: '/screenshots/serial-debug.png',
      screenshotAlt: 'DevicePoller 串口调试界面，显示串口会话列表和新建串口会话入口',
      screenshotCaption: '串口会话、收发区与发送选项按桌面布局组织，便于同时查看控制和数据。',
      workflowTitle: '定位串口通信问题',
      workflowIntro: '先排除物理层和参数，再核对原始字节与校验。',
      workflow: [
        { title: '确认端口与参数', text: '选择友好名称明确的 USB 串口设备，核对波特率、数据位、校验、停止位和流控；Linux 还需检查 dialout/uucp 权限。' },
        { title: '观察原始收发', text: '在文本与 HEX 视图之间切换，使用超时或换行分帧检查报文边界，并通过 CTS/DSR/CD 判断控制线状态。' },
        { title: '加入校验和重复交互', text: '为发送数据附加所需校验与结束符，再用定时发送、快捷指令或规则回复复现现场交互；记录日志用于后续对照。' },
      ],
      notesTitle: '平台范围与协议边界',
      notes: [
        '串口调试仅支持 Windows、Linux、macOS 桌面端；Android、iOS 和浏览器端均不提供串口入口。RTU 主站与 RTU 模拟器同样依赖桌面端串口能力。',
        'DevicePoller 处理原始串口数据、分帧与校验，不提供协议帧解析、波形绘图、数据录制回放或串口↔Socket 透传功能。',
      ],
      faqTitle: '串口调试常见问题',
      faqs: [
        { q: 'Android 或浏览器可以使用串口调试吗？', paragraphs: ['不可以。串口调试及其相关 RTU 能力只在 Windows、Linux 和 macOS 桌面端提供，Android 与浏览器端没有串口入口。'] },
        { q: '如何检查串口参数是否正确？', paragraphs: ['按对端设备要求逐项核对波特率、数据位、校验位、停止位和流控。若参数不一致，常见表现是乱码、超时或完全无响应；使用 HEX 视图有助于先确认链路是否有报文。'] },
        { q: '支持哪些校验和分帧方式？', paragraphs: ['支持超时分帧（默认 20 ms）、按换行分帧和原始块读取；发送校验包括 CRC16-Modbus、CRC16-CCITT、CRC16-X25、Sum8、XorBcc 与 LRC，并可附加结束符或自定义尾串。'] },
        { q: 'USB 串口拔掉重插后需要手动重连吗？', paragraphs: ['DevicePoller 支持断线自动重连和 USB 热插拔感知，但设备重新枚举后是否沿用原端口仍取决于操作系统驱动；排障时应同时确认端口名称与访问权限。'] },
      ],
      relatedTitle: '相关调试能力',
      related: ['modbus', 'socket'],
      ctaTitle: '下载 DevicePoller，使用桌面串口调试',
      ctaText: '提供 Windows、Linux 与 macOS 桌面版本，串口调试能力完整包含在安装包中。',
    },
    socket: {
      eyebrow: '网络调试 · TCP / UDP',
      h1: 'TCP / UDP Socket 调试工具',
      lead: '在同一工作区管理 TCP Server、TCP Client 与 UDP 会话，使用文本或 HEX 收发、校验与结束符、定时发送和规则自动回复，完成网络设备与工控协议联调。',
      breadcrumb: 'Socket 调试',
      capabilitiesTitle: '让原始网络收发可读、可重复、可追踪',
      capabilitiesIntro: '从连接角色到报文构造和自动回复，重点减少反复拼包、手动值守与日志遗漏。',
      capabilities: [
        { title: '多角色独立会话', text: '同时运行多个 TCP Server、TCP Client 与 UDP 会话，每个会话独立维护连接状态、收发区和发送选项，适合在本机模拟服务端并连接真实客户端。' },
        { title: '文本 / HEX 与发送选项', text: '在文本和 HEX 模式间切换，使用 UTF-8、GBK 或 ASCII 编码，查看毫秒时间戳、方向日志与流量统计；可附加校验、结束符和自定义尾串，支持发送后清空和文件发送。' },
        { title: '快捷指令、定时与规则回复', text: '保存可复用快捷指令并定时发送；规则自动回复可按前缀、完整内容、包含关系、HEX 分组偏移或长度匹配触发，并使用带延迟的回复模板。脚本可 JSON 导入导出，日志可导出或实时落盘。' },
      ],
      screenshot: '/screenshots/socket-session.png',
      screenshotAlt: 'DevicePoller 网络调试会话界面，显示 TCP 客户端连接、收发内容区和发送选项',
      screenshotCaption: 'TCP/UDP 会话与收发选项集中呈现，支持文本、HEX、校验和自动回复规则。',
      workflowTitle: '一次 Socket 联调的典型流程',
      workflowIntro: '先建立会话并确认原始报文，再配置重复发送和自动响应。',
      workflow: [
        { title: '选择合适的会话角色', text: '根据设备侧行为创建 TCP Client、TCP Server 或 UDP 会话，填写地址、端口与连接参数。' },
        { title: '核对原始字节与边界', text: '用 HEX 模式确认收发内容和结束符，必要时附加校验；通过时间戳、方向和流量统计定位超时或粘包边界。' },
        { title: '建立可重复的交互', text: '将常用报文保存为快捷指令，设置定时发送或规则自动回复，并把脚本与日志保存下来复现问题。' },
      ],
      notesTitle: '平台范围与能力边界',
      notes: [
        '桌面端与 Android 均提供网络调试；浏览器端没有原生 TCP/UDP 能力，该分组在浏览器构建中隐藏。',
        'DevicePoller 提供 TCP/UDP 收发、校验、规则回复和日志能力，不提供协议帧解析器、压力测试或串口↔Socket 透传。',
      ],
      faqTitle: 'Socket 调试常见问题',
      faqs: [
        { q: '支持哪些网络会话类型？', paragraphs: ['支持 TCP Server、TCP Client 与 UDP 会话，多个会话可以独立并存，每个会话分别维护收发记录与发送选项。'] },
        { q: '可以按收到的内容自动回复吗？', paragraphs: ['可以。规则可按前缀、完整内容、包含关系、HEX 分组偏移或长度匹配，回复模板支持延迟，并按规则生成返回内容。'] },
        { q: '浏览器端能使用网络调试吗？', paragraphs: ['不能。浏览器端站点包没有原生 TCP/UDP 能力，通信调试分组会隐藏；请使用桌面端或 Android 端进行网络调试。'] },
        { q: '能直接解析 Modbus 或其他协议帧吗？', paragraphs: ['不能。网络调试提供原始 TCP/UDP 收发、HEX 展示、校验与规则回复，不提供协议帧解析器；Modbus 业务读写请使用 PLC 调试模块。'] },
      ],
      relatedTitle: '相关调试能力',
      related: ['serial', 'modbus'],
      ctaTitle: '下载 DevicePoller，开始 TCP/UDP 调试',
      ctaText: '桌面端与 Android 均可获取，免费下载最新版并直接进入网络调试。',
    },
  },
  en: {
    modbus: {
      eyebrow: 'PLC debugging · Modbus master',
      h1: 'Modbus TCP/RTU Debugging Tool',
      lead: 'DevicePoller gives Modbus masters a single project for parallel TCP/RTU connections, function-code read/write, configurable cyclic polling and centralized point monitoring across multiple PLCs.',
      breadcrumb: 'Modbus debugging',
      capabilitiesTitle: 'From one-off reads to cross-PLC point monitoring',
      capabilitiesIntro: 'The workflow covers everyday Modbus master commissioning and keeps register I/O, polling and point values in one project model.',
      capabilities: [
        { title: 'Parallel TCP / RTU master connections', text: 'Manage Modbus TCP and RTU connections side by side. Use function codes 01/02/03/04 for the four data areas, 05/15 for coils and 06/16 for holding registers, with device-matched data types and word order.' },
        { title: 'Cyclic polling with live results', text: 'Configure polling period, address range, start/stop state and value formatting while results continue to refresh. Manual I/O and polling stay in the same connection context for easy comparison.' },
        { title: 'Cross-PLC points and write scripts', text: 'Choose points from different connections, group them, filter by tags and names, then start or stop monitoring together. Write scripts support ordered steps and validation before a batch run.' },
      ],
      screenshot: '/screenshots/plc-client.png',
      screenshotAlt: 'DevicePoller Modbus TCP master showing the connection list, manual read/write area and polling results',
      screenshotCaption: 'Modbus TCP/RTU connections, manual I/O and polling monitoring share one connection view.',
      workflowTitle: 'A typical Modbus commissioning flow',
      workflowIntro: 'Confirm communication and address mapping first, then add continuous monitoring and batch writes.',
      workflow: [
        { title: 'Open and verify a connection', text: 'Configure the TCP host/port or RTU serial settings, confirm the device is online and perform one manual read from the target area.' },
        { title: 'Validate types and word order', text: 'Check multi-register values using the right data type and ABCD/BADC/CDAB/DCBA order instead of treating byte-order mismatches as device faults.' },
        { title: 'Monitor and automate', text: 'Set the polling period and range, add critical points to monitor groups and use validated one-click write scripts for batch changes.' },
      ],
      notesTitle: 'Platform scope and tool selection',
      notes: [
        'Windows, Linux and macOS desktops support both Modbus TCP and RTU. Android provides TCP connection and point features but has no serial port, so RTU master operation is desktop-only.',
        'For occasional reads of a few registers, a general Modbus master tool may be enough. DevicePoller adds value when PLC I/O, network debugging, serial debugging and simulation need to share one project and script engine.',
      ],
      faqTitle: 'Modbus debugging FAQ',
      faqs: [
        { q: 'Can DevicePoller replace Modbus Poll?', paragraphs: ['DevicePoller covers common Modbus master read/write and polling operations, and adds point monitoring, a slave simulator plus network and serial debugging. Either class of tool can handle occasional register reads; a single project is more convenient when PLC, serial and network work happen together.'] },
        { q: 'Which Modbus function codes are supported?', paragraphs: ['DevicePoller supports 01 read coils, 02 read discrete inputs, 03 read holding registers and 04 read input registers, plus 05 write single coil, 15 write multiple coils, 06 write single holding register and 16 write multiple holding registers.'] },
        { q: 'Can Android debug Modbus RTU?', paragraphs: ['No. Android provides TCP connections, point monitoring, simulation and network debugging, but has no serial entry point. RTU master operation is limited to Windows, Linux and macOS desktops.'] },
        { q: 'How can I test without a Modbus slave device?', paragraphs: ['Create a Modbus TCP slave (default 127.0.0.1:502) or an RTU slave in the built-in PLC simulator, with slave ID, area, address, data type and word order matching the host.'] },
      ],
      relatedTitle: 'Related debugging capabilities',
      related: ['plcSimulator', 'serial'],
      ctaTitle: 'Download DevicePoller for Modbus commissioning',
      ctaText: 'Available for Windows, Linux, macOS and Android, with packages linked directly from GitHub Releases.',
    },
    plcSimulator: {
      eyebrow: 'PLC simulator · Modbus slave',
      h1: 'Modbus TCP/RTU PLC Simulator',
      lead: 'Start virtual PLCs and Modbus slaves inside DevicePoller when no physical controller is available. Model real point layouts, changing values and conditional scripts, then validate host reads, displays and alarm logic first.',
      breadcrumb: 'PLC simulator',
      capabilitiesTitle: 'Make virtual devices behave like the target points',
      capabilitiesIntro: 'The simulator shares the typed model used by Modbus master and point monitoring, and supports multiple slaves and script-driven values.',
      capabilities: [
        { title: 'Multiple instances and slave units', text: 'Create several virtual PLCs in one project. Each instance has a bind address, port, word order and response-slave limit, and can contain multiple Modbus slave units.' },
        { title: 'Model real device points', text: 'Set slave ID, coil/register area, protocol address, data type and word order for every point, covering Bool, 16/32/64-bit integers and Float32/Float64 so host parsing matches field behavior.' },
        { title: 'Changing values and linked scripts', text: 'Long-running rules update values from ranges or configured sets. Conditional scripts run ordered writes, delays and trigger-time value capture to verify linked signals and timing.' },
      ],
      screenshot: '/screenshots/simulator.png',
      screenshotAlt: 'DevicePoller PLC simulator showing the virtual PLC list, filters and slave configuration form',
      screenshotCaption: 'Virtual PLCs, point rules and trigger scripts are maintained in the same project.',
      workflowTitle: 'Commission without hardware',
      workflowIntro: 'Establish communication first, then introduce realistic value changes.',
      workflow: [
        { title: 'Create a protocol instance', text: 'Use Modbus TCP locally first (default 127.0.0.1:502). For RTU, connect through a USB-to-RS-485 adapter or a virtual serial pair to the host.' },
        { title: 'Enter points and types', text: 'Match slave ID, area, address, type and word order to the host project, then verify register combinations and byte order quickly.' },
        { title: 'Add changes and links', text: 'Use random ranges for sensor-like values and conditional scripts for status or linked signals, then observe host display, write and alarm behavior.' },
      ],
      notesTitle: 'Platform scope and network safety',
      notes: [
        'Desktop apps support Modbus TCP and RTU simulation; Android supports TCP scenarios. RTU requires a serial port and is desktop-only.',
        'Bind simulator listeners only to localhost or a controlled test network. Never expose simulator ports to a production network or the public internet.',
      ],
      faqTitle: 'PLC simulator FAQ',
      faqs: [
        { q: 'Can I commission the host without a physical PLC?', paragraphs: ['Yes. Create a Modbus TCP or RTU slave, configure points to match the host, then edit values manually or drive them with point scripts to verify read, write, display and alarm logic.'] },
        { q: 'How do I connect to a Modbus RTU host?', paragraphs: ['On desktop, use a USB-to-RS-485 adapter or virtual serial pair such as com0com or socat. Serial parameters must match on both sides, along with slave ID, area and address.'] },
        { q: 'How can point values change over time?', paragraphs: ['Configure random-value rules within a range or set. Conditional scripts can run ordered writes with delays and capture a source value at trigger time for linked-signal and timing tests.'] },
        { q: 'Can the simulator be exposed to a production network?', paragraphs: ['No. It is intended for development and test. Keep listeners on localhost or a trusted test network and never expose them to production or the public internet.'] },
      ],
      relatedTitle: 'Related debugging capabilities',
      related: ['modbus', 'serial'],
      ctaTitle: 'Download DevicePoller with the built-in PLC simulator',
      ctaText: 'Configure slaves and points in the same project without installing a separate simulator.',
    },
    serial: {
      eyebrow: 'Serial debugging · desktop only',
      h1: 'RS-232 / RS-485 Serial Debugging Assistant',
      lead: 'DevicePoller provides desktop engineers with a complete serial workspace: port settings, control lines and framing, HEX/text I/O, checksums, logs and automatic reconnection all live in one project.',
      breadcrumb: 'Serial debugging',
      capabilitiesTitle: 'Handle the details that matter in RS-232 / RS-485 troubleshooting',
      capabilitiesIntro: 'Serial issues often come from parameters, control lines or frame boundaries. The tool makes each setting explicit so they can be checked one by one.',
      capabilities: [
        { title: 'Full port settings and control lines', text: 'Configure baud rate, data bits, parity, stop bits and flow control, with friendly USB serial names such as CH340. Toggle DTR/RTS live, trigger Break and observe CTS, DSR and CD state.' },
        { title: 'Framing, encoding and checksums', text: 'Use timeout framing (default 20 ms), newline framing or raw chunks with UTF-8, GBK or ASCII. Send checksums include CRC16-Modbus, CRC16-CCITT, CRC16-X25, Sum8, XorBcc and LRC, plus terminators.' },
        { title: 'Repeatable traffic and reconnect', text: 'Use quick commands, timed sends, file sending and rule replies for repeated interactions. Export or continuously write logs, reconnect after disconnects and detect USB hot-plug events.' },
      ],
      screenshot: '/screenshots/serial-debug.png',
      screenshotAlt: 'DevicePoller serial debugging screen showing the serial session list and new session entry point',
      screenshotCaption: 'Serial sessions, traffic and send options use the desktop layout for side-by-side control and data.',
      workflowTitle: 'Troubleshoot a serial link',
      workflowIntro: 'Rule out physical and parameter issues first, then inspect raw bytes and checksums.',
      workflow: [
        { title: 'Confirm port and parameters', text: 'Select a clearly named USB serial device and verify baud, data bits, parity, stop bits and flow control. On Linux, also check dialout/uucp permissions.' },
        { title: 'Inspect raw traffic', text: 'Switch between text and HEX views, use timeout or newline framing to inspect message boundaries and check CTS/DSR/CD for control-line state.' },
        { title: 'Add checksums and repetition', text: 'Apply the required checksum and terminator, then reproduce field traffic with timed sends, quick commands or rule replies and keep logs for comparison.' },
      ],
      notesTitle: 'Platform and protocol boundaries',
      notes: [
        'Serial debugging is limited to Windows, Linux and macOS desktops. Android, iOS and browser builds have no serial entry point. RTU master and RTU simulator operation also depend on desktop serial access.',
        'DevicePoller works with raw serial data, framing and checksums. It does not provide a protocol frame parser, waveform plotting, data recording/playback or a serial-to-socket bridge.',
      ],
      faqTitle: 'Serial debugging FAQ',
      faqs: [
        { q: 'Can Android or the browser use serial debugging?', paragraphs: ['No. Serial debugging and related RTU capabilities are available only on Windows, Linux and macOS desktops. Android and browser builds have no serial entry point.'] },
        { q: 'How do I check whether serial parameters are correct?', paragraphs: ['Match baud rate, data bits, parity, stop bits and flow control to the remote device. Mismatches can cause garbled data or timeouts; HEX mode helps confirm whether any traffic reaches the port.'] },
        { q: 'Which framing and checksum options are available?', paragraphs: ['Framing supports timeout (default 20 ms), newline boundaries and raw chunks. Send checksums include CRC16-Modbus, CRC16-CCITT, CRC16-X25, Sum8, XorBcc and LRC, with optional line endings or custom trailers.'] },
        { q: 'Do I need to reconnect manually after unplugging a USB serial adapter?', paragraphs: ['DevicePoller supports automatic reconnect after disconnects and USB hot-plug notification. Whether the original device name returns depends on the OS driver, so verify the port and permissions when troubleshooting.'] },
      ],
      relatedTitle: 'Related debugging capabilities',
      related: ['modbus', 'socket'],
      ctaTitle: 'Download DevicePoller for desktop serial debugging',
      ctaText: 'Windows, Linux and macOS desktop packages include the complete serial workspace.',
    },
    socket: {
      eyebrow: 'Network debugging · TCP / UDP',
      h1: 'TCP / UDP Socket Debugging Tool',
      lead: 'Manage TCP Server, TCP Client and UDP sessions in one workspace with text or HEX I/O, checksums and terminators, timed sends and rule-based automatic replies for network devices and industrial protocol integration.',
      breadcrumb: 'Socket debugging',
      capabilitiesTitle: 'Make raw network traffic readable, repeatable and traceable',
      capabilitiesIntro: 'From session roles to packet construction and automatic replies, the workflow reduces manual packet editing, idle supervision and missing logs.',
      capabilities: [
        { title: 'Independent multi-role sessions', text: 'Run multiple TCP Server, TCP Client and UDP sessions at once. Each keeps its own connection state, traffic view and send options, making it practical to host a local server and connect real clients.' },
        { title: 'Text / HEX and send options', text: 'Switch between text and HEX with UTF-8, GBK or ASCII encoding, millisecond timestamps, directional logs and traffic statistics. Add checksums, line endings or custom trailers; send from files and clear after sending.' },
        { title: 'Quick commands, timing and auto replies', text: 'Save reusable quick commands and send them on a timer. Rules can match a prefix, full payload, containing text, HEX group offset or length, then reply with a template and optional delay. Import/export scripts as JSON and write logs to disk.' },
      ],
      screenshot: '/screenshots/socket-session.png',
      screenshotAlt: 'DevicePoller network debugging session with a TCP client connection, traffic area and send options',
      screenshotCaption: 'TCP/UDP sessions and send options appear together with text, HEX, checksum and auto-reply controls.',
      workflowTitle: 'A typical socket commissioning flow',
      workflowIntro: 'Open a session and confirm raw payloads first, then configure repeated sends and automatic responses.',
      workflow: [
        { title: 'Choose the session role', text: 'Create a TCP Client, TCP Server or UDP session according to the device behavior, then configure address, port and connection settings.' },
        { title: 'Verify raw bytes and boundaries', text: 'Inspect payloads and terminators in HEX, add a checksum when required and use timestamps, direction and traffic counts to troubleshoot timeouts or framing.' },
        { title: 'Build repeatable interactions', text: 'Save common payloads as quick commands, configure timed sends or rule replies, and keep scripts and logs for reproducible debugging.' },
      ],
      notesTitle: 'Platform scope and capability boundaries',
      notes: [
        'Network debugging is available on desktop and Android. The browser build has no native TCP/UDP support, so the communication debugging group is hidden there.',
        'DevicePoller provides TCP/UDP I/O, checksums, rule replies and logging. It does not provide a protocol frame parser, stress testing or a serial-to-socket passthrough.',
      ],
      faqTitle: 'Socket debugging FAQ',
      faqs: [
        { q: 'Which network session types are supported?', paragraphs: ['TCP Server, TCP Client and UDP sessions are supported. Multiple sessions can run independently with separate traffic histories and send options.'] },
        { q: 'Can DevicePoller reply automatically based on received data?', paragraphs: ['Yes. Rules can match a prefix, full payload, containing sequence, HEX group offset or length, and generate a reply from a template with an optional delay.'] },
        { q: 'Does network debugging work in the browser build?', paragraphs: ['No. The browser site package has no native TCP/UDP capability and the communication debugging group is hidden. Use desktop or Android for network debugging.'] },
        { q: 'Can it parse Modbus or other protocol frames directly?', paragraphs: ['No. Network debugging provides raw TCP/UDP I/O, HEX display, checksums and rule replies, not a protocol frame parser. Use the PLC debugging module for Modbus operations.'] },
      ],
      relatedTitle: 'Related debugging capabilities',
      related: ['serial', 'modbus'],
      ctaTitle: 'Download DevicePoller for TCP/UDP debugging',
      ctaText: 'Available on desktop and Android. Download the latest release and open network debugging directly.',
    },
  },
};

export function getFeatureCopy(locale: Locale, key: FeatureKey): FeatureCopy {
  return features[locale][key];
}
