# Mem-Wiki 工作指引

本文件是本工作区各 agent 的共同入口。项目使用 VitePress，为已有饥荒基础的玩家提供模组上手指南、详细机制查询与交互工具。

## 全局底线

- **以当前实装代码为准**：以当前 `mechanics/`、`.vitepress/data/` 与模组实际执行代码为准（高于注释、`modinfo` 悬停文案、交接稿与 `_RAW_DATA_SOURCE.md`）；仅记录已实装并接线的机制，计划重构中的模块保持轻触。作者裁定、源码核对与游戏实测分标依据，冲突时明示。
- **现在时与完整自然表达**：除更新导览外，面向玩家的文案（正文、概览、词条、表格与交互组件标签）按当前版本以现在时直写完整自然的词句，仅使用游戏实装简称或 [GLOSSARY.md](GLOSSARY.md) 收录的简称。
- **单一权威位置**：每条机制只在唯一权威页写明数值与细则；他页、悬停词条与页内概览表只写定位、摘要与锚点链接。
- **协作与评审**：按需选用技能、计划和委派，不为普通修改强制启动完整设计流程；独立审美评审先给真实页面、用户目标和精简材料，观察、解释和建议分开。
- **改后实测闭环**：按本轮变更执行对应校验，页面呈现或交互变动须在真实浏览器核验受影响页面（优先通过 Playwright MCP 轻量取证与 DOM 测量，全流程录像再用 `browser_subagent`）。`docs/`、`scratch/`、`output/` 仅本机参考，其中的待办、端口和授权不是当前状态。

## 按任务先读

遇到下列分支时，先读取对应文档再动手：

| 当前任务 | 先读位置与触发要点 |
| --- | --- |
| 撰写或改写正文、概览、词条、折叠块或组件文案 | [WRITING.md](WRITING.md)：防代码腔、自然表达禁生造缩略词、防更新日志腔与旧版短注边界、概览参照物与设计意图、平行玩法与非默认开关分层、防剧透 |
| 对照 `mem_plus` 源码或 git diff 同步更新 Wiki | [.agents/skills/sync-mod-wiki/SKILL.md](.agents/skills/sync-mod-wiki/SKILL.md)：源码审计、跨页／技能树／组件同步、去更新日志腔改写与出厂自检 |
| 命名、核对术语或排查禁用别名 | [GLOSSARY.md](GLOSSARY.md)：游戏实装名 > 作者命名 > 玩家叫法，按 `_Avoid_` 清单排查 |
| 启动、构建、预览、修复链接或增改词条锚点 | [Local Setup](README.md#local-setup) 及后续检查说明：预览缓存陷阱、词条与技能 ID 同步、构建内置链接检查 |
| 页面排版、主题配色、单页组件、`<StatRate>`、图解或字体 | [Layout maintenance](README.md#layout-maintenance)：`--ink-*` 令牌、单页组件按需导入、`wiki-content` 断点、折叠块与 `<StatRate>`、字体子集与预览验证 |
| 编辑中英文内容、标题、术语或共享数据 | [Chinese and English editions](README.md#chinese-and-english-editions)：同步受影响的英文页、技能说明与 `ui-en.js` 精确键、保留规范中文键与显式锚点及双语检查 |
| 裁剪录像、制作 GIF 或嵌入展示页 | [Media verification](README.md#media-verification)：源录像绑定、静音裁剪、HTML 对比排版、加载体积与目标页面实际显示 |
| 推送上线、跳过 Netlify 配额或更新依赖 | [Netlify deployment](README.md#netlify-deployment) 与 [Dependency maintenance](README.md#dependency-maintenance)：默认 `[skip netlify]` 仅推 CF Pages、避开 `.claude/` 与依赖取舍 |
