# Aurevia 美容设备商城前端

Vue 3 + Nuxt 4 + TypeScript。字体、图标和 WebP 图片随项目提供。

## 本地开发

使用 Node.js 22.12+ 或更新的 LTS 版本，执行 npm ci 安装依赖。

- npm run dev -- --host 127.0.0.1 --port 3210 启动 http://127.0.0.1:3210/
- npm run typecheck 检查类型
- node check.mjs 在本机 Chrome 测试上述地址，需要先启动开发服务。测试使用独立浏览器上下文。
- npm run generate 将首页和商品详情页预渲染到 .output/public
- npm run build 生成 Nuxt 服务端部署包

## 内容维护

- app/catalog.ts 管理六个分类、十二款样品、服务文案、示例汇率和购物袋状态。分类卡进入可排序的独立分类页，路径由分类名生成。
- app/pages/index.vue 管理节日海报、商品网格与首页各分区。app/pages/shop/[[category]].vue 管理目录，app/components 包含商品卡、横滑商品列表、工作室选配、营业额试算、学习清单和 FAQ。app/pages/products/[slug].vue 是详情模板。
- app/app.vue 包含导航、站点品牌、搜索、收藏与购物袋。app/style.css 管理配色、字体和断点。
- public 目录存放原创概念图和标志。页面标题在 nuxt.config.ts 和详情模板中。

## 上线前

Aurevia 是临时品牌。设备图为 AI 概念图，型号、价格、汇率、热销排序、免邮范围、保修、培训与客服时段均为演示数据，需核实替换。节日海报、顶栏及首屏服务文案也需同步修改。咨询单仅下载至本地，不发送也不创建预约。工作室搭配通过商品 slug 引用，修改 slug 时需同步更新。营业额试算按四周计算，未扣除任何成本。

收藏、币种和购物袋只存于当前浏览器的 localStorage。下载询价单只生成本地文本文件。尚未对接商品库存、实时汇率、客户询价、订单或支付服务。

## 视频与采购指南

- 首页 /#films、视频库 /videos共用 app/films.ts 和 app/components/FilmDialog.vue。首页展示区由 StudioFilm.vue 控制播放，离屏、弹窗或切换后台时暂停，开启减少动态效果后默认手动播放。
- public/films 为 Mixkit Stock Video Free License 实拍素材，剪辑为 720p 静音片段并提取视频帧作为封面。仅作护理场景展示，与商品型号和客户评价无关。旧版概念片保存在 tools/concepts，不随网站发布。
  - https://mixkit.co/free-stock-video/a-skilled-masseuse-rubs-a-crystal-clear-tube-as-beauty-52171/
  - https://mixkit.co/free-stock-video/a-young-woman-receive-a-face-cleaning-by-a-skilled-52146/
  - https://mixkit.co/free-stock-video/a-young-woman-receives-a-face-treatment-under-the-red-52164/
- app/components/BuyingGuide.vue 包含采购清单和备注下载，备注仅保留在当前页面内，不会上传。
