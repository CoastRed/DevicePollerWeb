import raw from '../config/site.json';

/**
 * 站点配置：把 site.json 中的 {version} 占位替换为当前版本号。
 * 带版本号的附件（Android APK/AAB、浏览器站点 zip）文件名随发版变化，
 * 用占位可保证发版只需改 site.json 的 version 一处。
 */
const resolve = (value: string) => value.replaceAll('{version}', raw.version);

const site = {
  ...raw,
  downloads: raw.downloads.map((d) => ({
    ...d,
    file: resolve(d.file),
    url: resolve(d.url),
  })),
};

export default site;
