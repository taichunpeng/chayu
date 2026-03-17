# 茶语 - 中式茶道指南 PWA

🍵 品味千年茶文化，30+种茶叶冲泡指南

## 功能特点

- **30+种茶叶品种**：涵盖绿茶、白茶、黄茶、乌龙茶、红茶、黑茶、花茶、柑橘茶、草本茶
- **多种冲泡方法**：热泡、冷泡、煮茶、闷泡、奶茶
- **智能计时器**：每泡精准计时，泡数自动切换，震动+声音提醒
- **新中式设计**：古典与现代融合，优雅的视觉体验
- **PWA支持**：可安装到桌面/手机，离线使用
- **品茶笔记**：记录每一次品茶的感受

## 快速部署到 GitHub Pages

### 方法一：使用 GitHub 网页界面

1. 登录 [GitHub](https://github.com)
2. 创建新仓库：`New Repository` → 命名为 `chayu-tea`
3. 选择 "Upload files" 上传本文件夹所有文件
4. 点击 "Commit changes"
5. 进入仓库设置 → Pages → Source 选择 "main branch"
6. 等待部署完成即可访问

### 方法二：使用 Git 命令行

```bash
# 克隆仓库
git clone https://github.com/你的用户名/chayu-tea.git
cd chayu-tea

# 或者初始化新仓库
git init
git add .
git commit -m "Initial commit"

# 添加远程仓库
git remote add origin https://github.com/你的用户名/chayu-tea.git

# 推送到 GitHub
git push -u origin main
```

### 启用 GitHub Pages

1. 进入仓库 → Settings → Pages
2. Source 选择 "Deploy from a branch"
3. Branch 选择 "main"，目录选择 "/ (root)"
4. 保存后等待 1-2 分钟

## 本地运行

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js
npx serve .

# 使用 PHP
php -S localhost:8000
```

然后访问 http://localhost:8000

## 茶叶数据

包含以下茶叶品种：

- **绿茶**：西湖龙井、碧螺春、黄山毛峰、信阳毛尖、安吉白茶
- **白茶**：白毫银针、贡眉/寿眉、白牡丹
- **黄茶**：君山银针、蒙顶黄芽
- **乌龙茶**：铁观音、大红袍、冻顶乌龙、东方美人、凤凰单丛
- **红茶**：正山小种、祁门红茶、滇红、英德红茶
- **黑茶**：普洱熟茶、普洱生茶、六堡茶
- **花茶**：茉莉花茶、茉莉银针、玫瑰花茶
- **柑橘茶**：陈皮普洱、陈皮茶
- **草本茶**：菊花茶、枸杞茶、老白茶、金银花茶、来凤藤茶

## 技术栈

- 纯 HTML/CSS/JavaScript
- PWA (Service Worker + Manifest)
- 响应式设计
- 新中式风格设计

## License

MIT License
