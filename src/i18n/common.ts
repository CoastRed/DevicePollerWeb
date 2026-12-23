import type { Locale, PageKey } from '../config/routes';

export interface FaqItem {
  q: string;
  paragraphs: string[];
  code?: string;
}

export interface FeatureLink {
  key: PageKey;
  label: string;
}

export const commonCopy = {
  zh: {
    header: {
      navLabel: '主导航',
      navFeatures: '功能',
      navSimulator: 'PLC 模拟器',
      navPlatforms: '跨平台',
      navFaq: '常见问题',
      download: '免费下载',
      switchLabel: '切换语言',
      switchText: 'English',
    },
    footer: {
      description: '跨平台工控联调调试工具：Modbus 主站轮询、点位监控、从站模拟、网络与串口调试。',
      productTitle: '产品',
      resourcesTitle: '资源',
      featureLinks: [
        { key: 'modbus', label: 'Modbus 调试' },
        { key: 'plcSimulator', label: 'PLC 模拟器' },
        { key: 'serial', label: '串口调试' },
        { key: 'socket', label: 'Socket 调试' },
      ] as FeatureLink[],
      download: '下载安装',
      latest: '最新版本下载',
      releases: '更新记录（GitHub Releases）',
      issues: '问题反馈',
      source: '产品项目主页（GitHub）',
      emailPrefix: '联系邮箱：',
      bottom: '当前为免费版 · 串口调试仅桌面端可用 · macOS 安装包未签名，首次打开需在系统设置中允许',
    },
    common: {
      homeLabel: '首页',
      freeDownload: '免费下载',
      viewFeatures: '查看功能',
      goDownload: '前往下载页',
      viewReleases: '查看更新记录',
      readMore: '了解详细能力',
      backHome: '返回首页',
      exploreEnglish: 'English version',
      exploreChinese: '中文版',
    },
    notFound: {
      title: '页面未找到 | DevicePoller',
      description: '您访问的 DevicePoller 页面不存在。',
      eyebrow: '404',
      heading: '页面未找到 / Page not found',
      text: '这个地址可能已更改或不存在。您可以返回首页，或前往下载页获取最新版本。',
      englishText: 'This address may have changed or no longer exists. Return to the homepage or visit the download page for the latest release.',
      download: '前往下载页',
      englishHome: 'English home',
    },
  },
  en: {
    header: {
      navLabel: 'Main navigation',
      navFeatures: 'Features',
      navSimulator: 'PLC Simulator',
      navPlatforms: 'Platforms',
      navFaq: 'FAQ',
      download: 'Free Download',
      switchLabel: 'Switch language',
      switchText: '中文',
    },
    footer: {
      description: 'Cross-platform industrial commissioning tools for Modbus polling, point monitoring, slave simulation, socket debugging and serial diagnostics.',
      productTitle: 'Product',
      resourcesTitle: 'Resources',
      featureLinks: [
        { key: 'modbus', label: 'Modbus Debugging' },
        { key: 'plcSimulator', label: 'PLC Simulator' },
        { key: 'serial', label: 'Serial Debugging' },
        { key: 'socket', label: 'Socket Debugging' },
      ] as FeatureLink[],
      download: 'Download & Install',
      latest: 'Download Latest Release',
      releases: 'Release Notes (GitHub Releases)',
      issues: 'Report an Issue',
      source: 'Product Repository (GitHub)',
      emailPrefix: 'Contact: ',
      bottom: 'Free to use · Serial debugging is desktop-only · macOS packages are unsigned; allow them in System Settings on first launch',
    },
    common: {
      homeLabel: 'Home',
      freeDownload: 'Free Download',
      viewFeatures: 'Explore Features',
      goDownload: 'Go to Downloads',
      viewReleases: 'View Release Notes',
      readMore: 'Explore Capabilities',
      backHome: 'Back to Home',
      exploreEnglish: 'English version',
      exploreChinese: '中文版',
    },
    notFound: {
      title: 'Page Not Found | DevicePoller',
      description: 'The DevicePoller page you requested could not be found.',
      eyebrow: '404',
      heading: 'Page not found / 页面未找到',
      text: 'This address may have changed or no longer exists. Return to the homepage or visit the download page for the latest release.',
      englishText: '这个地址可能已更改或不存在。您可以返回中文首页，或前往下载页获取最新版本。',
      download: 'Go to Downloads',
      englishHome: '中文首页',
    },
  },
} satisfies Record<Locale, unknown>;

export function getCommonCopy(locale: Locale) {
  return commonCopy[locale];
}
