# 年轮 · 博物馆介绍片

用 [Remotion](https://www.remotion.dev/) 制作的纸艺立体书介绍片，讲「年轮 · 一个人的成长博物馆」。

影像是 1920×1080、30fps、38.2 秒。木纹桌面、底部白底字幕、翻开的书页、彩色索引和胶片条，节奏按一条纸艺解说片的镜头来排：先放进一张卡片，再摊开空白书页，合上封面，然后立起展厅、年份和照片位，最后把「随便堆放的相册」和「被安放好的博物馆」并置。

六个空间是：序厅、初见、出发、远方、扎根、未完待续。另有一间内馆留给热爱。

## 运行

```bash
npm install
npm start
```

浏览器里打开 Remotion Studio，合成名是 `MuseumIntro`。

## 渲染

```bash
npm run render
```

成片写到 `out/museum-intro.mp4`。

抽一帧静帧：

```bash
npm run still
```

默认导出第 720 帧到 `out/preview.png`。换帧可以加上 `--frame=480`。

第一次渲染会下载 Remotion 自带的无头浏览器。中文使用系统里的微软雅黑、楷体和宋体，不需要额外字体文件。
