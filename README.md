# Yusong Zhao — Academic Homepage

这是一个可直接部署到 GitHub Pages 的纯静态学术主页，版式参考了 [Zhijie Zheng](https://zheng977.github.io/) 和 [Jon Barron](https://jonbarron.info/) 的主页。页面不需要安装依赖，也不需要构建。

## 修改自己的内容

绝大多数内容都集中在 [`data.js`](data.js)：

- `profile`：姓名、头像、个人简介和外部链接
- `news`：新闻
- `projects`：项目
- `research`：论文或技术报告
- `education`：教育经历
- `experience`：实习或工作经历
- `honors`：荣誉与活动
- `skills`：编程语言和熟悉的模型

当前内容已经依据 2026 年 7 月更新的 `CV_zys.pdf` 填写。官网不展示投稿状态；论文正式公开后，可以在 `research` 中继续补充完整作者列表、发表信息或项目页面。

发布 `data.js` 的更新时，同时修改 `index.html` 中 `data.js?v=...` 的版本值，让浏览器请求新版数据。

图片放在 `assets/` 目录，再在 `data.js` 中填写相对路径，例如 `assets/profile.jpg`。目前头像直接使用你的 GitHub 公开头像。

## 本地预览

直接双击 `index.html` 即可。也可以在该目录运行：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 部署到 GitHub Pages

1. 在 GitHub 新建公开仓库 `beingbetter11643.github.io`。
2. 将本目录里的所有文件提交并推送到仓库的 `main` 分支。
3. 在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，分支选择 `main`，目录选择 `/ (root)`。
4. 稍等片刻后访问 `https://beingbetter11643.github.io/`。

如果仓库名称不是 `beingbetter11643.github.io`，它会作为项目站点发布，网址中还会包含仓库名。
