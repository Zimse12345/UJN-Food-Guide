# 济大恰饭指南 v1.7.5

[在线使用](https://zimse12345.github.io/UJN-Food-Guide/) · [GitHub 仓库](https://github.com/Zimse12345/UJN-Food-Guide)

**完整解压后，双击 `index.html` 即可开始选餐。** 网页按目录分发。请将入口、四个脚本、两份样式表和 `assets` 图片目录一起复制，保留子目录结构。浏览菜单、随机选餐、收藏和评分都可以离线使用。

本指南收录济南大学本校区 1、2、3、8、9 号食堂的 39 组窗口和 49 道菜品。项目由学生制作，部分价格为预设值，部分配图为同类菜品示意，实际供应和价格以食堂当日信息为准。

## 选餐与评价

- **不知道吃什么**　点首页「帮我选一顿」，也可以按食堂、预算和口味筛选。每页最多显示 24 项。
- **想留个评价**　点菜品旁的「写评价」或右上角的「我要评分」。鼠标移到第几颗星就预览几星，移开恢复原分数。点击选定后提交，可在「我的评价」修改或删除。
- **想保留记录**　收藏、评价和自己添加的内容保存在当前浏览器。换设备、移动网页或清理浏览器数据前，可以在页尾点「导出我的数据」备份。

## 让大肥鱼推荐菜品

左键点击右下角的大肥鱼打开聊天，按住可以拖动，右键打开设置。手机上可从聊天框右上角进入设置。

此公开版不含默认密钥。使用聊天时需要联网，在设置里填入自己的 DeepSeek API Key 并保存。

只按已标注的辣度筛选，未标注的菜品不推断辣度。试着问「预算 10 元以内，推荐两道不辣的菜」。点击回复里的菜品卡片可以看详情。吃完后说「第二道很好吃」，大肥鱼会根据反馈给出星级并记录评价，你可以改分或撤销。

聊天会把对话内容发送给 DeepSeek。请求推荐时还会发送菜单、价格、文字评价等信息，图片留在本地。

## 聊天连接不上时

如果浏览器限制直连，可以在解压后的目录里打开终端，使用 Python 3.9 或更高版本启动本机服务，无需安装第三方依赖。

| 系统 | 启动命令 |
| --- | --- |
| macOS / Linux | `python3 server.py --open` |
| Windows | `py -3 server.py --open` |

浏览器会自动打开本机页面。直接打开的文件和本机服务使用各自的浏览器存储。使用期间保持终端开启，按 `Ctrl+C` 即可停止。

## 资料与署名

- 菜品和窗口资料可在页尾「资料与图片来源」查看。校园照片来自[济南大学官网](https://www.ujn.edu.cn/info/1015/325503.htm)。照片出处见 [校园图片记录](assets/campus-sources.json) 和 [菜品与窗口图片记录](assets/food/sources.json)。
- 桌宠原型「溟月」由上善无形创作，鲸鱼娘形象由 ZipZipPipe 设计。[吃白饭立绘](https://github.com/Sutera-Diffusus/dsh-whale-musume/blob/main/assets/generated/dsh-whale-state-daily-eat.webp) 来自 Sutera-Diffusus 的鲸鱼娘项目，按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 非商业分享。原项目许可保留在网页内。

- GitHub 标志取自 [Primer Octicons](https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg)，许可说明随标志保留在 HTML 内。
