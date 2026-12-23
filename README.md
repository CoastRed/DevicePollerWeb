# DevicePoller 官方网站

DevicePoller（跨平台工控联调调试工具）的中英文静态站，需求见同目录 `PRD.md`。

## 本地运行

```shell
npm install
npm run dev       # 本地开发预览
npm run build     # 构建到 dist/
npm run seo:check # 检查双语页面、hreflang、结构化数据、Sitemap 与站内链接
npm run preview   # 本地预览构建产物
```

## 内容与单点配置

版本号、下载链接与各平台安装说明只在 `src/config/site.json` 维护：

- `version`：当前发布版本号（须与 GitHub Releases 最新版一致）
- `downloads`：下载页矩阵；`groupEn` / `archEn` / `kindEn` / `descEn` 是对应英文文案
- `taglineEn`：英文站点描述
- `repoUrl` / `releasesUrl` / `releasesLatestUrl` / `issuesUrl`：源码、分发与反馈链接
- `supportEmail`：页脚联系邮箱，空值时不显示
- `verification`：Google、Bing、百度站长验证码；为空时不输出对应 meta 标签

桌面端附件用 `releases/latest/download/<固定文件名>`（Velopack 产物名不带版本号，始终指向最新版）；Android APK/AAB 与浏览器 zip 文件名含版本号，用 `releases/latest/download/DevicePoller-{version}-...` 形式，发版只需改 `version`。

发版同步清单：Releases 发布新版 → 改 `site.json` 的 `version`（附件命名有变时同步 `downloads`）→ 推送 `main` → 核对中英文下载页链接可达。

## 部署与 SEO

站点由 GitHub Actions 自动构建并部署到 GitHub Pages：

- 中文首页：<https://coastred.github.io/DevicePollerWeb/>
- 英文首页：<https://coastred.github.io/DevicePollerWeb/en/>
- 公开仓库：<https://github.com/CoastRed/DevicePollerWeb>
- 工作流：`.github/workflows/deploy-pages.yml`
- 推送到 `main` 自动发布，也可在 GitHub Actions 页面手动运行 `Deploy to GitHub Pages`

站点使用 `/DevicePollerWeb/` 子路径。页面路由、标题、描述、canonical、hreflang、OG 图片和更新时间集中在 `src/config/routes.ts`；站内链接和静态资源统一通过 `src/utils/url.ts` 的 `withBase` 生成。新增站内链接或 `public/` 资源时不能使用裸根路径 `/...`。

`/sitemap.xml` 在构建时由 `src/pages/sitemap.xml.ts` 根据路由清单生成，包含中英文 `xhtml:link` 替代关系；不要恢复手工维护的静态 Sitemap。若以后绑定自定义域名，需同步修改 `astro.config.mjs`、`src/config/routes.ts`、`public/robots.txt` 和相关规则。

### 搜索引擎验证

1. 分别建立 URL 前缀资源 `https://coastred.github.io/DevicePollerWeb/`（Google Search Console、Bing Webmaster Tools、百度搜索资源平台）。
2. 把平台提供的验证码填入 `site.json` 的 `verification.google` / `verification.bing` / `verification.baidu` 并部署。
3. 提交 `https://coastred.github.io/DevicePollerWeb/sitemap.xml`；Bing 可直接从 Google Search Console 导入。
4. 项目地址是 GitHub Pages 共享子域，无法控制 `coastred.github.io/robots.txt` 根文件；本项目的索引控制依靠页面 `robots` meta 与 Sitemap。

## 双语文档结构

```text
src/
├── config/
│   ├── routes.ts           # 12 个双语页面的路径、SEO 元数据与 hreflang 映射
│   ├── site.json           # 版本、下载矩阵与验证码单点配置
│   └── site.ts             # 渲染时替换 {version} 占位
├── content/features.ts     # Modbus、PLC 模拟器、串口、Socket 四类专题页双语文案
├── i18n/                   # 导航、页脚、首页、下载页与 404 双语文案
├── components/
│   ├── Header.astro        # 语言切换与本地化导航
│   ├── Footer.astro        # 专题页与产品 GitHub 交叉链接
│   └── pages/              # HomePage / DownloadPage / FeaturePage 共享渲染组件
├── layouts/BaseLayout.astro# 元数据、JSON-LD、canonical、hreflang、验证标签
├── pages/
│   ├── en/                 # 英文首页、下载页与四个专题页
│   ├── *.astro             # 中文首页、下载页与四个专题页
│   ├── sitemap.xml.ts      # 动态双语 Sitemap
│   └── 404.astro           # 双语文案、noindex 的静态 404
└── utils/url.ts            # Astro base 路径拼接
```

中英文路由一一对应；中文位于根路径，英文位于 `/en/`，`x-default` 指向中文页。语言切换只提供明确链接，不根据浏览器语言自动跳转。

## 素材

- `public/og/zh.png`、`public/og/en.png`：1200×630 中英文社交分享图。
- `public/screenshots/`：v0.1.0 应用真实界面截图；桌面端为完整捕获窗口，含平板与手机截图。界面大改后按同名文件替换即可。

## 口径红线

功能宣称以 `DevicePoller/docs/` 现行 PRD、串口 PRD、Socket 计划书、移动端 PRD 与联调指南为基线：

- 不宣传 S7/MC/Fins、曲线图、数据录制回放、压力测试、波形绘图、协议帧解析、串口↔Socket 透传
- 不出现开源、价格与购买表述（当前免费使用；源码仓库已公开但未声明开源许可证，不作开源宣称）
- 串口调试标注仅桌面端；macOS 标注未签名未公证；Android 标注无应用内自动更新
- iOS 当前版本未提供签名 IPA，明确写「暂不可安装」
- 浏览器端通信调试分组隐藏，不作为卖点宣传

详见 `PRD.md` 禁宣清单。
