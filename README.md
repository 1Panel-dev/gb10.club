# GB10.club

中文版 GB10 桌面 AI 超算选型与组网指南。双击 `index.html` 即可本地预览，图片、字体和交互脚本均随站提供。访问厂商官网、测评文章和视频需要联网。

## 维护与部署

- `index.html` 包含导航、硬件参数、8 款机型、两套组网方案、实测数据与微信咨询弹窗。
- `style.css` 定义响应式布局与机型轮廓。更换产品图片后，可在对应机型的 CSS 类中调整 `clip-path`。
- `app.js` 处理首屏切换、手势、锚点导航、产品视图、拓扑与照片切换、弹窗及 Canvas 电路图。
- `assets/images/wecom-qrcode.png` 是底部和弹窗共用的二维码，与参考页原图一致。
- 部署时将 `index.html`、`style.css`、`app.js`、`assets/`、`robots.txt`、`sitemap.xml` 一同放在静态站点根目录即可。无需 Node.js、构建步骤或后端服务。站点规范地址为 `https://gb10.club/`，域名解析和证书在托管环境中配置。

## 参数与实测来源

- [NVIDIA DGX Spark 硬件手册](https://docs.nvidia.com/dgx/dgx-spark/hardware.html) 和 [产品规格](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) 提供 128 GB 版本的硬件参数。厂商产品卡片直接链接至各自官网。
- [NVIDIA 多节点布线指南](https://build.nvidia.com/spark/connect-multiple-sparks/cable-devices) 提供组网说明。
- [1Panel 双机报告](https://1panel.cn/blog/dual-gb10-deepseek-v4-flash-benchmark.html) 记录了 WorkBuddy 办公环境的两周验证。
- 四机组网与部署步骤参见 [1Panel 四机部署方案](https://1panel.cn/blog/1panel-ai-appliance-plan4-benchmark.html)。页面中的 AI 编程实测数据来自 DeepSeek-V4.1-Flash 的 10 路并发复测，每个请求输入 84K Token、输出 1K Token，缓存命中率为 90%。

## 素材来源

- 产品图、双机与集群照片、[咨询二维码](https://1panel.cn/images/wecom-qrcode.png) 来自 [1Panel for GB10](https://1panel.cn/1panel-for-gb10.html) 和上述测评配图。
- [DGX Spark 整机图](https://images.squarespace-cdn.com/content/v1/6791382e0dea4358497f5875/00f9212b-7afa-43c7-8b94-1b5fd3c542de/workstation-dgx-spark-3-4-angle-on-black-background.jpg?format=2500w) 与 [NVIDIA GB10 芯片图](https://www.nvidia.com/content/dam/en-zz/Solutions/dgx-spark/nvidia-gb10-grace-blackwell-superchip@2x.png) 已保存至 `assets/images/`。首屏及拓扑图中的设备为示意，实际组合见实拍。
- 站点标志、图标与电路纹理由 SVG 及 Canvas 绘制。Space Grotesk 字体采用 SIL Open Font License 1.1，许可见 `assets/fonts/OFL.txt`。
- 第三方产品图和商标归各自权利人所有。公开发布前请核对图片使用授权。
