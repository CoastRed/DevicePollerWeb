# DevicePoller 官方网站

DevicePoller（跨平台工控联调调试工具）的官方静态站，需求见同目录 `PRD.md`。

## 本地运行

```shell
npm install
npm run dev      # 本地开发预览
npm run build    # 构建到 dist/
npm run preview  # 本地预览构建产物
```

## 内容与单点配置

全站版本号、下载链接、各平台安装说明只在 `src/config/site.json` 一处维护：

- `version`：当前发布版本号（须与 GitHub Releases 最新版一致）
- `downloads`：下载页平台矩阵；`url` 直接指向 Releases 附件，`file` 与 `url` 中可用 `{version}` 占位（由 `src/config/site.ts` 渲染时替换）
- `repoUrl` / `releasesUrl` / `releasesLatestUrl` / `issuesUrl`：源码、分发与反馈链接
- `supportEmail`：页脚联系邮箱，目前为空占位（填入真实邮箱后页脚自动显示）

桌面端附件用 `releases/latest/download/<固定文件名>`（Velopack 产物名不带版本号，始终指向最新版）；Android APK/AAB 与浏览器 zip 文件名含版本号，用 `releases/latest/download/DevicePoller-{version}-...` 形式，发版只需改 `version`。

发版同步清单：Releases 发布新版 → 改 `site.json` 的 `version`（附件命名有变时同步 `downloads`）→ 重新构建部署 → 核对下载页链接可达。

## 部署

站点由 GitHub Actions 自动构建并部署到 GitHub Pages：

- 线上地址：<https://coastred.github.io/DevicePollerWeb/>
- 公开仓库：<https://github.com/CoastRed/DevicePollerWeb>
- 工作流：`.github/workflows/deploy-pages.yml`
- 推送到 `main` 自动发布；也可在 GitHub Actions 页面手动运行 `Deploy to GitHub Pages`

站点部署在项目子路径 `/DevicePollerWeb/`。站内链接和静态资源统一通过 `src/utils/url.ts` 的 `withBase` 生成；新增站内链接或 `public/` 资源时不要使用裸的根路径 `/...`。若以后绑定自定义域名，需要同步修改 `astro.config.mjs` 的 `site`/`base`、`public/robots.txt`、`public/sitemap.xml` 和站内路径规则。
## 结构

```text
src/
├── config/site.json        # 单点配置（版本/链接/下载矩阵）
├── config/site.ts          # 渲染时替换 {version} 占位
├── layouts/BaseLayout.astro# SEO/OG/结构化数据/页眉页脚
├── components/             # Header / Footer
├── pages/index.astro       # 首页（Hero/痛点对比/三大能力/模拟器/点位监控/跨平台（可切换卡片）/类型表/FAQ）
├── pages/download.astro    # 下载页（桌面 + Android + 浏览器矩阵、安装与更新说明）
└── styles/global.css       # 品牌令牌（浅色主题，主色 #2563EB）
public/screenshots/         # v0.1.0 应用真实界面截图（桌面 5 页 + 平板 + 手机 3 页）
```

英文站为二期：新建 `src/pages/en/` 复用布局与组件即可，当前仅中文。

## 截图素材

`public/screenshots/` 桌面端 5 张均为直接运行 v0.1.0 应用完整捕获的窗口（2560×1549，含底部状态栏，仅去除窗口外框的 9px 黑边）：

- `plc-client.png`（Hero 主图）、`monitor.png`、`simulator.png`、`socket-session.png`、`serial-debug.png`
- `tablet.png`、`phone-connections.png`、`phone-connection.png`、`phone-socket.png`

界面大改后按同一命名替换即可，页面无需改动。

## 口径红线

功能宣称以 `DevicePoller/docs/` 现行 PRD、串口 PRD、Socket 计划书、移动端 PRD 与联调指南为基线：

- 不宣传 S7/MC/Fins、曲线图、数据录制回放、压力测试、波形绘图、协议帧解析、串口↔Socket 透传
- 不出现开源、价格与购买表述（当前免费使用；源码仓库已公开但未声明开源许可证，不作开源宣称）
- 串口调试标注仅桌面端；macOS 标注未签名未公证；Android 标注无应用内自动更新
- iOS 当前版本未提供签名 IPA，明确写「暂不可安装」
- 浏览器端通信调试分组隐藏，不作为卖点宣传

详见 `PRD.md` 禁宣清单。
