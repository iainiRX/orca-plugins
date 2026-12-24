// Texts of the panel, the status bar and the notification in English, German and Spanish (pure, no I/O).
// Values from git or the workspace (names, branches, paths) only go in as {placeholders}, as plain text.

export type Lang = 'zh' | 'en' | 'de' | 'es'
export const LANGS: readonly Lang[] = ['zh', 'en', 'de', 'es']
/** What the language setting may hold; anything else counts as auto */
export type LanguageSetting = 'auto' | Lang
export const LANGUAGE_SETTINGS: readonly LanguageSetting[] = ['auto', 'zh', 'en', 'de', 'es']
/** Names of the choices; the language names are never translated */
export const LANGUAGE_NAMES: Record<Lang, string> = { zh: '简体中文', en: 'English', de: 'Deutsch', es: 'Español' }

/** One text, or a singular and a plural form chosen by the param `n` */
export type Text = string | { one: string; other: string }
type Entry = Record<Lang, Text>

const DICT = {
  "panel.loading": {
    "en": "Loading",
    "de": "Wird geladen",
    "es": "Cargando",
    "zh": "加载中"
  },
  "panel.rescan": {
    "en": "Rescan worktrees",
    "de": "Worktrees neu scannen",
    "es": "Volver a escanear worktrees",
    "zh": "重新扫描工作树"
  },
  "panel.dirtyCount": {
    "en": {
      "one": "{n} worktree with uncommitted files",
      "other": "{n} worktrees with uncommitted files"
    },
    "de": {
      "one": "{n} Worktree mit nicht committeten Dateien",
      "other": "{n} Worktrees mit nicht committeten Dateien"
    },
    "es": {
      "one": "{n} worktree con archivos sin confirmar",
      "other": "{n} worktrees con archivos sin confirmar"
    },
    "zh": "{n} 个工作树有未提交文件"
  },
  "panel.allCommitted": {
    "en": "Everything is committed",
    "de": "Alles ist committet",
    "es": "Todo está confirmado",
    "zh": "全部已提交"
  },
  "panel.truncated": {
    "en": "Only the first {n} workspaces are checked.",
    "de": "Nur die ersten {n} Workspaces werden geprüft.",
    "es": "Solo se revisan los primeros {n} workspaces.",
    "zh": "仅检查前 {n} 个工作区。"
  },
  "panel.current": {
    "en": "Current session",
    "de": "Aktuelle Session",
    "es": "Sesión actual",
    "zh": "当前会话"
  },
  "filter.all": {
    "en": "All {n}",
    "de": "Alle {n}",
    "es": "Todos {n}",
    "zh": "全部 {n}"
  },
  "filter.changes": {
    "en": "Uncommitted {n}",
    "de": "Nicht committet {n}",
    "es": "Sin confirmar {n}",
    "zh": "未提交 {n}"
  },
  "filter.safe": {
    "en": "Can close {n}",
    "de": "Schließbar {n}",
    "es": "Se pueden cerrar {n}",
    "zh": "可关闭 {n}"
  },
  "search.label": {
    "en": "Search worktrees",
    "de": "Worktrees suchen",
    "es": "Buscar worktrees",
    "zh": "搜索工作树"
  },
  "search.placeholder": {
    "en": "Search project, worktree or branch",
    "de": "Projekt, Worktree oder Branch suchen",
    "es": "Buscar proyecto, worktree o branch",
    "zh": "搜索项目、工作树或分支"
  },
  "group.by": {
    "en": "Group by",
    "de": "Gruppieren nach",
    "es": "Agrupar por",
    "zh": "分组依据"
  },
  "group.status": {
    "en": "status",
    "de": "Status",
    "es": "estado",
    "zh": "状态"
  },
  "group.project": {
    "en": "project",
    "de": "Projekt",
    "es": "proyecto",
    "zh": "项目"
  },
  "group.noProject": {
    "en": "(no project)",
    "de": "(kein Projekt)",
    "es": "(sin proyecto)",
    "zh": "（无项目）"
  },
  "group.dirty": {
    "en": "Uncommitted files",
    "de": "Nicht committete Dateien",
    "es": "Archivos sin confirmar",
    "zh": "未提交的文件"
  },
  "group.keep": {
    "en": "Keep open",
    "de": "Offen lassen",
    "es": "Mantener abierto",
    "zh": "保持打开"
  },
  "group.check": {
    "en": "Check first",
    "de": "Erst prüfen",
    "es": "Revisar primero",
    "zh": "先检查"
  },
  "group.safe": {
    "en": "Can close",
    "de": "Schließbar",
    "es": "Se puede cerrar",
    "zh": "可关闭"
  },
  "group.unknown": {
    "en": "Not checked",
    "de": "Nicht geprüft",
    "es": "Sin revisar",
    "zh": "未检查"
  },
  "empty.none.title": {
    "en": "No workspaces",
    "de": "Keine Workspaces",
    "es": "No hay workspaces",
    "zh": "暂无工作区"
  },
  "empty.none.text": {
    "en": "Add a workspace in Orca, then rescan.",
    "de": "Workspace in Orca hinzufügen, dann neu scannen.",
    "es": "Añade un workspace en Orca y vuelve a escanear.",
    "zh": "在 Orca 中添加工作区后重新扫描。"
  },
  "empty.filter.title": {
    "en": "Nothing matches",
    "de": "Keine Treffer",
    "es": "Sin resultados",
    "zh": "没有匹配结果"
  },
  "empty.filter.text": {
    "en": "No worktree fits the filter.",
    "de": "Kein Worktree passt zum Filter.",
    "es": "Ningún worktree coincide con el filtro.",
    "zh": "没有符合筛选条件的工作树。"
  },
  "hidden.hide": {
    "en": "Hide hidden worktrees",
    "de": "Ausgeblendete Worktrees verbergen",
    "es": "Ocultar worktrees ocultos",
    "zh": "不显示已隐藏的工作树"
  },
  "hidden.show": {
    "en": "Show hidden worktrees ({n})",
    "de": "Ausgeblendete Worktrees zeigen ({n})",
    "es": "Mostrar worktrees ocultos ({n})",
    "zh": "显示已隐藏的工作树（{n}）"
  },
  "panel.footer": {
    "en": "Unpushed and behind use the last known upstream. Nothing is fetched.",
    "de": "Ungepusht und zurück: Stand des zuletzt bekannten Upstreams. Es wird nichts gefetcht.",
    "es": "Sin push y por detrás: según el último upstream conocido. No se hace fetch.",
    "zh": "未推送和落后数量依据上次获取的上游状态计算，不会拉取远程数据。"
  },
  "card.open": {
    "en": "Open",
    "de": "Öffnen",
    "es": "Abrir",
    "zh": "打开"
  },
  "card.show": {
    "en": "Show",
    "de": "Einblenden",
    "es": "Mostrar",
    "zh": "显示"
  },
  "card.hide": {
    "en": "Hide",
    "de": "Ausblenden",
    "es": "Ocultar",
    "zh": "隐藏"
  },
  "card.detached": {
    "en": "detached HEAD",
    "de": "Detached HEAD",
    "es": "HEAD separado",
    "zh": "HEAD 已分离"
  },
  "card.oldestChange": {
    "en": "oldest change",
    "de": "älteste Änderung",
    "es": "cambio más antiguo",
    "zh": "最早变更"
  },
  "card.commit": {
    "en": "commit",
    "de": "Commit",
    "es": "commit",
    "zh": "提交"
  },
  "card.active": {
    "en": "active",
    "de": "aktiv",
    "es": "activo",
    "zh": "活跃"
  },
  "card.files": {
    "en": "Files ({n})",
    "de": "Dateien ({n})",
    "es": "Archivos ({n})",
    "zh": "文件（{n}）"
  },
  "card.details": {
    "en": "Details",
    "de": "Details",
    "es": "Detalles",
    "zh": "详情"
  },
  "card.unpushed": {
    "en": "Unpushed: {n}",
    "de": "Ungepusht: {n}",
    "es": "Sin push: {n}",
    "zh": "未推送 {n}"
  },
  "card.more": {
    "en": "…and {n} more",
    "de": "…und {n} weitere",
    "es": "…y {n} más",
    "zh": "另有 {n} 项"
  },
  "card.staged": {
    "en": {
      "one": "{n} of the changed files staged",
      "other": "{n} of the changed files staged"
    },
    "de": {
      "one": "{n} der geänderten Dateien gestaged",
      "other": "{n} der geänderten Dateien gestaged"
    },
    "es": {
      "one": "{n} de los archivos cambiados en stage",
      "other": "{n} de los archivos cambiados en stage"
    },
    "zh": "变更文件中有 {n} 个已暂存"
  },
  "card.upstream": {
    "en": "upstream {name}",
    "de": "Upstream {name}",
    "es": "upstream {name}",
    "zh": "上游 {name}"
  },
  "card.otherStash": {
    "en": {
      "one": "{n} stash entry on other branches",
      "other": "{n} stash entries on other branches"
    },
    "de": {
      "one": "{n} Stash-Eintrag auf anderen Branches",
      "other": "{n} Stash-Einträge auf anderen Branches"
    },
    "es": {
      "one": "{n} entrada de stash en otras branches",
      "other": "{n} entradas de stash en otras branches"
    },
    "zh": "其他分支有 {n} 条储藏记录"
  },
  "card.doNotCommit": {
    "en": "Do not commit",
    "de": "Nicht committen",
    "es": "No hacer commit",
    "zh": "请勿提交"
  },
  "card.notIgnored": {
    "en": "{path} (not ignored)",
    "de": "{path} (nicht ignoriert)",
    "es": "{path} (no ignorado)",
    "zh": "{path}（未忽略）"
  },
  "card.alreadyTracked": {
    "en": "{path} (already tracked)",
    "de": "{path} (schon versioniert)",
    "es": "{path} (ya versionado)",
    "zh": "{path}（已跟踪）"
  },
  "card.allMerged": {
    "en": "all commits are already in the base branch",
    "de": "alle Commits sind schon im Basis-Branch",
    "es": "todos los commits ya están en la branch base",
    "zh": "所有提交均已合入基准分支"
  },
  "chip.changed": {
    "en": {
      "one": "{n} changed",
      "other": "{n} changed"
    },
    "de": {
      "one": "{n} geändert",
      "other": "{n} geändert"
    },
    "es": {
      "one": "{n} cambiado",
      "other": "{n} cambiados"
    },
    "zh": "{n} 项变更"
  },
  "chip.conflicts": {
    "en": {
      "one": "{n} conflict",
      "other": "{n} conflicts"
    },
    "de": {
      "one": "{n} Konflikt",
      "other": "{n} Konflikte"
    },
    "es": {
      "one": "{n} conflicto",
      "other": "{n} conflictos"
    },
    "zh": "{n} 项冲突"
  },
  "chip.unpushed": {
    "en": "{n} unpushed",
    "de": "{n} ungepusht",
    "es": "{n} sin push",
    "zh": "{n} 项未推送"
  },
  "chip.agentWorking": {
    "en": "agent working",
    "de": "Agent arbeitet",
    "es": "agente trabajando",
    "zh": "智能体工作中"
  },
  "chip.agentWaits": {
    "en": "agent waits",
    "de": "Agent wartet",
    "es": "agente esperando",
    "zh": "智能体等待中"
  },
  "chip.operation": {
    "en": "{op}",
    "de": "{op} läuft",
    "es": "{op} en curso",
    "zh": "{op}"
  },
  "chip.untracked": {
    "en": "{n} untracked",
    "de": "{n} nicht versioniert",
    "es": "{n} sin seguimiento",
    "zh": "{n} 项未跟踪"
  },
  "chip.stash": {
    "en": "{n} stash",
    "de": "{n} Stash",
    "es": "{n} stash",
    "zh": "{n} 条储藏"
  },
  "chip.merged": {
    "en": "merged",
    "de": "gemergt",
    "es": "fusionado",
    "zh": "已合并"
  },
  "chip.detached": {
    "en": "detached",
    "de": "Detached HEAD",
    "es": "HEAD separado",
    "zh": "已分离"
  },
  "chip.upstreamGone": {
    "en": "upstream gone",
    "de": "Upstream fehlt",
    "es": "upstream eliminado",
    "zh": "上游已删除"
  },
  "chip.noUpstream": {
    "en": "no upstream",
    "de": "kein Upstream",
    "es": "sin upstream",
    "zh": "无上游"
  },
  "chip.submodules": {
    "en": "submodules not checked",
    "de": "Submodule nicht geprüft",
    "es": "submódulos sin revisar",
    "zh": "未检查子模块"
  },
  "chip.behind": {
    "en": "{n} behind",
    "de": "{n} zurück",
    "es": "{n} por detrás",
    "zh": "落后 {n} 个提交"
  },
  "chip.agentUnknown": {
    "en": "agent unknown",
    "de": "Agent unbekannt",
    "es": "agente desconocido",
    "zh": "智能体状态未知"
  },
  "chip.sensitive": {
    "en": {
      "one": "{n} sensitive file",
      "other": "{n} sensitive files"
    },
    "de": {
      "one": "{n} sensible Datei",
      "other": "{n} sensible Dateien"
    },
    "es": {
      "one": "{n} archivo sensible",
      "other": "{n} archivos sensibles"
    },
    "zh": "{n} 个敏感文件"
  },
  "chip.secretInRepo": {
    "en": {
      "one": "{n} secret in repo",
      "other": "{n} secrets in repo"
    },
    "de": {
      "one": "{n} Geheimnis im Repo",
      "other": "{n} Geheimnisse im Repo"
    },
    "es": {
      "one": "{n} secreto en el repo",
      "other": "{n} secretos en el repo"
    },
    "zh": "仓库内有 {n} 个密钥文件"
  },
  "chip.junk": {
    "en": "junk files",
    "de": "Datenmüll",
    "es": "archivos basura",
    "zh": "无关文件"
  },
  "chip.clean": {
    "en": "clean",
    "de": "sauber",
    "es": "limpio",
    "zh": "无变更"
  },
  "file.new": {
    "en": "new",
    "de": "neu",
    "es": "nuevo",
    "zh": "新建"
  },
  "file.conflict": {
    "en": "conflict",
    "de": "Konflikt",
    "es": "conflicto",
    "zh": "冲突"
  },
  "file.edited": {
    "en": "edited",
    "de": "geändert",
    "es": "editado",
    "zh": "已修改"
  },
  "file.added": {
    "en": "added",
    "de": "hinzugefügt",
    "es": "añadido",
    "zh": "已添加"
  },
  "file.deleted": {
    "en": "deleted",
    "de": "gelöscht",
    "es": "eliminado",
    "zh": "已删除"
  },
  "file.renamed": {
    "en": "renamed",
    "de": "umbenannt",
    "es": "renombrado",
    "zh": "已重命名"
  },
  "file.copied": {
    "en": "copied",
    "de": "kopiert",
    "es": "copiado",
    "zh": "已复制"
  },
  "file.typeChanged": {
    "en": "type changed",
    "de": "Typ geändert",
    "es": "tipo cambiado",
    "zh": "类型已变更"
  },
  "file.staged": {
    "en": "{what}, staged",
    "de": "{what}, gestaged",
    "es": "{what}, en stage",
    "zh": "{what}，已暂存"
  },
  "file.stagedAndOpen": {
    "en": "{what}, staged + {open}",
    "de": "{what}, gestaged + {open}",
    "es": "{what}, en stage + {open}",
    "zh": "{what}，已暂存，另有{open}"
  },
  "settings.title": {
    "en": "Settings",
    "de": "Einstellungen",
    "es": "Ajustes",
    "zh": "设置"
  },
  "settings.description": {
    "en": "base branch, refresh, notifications, sensitive files, language",
    "de": "Basis-Branch, Aktualisierung, Benachrichtigungen, sensible Dateien, Sprache",
    "es": "branch base, actualización, avisos, archivos sensibles, idioma",
    "zh": "基准分支、刷新、通知、敏感文件、语言"
  },
  "settings.base": {
    "en": "Base branch (empty = detect from origin/HEAD)",
    "de": "Basis-Branch (leer = aus origin/HEAD erkennen)",
    "es": "Branch base (vacío = detectar desde origin/HEAD)",
    "zh": "基准分支（留空则从 origin/HEAD 检测）"
  },
  "settings.basePlaceholder": {
    "en": "e.g. origin/main",
    "de": "z. B. origin/main",
    "es": "p. ej. origin/main",
    "zh": "例如 origin/main"
  },
  "settings.interval": {
    "en": "Refresh while the panel is open",
    "de": "Aktualisieren, solange das Panel offen ist",
    "es": "Actualizar con el panel abierto",
    "zh": "面板打开时刷新"
  },
  "settings.every": {
    "en": {
      "one": "every {n} second",
      "other": "every {n} seconds"
    },
    "de": {
      "one": "alle {n} Sekunde",
      "other": "alle {n} Sekunden"
    },
    "es": {
      "one": "cada {n} segundo",
      "other": "cada {n} segundos"
    },
    "zh": "每 {n} 秒"
  },
  "settings.background": {
    "en": "Status bar refresh in the background",
    "de": "Statusleiste im Hintergrund aktualisieren",
    "es": "Actualizar la barra de estado en segundo plano",
    "zh": "后台刷新状态栏"
  },
  "settings.backgroundOff": {
    "en": "off (events only)",
    "de": "aus (nur bei Ereignissen)",
    "es": "desactivado (solo con eventos)",
    "zh": "关闭（仅响应事件）"
  },
  "settings.notify": {
    "en": "Notify when an agent finishes and leaves open work",
    "de": "Benachrichtigen, wenn ein Agent fertig ist und offene Arbeit hinterlässt",
    "es": "Avisar cuando un agente termine y deje trabajo abierto",
    "zh": "智能体结束工作时若有未完成事项则通知我"
  },
  "settings.warnSensitive": {
    "en": "Warn about files that must not be committed (by name only)",
    "de": "Vor Dateien warnen, die nicht ins Repo gehören (nur nach dem Namen)",
    "es": "Avisar de archivos que no deben ir al repo (solo por el nombre)",
    "zh": "提醒不应提交的文件（仅依据文件名）"
  },
  "settings.language": {
    "en": "Language",
    "de": "Sprache",
    "es": "Idioma",
    "zh": "语言"
  },
  "settings.languageAuto": {
    "en": "Automatic",
    "de": "Automatisch",
    "es": "Automático",
    "zh": "自动"
  },
  "bar.unknownAll": {
    "en": "Sessions ?",
    "de": "Sessions ?",
    "es": "Sesiones ?",
    "zh": "会话状态未知"
  },
  "bar.open": {
    "en": "Sessions {n} open",
    "de": "Sessions {n} offen",
    "es": "Sesiones {n} abiertas",
    "zh": "{n} 个会话待处理"
  },
  "bar.unchecked": {
    "en": "Sessions {n} unchecked",
    "de": "Sessions {n} ungeprüft",
    "es": "Sesiones {n} sin revisar",
    "zh": "{n} 个会话未检查"
  },
  "bar.ok": {
    "en": "Sessions ok",
    "de": "Sessions ok",
    "es": "Sesiones ok",
    "zh": "会话正常"
  },
  "bar.tip.unknownAll": {
    "en": "Session Check: no worktree could be checked",
    "de": "Session Check: kein Worktree konnte geprüft werden",
    "es": "Session Check: no se pudo revisar ningún worktree",
    "zh": "会话检查未能检查任何工作树"
  },
  "bar.tip.listFailed": {
    "en": "Session Check: could not list the workspaces",
    "de": "Session Check: Workspaces konnten nicht gelesen werden",
    "es": "Session Check: no se pudieron listar los workspaces",
    "zh": "会话检查无法列出工作区"
  },
  "bar.tip.open": {
    "en": "Uncommitted files: {names}",
    "de": "Nicht committete Dateien: {names}",
    "es": "Archivos sin confirmar: {names}",
    "zh": "未提交的文件包括 {names}"
  },
  "bar.tip.more": {
    "en": "+{n} more",
    "de": "+{n} weitere",
    "es": "+{n} más",
    "zh": "另有 {n} 项"
  },
  "bar.tip.unchecked": {
    "en": {
      "one": "Session Check: nothing uncommitted, {n} worktree could not be checked",
      "other": "Session Check: nothing uncommitted, {n} worktrees could not be checked"
    },
    "de": {
      "one": "Session Check: nichts offen, {n} Worktree konnte nicht geprüft werden",
      "other": "Session Check: nichts offen, {n} Worktrees konnten nicht geprüft werden"
    },
    "es": {
      "one": "Session Check: nada sin confirmar, no se pudo revisar {n} worktree",
      "other": "Session Check: nada sin confirmar, no se pudieron revisar {n} worktrees"
    },
    "zh": "无未提交文件，另有 {n} 个工作树无法检查"
  },
  "bar.tip.ok": {
    "en": "Session Check: every worktree is committed",
    "de": "Session Check: alle Worktrees sind committet",
    "es": "Session Check: todos los worktrees están confirmados",
    "zh": "所有工作树均已提交"
  },
  "notify.done": {
    "en": "{label}: agent finished, {parts}",
    "de": "{label}: Agent fertig, {parts}",
    "es": "{label}: agente terminado, {parts}",
    "zh": "{label} 的智能体已结束工作，{parts}"
  },
  "notify.uncommitted": {
    "en": {
      "one": "{n} file uncommitted",
      "other": "{n} files uncommitted"
    },
    "de": {
      "one": "{n} Datei nicht committet",
      "other": "{n} Dateien nicht committet"
    },
    "es": {
      "one": "{n} archivo sin confirmar",
      "other": "{n} archivos sin confirmar"
    },
    "zh": "{n} 个文件未提交"
  },
  "notify.untracked": {
    "en": {
      "one": "{n} new file",
      "other": "{n} new files"
    },
    "de": {
      "one": "{n} neue Datei",
      "other": "{n} neue Dateien"
    },
    "es": {
      "one": "{n} archivo nuevo",
      "other": "{n} archivos nuevos"
    },
    "zh": "{n} 个新文件"
  },
  "notify.unpushed": {
    "en": {
      "one": "{n} commit unpushed",
      "other": "{n} commits unpushed"
    },
    "de": {
      "one": "{n} Commit ungepusht",
      "other": "{n} Commits ungepusht"
    },
    "es": {
      "one": "{n} commit sin push",
      "other": "{n} commits sin push"
    },
    "zh": "{n} 个提交未推送"
  },
  "notify.sensitive": {
    "en": {
      "one": "{n} sensitive file",
      "other": "{n} sensitive files"
    },
    "de": {
      "one": "{n} sensible Datei",
      "other": "{n} sensible Dateien"
    },
    "es": {
      "one": "{n} archivo sensible",
      "other": "{n} archivos sensibles"
    },
    "zh": "{n} 个敏感文件"
  },
  "command.refreshed": {
    "en": {
      "one": "{n} worktree",
      "other": "{n} worktrees"
    },
    "de": {
      "one": "{n} Worktree",
      "other": "{n} Worktrees"
    },
    "es": {
      "one": "{n} worktree",
      "other": "{n} worktrees"
    },
    "zh": "{n} 个工作树"
  },
  "err.folderWorkspace": {
    "en": "folder workspace, not checked",
    "de": "Ordner-Workspace, nicht geprüft",
    "es": "workspace de carpeta, sin revisar",
    "zh": "文件夹工作区，未检查"
  },
  "err.remoteWorkspace": {
    "en": "remote workspace, not checked",
    "de": "Remote-Workspace, nicht geprüft",
    "es": "workspace remoto, sin revisar",
    "zh": "远程工作区，未检查"
  },
  "err.invalidPath": {
    "en": "invalid path",
    "de": "ungültiger Pfad",
    "es": "ruta no válida",
    "zh": "路径无效"
  },
  "err.notCheckedYet": {
    "en": "not checked yet",
    "de": "noch nicht geprüft",
    "es": "aún sin revisar",
    "zh": "尚未检查"
  },
  "err.folderNotFound": {
    "en": "folder not found",
    "de": "Ordner nicht gefunden",
    "es": "carpeta no encontrada",
    "zh": "找不到文件夹"
  },
  "err.unsafeConfig": {
    "en": "repository config not safe to read",
    "de": "Repository-Config nicht sicher lesbar",
    "es": "la config del repositorio no es segura de leer",
    "zh": "无法安全读取仓库配置"
  },
  "err.partialClone": {
    "en": "partial clone, not checked",
    "de": "Partial Clone, nicht geprüft",
    "es": "partial clone, sin revisar",
    "zh": "部分克隆，未检查"
  },
  "err.statusFailed": {
    "en": "git status failed",
    "de": "git status fehlgeschlagen",
    "es": "git status falló",
    "zh": "git status 失败"
  },
  "err.notRepo": {
    "en": "not a git repository (or git refused it)",
    "de": "kein Git-Repository (oder Git hat es abgelehnt)",
    "es": "no es un repositorio git (o git lo rechazó)",
    "zh": "这里没有 Git 仓库，或 Git 拒绝访问"
  },
  "err.stashFailed": {
    "en": "git stash list failed",
    "de": "git stash list fehlgeschlagen",
    "es": "git stash list falló",
    "zh": "git stash list 失败"
  },
  "err.gitMissing": {
    "en": "git is not installed",
    "de": "Git ist nicht installiert",
    "es": "git no está instalado",
    "zh": "未安装 Git"
  },
  "err.gitTimeout": {
    "en": "git timed out",
    "de": "Git hat zu lange gebraucht",
    "es": "git tardó demasiado",
    "zh": "Git 操作超时"
  },
  "err.gitTooLarge": {
    "en": "git output too large",
    "de": "Git-Ausgabe zu groß",
    "es": "salida de git demasiado grande",
    "zh": "Git 输出过大"
  },
  "err.gitFailed": {
    "en": "git failed",
    "de": "Git fehlgeschlagen",
    "es": "git falló",
    "zh": "Git 操作失败"
  },
  "err.listFailed": {
    "en": "Could not list the workspaces",
    "de": "Workspaces konnten nicht gelesen werden",
    "es": "No se pudieron listar los workspaces",
    "zh": "无法列出工作区"
  },
  "err.cannotHide": {
    "en": "This worktree still has open work and cannot be hidden",
    "de": "Dieser Worktree hat noch offene Arbeit und lässt sich nicht ausblenden",
    "es": "Este worktree aún tiene trabajo abierto y no se puede ocultar",
    "zh": "此工作树仍有未完成的工作，无法隐藏"
  },
  "err.unknownWorkspace": {
    "en": "Unknown workspace",
    "de": "Unbekannter Workspace",
    "es": "Workspace desconocido",
    "zh": "未知工作区"
  },
  "err.invalidRequest": {
    "en": "Invalid request",
    "de": "Ungültige Anfrage",
    "es": "Solicitud no válida",
    "zh": "请求无效"
  },
  "err.openFailed": {
    "en": "Could not open the workspace",
    "de": "Workspace konnte nicht geöffnet werden",
    "es": "No se pudo abrir el workspace",
    "zh": "无法打开工作区"
  }
} satisfies Record<string, Entry>

export type MsgKey = keyof typeof DICT
export const MESSAGES: Readonly<Record<MsgKey, Entry>> = DICT
export type Params = Record<string, string | number>

const isLang = (v: unknown): v is Lang => v === 'zh' || v === 'en' || v === 'de' || v === 'es'

/** The setting as stored: an unknown value counts as auto */
export function languageSetting(value: unknown): LanguageSetting {
  return isLang(value) ? value : 'auto'
}

/** An explicit language wins; auto takes the language of the locale ("de-DE" -> de), anything else is English */
export function resolveLang(setting: unknown, uiLocale: unknown): Lang {
  if (isLang(setting)) return setting
  if (typeof uiLocale !== 'string') return 'en'
  const base = uiLocale.trim().split(/[-_]/)[0]?.toLowerCase()
  return isLang(base) ? base : 'en'
}

/** en, de and es: 1 is singular, everything else (0 too) plural */
function pick(text: Text, n: unknown): string {
  if (typeof text === 'string') return text
  return n === 1 ? text.one : text.other
}

/** The text in that language with {placeholders} filled in once as plain text; never throws */
export function tr(lang: Lang, key: MsgKey, params?: Params): string {
  const entry = (MESSAGES as Readonly<Record<string, Entry | undefined>>)[key]
  if (!entry) return String(key)
  const text = (isLang(lang) ? entry[lang] : undefined) ?? entry.en
  const raw = pick(text, params?.n)
  if (!params) return raw
  // One pass: a value that contains "{x}" is not filled in again
  return raw.replace(/\{(\w+)\}/g, (all, name: string) => (Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : all))
}

// The English texts of errors are the codes the worker sends; this maps them back to their key
const ERROR_KEYS = new Map<string, MsgKey>(
  (Object.keys(DICT) as MsgKey[]).filter((k) => k.startsWith('err.')).map((k) => [DICT[k].en as string, k])
)

/** The key of a known error text from the worker, null for anything else */
export function errorKey(text: unknown): MsgKey | null {
  if (typeof text !== 'string') return null
  const exact = ERROR_KEYS.get(text)
  if (exact) return exact
  // A transport may put a prefix in front ("Error: ...")
  for (const [en, key] of ERROR_KEYS) if (text.endsWith(`: ${en}`)) return key
  return null
}

/** A known error in that language, anything else as it is */
export function errorText(lang: Lang, text: string): string {
  const key = errorKey(text)
  return key ? tr(lang, key) : text
}
