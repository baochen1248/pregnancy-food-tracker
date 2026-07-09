# 孕吐饮食记录部署说明

这是一个纯静态 H5/PWA 页面，发布 `site` 目录即可。

## 推荐：GitHub Pages

1. 在 GitHub 创建一个新仓库，例如 `pregnancy-food-tracker`。
2. 把 `site` 目录里的文件上传到仓库根目录。
3. 进入仓库 `Settings` -> `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main` / root。
6. 等待 GitHub Pages 给出 `https://用户名.github.io/仓库名/`。

## 也可以用 Vercel / Netlify

把 `site` 目录作为静态站点发布即可，不需要构建命令。

## 注意

当前体验版的数据保存在浏览器本机 localStorage，不会自动同步到配偶手机。
如果需要夫妻同步，需要增加后端或云数据库。
