# 老板别慌，这局我来 · 小店经营冒险

中文互动作品集：从餐饮商家的营销需求出发，展示 AI 视频创意、视频模板复用与产品运营判断。

[进入互动作品](https://cherry-22-ai.github.io/ai-marketing-story/)

包含二维互动故事、六条真实视频、本人判断与 AI 辅助分工、两组迭代证据，以及八页调研报告。案例默认加载轻量视频，可切换原片；进度和已看记录保存在当前浏览器。

页首“蛋小二”与播放按钮使用固定SVG。故事配乐采用预混MP3流式播放，开启后可暂停/继续/重试；声音只保留底部一处控制，必要状态在其下方显示；如果手机浏览器拦截有声播放，点击底部播放控制区的“点按开启声音”。声音开关会记住你的选择。加载配乐不阻塞故事，网页不能检测手机硬件静音开关或保证所有网络均可达。

## 网站结构

```text
index.html       地图首页与内容导航
story.html       按需打开的故事、案例与报告阅读器
assets/
  css/           样式
  js/            播放器、内容与动画脚本
  images/        插画、视频封面与证据
  audio/         配乐
  fonts/         字体
  videos/
    playback/    轻量播放视频
    originals/   原片与对照素材
.nojekyll        静态资源直接发布
```

GitHub Pages 使用现有仓库的 `main / root`。更新时保留根目录文件名和资源路径；不要只上传首页、改动哈希文件名，或把网站包再套一层文件夹。

## 维护

本仓库存放构建后的静态网站。制作项目的源文件为 `outputs/ai-marketing-film/adventure.html`、`adventure.css`、`adventure.js`、`adventure-player.css`、`content.js`及共享播放器文件。

在制作项目根目录运行：

```sh
python3 outputs/ai-marketing-film/scripts/build-adventure.py
python3 outputs/ai-marketing-film/scripts/package-adventure.py --date YYYYMMDD
```

构建输出 `outputs/github-pages/ai-marketing-adventure/` 和单文件 `老板别慌-小店经营冒险.html`。完成相应浏览器验证后，将网站目录内容更新到本仓库根目录；发布前检查远端最新提交，发布后验证正式入口。离线大 HTML 保留在交付目录，不上传此仓库。

## 素材与表达

地图为 AI 生成插画，六案例使用项目原片；本人判断与 AI 辅助工作分别说明。菜单替换交互展示可换内容、固定结构与校验点。耗时记录为个人实践描述，不代表商家总体平均或经营增长。

配乐：Fluffing a Duck / Carefree — Kevin MacLeod（incompetech.com），[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，含片段剪辑及音量调整。引擎、字体许可保留在 `story.html`；GSAP / ScrollTrigger 3.13.0 许可说明保留在本地脚本头部。
