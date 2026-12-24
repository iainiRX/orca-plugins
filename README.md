# Orca 插件简体中文合集

这里提供七款 Orca 桌面插件的**非官方简体中文版**，可按需单独安装。每个子目录都包含 `orca-plugin.json`、运行文件和上游许可。下载后无需安装 npm 依赖或重新构建。

**汉化修订 `zh.1`** · 使用 Orca 桌面版 `1.4.320` 校验 · 本仓库为私有仓库，下载需要访问权限。

汉化涵盖面板、菜单、设置、状态提示和常见错误。产品名、代码、Git 操作名、快捷键和用户内容保持原样。系统与外部程序返回的原始错误、部分上游宣传图仍可能显示英文。本项目与 Orca 及各原作者没有官方隶属关系。

## 目录

- [插件与版本](#插件与版本)
- [下载与准备](#下载与准备)
- [权限说明](#权限说明)
- [安装一个插件](#安装一个插件)
- [验证安装](#验证安装)
- [更新与回退](#更新与回退)
- [常见问题](#常见问题)
- [许可和致谢](#许可和致谢)

## 插件与版本

点击插件名称查看可安装目录。版本列对应上游版本，汉化修订号独立记录。Orca 中显示的版本保持原值，识别中文版请看本地 ID 和名称中的“本地中文版”。

| 插件 | 功能 | 上游版本 | 本地 ID | 原版 ID 与上游 |
| --- | --- | --- | --- | --- |
| [Podwatch](plugins/podwatch/) | 查看编排任务树、执行状态、决策与回放 | 0.4.8 | `local.board-panel` | [`contextum-ai.board-panel`](https://github.com/Contextum-AI/orca-board) |
| [Skill Usage](plugins/skill-usage/) | 统计技能、MCP、智能体和插件使用量，估算上下文开销 | 1.1.0 | `local.skill-usage` | [`brodesigns.skill-usage`](https://github.com/brodesigns/orca-skill-usage) |
| [Session Check](plugins/session-check/) | 查看工作树、未提交文件、未推送提交和敏感文件提醒 | 1.2.0 | `local.session-check` | [`brodesigns.session-check`](https://github.com/brodesigns/orca-session-check) |
| [Agent Board](plugins/agent-board/) | 按项目或状态浏览会话，跳转到需要处理的会话 | 0.3.0 | `local.agent-board` | [`0xnicholasy.agent-board`](https://github.com/0xnicholasy/orca-agent-board) |
| [Image Markup](plugins/image-markup/) | 给图片添加箭头、文字、步骤编号和遮盖，再导出副本 | 2.0.1 | `local.zh-image-markup` | [`stablyai.orca-image-markup`](https://github.com/stablyai/orca-plugins/tree/main/plugins/image-markup) |
| [Better Markdown Preview](plugins/better-markdown-preview/) | 预览 Markdown、代码高亮、图表和表格 | 1.0.4 | `local.better-markdown-preview` | [`sumonta056.better-markdown-preview`](https://github.com/Sumonta056/orca-better-markdown-preview) |
| [Excalidraw](plugins/excalidraw/) | 绘制图表，编辑嵌入场景的 Markdown、SVG 和 PNG | 2.6.0 | `local.zh-excalidraw` | [`stablyai.orca-excalidraw`](https://github.com/stablyai/orca-plugins/tree/main/plugins/excalidraw) |

[版本清单](versions.json) 记录了汉化修订、原仓库、实际安装包所在的仓库、提交、子目录和权限。社区安装包可能来自 Orca 社区镜像，应在清单中的 `packageRepository` 查找 `packageCommit`。

### 兼容性

建议使用 Orca 桌面版 1.4.320 或兼容版本。Agent Board 声明最低 1.4.300，Session Check 要求 1.4.259，其余插件声明最低 1.4.248。Podwatch 的终端定位功能使用 `terminal.list`，需要 1.4.259 或以上。尚未逐个测试所有旧版或其他操作系统。

### 可选依赖

Orca 主界面可选用 [jiaonang 社区简体中文语言包](https://github.com/jiaonang/orca-chinese)（`jiaonang.zh-cn`）。它不包含在这七个安装目录中。如已安装，在“设置 → 外观 → 语言”中选中 jiaonang 发布的中文即可。使用内置简体中文也可以。Excalidraw 跟随 Orca 语言，建议先切换到简体中文。

## 下载与准备

以下命令以 Windows PowerShell 为例。请在本机安装并启动 Orca，确认命令行工具可用。

```powershell
orca --version
orca plugin list
```

### 方式一 · 下载 ZIP

1. 登录有权限的 GitHub 账号，在[仓库首页](https://github.com/iainiRX/orca-plugins)选择 **Code → Download ZIP**。
2. 完整解压到准备长期保留的目录，例如 `orca-plugins-main`。不要直接从压缩包运行。
3. 打开含 `README.md`、`versions.json` 和 `plugins` 的那一层文件夹，在此处打开 PowerShell。

### 方式二 · 使用 Git

使用已获得私有仓库访问权限的 Git 凭据，运行以下命令。不要把令牌写进克隆地址。

```powershell
git clone --branch main https://github.com/iainiRX/orca-plugins.git
cd orca-plugins
```

两种方式后续步骤相同。仓库根目录用于组织七个插件，**安装时必须指定对应的子目录**。保留该目录供 Orca 后续更新使用。

## 权限说明

每项单独审查、单独授权。四个 `trusted-worker` 插件会以当前用户身份启动 Node.js 进程。清单中的功能权限描述了它们使用的 Orca 接口，系统文件和进程访问能力可能更大。先阅读代码和安装提示，只启用信任的插件。

| 插件 | 运行方式和需要注意的访问 |
| --- | --- |
| Podwatch | 受信任进程。读取自己的设置，可读取和切换工作区。默认读取本机编排数据库，配置远程看板后会连接指定服务器。详见[数据访问说明](plugins/podwatch/ACCESS.md)。 |
| Skill Usage | 受信任进程。读取工作区和智能体状态、技能清单和历史会话文件，使用插件独立存储。注册 `agent.tool.after` 钩子，双开可能重复计数。 |
| Session Check | 受信任进程。读取和打开工作区，读取智能体状态，运行 Git 检查，使用独立存储与设置，可发送桌面通知。 |
| Agent Board | 受信任进程。通过 Orca CLI 查询会话和工作区，切换工作区和会话，保存视图状态。 |
| Image Markup、Better Markdown Preview、Excalidraw | 沙箱编辑器 `sandboxed-ui`，清单未申请额外能力。仍会读取交给它们打开的文件，可在编辑器内产生更改。测试请用样例或副本。 |

## 安装一个插件

以下以 Skill Usage 为例。**先验证，再停用原版，最后安装中文版。** 如果已经装了同一 ID 的本地版，先确认它来自哪个目录，避免覆盖其他副本。

### 1. 检查目录、版本和权限

```powershell
orca plugin validate ./plugins/skill-usage
orca plugin inspect ./plugins/skill-usage
orca plugin list
```

确认校验通过，检查本地 ID 为 `local.skill-usage`、版本为 `1.1.0`，并核对上面的权限说明。若列表中已有正在运行的原版，请先备份需要保留的设置和数据。

### 2. 停用对应原版

只在列表中存在且已启用原版时执行。未安装或已停用可跳过。保留原版便于回退。

```powershell
orca plugin disable brodesigns.skill-usage
orca plugin list
```

确认原版为 `disabled` 后继续。其他插件使用版本表中的对应原版 ID。两个版本使用不同存储空间，设置、统计记录、素材库和面板状态不会自动同步。

### 3. 安装并逐项确认

```powershell
orca plugin install ./plugins/skill-usage
```

首次安装通常会返回 `approval_required`。核对来源目录、名称、版本、权限及新增功能。确认可信后，复制 **本次 Orca 输出的完整命令** 执行。以下仅展示命令格式，请将占位文本换成本次返回的指纹。

```powershell
orca plugin install ./plugins/skill-usage --approve '本次返回的审批指纹'
```

指纹绑定具体插件、文件版本和访问范围。不要跨插件复用。若出现 `approval_stale`，重新检查目录并重新获取提示。若决定不安装，按下文回退步骤恢复原版。

### 4. 选择其他插件

以下各行相互独立。一次只选需要的一行，先对相应目录执行上述 `validate` 和 `inspect`，停用对应原版，再按当次提示完成授权。

| 可安装目录 | 安装命令 |
| --- | --- |
| [编排看板](plugins/podwatch/) | `orca plugin install ./plugins/podwatch` |
| [技能用量](plugins/skill-usage/) | `orca plugin install ./plugins/skill-usage` |
| [会话检查](plugins/session-check/) | `orca plugin install ./plugins/session-check` |
| [智能体看板](plugins/agent-board/) | `orca plugin install ./plugins/agent-board` |
| [图片标注](plugins/image-markup/) | `orca plugin install ./plugins/image-markup` |
| [Markdown 预览](plugins/better-markdown-preview/) | `orca plugin install ./plugins/better-markdown-preview` |
| [绘图](plugins/excalidraw/) | `orca plugin install ./plugins/excalidraw` |

## 验证安装

```powershell
orca plugin list
orca plugin logs local.skill-usage
```

确认中文版 ID 已出现且没有待授权提示，对应原版保持 `disabled`。工作进程一般显示 `running`，按需加载的面板或编辑器可能显示 `idle`。打开相应入口检查实际效果。

- 在插件面板里打开“技能用量”或“会话检查”，查看“上下文用量”或“重新扫描工作树”。如需切换语言，在技能用量的“其他”页或会话检查的设置中选择“简体中文”。
- 打开智能体看板，检查“搜索会话”和“键盘快捷键”。打开 Podwatch，检查“运行记录”“适应窗口”和“回放”。
- 打开样例图片，切换到“标注”查看“导出”。打开含代码块的 Markdown 文件，切换到“预览”查看“复制”。新建 Excalidraw 绘图，在宽窗口下查看中文欢迎语。

## 更新与回退

### 更新本地版

Git 安装可在仓库根目录运行以下命令，先检查工作区，再获取可快进的更新。

```powershell
git status -sb
git pull --ff-only
```

ZIP 安装请重新下载到独立目录，核对变更并备份旧版后，用新版本完整替换原路径下对应的插件目录。避免新旧文件混放。两种安装方式都需要在检查新版本后让 Orca 重新读取文件夹。

```powershell
orca plugin validate ./plugins/skill-usage
orca plugin inspect ./plugins/skill-usage
orca plugin update local.skill-usage
orca plugin list
```

如果更新需要新授权，重新审查后使用本次提示的命令。更新本地插件会读取它安装时记录的来源目录。上游市场版更新不会自动合入本仓库。若已有同 ID 的本地版来自其他目录，请先核对来源，避免更新错副本。

### 回到原版

保存打开的文件，先停用本地版，确认停用成功后再启用保留的原版。若原版此前没有安装，可在 Orca 插件市场按原版 ID 查找。

```powershell
orca plugin disable local.skill-usage
orca plugin list
orca plugin enable brodesigns.skill-usage
orca plugin list
```

重新启用可能需要新的审批指纹。原版继续使用原来的数据，回退不会合并本地版新增的记录。要切回本地版，先停用原版，再执行 `orca plugin enable local.skill-usage` 并按提示核对授权。

## 常见问题

**为什么提示没有找到清单？**

检查当前目录，确认 `./plugins/skill-usage/orca-plugin.json` 存在。安装命令接收的是包含该文件的目录。不要把整个合集的 GitHub 地址当成单个插件安装。

**为什么有两个相似的插件？**

原版和本地版使用不同 ID。按上表确认保留的原版已经停用，避免重复的面板、快捷键、编辑器和事件钩子。

**为什么还有英文？**

检查正在使用的插件 ID 和语言设置，保存文件后重新打开面板或编辑器。社区语言包负责 Orca 主界面。插件名、协议字段、原始报错和未覆盖的第三方界面仍可能出现英文。

**命令找不到 Orca，或 GitHub 下载提示 404？**

在 Orca 设置里安装命令行工具后重新打开终端。私有仓库需要使用已获授权的 GitHub 账号访问。

## 许可和致谢

感谢七款插件的原作者及社区贡献者。各插件保留原有 MIT 许可、版权和第三方声明。简体中文改动随对应插件按 MIT 条款提供。字体、图标和第三方库仍遵循各自许可。

| 插件 | 原始版权与许可 | 第三方声明 |
| --- | --- | --- |
| Podwatch | [Contextum AI & Data Solutions GmbH](plugins/podwatch/LICENSE) | [D3 许可](plugins/podwatch/shared/static/vendor/LICENSE-d3) · [组件版本](plugins/podwatch/shared/static/vendor/VENDOR.json) |
| Skill Usage | [BroDesigns](plugins/skill-usage/LICENSE) | — |
| Session Check | [BroDesigns](plugins/session-check/LICENSE) | — |
| Agent Board | [0xnicholasy](plugins/agent-board/LICENSE) | [React、React Icons、Lucide 与 Feather](plugins/agent-board/THIRD_PARTY_NOTICES.txt) |
| Image Markup | [Lovecast Inc.](plugins/image-markup/LICENSE) | — |
| Better Markdown Preview | [Sumonta Saha Mridul](plugins/better-markdown-preview/LICENSE) | [编辑器、渲染库与 Figtree 字体](plugins/better-markdown-preview/THIRD-PARTY-NOTICES.md) |
| Excalidraw | [Lovecast Inc.](plugins/excalidraw/LICENSE) | [编辑器、依赖和字体](plugins/excalidraw/THIRD_PARTY_NOTICES.txt) |

本仓库按可安装目录分发，保留上游已构建的面板和编辑器资源。分发副本移除了 Excalidraw 构建中遗留的 Firebase 客户端配置。需要查阅完整上游源码、构建流程及历史时，请访问版本表中的项目链接。
