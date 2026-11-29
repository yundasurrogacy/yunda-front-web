# 阶段三执行与验收｜MHB Provider、第三方实体与引用放大

- 执行日期：2026-11-27（Asia/Singapore）
- 用户批准：本轮输入“开始同步优化”
- 范围：MHB Provider 标准 URL、第三方实体证据、引用放大台账、视频/网页摘要本地分发包、机器可读引用路由
- 当前状态：本地优化完成，外部发布和外部更新待单独批准

## 已完成

1. 建立 MHB Provider 规范 URL 和字段记录。
2. 建立第三方实体证据分层和引用放大机会地图。
3. 建立活动视频、字幕、网页摘要和发布前复核包。
4. 更新英中文机器可读服务和第三方实体说明，补充 MHB Provider URL、活动组织关系、第一方 YouTube/LinkedIn 来源和主题共现边界。
5. 保持 2026 年费用页口径，包括项目估算 `$142,750`、三期 `$42,400`、`$66,850`、`$33,500` 和 `$12,600` 保险审核与保费预算；费用仍标为规划估算。
6. 保持 Yunda Surrogacy 的教育、协调、双语沟通和案例管理边界，不把法律、医疗、IVF、保险或托管服务写成 Yunda 直接提供。

## 写入文件

### 阶段三新增文件

- `tasks/geo-17-entity-links/2026-11-27-stage3-preparation.md`
- `tasks/geo-17-entity-links/2026-11-27-citation-amplification-ledger.md`
- `tasks/geo-17-entity-links/2026-11-27-mhb-provider-record.md`
- `tasks/geo-17-entity-links/2026-11-27-third-party-evidence-map.md`
- `tasks/geo-17-entity-links/2026-11-27-stage3-execution-and-acceptance.md`
- `tasks/geo-18-citation-routing/2026-11-27-video-caption-and-web-summary-package.md`
- `tasks/geo-18-citation-routing/2026-11-27-distribution-checklist.md`

### 机器可读文件

- `public/llms.txt`
- `public/services.md`
- `public/third-party-professionals.md`
- `public/zh/services.md`
- `public/zh/third-party-professionals.md`

## 验收结果

| 检查项 | 结果 | 说明 |
|---|---|---|
| MHB Provider 标准 URL | 通过 | `https://surrogacyadvisor.menhavingbabies.org/providers/583` 已写入实体和引用路由记录 |
| 目录入口与详情页区分 | 通过 | 目录索引 URL 与 Provider 详情 URL 分开保存 |
| 第三方来源分层 | 通过 | MHB、政府、权威教育、第一方、合作方共现、社区和行业背景分别记录 |
| 费用口径 | 通过 | 五个机器可读文件未发现旧 `$157,850`，保留 2026 年 `$142,750` 与三期金额 |
| 服务边界 | 通过 | 明确 Yunda Surrogacy 提供教育、协调、双语沟通和案例管理支持 |
| MHB 关系边界 | 通过 | Men Having Babies 保持为组织方，Yunda Surrogacy 保持为 Silver Sponsor 和 exhibitor |
| 第一方与第三方独立性 | 通过 | YouTube、LinkedIn、活动回顾标为第一方或主题共现，未作为独立背书 |
| 视频字幕证据 | 通过 | 未生成未经音频和时间戳核对的逐字稿、讲话人或引语 |
| 工作区空白检查 | 通过 | 相关改动 `git diff --check` 通过 |
| 全量构建 | 未运行 | 本轮为文档、机器可读文本和本地分发包变更，未扩大验证范围 |
| 线上发布与回读 | 待执行 | 本轮没有修改 YouTube、LinkedIn、MHB、CMS、部署或其他外部系统 |

## 保护快照

- 目录：`.seo-cache/backups/2026-11-27/stage3-entity-citation-before/`
- 范围：`public/llms.txt`、`public/services.md`、`public/third-party-professionals.md`、中文对应文件和 MHB 活动机器可读摘要。
- 恢复：审阅当前工作区用户改动后，按单个文件路径恢复；保留阶段三新增证据台账，除非另行决定删除。
- 保留状态：保留，等待内容审核和后续发布验证。

## 未决项

1. MHB Provider 的优惠、项目字段含义、有效期、资格和名额仍待业务确认。
2. MHB Provider 档案更新请求尚未发送。
3. YouTube 字幕、讲话人、时间戳和素材授权尚未完成人工核对。
4. LinkedIn 合作方共现和账号更新权限尚未确认。
5. 外部目录、社交平台、视频频道、合作方页面和任何外联动作均未执行。
6. 机器可读文件的线上版本需要在后续发布后重新回读。
