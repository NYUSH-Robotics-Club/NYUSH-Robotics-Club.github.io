# 社团网站日常维护

内容放在 [src/data](src/data)，图片放在 [public/images](public/images)。页面引用图片时从 `/images/` 开始写路径，省去 `public`。中文和英文请在同一次修改中补齐。

| 要更新的内容 | 改动位置 |
| --- | --- |
| 比赛、奖项、排名、工作坊、讲座 | [events.ts](src/data/events.ts) 里的 `EVENTS` |
| 战队简介、封面、代表成绩、官方公告 | [teams.ts](src/data/teams.ts) |
| 五个工作组的名称、顺序和说明 | [groups.ts](src/data/groups.ts)，编号按顺序生成 |
| 社交链接、邮箱、二维码和海报路径 | [socials.ts](src/data/socials.ts)，改邮箱或外部主页时也同步 [index.html](index.html) 内的组织信息 |
| 标题、按钮、招新文案、无障碍标签 | [zh.json](src/i18n/zh.json) 和 [en.json](src/i18n/en.json) 的同名键 |

## 设计红线

社团成员和维护网站的 Agent 在每次改动时都应遵守以下约定。

- **配色**统一使用 [src/styles.css](src/styles.css) 中的 CSS 变量。`--bg` 为纯黑 `#000000`，`--text` 为纯白 `#FFFFFF`，`--brand` 为上纽紫 `#4F0F87`。紫色仅用于局部强调。
- **布局与图标**靠留白和 `1px solid var(--line)` 细边框划分层级。严禁霓虹渐变、发光外晕和杂色社媒图标。社媒图标统一使用跟随 `currentColor` 的单色 SVG。
- **双语**同步更新 `src/i18n/zh.json` 和 `src/i18n/en.json` 的同名键，包含按钮、图片替代文本和无障碍标签。`src/data/` 中的双语内容也要同时填写 `zh` 和 `en`。
- **新增路由**时，在 [App.tsx](src/App.tsx) 注册页面，同步更新 [vite.config.ts](vite.config.ts) 的 `ROUTES`、[deploy.yml](.github/workflows/deploy.yml) 的静态外壳校验列表和 [sitemap.xml](public/sitemap.xml) 的网址。构建后确认 `dist/<路由>/index.html` 和 `dist/404.html` 均已生成。

## 新增比赛战绩

1. 在 `events.ts` 里复制同队的一条记录。为 `id` 取一个全站唯一、稳定的英文短名，使用小写字母、数字和连字符。首页标题和战队成绩都引用这个 ID。已有 ID 请保留，确保分享出去的链接（如 `/events/#rmul-2026-jiangsu`）持续有效。
2. 填写 `team` 和 `kind`。比赛用 `robomaster` 或 `vexu` 搭配 `competition`。校园活动用 `club` 搭配 `club`。
3. `dateISO` 填开始日期，格式为 `YYYY-MM-DD`。`date`、`title` 和 `body` 分别填写中英文日期、标题和回顾。首页会自动取最新四条，全站活动和战队页同步倒序更新。
4. 根据事实选择下表的字段。没有结果就删掉相应字段。正文只写经过，避免重复录入成绩。

| 结果类型 | 字段 | 可参考的现有记录 |
| --- | --- | --- |
| 正式奖项 | `awards`，每项填写 `prize`、`name`，可加 `detail`。用 `top: true` 指定优先展示的一项，默认第一项 | `rmul-2026-jiangsu` |
| 区域排名 | `ranking: { en, zh }` | `vex-asian-open-xian-2026` |
| 单场赛果 | `match: { en, zh }` | `sjtu-vex-u-2026` |

如需换首页战队代表成绩，把 `teams.ts` 的 `resultId` 指向新赛事的 ID。封面用 `photoId` 单独选择。类型检查会提示跨队引用、缺失图片或缺失赛果。

## 换照片

- 同内容、同尺寸换图，可直接替换原文件和对应的 `-700.webp`。换文件名更利于避开旧缓存。建议使用小写英文、数字与连字符。
- 新照片建议导出宽 1400 像素的 WebP 和宽 700 像素的缩略图，保持比例。更新 `events.ts` 中的 `img`、`imgSmall`、原图实际宽高 `imgW` 和 `imgH`、双语 `imgAlt`。没有小图就删掉 `imgSmall`。没有照片可省略整组字段，封面引用的赛事需保留原图。
- 主体偏下时可设 `focus: '50% 75%'`。缩略图会改变取景，灯箱始终展示完整原图。招新会第二张照片在 [PastEventInvolvementFair.tsx](src/pages/PastEventInvolvementFair.tsx)。
- 活动有详情页时，在 `to` 填写站内路径，例如 `/past-event-involvementfair`。

## 换招新二维码或海报

- 首页和微信页共用 [wechat.svg](public/images/wechat.svg)，当前内容来自旧图 `WeChatCode.webp` 的公众号二维码。更换时使用社团确认的正方形二维码，四周至少保留 **4 个码元宽的纯白静区**。也可放入新的高清 PNG，在 `socials.ts` 更新 `wechatQR`。
- 替换 [robotics_club_poster.webp](public/images/robotics_club_poster.webp) 即可更新首页灯箱，改变路径时同步 `recruitmentPoster`。海报里印刷的二维码属于图片本身，更换公众号时请一并核对。
- 打开首页 `/#join` 与 `/wechat-code/`，用微信确认两处扫码均指向正确的公众号。打开海报检查清晰度，按 Escape 检查焦点能否返回入口。

## 本地检查

使用和 CI 相同的 Node.js 20。首次运行或依赖变化后先执行 `npm ci`。

```sh
npx tsc --noEmit
npm run build
npm run preview
```

在预览地址切换中英文，检查桌面与手机宽度的图片、筛选和灯箱。从首页点击一条近期动态，确认能定位到完整记录。筛选校园活动，点进招新会回顾再返回，确认筛选和阅读位置保留。推送到 `main` 会触发正式部署，验收前保留在本地或开发分支。
