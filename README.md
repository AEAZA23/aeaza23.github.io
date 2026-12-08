# 余白 · Yubai

一个简约、安静、没有框架的个人博客。原生 HTML、CSS 与少量 JavaScript 手工写成，可直接托管在 GitHub Pages。

## 线上地址

<https://aeaza23.github.io/>

## 页面

- `index.html` — 首页：自我介绍、精选文章、关于与联系方式
- `writing.html` — 文章索引
- `about.html` — 关于作者与本站
- `posts/` — 三篇示例文章
- `feed.xml` — RSS 订阅
- `sitemap.xml` / `robots.txt` — 搜索引擎配置
- `404.html` — 自定义错误页

## 本地预览

在项目目录中启动任意静态文件服务器：

```bash
# 如果你安装了 Python
python -m http.server 8080

# 或者使用 Node.js
npx serve .
```

然后访问 `http://localhost:8080`。

> 直接双击 `index.html` 也能浏览大部分内容，但 RSS、字体和主题切换在本地文件协议下可能有差异，建议用本地服务器。

## 如何写一篇新文章

1. 复制 `posts/walking-the-city.html`，重命名为新的文件名（建议英文短横线命名）。
2. 修改标题、`<meta name="description">`、正文、日期、阅读时间与文末署名。
3. 在 `writing.html` 和 `index.html` 的文章列表中加入链接。
4. 如果希望 RSS 读者收到更新，在 `feed.xml` 中复制一个 `<item>` 并修改。
5. 更新 `sitemap.xml` 中的 `<lastmod>` 与文章地址。

## 如何改成你自己的博客

- **站名与笔名**：全站搜索「余白」「Yubai」，替换成你的名字与站点名。品牌首字在 `<span class="brand-mark">余</span>`。
- **GitHub 链接**：搜索 `data-github-link`，把 `https://github.com/` 改成你的主页。
- **头像**：在 `index.html` 与 `about.html` 中，把 `<div class="portrait-frame no-photo">` 替换为：
  ```html
  <div class="portrait-frame">
    <img src="assets/avatar.jpg" alt="你的名字">
  </div>
  ```
- **配色**：修改 `assets/style.css` 顶部 `:root` 中的 `--paper`、`--ink`、`--accent`。
- **首页大标题**：修改 `index.html` 中 `.hero h1` 的文字。

## 设计说明

- 暖白纸色 `#f3f0e8`，墨色 `#191816`，朱砂色 `#b34325`
- 标题使用系统衬线字体，正文使用系统无衬线字体，不加载外部字体
- 支持深色模式、键盘导航、`prefers-reduced-motion`、阅读进度与 RSS
- 没有追踪脚本、广告或第三方依赖

## 部署

本站通过 GitHub Pages 发布。推送到仓库的 `main` 分支后，在仓库 **Settings → Pages** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)` 即可。

`.nojekyll` 已包含在仓库中，用于跳过 Jekyll 构建。

## 许可

文字与图片版权归作者所有。页面代码可自由参考与修改。
