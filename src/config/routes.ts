import { withBase } from '../utils/url';

export const SITE_ORIGIN = 'https://coastred.github.io';

export type Locale = 'zh' | 'en';
export type PageKey = 'home' | 'download' | 'modbus' | 'plcSimulator' | 'serial' | 'socket';

export interface RouteRecord {
  key: PageKey;
  locale: Locale;
  path: string;
  htmlLang: string;
  languageName: string;
  ogLocale: string;
  title: string;
  description: string;
  image: string;
  updatedAt: string;
}

const updatedAt = '2026-12-23';

export const routes: Record<PageKey, Record<Locale, RouteRecord>> = {
  home: {
    zh: {
      key: 'home',
      locale: 'zh',
      path: '/',
      htmlLang: 'zh-CN',
      languageName: '中文',
      ogLocale: 'zh_CN',
      title: 'DevicePoller — Modbus TCP/RTU、PLC 模拟器与串口调试工具',
      description: 'DevicePoller 是跨平台工控联调调试工具，支持 Modbus TCP/RTU 主站读写与轮询、PLC 点位监控与从站模拟、TCP/UDP 网络调试及 RS-232/RS-485 串口调试，提供 Windows、Linux、macOS 与 Android 下载。',
      image: '/og/zh.png',
      updatedAt,
    },
    en: {
      key: 'home',
      locale: 'en',
      path: '/en/',
      htmlLang: 'en',
      languageName: 'English',
      ogLocale: 'en_US',
      title: 'DevicePoller — Modbus TCP/RTU, PLC Simulator & Serial Debugging',
      description: 'DevicePoller is a cross-platform industrial commissioning toolkit for Modbus TCP/RTU polling, PLC point monitoring, slave simulation, TCP/UDP socket debugging and RS-232/RS-485 serial debugging.',
      image: '/og/en.png',
      updatedAt,
    },
  },
  download: {
    zh: {
      key: 'download',
      locale: 'zh',
      path: '/download/',
      htmlLang: 'zh-CN',
      languageName: '中文',
      ogLocale: 'zh_CN',
      title: '下载 DevicePoller — Windows、Linux、macOS 与 Android',
      description: '下载 DevicePoller 最新版本：Windows 安装包与绿色版、Linux AppImage、macOS arm64/x64、Android APK/AAB 及浏览器端站点包，附件统一托管于 GitHub Releases。',
      image: '/og/zh.png',
      updatedAt,
    },
    en: {
      key: 'download',
      locale: 'en',
      path: '/en/download/',
      htmlLang: 'en',
      languageName: 'English',
      ogLocale: 'en_US',
      title: 'Download DevicePoller — Windows, Linux, macOS & Android',
      description: 'Download the latest DevicePoller release for Windows, Linux, macOS, Android and the browser, including installers, AppImage, APK/AAB and a portable WASM site package.',
      image: '/og/en.png',
      updatedAt,
    },
  },
  modbus: {
    zh: {
      key: 'modbus',
      locale: 'zh',
      path: '/modbus-debugging/',
      htmlLang: 'zh-CN',
      languageName: '中文',
      ogLocale: 'zh_CN',
      title: 'Modbus 调试工具 — TCP/RTU 读写、轮询与点位监控 | DevicePoller',
      description: '使用 DevicePoller 调试 Modbus TCP/RTU 设备：多连接并行、功能码 01/02/03/04/05/06/15/16 读写、周期轮询与跨 PLC 点位集中监控。',
      image: '/og/zh.png',
      updatedAt,
    },
    en: {
      key: 'modbus',
      locale: 'en',
      path: '/en/modbus-debugging/',
      htmlLang: 'en',
      languageName: 'English',
      ogLocale: 'en_US',
      title: 'Modbus Debugging Tool — TCP/RTU Client & Polling | DevicePoller',
      description: 'Debug Modbus TCP and RTU devices with DevicePoller: parallel connections, common read/write function codes, cyclic polling and cross-PLC point monitoring.',
      image: '/og/en.png',
      updatedAt,
    },
  },
  plcSimulator: {
    zh: {
      key: 'plcSimulator',
      locale: 'zh',
      path: '/plc-simulator/',
      htmlLang: 'zh-CN',
      languageName: '中文',
      ogLocale: 'zh_CN',
      title: 'PLC 模拟器 — Modbus TCP/RTU 从站模拟 | DevicePoller',
      description: '使用 DevicePoller 内置 PLC 模拟器创建 Modbus TCP/RTU 从站，配置多个从站、数据类型、字序、随机变化规则和条件触发流程，没有真实 PLC 也能联调上位机。',
      image: '/og/zh.png',
      updatedAt,
    },
    en: {
      key: 'plcSimulator',
      locale: 'en',
      path: '/en/plc-simulator/',
      htmlLang: 'en',
      languageName: 'English',
      ogLocale: 'en_US',
      title: 'PLC Simulator — Modbus TCP/RTU Slave Simulator | DevicePoller',
      description: 'Create Modbus TCP/RTU slave simulations with DevicePoller: multiple slave units, data types and word order, changing values and conditional point scripts for testing without a physical PLC.',
      image: '/og/en.png',
      updatedAt,
    },
  },
  serial: {
    zh: {
      key: 'serial',
      locale: 'zh',
      path: '/serial-debugging/',
      htmlLang: 'zh-CN',
      languageName: '中文',
      ogLocale: 'zh_CN',
      title: '串口调试助手 — RS-232/RS-485 与 Modbus RTU | DevicePoller',
      description: 'DevicePoller 提供桌面端 RS-232/RS-485 串口调试：完整串口参数、文本与 HEX 收发、超时与换行分帧、CRC 校验、定时发送、自动重连和规则回复。',
      image: '/og/zh.png',
      updatedAt,
    },
    en: {
      key: 'serial',
      locale: 'en',
      path: '/en/serial-debugging/',
      htmlLang: 'en',
      languageName: 'English',
      ogLocale: 'en_US',
      title: 'Serial Debugging Tool — RS-232/RS-485 & Modbus RTU | DevicePoller',
      description: 'A desktop serial debugging assistant for RS-232 and RS-485: full port settings, text and HEX I/O, timeout or newline framing, CRC options, timed sends, reconnect and rule replies.',
      image: '/og/en.png',
      updatedAt,
    },
  },
  socket: {
    zh: {
      key: 'socket',
      locale: 'zh',
      path: '/socket-debugging/',
      htmlLang: 'zh-CN',
      languageName: '中文',
      ogLocale: 'zh_CN',
      title: 'TCP/UDP Socket 调试工具 — 收发与自动回复 | DevicePoller',
      description: '使用 DevicePoller 调试 TCP Server、TCP Client 与 UDP 会话：文本和 HEX 收发、定时发送、规则自动回复、日志导出与脚本复用，适合网络设备与工控协议联调。',
      image: '/og/zh.png',
      updatedAt,
    },
    en: {
      key: 'socket',
      locale: 'en',
      path: '/en/socket-debugging/',
      htmlLang: 'en',
      languageName: 'English',
      ogLocale: 'en_US',
      title: 'TCP/UDP Socket Debugging Tool — Send, Receive & Auto Reply | DevicePoller',
      description: 'Debug TCP Server, TCP Client and UDP sessions with DevicePoller: text and HEX I/O, timed sends, rule-based automatic replies, log export and reusable scripts for network and industrial protocol testing.',
      image: '/og/en.png',
      updatedAt,
    },
  },
};

export const pageOrder: PageKey[] = ['home', 'download', 'modbus', 'plcSimulator', 'serial', 'socket'];
export const locales: Locale[] = ['zh', 'en'];

export const allRoutes: RouteRecord[] = pageOrder.flatMap((key) => [
  routes[key].zh,
  routes[key].en,
]);

export function getRoute(key: PageKey, locale: Locale): RouteRecord {
  return routes[key][locale];
}

export function getAlternateRoute(key: PageKey, locale: Locale): RouteRecord {
  return routes[key][locale === 'zh' ? 'en' : 'zh'];
}

export function routeHref(key: PageKey, locale: Locale, hash = ''): string {
  return `${withBase(getRoute(key, locale).path)}${hash ? `#${hash}` : ''}`;
}

export function absoluteRouteUrl(route: RouteRecord): string {
  return `${SITE_ORIGIN}${withBase(route.path)}`;
}

export function absoluteAssetUrl(path: string): string {
  return `${SITE_ORIGIN}${withBase(path)}`;
}
