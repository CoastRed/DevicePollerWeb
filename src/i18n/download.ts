import type { Locale } from '../config/routes';

export interface DownloadCopy {
  eyebrow: string;
  title: string;
  lead: string;
  tableAria: string;
  tableHead: string[];
  action: string;
  releasesPrefix: string;
  releasesLink: string;
  releasesSuffix: string;
  iosNotice: string;
  cards: { title: string; items: string[] }[];
  dataTitle: string;
  dataPrefix: string;
  dataPaths: { label: string; value: string }[];
  dataSuffix: string;
  faq: string;
  issues: string;
}

export const downloadCopy: Record<Locale, DownloadCopy> = {
  zh: {
    eyebrow: '下载 v{version}',
    title: '下载 DevicePoller',
    lead: '所有附件均托管在 GitHub Releases（与应用内自动更新同源，无需账号）。桌面端与 Android 请按平台选择；下载链接直接指向对应安装包。',
    tableAria: '下载文件列表',
    tableHead: ['平台', '形态', '文件', '说明', ''],
    action: '下载',
    releasesPrefix: '附件清单以 GitHub Releases 为准；如需查看历史版本或完整发布说明，访问',
    releasesLink: '全部 Releases',
    releasesSuffix: '。',
    iosNotice: 'iOS 暂不支持：当前版本未提供安装包，请使用 Android 或桌面端。',
    cards: [
      {
        title: '安装说明',
        items: [
          'Windows 安装版按用户安装，无需管理员权限，自带桌面与开始菜单快捷方式',
          'Linux 版为 AppImage：赋予执行权限（chmod +x）后直接运行',
          'macOS 版未签名、未公证，首次打开需在系统设置中允许',
          'Android 直接安装通用 APK；浏览器版解压到静态服务器后访问',
        ],
      },
      {
        title: '自动更新',
        items: [
          '桌面端启动约 5 秒后后台检查一次（可在设置页关闭）',
          '发现新版本会弹窗提示，可立即下载并重启应用完成更新',
          '也可随时在设置页手动检查；开发运行（dotnet run）不支持自动更新',
          'Android 与浏览器端不提供应用内更新，升级请重新下载安装',
        ],
      },
      {
        title: '系统要求',
        items: [
          'Windows 10 / 11（x64）；发布产物为自包含单文件，无需预装 .NET 运行时',
          'Linux 以 AppImage 架构为准（x64）；macOS 分 arm64 与 x64 两种安装包',
          'Android 覆盖 64 位与 32 位 ARM 设备；浏览器端需支持 WebAssembly',
        ],
      },
    ],
    dataTitle: '工程数据',
    dataPrefix: '自动更新只替换程序目录，工程数据保存在用户目录下的 SQLite 数据库中（',
    dataPaths: [
      { label: 'Windows', value: '%AppData%\\DevicePoller\\DevicePoller.db' },
      { label: 'Linux / macOS', value: '~/.config/DevicePoller/' },
      { label: 'Android', value: '应用沙箱' },
    ],
    dataSuffix: '），更新不受影响。',
    faq: '查看常见问题',
    issues: '遇到问题？提交反馈',
  },
  en: {
    eyebrow: 'Download v{version}',
    title: 'Download DevicePoller',
    lead: 'All packages are hosted in GitHub Releases, the same source used by in-app updates. No account is required. Choose the build for your desktop platform or Android; every link points directly to the matching artifact.',
    tableAria: 'Download files',
    tableHead: ['Platform', 'Build', 'File', 'Notes', ''],
    action: 'Download',
    releasesPrefix: 'The GitHub Releases list is authoritative. For older versions or complete release notes, visit',
    releasesLink: 'all releases',
    releasesSuffix: '.',
    iosNotice: 'iOS is not available yet: the current release provides no installable package. Use Android or a desktop build.',
    cards: [
      {
        title: 'Installation notes',
        items: [
          'The Windows installer is per-user, needs no administrator rights and creates desktop and Start menu shortcuts',
          'The Linux build is an AppImage: make it executable with chmod +x and run it',
          'macOS packages are unsigned and notarization pending; allow them in System Settings on first launch',
          'Install the universal APK directly on Android; extract the browser build onto a static web server',
        ],
      },
      {
        title: 'Automatic updates',
        items: [
          'Desktop apps check in the background about five seconds after startup and can disable this in Settings',
          'When a new version is found, the app can download it and restart to finish updating',
          'A manual check is also available in Settings; development runs with dotnet run do not support updates',
          'Android and browser builds have no in-app update flow; download and install the newer package manually',
        ],
      },
      {
        title: 'System requirements',
        items: [
          'Windows 10 / 11 (x64); releases are self-contained and require no preinstalled .NET runtime',
          'Linux uses the x64 AppImage; macOS provides separate arm64 and x64 installers',
          'Android builds cover 64-bit and 32-bit ARM devices; the browser build requires WebAssembly',
        ],
      },
    ],
    dataTitle: 'Project data',
    dataPrefix: 'Updates replace program files only. Project data stays in a SQLite database in the user data directory (',
    dataPaths: [
      { label: 'Windows', value: '%AppData%\\DevicePoller\\DevicePoller.db' },
      { label: 'Linux / macOS', value: '~/.config/DevicePoller/' },
      { label: 'Android', value: 'app sandbox' },
    ],
    dataSuffix: '), so updates do not affect it.',
    faq: 'View FAQ',
    issues: 'Need help? Report an issue',
  },
};

export function getDownloadCopy(locale: Locale): DownloadCopy {
  return downloadCopy[locale];
}
