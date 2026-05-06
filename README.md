# 宝宝日记 PWA

一个本地优先的宝宝日记 Progressive Web App。应用不依赖后端接口，宝宝档案、成长记录、媒体附件都保存在浏览器本地 IndexedDB 中，并支持 ZIP / CSV 导入导出，适合单设备使用和家庭手动备份。

## 功能点

- PWA 安装：支持添加到手机桌面，支持离线访问。
- 宝宝档案：姓名、昵称、生日、性别、备注。
- 快捷记录：首页提供日记、喂养、睡眠、尿布、健康、成长、疫苗、里程碑快捷入口。
- 结构化记录：不同记录类型展示不同字段，例如喂养数量、睡眠时间、体温、身高、体重、疫苗下次提醒等。
- 媒体附件：记录可添加照片、视频、音频。
- 时间轴：按时间浏览所有记录，支持关键词搜索和类型筛选。
- 记录编辑：所有记录都支持编辑、保存修改、追加附件和删除。
- 统计汇总：今日记录、总记录、媒体附件、记录类型、最新成长、分类统计、月度摘要。
- 本地备份：支持导出完整 ZIP 备份，包含数据和媒体文件。
- 表格迁移：支持导出 / 导入 CSV 记录。
- 导入恢复：支持合并导入和覆盖恢复。
- 应用内提示：保存记录、保存档案后有弹框反馈。

## 技术栈

- Vue 3
- Vite
- IndexedDB
- Service Worker
- Web App Manifest
- JSZip
- PapaParse

## 项目结构

```text
src/
  components/       通用组件：顶部栏、底部菜单、弹框、记录列表、统计卡片
  composables/      业务组合函数：宝宝日记状态、弹框、PWA 安装
  constants/        菜单、记录类型、字段文案
  services/         IndexedDB、本地备份导入导出
  utils/            日期、下载等工具函数
  views/            菜单页面：宝宝记、记录、相册、统计、我的
  App.vue           应用壳
  main.js           入口
  styles.css        全局样式
public/
  manifest.webmanifest
  sw.js
  icons/
```

## 本地开发

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

默认访问：

```text
http://127.0.0.1:5173/
```

构建生产版本：

```bash
npm run build
```

本地预览生产构建：

```bash
npm run preview
```

## 部署到 GitHub Pages

本项目已经包含 GitHub Pages 自动部署 workflow：

```text
.github/workflows/deploy.yml
```

部署步骤：

1. 在 GitHub 创建一个新仓库，例如 `baby-diary`。
2. 把本地代码推送到 GitHub：

```bash
git remote add origin https://github.com/<你的用户名>/baby-diary.git
git branch -M main
git push -u origin main
```

3. 打开 GitHub 仓库页面，进入 `Settings` -> `Pages`。
4. 在 `Build and deployment` 中选择 `Source: GitHub Actions`。
5. 推送到 `main` 分支后，GitHub Actions 会自动执行：

```bash
npm ci
npm run build
```

6. 部署成功后，访问：

```text
https://<你的用户名>.github.io/baby-diary/
```

## GitHub Pages PWA 注意事项

- `vite.config.js` 会在 GitHub Actions 中自动把 `base` 设置为仓库名路径，例如 `/baby-diary/`。
- `manifest.webmanifest` 使用相对路径，适配 GitHub Pages 项目页。
- `Service Worker` 使用当前部署 scope 注册，适配 `https://<用户名>.github.io/<仓库名>/`。
- GitHub Pages 必须使用 HTTPS，满足 PWA 安装和 Service Worker 要求。
- 如果你修改仓库名，重新推送即可，workflow 会自动按新仓库名构建。

## 数据安全说明

所有数据默认保存在浏览器本地 IndexedDB 中。更换设备、清理浏览器数据或重装浏览器前，请先在“我的 -> 数据备份”中导出 ZIP 完整备份。
