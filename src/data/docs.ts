import { TORTIE_IPHONE_URL, TORTIE_MACOS_DOWNLOAD_URL } from "./site-links";

export interface DocsNavItem {
  title: string;
  href: string;
  description: string;
  searchTerms?: string;
}

export interface DocsNavGroup {
  title: string;
  items: DocsNavItem[];
}

export type DocBlock =
  | { type: "paragraph"; html: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; html: string }[] }
  | { type: "code"; label?: string; code: string }
  | { type: "note"; title?: string; html: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface DocSection {
  id: string;
  title: string;
  illustration?: {
    asset: string;
    alt: string;
    width: number;
    height: number;
  };
  blocks: DocBlock[];
}

export interface DocPage {
  path: string;
  slug: string;
  title: string;
  description: string;
  lead: string;
  hero?: {
    asset: string;
    alt: string;
    width: number;
    height: number;
  };
  sections: DocSection[];
}

export const docsNavGroups: DocsNavGroup[] = [
  {
    title: "Start",
    items: [
      {
        title: "What Tortie is",
        href: "/docs/what-tortie-is/",
        description: "Understand the product, who it is for, and where it fits.",
        searchTerms: "what is tortie who for name tortoiseshell cat shell coding agent workspace terminal ide tmux supervisor orchestration",
      },
      {
        title: "Getting started",
        href: "/docs/",
        description: "Install Tortie, open a project, and start your first session.",
        searchTerms: "download dmg install first launch requirements",
      },
    ],
  },
  {
    title: "Core concepts",
    items: [
      {
        title: "Projects and sessions",
        href: "/docs/projects-and-sessions/",
        description: "Understand projects, sessions, surfaces, splits, and the one-window model.",
        searchTerms: "tabs panes layout terminal names",
      },
      {
        title: "Durability and recovery",
        href: "/docs/durability-and-recovery/",
        description: "Learn what survives quit, restart, reboot, and conversation restore.",
        searchTerms: "tmux resume scrollback removed restore crash reboot",
      },
      {
        title: "Attention and Catch Me Up",
        href: "/docs/attention-and-catch-me-up/",
        description: "Find the sessions that need you and review work without reading every terminal.",
        searchTerms: "needs input command j overview digest summary conversation",
      },
    ],
  },
  {
    title: "Work with Tortie",
    items: [
      {
        title: "Session tools and menus",
        href: "/docs/session-tools-and-menus/",
        description: "Use native context menus, captures, scrollback, splits, and session actions.",
        searchTerms: "right click context menu terminal capture screen selection scrollback split copy paste end restore click path link file open relative filename",
      },
      {
        title: "Files, search, and previews",
        href: "/docs/files-search-and-previews/",
        description: "Browse, find, edit, and preview files across open projects.",
        searchTerms: "explorer quick open pierre trees ripgrep tree sitter markdown html image monaco editor shiki react markdown wide table large file",
      },
      {
        title: "Redline",
        href: "/docs/redline/",
        description: "Read a changed prose file as a document, and rewind or accept one change at a time.",
        searchTerms: "redline prose markdown text review rewind accept undo baseline strikethrough insertion typing option delete option return marking commit",
      },
      {
        title: "Source control",
        href: "/docs/source-control/",
        description: "Review changes, stage work, commit, inspect history, and check actions.",
        searchTerms: "system git cli pierre diffs diff branch graph github actions scm hooks signing credentials",
      },
      {
        title: "Agent context and skills",
        href: "/docs/agent-context-and-skills/",
        description: "Inspect the skills, MCP servers, hooks, plugins, and instructions an agent will load.",
        searchTerms: "context skills skills.sh mcp hooks plugins instructions precedence shadowed enable disable update",
      },
      {
        title: "Architecture",
        href: "/docs/architecture/",
        description: "Draw a map of a codebase, keep a contract of what may depend on what, and aim a session at one part.",
        searchTerms: "arch map contract promises docs/arch modules drill imports skeleton aim promise scope off by default early",
      },
      {
        title: "Settings and customization",
        href: "/docs/settings-and-customization/",
        description: "Configure agents, launches, appearance, capture, updates, and diagnostics.",
        searchTerms: "preferences command comma general agents keyboard hotkeys appearance font custom family menlo jetbrains source code pro contrast scrollback usage meter claude codex plan quota specstory remote access machines shared projects phone automatic update updater restart install diagnostics",
      },
      {
        title: "Remote machines",
        href: "/docs/remote-machines/",
        description: "Run sessions and work on projects on another Mac or a Linux machine.",
        searchTerms: "ssh tailscale key remote login remote access edit save commit linux ubuntu debian tmux scrollback",
      },
      {
        title: "Your iPhone",
        href: "/docs/your-iphone/",
        description: "Pair Tortie for iPhone with your Mac to check on sessions and answer them while you are away.",
        searchTerms: "iphone ios phone mobile testflight beta pair pairing tailscale funnel allow face id",
      },
      {
        title: "Shared projects",
        href: "/docs/shared-projects/",
        description: "Let another Mac follow a project's agent and shell sessions by a link, or work on the project beside you as an orchestrator.",
        searchTerms: "share sharing shared join joining link invite tortie link second mac another mac other mac read only read and write remove leave cancel collaborate pair claude code orchestrator mode team phase phases take free note train release shared folder tortie-shared rules review accept setup set up clone start builder keys send keys send again api key token secret remote access connection turn on",
      },
    ],
  },
  {
    title: "Reference",
    items: [
      {
        title: "Supported agents",
        href: "/docs/supported-agents/",
        description: "See built-in agents, launch settings, custom definitions, and resume support.",
        searchTerms: "claude codex cursor gemini qwen muse pi omp grok droid",
      },
      {
        title: "Keyboard shortcuts",
        href: "/docs/keyboard-shortcuts/",
        description: "Use the default shortcuts for projects, sessions, files, and navigation.",
        searchTerms: "hotkeys commands keys command shift option control",
      },
      {
        title: "Changelog",
        href: "/docs/changelog/",
        description: "Read every Tortie release, synchronized from the public repository.",
        searchTerms: "release notes versions added changed fixed commits",
      },
    ],
  },
];

export const docsNavItems = docsNavGroups.flatMap((group) => group.items);

export const docsPages: DocPage[] = [
  {
    path: "/docs/",
    slug: "getting-started",
    title: "Getting started",
    description: "Install Tortie, open a project, and start a durable coding-agent session.",
    lead: "Open a project. Start an agent. Close Tortie whenever you like—your session keeps running.",
    hero: {
      asset: "getting_started",
      alt: "Tortie welcome screen for opening, creating, or cloning a project.",
      width: 1600,
      height: 1014,
    },
    sections: [
      {
        id: "requirements",
        title: "Requirements",
        blocks: [
          { type: "paragraph", html: "Tortie supports Apple silicon Macs running macOS 15.7.9 or later. The release includes its own copy of tmux, so you do not need Homebrew or a separate terminal multiplexer." },
          { type: "note", title: "Tested system baseline", html: "The packaged app has been tested on macOS 15.7.9 and later releases. Intel Macs and earlier macOS versions are not currently supported." },
        ],
      },
      {
        id: "install",
        title: "Install Tortie",
        blocks: [
          { type: "steps", items: [
            { title: "Download the latest DMG.", html: `Download <a href="${TORTIE_MACOS_DOWNLOAD_URL}">Tortie for Apple silicon</a> directly from GitHub.` },
            { title: "Move Tortie to Applications.", html: "Open the DMG and drag Tortie into your Applications folder." },
            { title: "Open Tortie.", html: "macOS may ask you to confirm the first launch of the signed application." },
          ] },
        ],
      },
      {
        id: "first-project",
        title: "Open your first project",
        blocks: [
          { type: "paragraph", html: "Choose any folder from the home screen. A Git repository adds source control, history, branches, and change-aware file decorations. An ordinary folder still supports sessions, files, editing, and search." },
          { type: "list", items: [
            "Open an existing folder.",
            "Create a new folder-backed project and optionally initialise Git.",
            "Clone a repository.",
            "Open a folder on a configured remote machine.",
          ] },
        ],
      },
      {
        id: "first-session",
        title: "Start your first session",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⌘T</kbd>. Choose an installed agent or a shell, give the session a useful name, and confirm its working directory. Tortie applies any launch defaults you have saved for that agent." },
          { type: "note", title: "Tortie does not install agents silently", html: "If an agent is missing, Tortie shows its installation command so you can inspect and copy it. The app does not run that command without you." },
          { type: "paragraph", html: "You can now quit Tortie without ending the session. Reopen the app to reconnect to the same running work." },
        ],
      },
      {
        id: "what-tortie-is-for",
        title: "What Tortie is for",
        blocks: [
          { type: "paragraph", html: "Tortie is for developers who run several coding-agent threads and want one calm place to keep them named, scoped, and recoverable." },
          { type: "list", items: [
            "It is not a supervisor dashboard or an activity feed.",
            "It is not an IDE rebuilt from scratch. It provides the familiar file, search, editor, and source-control tools that agent work needs.",
            "It is not a remote-control API. The optional <code>tortie</code> command only opens a folder.",
            "It does not require you to learn tmux commands, attach rituals, or server concepts.",
          ] },
          { type: "paragraph", html: "Read <a href=\"/docs/what-tortie-is/\">What Tortie is</a> for the full product model, intended audience, and cases where another kind of tool may fit better." },
        ],
      },
    ],
  },
  {
    path: "/docs/what-tortie-is/",
    slug: "what-tortie-is",
    title: "What Tortie is",
    description: "Understand what Tortie does, who it is for, and how it differs from an agent, IDE, or supervisor.",
    lead: "Tortie is a calm agent multiplexer with familiar IDE features for macOS. It keeps coding-agent sessions across projects without tying their lifetime to the app window.",
    sections: [
      {
        id: "product",
        title: "One window for agent work",
        blocks: [
          { type: "paragraph", html: "Tortie launches coding-agent command-line tools and ordinary shells that are already available on your Mac. It keeps each session named and attached to a project, then puts files, search, editing, source control, agent context, and conversation review beside it." },
          { type: "table", headers: ["Tortie provides", "What that means"], rows: [
            ["Project workspace", "Each folder is a project tab with its own sessions, file tree, search, editor, and Git state."],
            ["Durable sessions", "A private tmux server keeps agents and shells running when the Tortie window closes."],
            ["Work review", "Catch Me Up, attention signals, diffs, history, and saved output help you return without supervising every terminal."],
            ["Inspectable agent context", "The Context view shows the skills, MCP servers, hooks, plugins, and instruction files an agent will load."],
            ["Remote projects", "Opens folders and runs agents on another Mac or a Linux machine over SSH, and saves and commits there as it does on your Mac."],
            ["Shared projects", "Lets another Mac follow a project's agent and shell sessions by a link, or work on the project beside you as an orchestrator, with its own copy of the code."],
          ] },
        ],
      },
      {
        id: "behind-the-name",
        title: "Behind the name",
        illustration: {
          asset: "10-mascot-accent-square",
          alt: "Pixel-art Tortie mascot watching blue and amber signals.",
          width: 1536,
          height: 1024,
        },
        blocks: [
          { type: "paragraph", html: "Tortie.sh is a name and a shell joke. A tortie is a tortoiseshell cat; <code>.sh</code> is the familiar suffix for a shell script. The name points to both the cat in the mark and the shell sessions Tortie keeps alive." },
          { type: "paragraph", html: "Tortoiseshell cats have a reputation for being deeply loyal, opinionated, and vigilant. Tortie is built with the same character: it stays with your work after the window closes, keeps sessions firmly named and scoped, and watches quietly for the moment an agent needs you." },
        ],
      },
      {
        id: "not-a-vscode-fork",
        title: "Built from focused parts, not a VS Code fork",
        blocks: [
          { type: "paragraph", html: "Tortie is an Electron application, not a VS Code fork. It does not ship VS Code's workbench, extension host, settings model, or product shell. <a href=\"https://microsoft.github.io/monaco-editor/\">Monaco Editor</a> is a standalone library also used by VS Code. It gives Tortie a proven editing surface without making VS Code the application." },
          { type: "table", headers: ["Surface", "What Tortie uses", "Why"], rows: [
            ["Terminal", "<a href=\"https://xtermjs.org/\">xterm.js</a>, <a href=\"https://github.com/microsoft/node-pty\">node-pty</a>, and a private tmux server", "True terminal behaviour with process lifetime separated from the app window."],
            ["Editing", "<a href=\"https://microsoft.github.io/monaco-editor/\">Monaco Editor</a>", "Mature editing, find, selections, undo, syntax support, and a lazy-loaded editor surface."],
            ["Diffs and files", "<a href=\"https://diffs.com/\">Pierre Diffs</a> and <a href=\"https://www.npmjs.com/package/@pierre/trees\">Pierre Trees</a>", "Virtualized diffs and a path-first explorer with Git state."],
            ["Search and symbols", "<a href=\"https://github.com/microsoft/vscode-ripgrep\">ripgrep</a> and <a href=\"https://tree-sitter.github.io/tree-sitter/\">Tree-sitter</a>", "Fast content search and syntax-aware symbol navigation."],
            ["Markdown", "<a href=\"https://github.com/remarkjs/react-markdown\">react-markdown</a> and <a href=\"https://shiki.style/\">Shiki</a>", "Structured previews with consistent syntax highlighting."],
            ["Source control", "Your system Git CLI", "The same configuration, credentials, hooks, and signing you already use."],
          ] },
        ],
      },
      {
        id: "who-it-is-for",
        title: "Who Tortie is for",
        blocks: [
          { type: "paragraph", html: "Tortie is for developers who use terminal coding agents as part of normal repository work and need to keep several threads understandable over time. If your agents currently live in VS Code, Cursor, or separate terminal windows—and changing projects means hunting for the right window or losing work to a restart—this is the problem Tortie is designed to solve." },
          { type: "list", items: [
            "You run more than one agent session or project at a time.",
            "You want sessions to survive an app quit, crash, or update.",
            "You need to review files, diffs, branches, and agent conversations beside the terminal.",
            "You want to see which configuration and context an agent will actually load.",
            "You prefer named sessions and explicit recovery over a live supervisor dashboard.",
          ] },
        ],
      },
      {
        id: "what-it-is-not",
        title: "What Tortie is not",
        blocks: [
          { type: "list", items: [
            "Tortie is not a coding agent or model. It launches agents you install and choose.",
            "Tortie is not a cloud execution service. Local sessions run on your Mac; remote sessions run on a machine you add.",
            "Tortie is not an autonomous supervisor, task queue, or activity feed. It raises work that needs you and stays quiet otherwise.",
            "Tortie is not a replacement for Git. Its source-control view runs normal Git operations against your repository.",
            "Tortie is not a general remote-control API. The optional <code>tortie</code> shell command only asks the app to open a folder.",
            "Tortie is not a tmux interface you must learn. tmux is the private durability server behind Tortie's project and session language.",
          ] },
        ],
      },
      {
        id: "daily-loop",
        title: "The daily loop",
        blocks: [
          { type: "steps", items: [
            { title: "Open a project.", html: "Choose a local folder, clone a repository, or open a folder on a machine you have added." },
            { title: "Start named sessions.", html: "Launch the agents or shells the project needs and arrange related sessions in splits." },
            { title: "Work in one place.", html: "Move between sessions, files, search, source control, and Context without changing project scope." },
            { title: "Leave when you need to.", html: "Quit Tortie without ending live local sessions." },
            { title: "Return with context.", html: "Reconnect to live work, review Catch Me Up, or restore saved sessions after a reboot." },
          ] },
        ],
      },
      {
        id: "choose-another-tool",
        title: "When to choose another tool",
        blocks: [
          { type: "paragraph", html: "Choose a full IDE if you need its language extensions, debugger, or notebook environment as the centre of your work. Choose a cloud agent platform if you need managed machines or unattended jobs that continue after your own hardware is offline. Choose an orchestrator if you want automatic task decomposition, worktree assignment, or a supervisor queue." },
          { type: "paragraph", html: "Tortie is strongest when the unit of work is a project with several durable, human-directed agent sessions." },
        ],
      },
    ],
  },
  {
    path: "/docs/projects-and-sessions/",
    slug: "projects-and-sessions",
    title: "Projects and sessions",
    description: "Understand how Tortie keeps projects, named sessions, and splits coherent.",
    lead: "Projects are folders. Sessions are named terminals. Splits only change how sessions are arranged.",
    hero: {
      asset: "sessions",
      alt: "A Tortie project with named coding-agent sessions arranged beside project files.",
      width: 1600,
      height: 1021,
    },
    sections: [
      {
        id: "projects",
        title: "Projects keep work scoped",
        blocks: [
          { type: "paragraph", html: "A project is a folder-backed workspace shown as a top-level tab. Its sessions, files, search results, source-control state, and attention signals stay together." },
          { type: "table", headers: ["Concept", "What it means"], rows: [
            ["Project", "One local or remote folder and everything Tortie knows about work in it."],
            ["Session", "A named, durable terminal running an agent or shell."],
            ["Split", "A visual arrangement of independent sessions inside one project."],
          ] },
          { type: "paragraph", html: "Use <kbd>⌘1</kbd> to <kbd>⌘8</kbd> to select a project by position. <kbd>⌘9</kbd> selects the rightmost project. Use <kbd>⌃Tab</kbd> and <kbd>⌃⇧Tab</kbd> to cycle." },
        ],
      },
      {
        id: "sessions",
        title: "Sessions belong to the work",
        blocks: [
          { type: "paragraph", html: "Every session has its own name, agent, working directory, process, and state. Create one with <kbd>⌘T</kbd>, rename it with <kbd>F2</kbd>, and move between sessions with <kbd>⌘⌥↑</kbd> and <kbd>⌘⌥↓</kbd>." },
          { type: "list", items: [
            "A running or idle session continues until you deliberately end it.",
            "Closing a project tab does not end the sessions inside it.",
            "Ending or removing a session asks for confirmation.",
            "Session actions include restore or restart, saved output, loaded context, Catch Me Up, and working-directory copy.",
          ] },
        ],
      },
      {
        id: "splits",
        title: "Splits change layout, not ownership",
        blocks: [
          { type: "paragraph", html: "Drag one session onto another to create a split. A project can arrange up to 6 sessions together, but each one remains an independent durable session." },
          { type: "paragraph", html: "Use <kbd>⌘⌥←</kbd> and <kbd>⌘⌥→</kbd> to move between split panes. You can rearrange a split, pull a session back into its own tab, or separate the sessions without restarting them." },
        ],
      },
      {
        id: "context",
        title: "Context stays inspectable",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⌃⇧C</kbd> to inspect the skills, MCP servers, hooks, plugins, and instruction files available to agents on the current machine. Tortie shows where each item came from rather than hiding it behind a generic capability label." },
        ],
      },
    ],
  },
  {
    path: "/docs/durability-and-recovery/",
    slug: "durability-and-recovery",
    title: "Durability and recovery",
    description: "Learn what Tortie preserves after an app quit, crash, update, or Mac restart.",
    lead: "The window is disposable. The session is not. Recovery stays honest about what can return.",
    sections: [
      {
        id: "quit",
        title: "Quit without ending the work",
        blocks: [
          { type: "paragraph", html: "Local sessions run in a private tmux server outside the Tortie window. Quitting the app, closing its window, or installing an update does not end those processes." },
          { type: "paragraph", html: "The first time you quit with active sessions, Tortie briefly confirms that the work will continue. Later quits are immediate." },
        ],
      },
      {
        id: "private-tmux-server",
        title: "tmux is the private session server",
        blocks: [
          { type: "paragraph", html: "Tortie ships a pinned copy of tmux and starts a separate server on the <code>gmux</code> socket. Each named tmux session owns the pseudo-terminal, agent process, and server-side scrollback. The Tortie window attaches as a client and can disappear without taking that work with it." },
          { type: "table", headers: ["Part", "Responsibility"], rows: [
            ["Private tmux server", "Keeps the live processes, terminal state, names, and scrollback while Tortie is closed."],
            ["Tortie window", "Shows the sessions and sends your input. Reopening it reconnects to the same live work."],
            ["Tortie session record", "Keeps project ownership, agent identity, restore information, and saved snapshots."],
          ] },
          { type: "paragraph", html: "Private means separate from the tmux server you may already use. Tortie does not read your default <code>tmux ls</code> server or your <code>~/.tmux.conf</code>. It only adopts sessions carrying Tortie's own identity marker." },
          { type: "code", label: "Optional: inspect the server if tmux is already on your PATH", code: "tmux -L gmux ls" },
          { type: "paragraph", html: "You do not need to install or learn tmux to use Tortie. The app carries the local runtime it needs; the command above is only for people who already use tmux and want to inspect the private server directly." },
          { type: "note", title: "You do not need to manage tmux", html: "Use Tortie to rename, end, restore, and remove sessions. The command above is an inspection tool, not a required workflow. Do not kill the <code>gmux</code> server if you want the running sessions to continue." },
        ],
      },
      {
        id: "reboot",
        title: "A reboot is different",
        blocks: [
          { type: "paragraph", html: "A Mac restart ends every running process. Tortie does not pretend otherwise. It saves session snapshots, including bounded scrollback and the information needed to prepare a supported agent's own resume command." },
          { type: "steps", items: [
            { title: "Choose Restore.", html: "Tortie recreates the session and its working directory." },
            { title: "Review the recovered terminal.", html: "Saved output is replayed so you can see what happened before the restart." },
            { title: "Confirm the conversation resume.", html: "When Tortie has exact resume information, it types the agent's command and waits. Press Enter to run it." },
          ] },
        ],
      },
      {
        id: "recovery-levels",
        title: "Recovery has different levels",
        blocks: [
          { type: "table", headers: ["Recovery result", "What returns"], rows: [
            ["Live reconnect", "The original process, terminal, and conversation are still running."],
            ["Agent resume ready", "Saved output returns and the agent's native resume command waits for your confirmation."],
            ["Transcript restored", "Saved output returns, but Tortie cannot safely resume the agent conversation."],
            ["Shell only", "The folder and terminal return without a conversation claim."],
          ] },
          { type: "note", title: "Tortie fails closed", html: "If a required working directory is gone or the conversation identifier is uncertain, Tortie does not claim that a resume is safe." },
        ],
      },
      {
        id: "history",
        title: "Removed sessions remain recoverable",
        blocks: [
          { type: "paragraph", html: "Tortie retains removed sessions in Past Sessions for 90 days. Recovery still depends on the saved state and the agent's own resume support." },
        ],
      },
    ],
  },
  {
    path: "/docs/attention-and-catch-me-up/",
    slug: "attention-and-catch-me-up",
    title: "Attention and Catch Me Up",
    description: "Find blocked sessions and review completed agent conversations without supervising every terminal.",
    lead: "Tortie keeps routine work quiet. It raises the sessions that need a person and preserves the rest until you return.",
    hero: {
      asset: "catch_me_up",
      alt: "Catch Me Up summarizing coding-agent conversations across a Tortie project.",
      width: 1600,
      height: 1021,
    },
    sections: [
      {
        id: "needs-input",
        title: "Find what needs you",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⌘J</kbd> to open a cross-project list of sessions waiting for human input. The newest request appears first." },
          { type: "list", items: [
            "Each row names the agent, session, machine, and project path.",
            "A recent terminal excerpt helps you recognise the request.",
            "Use the arrow keys to move and Enter to jump to the live session.",
            "The menu-bar indicator stays quiet unless a session is blocked on a person.",
          ] },
        ],
      },
      {
        id: "catch-me-up",
        title: "Review conversations with Catch Me Up",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⇧⌘U</kbd> to open Catch Me Up for the active session, the sessions in a split, or the whole project. It reads your asks and each available agent answer from the agent's own log." },
          { type: "list", items: [
            "The session view includes a rail of your asks. Use the arrow keys to move between exchanges.",
            "Press Return on an exchange to jump back to that point in the live session.",
            "Project rows can compare file claims with the current Git state.",
            "Gemini currently supplies your asks but not agent answers because its log does not record them in the required form.",
          ] },
        ],
      },
      {
        id: "optional-summary",
        title: "Model-written summaries are optional",
        blocks: [
          { type: "paragraph", html: "By default, Tortie builds the project overview without calling a model. You can choose an agent and model in Settings to write one short line after a turn finishes." },
          { type: "note", title: "Off until you choose it", html: "The optional writer currently supports Claude Code, Codex CLI, Cursor CLI, Pi, Oh My Pi, and Grok. Tortie rejects a model sentence that makes unsafe claims about files, numbers, or session state." },
        ],
      },
      {
        id: "not-a-dashboard",
        title: "Orientation without supervision",
        blocks: [
          { type: "paragraph", html: "Catch Me Up opens only when you ask. It does not create a live activity feed, progress score, or supervisor console. The goal is to return without reconstructing the work from terminal scrollback." },
        ],
      },
    ],
  },
  {
    path: "/docs/session-tools-and-menus/",
    slug: "session-tools-and-menus",
    title: "Session tools and menus",
    description: "Use Tortie's native context menus, terminal captures, scrollback tools, split actions, and safe session controls.",
    lead: "Right-click the thing you are working with. Tortie uses native macOS menus and changes the available actions to match that surface and its current state.",
    hero: {
      asset: "sessions_menu",
      alt: "A Tortie session context menu with actions for managing a coding-agent session.",
      width: 1600,
      height: 1021,
    },
    sections: [
      {
        id: "menu-model",
        title: "Menus follow the surface",
        blocks: [
          { type: "paragraph", html: "Context menus are part of the main workflow. A session row, terminal, file, editor tab, search result, branch, and commit each open a menu for that exact object. Disabled or absent actions reflect the current selection, connection, and safety boundary." },
          { type: "note", title: "The menu acts on what you selected", html: "In lists that support multiple selection, right-clicking a selected row acts on the whole selection. Right-clicking outside the selection acts on that row alone." },
        ],
      },
      {
        id: "session-menu",
        title: "Manage a session from its row",
        blocks: [
          { type: "paragraph", html: "Right-click a session name or use its trailing actions button. The menu changes when the session is live, ended, saved, remote, or temporarily unreachable." },
          { type: "list", items: [
            "Rename the session without changing the running process.",
            "Restore a saved session or restart an ended local session.",
            "Read what the session loaded, open saved output, or open Catch Me Up for that session.",
            "Review changes made by a session on another machine when that machine is answering.",
            "Copy the session's working-directory path.",
            "End a live session or remove an ended record. Both actions ask before changing anything.",
            "A session another Mac shares with you offers only its copy rows. Ending, renaming and restarting it stay with that Mac.",
          ] },
          { type: "note", title: "Unknown means Tortie waits", html: "If a session server does not answer, Tortie keeps read-only actions and withholds actions that could start, stop, rename, or duplicate work. It does not guess that the session ended." },
        ],
      },
      {
        id: "manage-sessions",
        title: "See every session in one place",
        blocks: [
          { type: "paragraph", html: "Session &gt; Manage Sessions… opens one sheet over every session Tortie is running, across every project and every machine — including projects whose tab you have closed. It is the place to find a session you have lost track of, and to clear out the ones you are finished with." },
          { type: "paragraph", html: "Each row carries the session's state, the folder it runs in, when it was created, how many messages its conversation holds, and how long ago the last one arrived. Sort by any of those, filter by project or by state, or search by name. Before the state filter, All, Active and Ended answer the simpler question on the face: Active is every session that is alive, including one Tortie cannot reach this moment, and Ended is every session you can restore." },
          { type: "list", items: [
            "End a live session, or restore a saved one, from its own row.",
            "Tick several rows and end them together. Tortie names every session in the confirmation and reports the outcome row by row.",
            "Rename a session, open its saved output, or read why a restore is unavailable.",
            "Switch to the Past tab for sessions you have removed, newest first. Session &gt; Past Sessions… opens the sheet on that tab directly.",
          ] },
          { type: "note", title: "Tortie never ends a session by itself", html: "There is no timer, no idle limit, and nothing is suspended when a project's tab closes. Sessions live in a private tmux server so that they survive the app, and Tortie cannot know whether a long-running session still matters to you. Ending one is always your decision, which is why this sheet exists." },
          { type: "note", title: "A session on another machine shows a dash for its messages", html: "Message counts are read from the agent's own records on the machine that holds them. Tortie does not copy those records across, so a remote row reports its state and its age but not its counts." },
        ],
      },
      {
        id: "terminal-menu",
        title: "Use the terminal menu",
        blocks: [
          { type: "paragraph", html: "Right-click inside a live session to open terminal actions. The menu keeps selection-sensitive actions disabled until text is selected." },
          { type: "table", headers: ["Action", "What it does"], rows: [
            ["New Session or Split Session", "Starts another session or creates one beside the current session."],
            ["Copy or Copy as HTML", "Copies selected terminal text as plain text or styled HTML."],
            ["Paste and Select All", "Pastes into the session or selects the visible terminal output."],
            ["Capture Screen", "Copies the visible terminal as an image and offers a save action."],
            ["Capture Selection", "Captures only the selected terminal region."],
            ["Capture Last 250 or 1,000 Lines", "Reads recent history from the local private tmux server."],
            ["Clear", "Clears the visible screen and server-side history. The agent keeps running."],
          ] },
          { type: "paragraph", html: "When available, the menu also shows how much scrollback that one session currently holds. Tortie reads the figure only when you open the menu; it does not turn memory use into a dashboard." },
          { type: "paragraph", html: "The terminal surface combines <a href=\"https://xtermjs.org/\">xterm.js</a> for terminal rendering with <a href=\"https://github.com/microsoft/node-pty\">node-pty</a> for a real pseudoterminal. Tortie's private tmux server owns the durable session, so closing the Electron window does not end the process." },
          { type: "note", title: "Copy and interrupt", html: "<kbd>⌘C</kbd> copies the selected text and does nothing when nothing is selected, so a draft at an agent’s prompt is never cleared. <kbd>⌃C</kbd> sends the interrupt that stops the foreground agent or command." },
        ],
      },
      {
        id: "path-links",
        title: "Click a file an agent names",
        blocks: [
          { type: "paragraph", html: "A file named in a session is a link. Point at it and it underlines, and click it to open it where it belongs: prose and code in the editor, a picture in the image view, and a PDF in whatever your Mac opens PDFs with. A web address opens in your default browser." },
          { type: "list", items: [
            "An absolute path, anywhere on this Mac.",
            "A path relative to the project, opened under the project that session is in.",
            "A bare filename such as <code>README.md</code> or <code>Makefile</code>, opened under the project that session is in. A name that matches no file there underlines nothing.",
            "A path with its line written the way tools write it, such as <code>path:12</code>, grep's <code>path:12:</code> or a compiler's <code>path(12,34)</code>. Only the path and its line are underlined, never the text after them.",
            "A path an agent breaks across lines, when it starts with <code>/</code> or <code>~/</code>. Point at any of its lines to underline the whole path.",
          ] },
          { type: "note", title: "Nothing that could run is offered", html: "A file with the executable bit set, an application, a folder wearing a picture's name, and a file whose name says it holds a secret are never links. A relative name is never handed to your Mac, so a PDF named that way opens nothing." },
          { type: "note", title: "Where a path stays plain", html: "A relative path broken across lines does not open as one link. A plain word, a version number and a dotfile are never links, and a session on another machine offers no file links at all." },
        ],
      },
      {
        id: "splits",
        title: "Arrange sessions without restarting them",
        blocks: [
          { type: "paragraph", html: "Drag one session onto another to make a split, or use a session menu to open it to the left, right, top, or bottom of the active surface. A surface can hold up to 6 sessions." },
          { type: "list", items: [
            "Rename the focused session in a split group.",
            "Break a group back into independent session tabs.",
            "End all live sessions in a group after one confirmation.",
            "Use <kbd>⌘⌥←</kbd> and <kbd>⌘⌥→</kbd> to move between panes.",
          ] },
        ],
      },
      {
        id: "other-context-menus",
        title: "Find actions where the object lives",
        blocks: [
          { type: "table", headers: ["Surface", "Useful context-menu actions"], rows: [
            ["Project tab", "Share a project on your Mac with another Mac, or close the project tab without ending its sessions."],
            ["Shared with row", "Set a Mac that joined your project to Read or Read and write, send keys to one that joined as an orchestrator, or remove it."],
            ["File tree", "Open, keep in a new tab, open with another app, create, rename, duplicate, move to Trash, reveal, and copy paths."],
            ["Editor tab", "Close this or other tabs, keep a preview open, copy paths, and reveal the file in Finder."],
            ["Search result", "Open a preview or new tab, expand matches, copy matching lines, and copy paths."],
            ["Source-control file", "Open the diff, stage or unstage, discard after confirmation, and copy paths."],
            ["Branch or remote", "Check out, create, delete, publish, compare, and copy remote URLs when those actions apply."],
            ["Commit", "Open changes, open on GitHub, check out, branch, tag, cherry-pick, or copy the commit ID and message."],
            ["Context entry", "Open its source, reveal it, copy details, check an MCP connection, or manage a user-owned skill."],
          ] },
          { type: "paragraph", html: "Share Project… and Join a Shared Project… are also in the File menu, and Join a Shared Project… is in the + menu beside the project tabs. <a href=\"/docs/shared-projects/\">Shared projects</a> explains both." },
        ],
      },
      {
        id: "destructive-actions",
        title: "Destructive actions stay explicit",
        blocks: [
          { type: "list", items: [
            "Ending a session saves available recovery material before stopping the process and always asks first.",
            "Moving local files to Trash is recoverable and asks before acting.",
            "Discarding Git changes cannot be undone, so Tortie confirms the exact selection.",
            "Remote file deletion is not offered because it would not have the local Trash as a recovery path.",
          ] },
        ],
      },
    ],
  },
  {
    path: "/docs/files-search-and-previews/",
    slug: "files-search-and-previews",
    title: "Files, search, and previews",
    description: "Browse, edit, search, and preview the files involved in agent work.",
    lead: "Follow the files an agent changed without switching to a second application for routine review.",
    hero: {
      asset: "find",
      alt: "Tortie searching project files with results beside a live coding-agent session.",
      width: 1600,
      height: 1021,
    },
    sections: [
      {
        id: "explorer",
        title: "Browse the project",
        blocks: [
          { type: "paragraph", html: "The Explorer shows the active project's files with familiar file icons and Git decorations. A modified tracked file opens as a diff against HEAD. Clean and untracked files open in the editor." },
          { type: "list", items: [
            "Create, rename, duplicate, and move files or folders.",
            "Move deletions to the macOS Trash after confirmation.",
            "Reveal a file in Finder or copy its full or relative path.",
            "Drag a file from Explorer onto a supported agent session as an attachment.",
          ] },
        ],
      },
      {
        id: "quick-open",
        title: "Find a file by name",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⌘P</kbd> and type the parts of a file name or path that you remember. Enter opens a reusable preview. <kbd>⌘Enter</kbd> keeps the file open in its own tab." },
          { type: "paragraph", html: "Press <kbd>⌘P</kbd> again while the palette is open to search every project already open in Tortie. Add a line number, such as <code>:412</code>, to open the file at that line." },
        ],
      },
      {
        id: "file-menus",
        title: "Use file and tab menus",
        blocks: [
          { type: "paragraph", html: "Right-click a file or folder for actions that belong to that selection. Local files can open in Tortie, the default macOS app, or another compatible app. You can also create entries, rename, duplicate, reveal in Finder, copy paths, or move local items to Trash." },
          { type: "paragraph", html: "Right-click an editor tab to close one or several tabs, keep a reusable preview open, copy its path, or reveal the file in Finder. A single click normally uses one reusable preview tab; double-clicking the tab or editing the file keeps it open." },
          { type: "note", title: "Remote menus are narrower", html: "A remote file menu only shows actions that are true on that machine. It does not offer Reveal in Finder, Open With, duplicate, or Move to Trash for a remote path." },
        ],
      },
      {
        id: "content-search",
        title: "Search content and symbols",
        blocks: [
          { type: "list", items: [
            "Use <kbd>⇧⌘F</kbd> to search file contents with ripgrep.",
            "Use <kbd>⇧⌘O</kbd> to search symbols in the current file.",
            "Prefix a Quick Open query with <code>#</code> to search symbols across the project.",
            "Use <kbd>F4</kbd> and <kbd>⇧F4</kbd> to move between results.",
          ] },
          { type: "paragraph", html: "Content search supports case-sensitive, whole-word, and regular-expression modes." },
          { type: "paragraph", html: "Right-click a result to open a preview or new tab, copy one matching line or every match in a file, and copy the full or relative path." },
        ],
      },
      {
        id: "edit-and-preview",
        title: "Edit and preview safely",
        blocks: [
          { type: "paragraph", html: "Use <kbd>⌘E</kbd> to show or hide the editor and <kbd>⌘S</kbd> to save. Markdown, HTML, images, and other supported formats open in purpose-built previews." },
          { type: "paragraph", html: "A wide table or code block in a Markdown preview breaks out of the reading column and takes the width its content needs, up to the width of the pane. A short block fills the reading column as before, and a table too wide even for the pane scrolls sideways in its own box." },
          { type: "paragraph", html: "A large Markdown file opens at once, and it opens rendered: the preview shows its first screen straight away and fills in the rest while you read. A file that begins with one enormous table, and a large one with footnotes, still opens in Source with Preview one click away on the mode chip, which says what that click will cost. A jump to a heading far down a long page reaches it once the page has finished filling in." },
          { type: "note", title: "Sensitive files stay plain", html: "Tortie does not render key files or content that looks like a secret as a friendly preview. Untrusted HTML opens without scripts or network access." },
        ],
      },
      {
        id: "saving",
        title: "Save without writing over somebody else",
        blocks: [
          { type: "paragraph", html: "<kbd>⌘S</kbd> writes the file. If the file changed on disk while you were typing, because an agent wrote to it or another application did, Tortie says so instead of writing over it. It offers three answers: <strong>Compare</strong>, which opens the two versions side by side, <strong>Cancel</strong>, or <strong>Overwrite</strong>." },
          { type: "paragraph", html: "Overwrite is never the default, and it is checked again as you press it, so a third write arriving while the question is on screen is caught as well." },
          { type: "paragraph", html: "Every kind of file gets the same question: a file inside a project, a symbolic link, a file outside your open projects such as a global <code>CLAUDE.md</code>, and one that grew too large to read while you were typing." },
          { type: "note", title: "A refused save says which cause", html: "A save that cannot happen names the reason, whether the file is read-only, gone, too large, in a project you have closed, or not text Tortie can rewrite without damaging it. A write of exactly the same size landing in the same instant as your save can still be written over." },
          { type: "paragraph", html: "Tortie can also save for you. Turn on <strong>Auto Save</strong> in the File menu and a file saves a moment after you stop typing, or when you click away from it. It is off until you turn it on, and Settings lets you choose the delay." },
          { type: "note", title: "Auto save steps aside", html: "Auto save takes the same care <kbd>⌘S</kbd> does. If something else wrote to the file while you were typing, it keeps your edits, stops saving that file, and tells you once, leaving the choice to you. It never saves a file outside an open project, a read-only file, or one you have not named yet." },
        ],
      },
      {
        id: "editor-menu",
        title: "Use the editor's own menu",
        blocks: [
          { type: "paragraph", html: "Right-click inside the editor for the ordinary editing rows along with Find, Change All Occurrences, Go to Line, Fold and Unfold, and History, Copy Path, Copy Relative Path and Save for the file you are in." },
          { type: "paragraph", html: "A Markdown table under your cursor can be tidied from that menu, and a wall of one-line JSON pretty-printed or squashed back onto one line, over what you have selected or wherever the cursor is. One <kbd>⌘Z</kbd> takes any of them back." },
          { type: "note", title: "Formatting refuses rather than guesses", html: "A table with a row wider than its header is refused with the line named instead of being reflowed, and JSON is left alone if formatting it would change anything other than the spacing." },
        ],
      },
      {
        id: "libraries",
        title: "The parts behind files and search",
        blocks: [
          { type: "table", headers: ["Part", "Library and benefit"], rows: [
            ["Explorer", "<a href=\"https://www.npmjs.com/package/@pierre/trees\">Pierre Trees</a> provides a path-first file tree that can carry search results, file icons, and Git state."],
            ["Editor", "<a href=\"https://microsoft.github.io/monaco-editor/\">Monaco Editor</a> provides proven editing, find, selections, undo, syntax support, and a minimap. Tortie loads it only when you first open a file."],
            ["Content search", "<a href=\"https://github.com/microsoft/vscode-ripgrep\">ripgrep</a> streams fast results across large repositories."],
            ["Symbols", "<a href=\"https://tree-sitter.github.io/tree-sitter/\">Tree-sitter</a> understands source structure so symbol search is more useful than plain text matching."],
            ["Previews", "<a href=\"https://github.com/remarkjs/react-markdown\">react-markdown</a> renders Markdown as structured content, while <a href=\"https://shiki.style/\">Shiki</a> keeps code highlighting consistent."],
          ] },
          { type: "note", title: "A focused work surface", html: "These are maintained libraries inside Tortie's own product shell. Tortie does not include the VS Code workbench or extension system." },
        ],
      },
    ],
  },
  {
    path: "/docs/redline/",
    slug: "redline",
    title: "Redline",
    description: "Read a changed prose file as a document, and rewind or accept one change at a time without leaving it.",
    lead: "A redline reads a changed prose file the way you would read a document, not as two columns you compare by eye.",
    sections: [
      {
        id: "open-a-redline",
        title: "Open a redline",
        blocks: [
          { type: "paragraph", html: "Open a Markdown or text file and choose <strong>Redline</strong> beside Diff and File. The whole document reads as prose, with the words that were removed struck through and the words that replaced them right after. Copying gives you the new text." },
          { type: "paragraph", html: "The page reads like a marked-up document. The column is wide enough for prose, a marking that wraps onto a second line is drawn as one passage, and the change you are on is shown by a bar in the margin. <strong>Accept all</strong> and the count of changes line up with your text." },
          { type: "paragraph", html: "A Markdown table is marked row against row, so renaming a column shows the words that changed rather than the whole table struck through and repeated." },
          { type: "paragraph", html: "Redline is for prose. A source file gets no Redline option, because a diff already reads the way code is read." },
        ],
      },
      {
        id: "what-it-marks-against",
        title: "Know what it is marking against",
        blocks: [
          { type: "paragraph", html: "A file Git tracks is marked against its last commit. A file Git does not know about is marked against what it held when you opened it. The redline says which of the two it is using, so a page with nothing on it is never mistaken for one that has not loaded." },
          { type: "paragraph", html: "It redraws by itself when an agent writes to the file. While you have unsaved edits it waits, so a redraw never takes your own typing away." },
        ],
      },
      {
        id: "rewind",
        title: "Put one change back",
        blocks: [
          { type: "paragraph", html: "Point at a change, or step to it with <kbd>⌥↓</kbd> and <kbd>⌥↑</kbd>. Press <kbd>⌥⌫</kbd> and that one phrase goes back to what it was, while every other edit in the file stands. The redline then moves to the change that came next, and <kbd>⌥↓</kbd> and <kbd>⌥↑</kbd> come round at the ends, so a run of changes is one key pressed again and again. A small panel appears beside the change with the same keys written on it, and the Edit menu carries the same rows while a redline is open." },
          { type: "paragraph", html: "Your own paragraph carries the same control as an agent's. <kbd>⇧⌥⌫</kbd> undoes the last rewind you made, for as long as the tab is open." },
          { type: "note", title: "A rewind is checked before it is written", html: "A rewind is written only if the file still holds exactly what Tortie read when you pressed. If something wrote to it in between, or the phrase is no longer there, nothing is written and the redline says which of those happened." },
        ],
      },
      {
        id: "accept",
        title: "Stop marking a change you agree with",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⌥↩</kbd> on a change and it stops being marked, without a byte of the file being written, and the redline moves on to the next change. From then on the redline is measured from that point, so what stays marked is what you have not read yet." },
          { type: "paragraph", html: "<strong>Accept all</strong> sits at the top of the redline and clears everything marked at once. It has no keyboard shortcut on purpose, so nothing is one keystroke away from accepting a whole file, and there is no undo for it." },
          { type: "note", title: "Accepting ends the undo of a rewind", html: "Accepting moves what the redline is measured against, so a rewind you made before it can no longer be undone. The redline says so and puts the control away, rather than offering one that would refuse." },
        ],
      },
      {
        id: "type-in-it",
        title: "Type in the redline",
        blocks: [
          { type: "paragraph", html: "A typo you notice while reading no longer means switching to Source to fix it and switching back. Type in the redline and what you type is drawn as an insertion like any other change. <kbd>⌘Z</kbd> takes it back, and <kbd>⌘S</kbd> writes the file." },
          { type: "paragraph", html: "The controls belong to the change you are on rather than to your pointer. They stay put while you read, while you type in that change, and while an agent writes to the file, and they move with the change when the text reflows underneath them. Clicking anywhere else in the text puts them away." },
        ],
      },
      {
        id: "what-is-kept",
        title: "What a redline keeps",
        blocks: [
          { type: "paragraph", html: "What you accept outlasts the tab. Close the file, reload the window, or quit and come back, and the marking is still narrowed to what you accepted, with the day it was taken written beside it." },
          { type: "paragraph", html: "It lasts until the file's committed version changes, or a week after you accepted, whichever comes first. After that the redline goes back to marking every change since the commit." },
          { type: "note", title: "This is not a backup", html: "What Tortie keeps is the marking and never a copy of your text. The current state of the file is on disk and its committed state is in Git, so losing this narrows nothing except the redline. It is not a history you can walk." },
        ],
      },
      {
        id: "limits",
        title: "Know the current limits",
        blocks: [
          { type: "list", items: [
            "Redline is for Markdown and text files. A source file opens as a diff instead.",
            "Accept all cannot be undone, which is why it has no keyboard shortcut.",
            "Undoing a rewind lasts as long as the tab is open, and ends the moment you accept anything.",
            "A paragraph you rewrote rather than edited still shows as the old one struck through and the new one after it, because there is no single word left to mark.",
            "A table over about four thousand characters gets no redline at all.",
            "On a narrow pane the controls sit over the prose, because there is no room beside it.",
            "A write of exactly the same size, landing in the same instant as your rewind or save, can still be written over.",
          ] },
        ],
      },
    ],
  },
  {
    path: "/docs/source-control/",
    slug: "source-control",
    title: "Source control",
    description: "Review changes, stage work, commit, inspect branches and history, and check GitHub Actions.",
    lead: "The source-control sidebar keeps the repository record beside the sessions changing it.",
    hero: {
      asset: "source_control",
      alt: "Tortie's source-control view showing changes, commit history, and a project diff.",
      width: 1600,
      height: 1021,
    },
    sections: [
      {
        id: "changes",
        title: "Review and stage changes",
        blocks: [
          { type: "paragraph", html: "Tortie groups merge changes, staged files, modified files, and untracked files. Select a file and press Enter to open its diff." },
          { type: "list", items: [
            "Press Space or <kbd>S</kbd> to stage or unstage the selected change.",
            "Use <kbd>⌘Enter</kbd> to commit staged work from the commit box.",
            "Tortie uses a temporary message file so multiline messages, hooks, and signing behave like normal Git.",
            "Discarding a change is treated as irreversible and always asks for confirmation.",
          ] },
        ],
      },
      {
        id: "diff-controls",
        title: "Choose how a diff is drawn",
        blocks: [
          { type: "paragraph", html: "Every diff carries a row of controls at its head, wherever you opened it from. Inline chooses how much of a changed line is picked out inside the row: <strong>Off</strong> marks the row and nothing inside it, <strong>Words</strong> picks out each changed word, <strong>Phrases</strong> picks out a run of changed words as one, and <strong>Characters</strong> picks out only the characters that differ." },
          { type: "paragraph", html: "The paint control beside it turns the full-width colour on a changed row on or off. The change bars and the inline marks stay either way, so the diff still says which side is which." },
          { type: "note", title: "One answer for every diff", html: "Both choices are remembered for the whole app rather than for one file or one project, so the next diff opens drawn the way the last one was, and a diff already on screen follows the moment you click." },
        ],
      },
      {
        id: "branches",
        title: "Work with branches",
        blocks: [
          { type: "paragraph", html: "The branch control shows upstream state and ahead or behind information. You can create, check out, delete, fetch, pull, push, publish, and synchronize branches." },
        ],
      },
      {
        id: "history",
        title: "Inspect history",
        blocks: [
          { type: "paragraph", html: "History combines a commit list with a branch graph. Open a commit to inspect its message, references, changed files, and per-file diffs. Scope history to the repository, a folder, or a file when you need a narrower record." },
          { type: "paragraph", html: "Right-click a commit to open all its changes, open it on GitHub, check it out detached, create a branch or tag, cherry-pick it, or copy its full ID and message. Tortie only shows actions supported by the current repository and installed Git capabilities." },
        ],
      },
      {
        id: "file-history",
        title: "Follow one file back through its renames",
        blocks: [
          { type: "paragraph", html: "Right-click a file and choose <strong>History</strong>, or use View then File History, to see every commit that touched the file you have open, followed back through the names it used to have. Choosing a row shows that commit's change to the file." },
          { type: "paragraph", html: "A field at the head of the History section narrows the commit list as you type. A bare word searches messages, and <code>author:</code>, <code>message:</code>, <code>commit:</code> and <code>file:</code> narrow further." },
          { type: "paragraph", html: "<code>change:</code> searches inside the changes themselves rather than the messages. It waits for you to press Search, because it is slow on a large repository." },
          { type: "note", title: "Merge commits are not listed", html: "A file history lists the commits that changed the file, so a merge that only brought those changes together does not appear as a row of its own." },
        ],
      },
      {
        id: "source-control-menus",
        title: "Use source-control menus",
        blocks: [
          { type: "table", headers: ["Subject", "Available actions"], rows: [
            ["Changed files", "Open a diff, stage or unstage, discard with confirmation, reveal the file, and copy paths."],
            ["Local branches", "Check out, compare, publish, pull, push, synchronize, rename, or delete when the repository state permits it."],
            ["Remote branches", "Check out a local tracking branch and compare against the current branch."],
            ["Git remotes", "Copy fetch and push URLs."],
            ["History commits", "Open changes, use GitHub, branch, tag, cherry-pick, and copy commit details."],
          ] },
          { type: "note", title: "Menus reflect repository state", html: "A Git action may be absent or disabled when there is no upstream, no remote, an operation is already running, or the installed Git version cannot support it safely." },
        ],
      },
      {
        id: "actions",
        title: "Read GitHub Actions runs",
        blocks: [
          { type: "paragraph", html: "If the <a href=\"https://cli.github.com/\">GitHub CLI</a> is installed and authenticated for <code>github.com</code>, Tortie adds a Runs section to Source Control for repositories with a GitHub remote. It starts collapsed and does not ask GitHub for anything until you expand it." },
          { type: "list", items: [
            "See the latest workflow runs for the current branch and its newest commit, including status, conclusion, trigger, age, and duration.",
            "Expand a run to inspect its jobs and steps. Hover for its branch or tag, trigger, start time, duration, and cached job summary.",
            "Refresh on demand, open a run or job on GitHub, or copy its URL.",
            "After the section has been opened, Tortie notices a push and follows the runs started by that commit without turning failures into app notifications or session status.",
          ] },
          { type: "paragraph", html: "Every GitHub CLI command in this feature is read only and names the repository explicitly. Tortie permits only <code>gh auth status</code>, <code>gh run list</code>, and <code>gh run view</code> with a fixed set of fields. It refuses any other GitHub CLI command before starting a process." },
          { type: "note", title: "Observation, not control", html: "Tortie cannot cancel or rerun a workflow, change repository settings, or write to GitHub from this view. It does not stream logs. Use Open on GitHub when you need GitHub's full run page or an action that changes the run." },
        ],
      },
      {
        id: "git-engine",
        title: "Tortie uses your Git",
        blocks: [
          { type: "paragraph", html: "Tortie runs your system Git command-line tool instead of embedding a separate Git engine. That keeps your existing configuration, credentials, hooks, signing, and repository behaviour in charge. Background reads set <code>GIT_OPTIONAL_LOCKS=0</code> so refreshes do not lock the repository." },
          { type: "paragraph", html: "Changed files and commits open in <a href=\"https://diffs.com/\">Pierre Diffs</a>, a purpose-built, virtualized diff surface with split and stacked layouts and syntax-aware highlighting." },
        ],
      },
    ],
  },
  {
    path: "/docs/agent-context-and-skills/",
    slug: "agent-context-and-skills",
    title: "Agent context and skills",
    description: "Inspect the skills, MCP servers, hooks, plugins, and instruction files an agent will load.",
    lead: "The Context view answers a practical question: what will this agent load here, and which definition wins when several copies exist?",
    hero: {
      asset: "context",
      alt: "Tortie's Context view inspecting the skills and configuration available to an agent.",
      width: 1600,
      height: 1032,
    },
    sections: [
      {
        id: "open-context",
        title: "Open the Context view",
        blocks: [
          { type: "paragraph", html: "Press <kbd>⌃⇧C</kbd> to open Context for the active project. Choose an agent to inspect the configuration Tortie found for that agent and folder." },
          { type: "table", headers: ["Category", "What Tortie shows"], rows: [
            ["Skills", "User, project, plugin, managed, and compatible skill folders the agent can discover."],
            ["MCP servers", "Configured server commands, scope, connection state, and the file that defines each entry."],
            ["Hooks", "The events and commands that can run around agent actions."],
            ["Plugins", "Installed plugin context and the source folder it comes from."],
            ["Instructions", "Agent-specific and shared instruction files that apply to the project."],
          ] },
        ],
      },
      {
        id: "precedence",
        title: "See which definition wins",
        blocks: [
          { type: "paragraph", html: "Agents use different scope and precedence rules. Tortie applies the rule for the selected agent and category, shows the resolved winner, and keeps shadowed definitions reachable. It does not flatten every tool into one invented order." },
          { type: "list", items: [
            "Skills, MCP servers, plugins, settings, and instructions may resolve in different orders.",
            "Hooks are grouped by event when they all run instead of pretending one shadows another.",
            "Broken, disabled, managed, shadowing, and shadowed entries keep distinct states.",
            "The detail view names the source path, scope, reload behavior, and any known problem.",
          ] },
        ],
      },
      {
        id: "context-menus",
        title: "Open and manage context entries",
        blocks: [
          { type: "paragraph", html: "Right-click an entry to open its source file, reveal it in Finder, copy its name or path, and copy the command for MCP servers and hooks. A winning entry can also take you to the definition it shadows." },
          { type: "list", items: [
            "Use Check connection for an MCP server only when you want Tortie to start its process or make its network request.",
            "Enable a user-owned skill for another supported agent.",
            "Update, disable, enable, or remove a user-owned skill through the bundled skills command.",
            "Review what changed before re-enabling a skill Tortie switched off after its pinned contents changed.",
          ] },
          { type: "note", title: "Tortie does not run plugin code", html: "The Context view reads configuration and uses data-only management actions. Tortie does not load third-party plugin code into its own main or renderer processes." },
        ],
      },
      {
        id: "remote-context",
        title: "Inspect context on another machine",
        blocks: [
          { type: "paragraph", html: "On a remote project, Context reads the agent configuration on that machine and applies the same agent-specific precedence rules. Paths are labelled for the remote machine." },
          { type: "paragraph", html: "Remote Context is inspectable but not a configuration editor. Tortie keeps copy actions and withholds actions that would open a remote path in a local app or install, update, disable, or remove a skill on the other machine." },
        ],
      },
    ],
  },
  {
    path: "/docs/architecture/",
    slug: "architecture",
    title: "Architecture",
    description: "Draw a map of a codebase from what it builds and starts, see how far each part is proven, ask an agent what each part is for, keep a contract of promises, and hand one part of it to a session.",
    lead: "Architecture ships turned off. Settings, then Architecture, is where you turn it on.",
    sections: [
      {
        id: "turn-it-on",
        title: "Turn Architecture on",
        blocks: [
          { type: "paragraph", html: "Architecture is off in a new install, so nothing about it appears until you ask for it. Open Settings, choose Architecture, and switch on <strong>Show Architecture</strong>. That puts Architecture on the sidebar and in the View menu." },
          { type: "paragraph", html: "The Architecture page in Settings stays visible whether the switch is on or off, so turning it off never hides the way back in." },
          { type: "note", title: "Off means off", html: "While the switch is off there is no Architecture icon on the sidebar, no Architecture row in the View menu, and the map tab will not open." },
        ],
      },
      {
        id: "the-map",
        title: "Read the map",
        blocks: [
          { type: "paragraph", html: "Open the map and Tortie draws the repository as a small map in a full-size tab, grouped by what the repository <strong>builds and starts</strong>. Each package, program or service gets its own frame, rather than a box per folder. Click a part to drill into it. No contract is needed, nothing is written, and every later open reuses the reading." },
          { type: "paragraph", html: "The lines between parts are named for what carries the traffic, so you can see at a glance whether two parts talk over an internal call, a channel, a socket or a network request." },
          { type: "paragraph", html: "Every part also wears a mark saying how far it is proven, and the marks are counted from the code rather than asserted: <strong>declared</strong> means the code says it exists, <strong>composed</strong> means something wires it up, <strong>reached</strong> means something that actually starts can get to it, and <strong>tested</strong> means a test exercises it. A part with no tracked files at all reads off-repo." },
          { type: "paragraph", html: "The map is read from the code in TypeScript, JavaScript, Go, Python, Rust, Ruby, Swift, Kotlin, and Objective-C. Swift resolves between targets rather than between files, because a Swift target's files see each other with no import to read." },
          { type: "note", title: "The map says what a part is, not what it is for", html: "Everything above is counted from the code with no agent involved, so it can tell you a part exists, what reaches it and how far it is proven. It cannot tell you why the part is there. That is the model reading below, and it is a separate, opt-in step." },
        ],
      },
      {
        id: "look-inside",
        title: "Look inside a part",
        blocks: [
          { type: "paragraph", html: "Click a part and the panel below the map says what it exposes, what it writes, and what guards it. Each line points at the code it was read from, so you can follow it rather than take it on trust." },
          { type: "paragraph", html: "A <strong>Surfaces</strong> tab lists every route, command and channel the code declares, which is the honest answer to \u201cwhat can reach this from outside\u201d. A <strong>Gates</strong> worksheet counts the checks standing in front of those surfaces, so a surface with nothing in front of it is visible instead of implied." },
        ],
      },
      {
        id: "ask-what-it-is-for",
        title: "Ask what a part is for",
        blocks: [
          { type: "paragraph", html: "With an agent confirmed in Settings, you can ask it to read the repository and say what each part is <strong>for</strong>, a sentence per part, along with the steps a piece of work takes through the system and the reasons work stops." },
          { type: "paragraph", html: "Every sentence carries the lines it was found at. Each citation says what actually sits at that line and how rare a match like it is to hit by chance, so a sentence backed by something common reads differently from one backed by something specific. A sentence whose line has since moved is marked stale rather than quietly redrawn." },
          { type: "paragraph", html: "The reading is drawn beside the same count taken with no model at all, so you can see what the agent added over what the code already showed." },
          { type: "note", title: "A citation is a location, not a proof", html: "A mark says a fact was found near a claim. It never says the claim is true. Tortie runs seven deliberately false readings against its own checker and the checker catches five of them; the two it misses are what a confident wrong answer really looks like \u2014 a false purpose written over citations that are genuinely correct, and an invented check whose cited line really is a check. Read the sentences as a lead worth following, not as a verdict." },
          { type: "note", title: "One agent is measured for this today", html: "Codex, with GPT-6-Astra, is the only agent Tortie has measured for the model reading, so it is the only one offered. The reading runs only when you ask, under your own account, and never because a file changed." },
        ],
      },
      {
        id: "the-contract",
        title: "Keep a contract of promises",
        blocks: [
          { type: "paragraph", html: "A contract is a small set of promises about how the parts of a project are allowed to touch. Tortie checks them against the code and says which ones hold, which ones broke and at which line, and which ones it cannot check. A healthy set is 5 to 10 promises: fewer says nothing, and more is a second codebase to keep current." },
          { type: "paragraph", html: "<strong>Draft the contract</strong> writes a small deterministic skeleton into <code>docs/arch</code>, drawn from the code alone. It lands as an ordinary uncommitted change, so Source Control shows every line and you commit it or throw it away." },
          { type: "paragraph", html: "A promise you decide to live with can be accepted on its failing row, with your reason. Accepted promises stay counted and stay visible in your own words, and that control is the one way Tortie ever writes that file." },
        ],
      },
      {
        id: "who-fills-it-in",
        title: "Choose who fills in the contract",
        blocks: [
          { type: "paragraph", html: "The skeleton comes from the imports, and an agent fills in what each part is for, which promises must hold, and what is missing. None is the shipped answer, and every project keeps the drafted skeleton without an agent." },
          { type: "paragraph", html: "Claude Code is the only agent Tortie has measured for this work, so most agents cannot fill in a contract yet. Pick the agent and one of its models in Settings, then Architecture." },
          { type: "note", title: "The agent runs when you ask", html: "The agent runs only when you ask from the Architecture view, under your own account, and never because a file changed on its own. It writes the contract files in your repository, and the changes wait in Source Control for your review." },
        ],
      },
      {
        id: "aim-a-session",
        title: "Aim a session at one part",
        blocks: [
          { type: "paragraph", html: "With a session open, choose <strong>Aim at a Promise</strong> in the Session menu to put a scope into that session's prompt. The text lands in the prompt and nothing is sent until you press Return." },
          { type: "paragraph", html: "A shell session, a session Tortie did not start, and a project with no contract each refuse with one sentence naming what would fix it." },
        ],
      },
      {
        id: "limits",
        title: "Know the current limits",
        blocks: [
          { type: "list", items: [
            "Architecture is off until you turn it on, on every Mac you install Tortie on.",
            "Claude Code is the only agent that can fill in a contract today, and Codex is the only one measured for the model reading.",
            "The map is read from the computer the repository is on, so a project on a remote machine cannot be mapped from here.",
            "A sentence an agent writes is a lead, not a verdict: a citation says a fact was found near a claim and never that the claim is true.",
            "A contract is read on the computer its repository is on, so a project on a remote machine cannot be read from here.",
            "The description an agent writes is the author's own words, and Tortie never checks them.",
            "A promise backed by quoted code is partly checked: the quoted code is still there, and what it does when it runs is unproven.",
          ] },
        ],
      },
    ],
  },
  {
    path: "/docs/settings-and-customization/",
    slug: "settings-and-customization",
    title: "Settings and customization",
    description: "Configure Tortie's agents, launch behavior, appearance, scrollback, machines, sharing, capture, updates, summaries, and diagnostics.",
    lead: "Press ⌘, to open Settings. Tortie keeps routine choices together and makes actions with wider consequences ask for explicit agreement.",
    hero: {
      asset: "settings",
      alt: "Tortie settings for configuring agents, sessions, appearance, and application behavior.",
      width: 1600,
      height: 1304,
    },
    sections: [
      {
        id: "settings-map",
        title: "Find the setting you need",
        blocks: [
          { type: "paragraph", html: "Settings lists its sections down the left in this order. Phone, Machines and Shared Projects sit together under <strong>Remote Access</strong>, at the bottom." },
          { type: "table", headers: ["Section", "What it controls"], rows: [
            ["General", "Open at login, default agent, split-exit focus, the optional <code>tortie</code> shell command, updates, live scrollback, and saved scrollback."],
            ["Agents", "Installed-agent detection on this Mac and configured machines, version and path details, custom definitions, re-scan, and the Claude and Codex usage meters."],
            ["Keyboard", "The complete built-in keymap and your per-agent new-session shortcuts."],
            ["Launch defaults", "Per-agent launch flags applied to each new session, and the shell variables your agents are given — named once for every agent, or per agent."],
            ["SpecStory", "Local conversation capture defaults and optional SpecStory Cloud sign-in."],
            ["Appearance", "Highlight colour, contrast, and the terminal and editor font, including a family of your own."],
            ["Catch Me Up", "The optional agent and model that write one-line project summaries."],
            ["Architecture", "The switch that shows Architecture at all, and the agent and model that fill in a contract."],
            ["Diagnostics", "Temporary debug logging and a readable support report."],
            ["Phone", "The three steps that pair <a href=\"/docs/your-iphone/\">Tortie for iPhone</a>, the switch that lets your phone reach this Mac, and the phones you have paired. Shared projects use the same connection."],
            ["Machines", "Adding a machine from your tailnet or by its address, SSH keys, remote capabilities, and agent availability."],
            ["Shared Projects", "The projects you share and each Mac that joined them, unused links, builder keys for an orchestrator, and the projects this Mac joined. With the connection off, you can turn it on here. See <a href=\"/docs/shared-projects/\">Shared projects</a>."],
          ] },
        ],
      },
      {
        id: "agents-and-launches",
        title: "Configure agents and launches",
        blocks: [
          { type: "paragraph", html: "Agents shows what Tortie can actually launch on each machine. Re-scan after installing or updating a CLI. A missing agent keeps its installation command visible for you to copy; Tortie does not run it automatically." },
          { type: "paragraph", html: "Launch defaults are preselected in the new-session sheet. Turning off one option there changes only that session. Options marked as dangerous can only become defaults after you confirm them in Settings; editing the settings file alone does not bypass that agreement." },
          { type: "paragraph", html: "Launch defaults is also where you name the shell variables your agents need — an API key for a provider, say. Name them once under <strong>Every agent</strong> and every agent Tortie launches gets them, including agents you install later. Each agent's card says what it inherits, and you can still name variables on a single agent's card when you want that one to have more." },
          { type: "paragraph", html: "The list offers the names your own shell exports, so you pick rather than type. It scrolls, filters as you type, and takes several names in one go under one confirmation. A name your shell does not export yet is accepted too, so you can add it before you add the key." },
          { type: "note", title: "Names are kept, values never are", html: "Tortie stores the name and reads the value fresh from your login shell. A name applies to sessions you start after adding it, not to ones already running. A name only counts if you added it here: one written into the settings file by hand is ignored, because the agents you run can write that file too." },
          { type: "note", title: "When a rotated key does not arrive", html: "Tortie reads your shell once and watches your shell config files, so changing a key there takes effect on the next session you start with nothing to restart. A key that comes from somewhere those files do not show — a file your <code>.zshrc</code> sources, or a vault it calls — needs <strong>Re-read shell</strong>, next to the variables in Launch defaults." },
          { type: "note", title: "On another machine, the value comes from that machine", html: "When the agent runs on a machine you have added, the value is read from that machine's own login shell rather than from this one, so a key that lives only over there is the one that session gets and nothing of yours is sent across. If that machine has no value for a name, Tortie says which one." },
          { type: "paragraph", html: "The Keyboard section lets you record a dedicated new-session shortcut for an agent. Tortie's built-in shortcuts are fixed in the current release." },
        ],
      },
      {
        id: "usage-meters",
        title: "See how much of your plan is used",
        blocks: [
          { type: "paragraph", html: "A usage meter sits at the foot of the session dock, on the collapsed rail, and at the control end of the top strip. It reads the login your agent already stored on this Mac, asks that vendor how much of your plan you have used, and draws the last five hours and the week beside a bar." },
          { type: "paragraph", html: "Claude and Codex are the only providers Tortie can read, and each one stays off until you turn it on in Settings, then Agents, then Usage. While a meter is off nothing is read and nothing is sent." },
          { type: "list", items: [
            "Hover a meter for both windows in full, when each one resets, and the plan the login is on.",
            "Bar shows chooses which window the bar fills to: the last five hours, this week, or whichever window is further along.",
            "A meter asks again every fifteen minutes, and only while the Tortie window is in front. The refresh control asks now.",
            "A provider that reports only one window draws that number whichever choice you made.",
          ] },
          { type: "note", title: "The meter only reads", html: "The meter reads the login your agent already stored and asks that vendor for numbers. It never refreshes or rotates a login, so an expired login asks you to run the agent once rather than being signed in again. The numbers stay in memory until you quit, and no part of a login reaches a log or a file. A plan billed by API key has no plan window to draw." },
        ],
      },
      {
        id: "logins",
        title: "Keep more than one account",
        blocks: [
          { type: "paragraph", html: "You can add a second Claude or Codex account and choose which one a session runs under, from the usage meter or from Settings, then Agents. Adding one opens a session running the vendor's own sign-in. Tortie never asks you for a password or a token." },
          { type: "paragraph", html: "Each login is drawn as the account it is, by email address, with your own sign-in marked as the one Tortie does not own." },
          { type: "paragraph", html: "An account you have signed into is one you can go back to. Switch away, or sign in as somebody else inside a session with the vendor's own <code>/login</code>, and the account you left is still on the list and one click away. Tortie notices that sign-in the moment it finishes and refreshes the card, the menu, the list and the meter on their own." },
          { type: "paragraph", html: "Choosing another account reaches a session that is already running. Claude Code picks the change up by itself within about half a minute, and <strong>Restart now</strong> beside the card restarts the session with its conversation kept if you want it at once." },
          { type: "note", title: "No agent ever signs you in", html: "The vendor's own command is the only thing that authenticates. Tortie keeps a copy of the account a store is about to lose so that signing in as somebody else does not throw the previous account away, and it never refreshes or rotates one. Claude and Codex are the only providers, and a session already running keeps the account it started with until you switch it." },
        ],
      },
      {
        id: "scrollback",
        title: "Choose live and saved scrollback",
        blocks: [
          { type: "paragraph", html: "Scrollback depth controls how much output each live local session keeps in the private tmux server. Saved scrollback controls how much bounded output Tortie writes into a recovery snapshot for a restart or reboot." },
          { type: "note", title: "These limits solve different problems", html: "Raising live scrollback uses more memory while sessions run. Raising saved scrollback uses more storage and makes recovery snapshots larger. Settings shows the current live total when it is available." },
        ],
      },
      {
        id: "appearance-and-zoom",
        title: "Change appearance and text size",
        blocks: [
          { type: "paragraph", html: "Tortie can sit on paper as well as on graphite. Appearance offers <strong>Light</strong>, <strong>Dark</strong> or <strong>Match the Mac</strong>, and the terminal, the editor, the diff view, the Architecture map and the window itself all follow. Switching is a crossfade, and it is instant if you have reduced motion turned on." },
          { type: "paragraph", html: "The frame around your work takes a colour of your own. Eight named colours are each drawn as the frame it will produce. Beside them, <strong>Shade</strong> moves the whole frame darker or lighter and <strong>Depth</strong> sets how far the panels and hairlines stand apart from the background." },
          { type: "paragraph", html: "Appearance also changes the highlight scheme, interface contrast, and work-area font. Font size is contextual instead of global: <kbd>⌘+</kbd>, <kbd>⌘-</kbd>, and <kbd>⌘0</kbd> change the focused terminal, sidebar, or editor. Use <kbd>⇧⌘0</kbd> to reset every region." },
          { type: "note", title: "A control stops rather than making text unreadable", html: "When a step would take text or the file colours below what can be read, the slider stops and says which other control would allow it. A control that cannot move on the base you are using is not shown at all, and a shade you chose on dark comes back when you choose Dark again." },
          { type: "paragraph", html: "The terminal and the editor share one font. Choose System, which is Menlo, or one of the two bundled faces, JetBrains Mono and Source Code Pro. Choose Custom to type the name of any family installed on your Mac: Tortie suggests the families you actually have, says when a family is not installed on this Mac, and applies the change at once with Menlo underneath as the fallback. Your choice covers the terminal and the editor only: the sidebar and the rest of the app keep the face they already had." },
          { type: "note", title: "A capture keeps a bundled face, not a custom one", html: "JetBrains Mono and Source Code Pro are carried into a captured session, so a capture looks like your screen. A custom family is a font on your Mac rather than one Tortie carries, so a capture made under Custom falls back to Menlo." },
        ],
      },
      {
        id: "capture-and-summaries",
        title: "Keep capture and summaries optional",
        blocks: [
          { type: "paragraph", html: "SpecStory can save supported agent conversations as Markdown inside each project's <code>.specstory/history</code> folder. Nothing is uploaded to SpecStory Cloud unless you sign in. Capture defaults vary by agent and can be switched off." },
          { type: "paragraph", html: "Catch Me Up does not need a model for its conversation views. The separate one-line project summary writer stays off until you choose both an agent and one of its measured model recipes." },
        ],
      },
      {
        id: "automatic-updates",
        title: "Update Tortie without stopping your sessions",
        blocks: [
          { type: "paragraph", html: "Signed packaged builds check for an update 30 seconds after Tortie starts, then every 6 hours while it remains open. Downloads happen in the background. A routine check failure is logged instead of interrupting your work." },
          { type: "paragraph", html: "Tortie only says an update is ready after the macOS updater has verified and staged it. Open the update ring and choose <strong>Restart and update now</strong> or <strong>Install when you quit</strong>. Tortie never restarts itself without your choice." },
          { type: "list", items: [
            "Use Tortie > Check for Updates when you want to check manually.",
            "Development builds do not update themselves.",
            "Live local sessions stay in the private tmux server while the app updates and reconnect when Tortie opens again.",
            "If installation fails, the next launch explains the problem and offers repair. Repair Updates appears only when it is needed.",
          ] },
          { type: "note", title: "Updates do not own your sessions", html: "The updater can replace the application, but the private tmux server owns the running agents and shells. That separation is why an app restart does not become a session restart." },
        ],
      },
      {
        id: "diagnostics",
        title: "Collect diagnostics when something fails",
        blocks: [
          { type: "paragraph", html: "Diagnostics can enable extra logging until Tortie quits. It switches itself off at the next launch. Copy support report creates plain text containing the boot snapshot, recent log lines, and crash-dump list so you can inspect it before sharing." },
        ],
      },
    ],
  },
  {
    path: "/docs/remote-machines/",
    slug: "remote-machines",
    title: "Remote machines",
    description: "Run sessions and work with projects on another Mac or a Linux machine over SSH.",
    lead: "A folder on another Mac, or on an Ubuntu or Debian machine, opens as an ordinary project tab. Its sessions run there.",
    hero: {
      asset: "machines",
      alt: "Tortie's remote-machine view for connecting to another Mac over SSH.",
      width: 1600,
      height: 1448,
    },
    sections: [
      {
        id: "requirements",
        title: "Prepare the remote machine",
        blocks: [
          { type: "list", items: [
            "Make the machine reachable over SSH. On a Mac, turn on Remote Login.",
            "Use a private network such as Tailscale when the machines are not on the same trusted network.",
            "Use a Mac, Ubuntu 22.04 or 24.04, or Debian 12 or 13, with tmux 3.2a or newer. The tmux those Linux releases ship is new enough. Tortie's bundled local copy is not uploaded there.",
            "In Settings, then Machines (under Remote Access), pick the machine from your tailnet or type its address. Tortie signs in and finds tmux, and one Add sets it up. It can make and install an SSH key for you.",
          ] },
          { type: "note", title: "Nothing is installed remotely", html: "Tortie uses the machine's existing SSH, shell, Git, tmux, and agent tools. Agent availability is measured separately for each machine." },
        ],
      },
      {
        id: "projects-and-sessions",
        title: "Open projects and run sessions",
        blocks: [
          { type: "paragraph", html: "A remote folder becomes a normal project tab. You can start and restore sessions there, browse files, use Quick Open and content search, review diffs and history, and inspect GitHub Actions." },
          { type: "paragraph", html: "Remote sessions live in that machine's own private tmux server. Tortie connects over SSH and attaches the session into your local window. The bundled local tmux binary is not copied to the remote machine, so the remote host must already have tmux installed. These sessions scroll back like the ones on your Mac." },
          { type: "paragraph", html: "Remote conversation restoration runs only when Tortie has an exact recorded conversation identifier and resume command. Remote SpecStory capture is not supported." },
          { type: "note", title: "A shared project is not a remote machine", html: "A <a href=\"/docs/shared-projects/\">shared project</a> lets another Mac join your sessions by a link, with no SSH. The sessions keep running on your Mac." },
        ],
      },
      {
        id: "writes",
        title: "Edit, save, and commit",
        blocks: [
          { type: "paragraph", html: "Save, rename, make files and folders, stage, and commit in any project there, with nothing to switch on. Tortie never writes in a home folder itself, or inside a <code>.git</code> or <code>.ssh</code> folder." },
          { type: "list", items: [
            "A file too large to save on that machine opens read only.",
            "Remote saves have no local undo.",
            "A disconnect can make the final result of a write uncertain.",
            "Remote hooks and signing run on the remote machine.",
            "Tortie cannot answer an interactive signing passphrase.",
            "A commit that times out may still finish remotely.",
          ] },
        ],
      },
      {
        id: "limits",
        title: "Know the current limits",
        blocks: [
          { type: "paragraph", html: "On a tmux Tortie has not measured, only full-screen programs that use the mouse scroll back. Remote processes may continue after the local app loses contact, so an unreachable session remains recorded instead of being guessed away." },
        ],
      },
    ],
  },
  {
    path: "/docs/your-iphone/",
    slug: "your-iphone",
    title: "Your iPhone",
    description: "Pair Tortie for iPhone, a public beta on TestFlight, with Tortie on your Mac to check on sessions and answer them while you are away.",
    lead: "Your sessions keep running on your Mac. Tortie for iPhone lets you check on them and answer them while you are away.",
    sections: [
      {
        id: "what-it-does",
        title: "What it does",
        blocks: [
          { type: "list", items: [
            "Lists every session on your Mac, with the ones waiting on you first.",
            "Opens a session's terminal. Scroll back, type, and use keys for Escape, Tab, the arrows, Control, and Return. Touch and hold text to select and copy it. Turn the phone sideways to see the terminal alone.",
            "Answers a numbered question from Claude Code or Codex with one tap.",
            "Sends an idle session a message, as if you had typed it at your Mac.",
            "Opens Catch Me Up for a session.",
            "Starts a session in a project open in Tortie, with a built-in agent installed there and your launch defaults, and opens its terminal. Your Mac asks you to allow this once, in Settings, then Phone.",
            "Ends one or several sessions after Face ID, Touch ID, or your passcode.",
            "Pairs with up to four Macs, each with its own Needs input, Sessions, and Settings. A tab at the right of the bottom bar switches between them.",
            "Shows a sample of made-up sessions you can try before you pair a Mac. Nothing in it leaves the phone.",
          ] },
        ],
      },
      {
        id: "requirements",
        title: "What you need",
        blocks: [
          { type: "list", items: [
            "An Apple silicon Mac running Tortie 0.111.1 or later, awake with Tortie open. Starting a session from your phone needs 0.112.0 or later.",
            "<a href=\"https://tailscale.com\">Tailscale</a> signed in on that Mac. Nothing else is installed on the phone.",
            "An iPhone on iOS 18.1 or later.",
          ] },
          { type: "paragraph", html: "No account and no server of ours: the app talks only to the Macs you pair it with and collects nothing. Read the <a href=\"/privacy/\">privacy page</a>." },
        ],
      },
      {
        id: "pair",
        title: "Pair your phone",
        blocks: [
          { type: "steps", items: [
            { title: "Join the beta.", html: `Open <a href="${TORTIE_IPHONE_URL}">tortie.sh/iphone</a> on your iPhone and install Tortie for iPhone from TestFlight.` },
            { title: "Open Settings, then Phone, on your Mac.", html: "Follow the three steps: get Tailscale, publish this Mac, and pair your phone." },
            { title: "Wait for the first code.", html: "It can take a few minutes while your Mac's name reaches the internet." },
            { title: "Scan and allow.", html: "Scan the code with the app, check that the six groups match on both screens, and press <strong>Allow</strong> on your Mac." },
          ] },
          { type: "paragraph", html: "To pair another Mac, open Settings, then Phone, on that Mac, and tap <strong>Pair another Mac</strong> in the phone's Settings. Your phone can pair with up to four Macs." },
          { type: "paragraph", html: "Publishing this Mac turns on the same connection that <a href=\"/docs/shared-projects/\">shared projects</a> use, so turning it off in Settings, then Phone, stops sharing too." },
        ],
      },
      {
        id: "unpair",
        title: "Unpair a phone",
        blocks: [
          { type: "paragraph", html: "Tap <strong>Unpair this iPhone</strong> in the phone's Settings. It forgets only the Mac on screen. Then press <strong>Remove</strong> beside the phone in Settings, then Phone, on that Mac. Remove works at once, even without the phone." },
        ],
      },
      {
        id: "help",
        title: "If your phone cannot reach your Mac",
        blocks: [
          { type: "paragraph", html: "Check that your Mac is awake, Tortie is open, and Tailscale is signed in. <a href=\"/support/\">Support</a> has the rest." },
        ],
      },
    ],
  },
  {
    path: "/docs/shared-projects/",
    slug: "shared-projects",
    title: "Shared projects",
    description: "Let another Mac follow a project's agent and shell sessions by a link, or work on the project beside you as an orchestrator, with its own copy of the code.",
    lead: "Send a link, and another Mac can follow the agent and shell sessions in one of your projects, or work on the project beside you as an orchestrator. You decide whether it may type.",
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        blocks: [
          { type: "paragraph", html: "Sharing a project lets another Mac read its sessions, of every agent and of your shells, while they keep running on your Mac. You make a link and send it. With <strong>Sessions</strong>, the default, the first Mac to open the link and press Join gets a tab of those sessions, which it can watch live and scroll back. It can type into them only after you set it to Read and write." },
          { type: "paragraph", html: "Share it as an <strong>Orchestrator</strong> instead, and the other Mac works on the project beside you. It brings the project's shared folder, clones the code and starts its own Claude Code orchestrator with one press. Each Mac lists the other's sessions and who holds each phase, a piece of the work named by a short key, and a phase one Mac takes is refused on the other. You can send it the builder keys you choose, read its Claude Code sessions, and type into them once its owner allows it." },
        ],
      },
      {
        id: "requirements",
        title: "What you need",
        blocks: [
          { type: "list", items: [
            "Tortie 0.119.0 or later on both Macs to share sessions. Every agent's sessions need 0.122.0 and shell sessions 0.123.0, on both Macs. To share as an orchestrator, both Macs need 0.120.0 or later.",
            "On your Mac, Tailscale signed in and the connection on. It is the same connection your iPhone uses, and you do not need to pair a phone. If it is off, you can turn it on from Share Project… or from Settings, then Shared Projects (under Remote Access).",
            "Your Mac awake, with Tortie open, whenever the other Mac joins, reads or takes a phase.",
            "The other Mac does not need Tailscale. It reaches your Mac at the address in the link. Its own Settings, then Shared Projects, shows <strong>Let other Macs reach this Mac</strong> while its connection is off. Joining needs none of that, so leave it off there.",
            "Sessions in the project, of any agent or a shell. You can share before you start one, and a session you start later appears on the other Mac by itself.",
            "For an orchestrator, an <code>origin</code> remote the other Mac can read over https, and Claude Code installed and signed in on the other Mac. An address in the <code>git@</code> form counts, because the other Mac clones it over https. Tortie installs nothing there.",
          ] },
        ],
      },
      {
        id: "share",
        title: "Share a project",
        blocks: [
          { type: "steps", items: [
            { title: "Open the share sheet.", html: "Right-click the project's tab and choose Share Project…, or choose Share Project… from the File menu with the project in front. Only a project on your Mac can be shared." },
            { title: "Turn on the connection if it is off.", html: "The sheet shows two steps, Tailscale on this Mac and Publish this Mac. Press <strong>Turn on</strong>. If it shows lines to read, press <strong>Allow</strong> under them. If Tailscale needs your OK, press <strong>Approve in Tailscale</strong> and approve it there, once." },
            { title: "Choose the mode.", html: "<strong>Mode</strong> starts at <strong>Sessions</strong>. Choose <strong>Orchestrator</strong> to let the other Mac work on the project beside you, as <a href=\"#orchestrator\">Share as an orchestrator</a> explains." },
            { title: "Read the line.", html: "The sheet shows one line naming the project, its folder and the minute the link stops working, a day from now. For example: “Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of app (/Users/you/app).”" },
            { title: "Make the link.", html: "Press <strong>Make link</strong>, then <strong>Copy</strong>. Nothing is shared until you press Make link." },
            { title: "Send it.", html: "Send the link to the one person you mean, in any app you like." },
          ] },
          { type: "paragraph", html: "A link lets one Mac in. For another Mac, make another link, or press <strong>Invite a Mac</strong> in Settings, then Shared Projects. That page also lists each link nobody has used yet, with <strong>Copy link</strong> and <strong>Cancel invite</strong>. While the connection is off, it shows the same steps under a switch, <strong>Let other Macs reach this Mac</strong>." },
        ],
      },
      {
        id: "join",
        title: "Join from the other Mac",
        blocks: [
          { type: "steps", items: [
            { title: "Open the link.", html: "Click it, and Tortie opens with the join sheet filled in. Or choose Join a Shared Project… from the File menu or the + menu beside the project tabs, and paste the link." },
            { title: "Check the sheet.", html: "Project and From show what the link says: the project's name and your Mac's name. You get says Sessions, to read. For an orchestrator link it says Sessions and its folder, and two rows follow: <strong>You give</strong>, which lets your Mac read the other Mac's Claude Code sessions in the project, and <strong>Into</strong>, the folder for the code. Nothing is sent to your Mac before Join." },
            { title: "Press Join.", html: "A sheet shows each step. While it looks for your Mac, it says “The first time can take a few minutes.”" },
            { title: "Open a session.", html: "For a Sessions link, a tab opens with the project's sessions, each with its agent's mark and a badge naming your Mac. Open one to watch it live. Scroll up with the wheel or <kbd>⇧PgUp</kbd> to read back, and scroll to the bottom to go live again." },
          ] },
          { type: "paragraph", html: "A strip above the session begins “Read only.” until your Mac lets it write. The other Mac can select and copy text, and nothing it types or pastes is sent." },
          { type: "paragraph", html: "Closing the tab keeps the join. On the other Mac, Settings, then Shared Projects, lists it under Joined with <strong>Open</strong> and <strong>Leave</strong>." },
          { type: "paragraph", html: "An orchestrator link opens no tab of its own. Its setup sheet comes up instead, as <a href=\"#set-up\">Set up the other Mac</a> explains." },
        ],
      },
      {
        id: "read-and-write",
        title: "Let the other Mac type",
        blocks: [
          { type: "paragraph", html: "On your Mac, open Settings, then Shared Projects, and press <strong>Read and write</strong> beside the Mac. A confirmation shows the line you are agreeing to. Press <strong>Allow</strong>. Pressing <strong>Read</strong> takes it back at once, with no confirmation." },
          { type: "list", items: [
            "Typing reaches the session as if it were typed at your Mac, including Return, Delete, Escape, Tab, the arrows, Page Up, Page Down and Control keys. <kbd>⇧Return</kbd>, Forward Delete, Home, End and the function keys send nothing.",
            "<kbd>⌘V</kbd> pastes up to 16 KB at a time. A longer paste sends nothing.",
            "Pressing a number answers a numbered question from Claude Code.",
            "When the session is idle at an empty prompt, a message line appears at its foot. Return sends the whole line, and Escape clears it.",
          ] },
          { type: "paragraph", html: "After the other Mac writes to a session, that session's header on your Mac shows which Mac wrote and when." },
          { type: "paragraph", html: "When your sessions sit down the right (View, then Sessions on Right), a Shared with list under them shows each Mac that joined the project, with its level. Right-click a Mac there to change its level, send keys to one that joined as an orchestrator, or remove it." },
        ],
      },
      {
        id: "orchestrator",
        title: "Share as an orchestrator",
        blocks: [
          { type: "paragraph", html: "An orchestrator share is one project on two Macs. Each Mac works in its own copy of the code and of the project's shared folder, runs its own Claude Code sessions, and sees the other's sessions and phases." },
          { type: "paragraph", html: "Share the project as above, with <strong>Mode</strong> set to <strong>Orchestrator</strong>. What changes:" },
          { type: "list", items: [
            "The line ends “and use its shared folder.”",
            "<strong>Make link</strong> also makes the shared folder, and the sheet's <strong>Shared folder</strong> row reads <strong>made</strong>. A project with no https remote is refused, and nothing is made.",
            "If the other Mac's sessions need keys, such as an API key, choose them before you send the link, as <a href=\"#send-keys\">Send keys</a> explains.",
            "When the other Mac joins, the notice on your Mac offers <strong>Send keys</strong> beside <strong>Remove</strong>.",
          ] },
          { type: "paragraph", html: "Settings, then Shared Projects, labels the project <strong>Orchestrator</strong>. A Mac that joined cannot be switched to the other mode." },
        ],
      },
      {
        id: "set-up",
        title: "Set up the other Mac",
        blocks: [
          { type: "paragraph", html: "On an orchestrator link's join sheet, <strong>Into</strong> names the folder for the code, such as <code>~/app</code> for a project called app, or the next free name, such as <code>~/app-2</code>, when that is taken. When <code>~/app</code> already holds a git repository, Into names it first, as <code>~/app or ~/app-2</code>: Tortie uses <code>~/app</code> when it is a clone of the project, and the setup's <strong>Code</strong> row names the folder it used." },
          { type: "paragraph", html: "After <strong>Join</strong>, the setup sheet comes up on that Mac. It works through six rows, and <strong>Hide</strong> closes it while the setup goes on:" },
          { type: "table", headers: ["Row", "What it shows"], rows: [
            ["Joined, with your Mac's name", "The time it joined."],
            ["Shared folder", "How many rules files there are and how many phases are held, once the folder has arrived."],
            ["The remote's host", "<strong>can read</strong> once that Mac can read the project's remote over https, or why it cannot."],
            ["Code", "The clone's progress, then the folder it is in."],
            ["Keys", "Waiting for your Mac, then how many keys it sent, sealed."],
            ["Claude Code", "Its installed version, or <strong>not installed</strong>. It never reads the sign-in."],
          ] },
          { type: "paragraph", html: "When every row but Keys is done, the sheet says the project is ready. <strong>Review</strong> shows each rules file whole and the key names, and <strong>Later</strong> closes the sheet. <strong>Start</strong> accepts the rules and key names that Review shows and starts one Claude Code session, named <code>orchestrator</code>, in that Mac's copy of the code. It opens in that project's tab." },
          { type: "paragraph", html: "Start uses that Mac's own Claude Code launch defaults. It does not need <strong>Skip all permissions</strong>: with that off in Launch defaults, the orchestrator asks before it acts, like any Claude Code session. The sheet says it starts without permission prompts only when that is true." },
          { type: "paragraph", html: "On that Mac, Settings, then Shared Projects, lists the join with <strong>Set up</strong>, which brings the sheet back, until Start. After Start it reads <strong>Open</strong>, which brings that project back in the main window with the orchestrator in front." },
        ],
      },
      {
        id: "send-keys",
        title: "Send keys",
        blocks: [
          { type: "paragraph", html: "Send a Mac that joined as an orchestrator the builder keys its sessions need, such as an API key. You choose the names once for the project." },
          { type: "steps", items: [
            { title: "Choose the names.", html: "In Settings, then Shared Projects, press <strong>Choose…</strong> beside <strong>Builder keys</strong>. It is there once the project has an orchestrator link. The list offers the variables your login shell exports whose names end in <code>_API_KEY</code>, <code>_TOKEN</code>, <code>_SECRET</code> or <code>_KEY</code>, never Claude Code's own sign-in, such as <code>ANTHROPIC_API_KEY</code>. Tick up to sixteen and press <strong>Save</strong>." },
            { title: "Send them.", html: "Press <strong>Send keys</strong> on the notice that says the Mac joined or on its row in that Settings page, or choose <strong>Send Keys</strong> in its menu in the Shared with list. Tortie reads each value from your login shell as you press and seals it to that Mac alone." },
          ] },
          { type: "paragraph", html: "The answer counts the keys sent and says Remove cannot take them back. Before you choose any names, it says “Choose builder keys first.” A value Tortie cannot send, such as one holding a quote or a space or one that looks like a path, is left out and counted. After the first send the button reads <strong>Send again</strong>, which reads the values again: Tortie does not notice a key you change in your shell." },
          { type: "paragraph", html: "On the other Mac, the setup's Keys row counts them. A Claude Code session that starts or restarts in that Mac's copy of the project gets them, and a variable that Mac's own Launch defaults name wins. After Start, a name that Mac has not accepted waits: a notice says your Mac sent new keys, and no session gets it until <strong>Review</strong> and <strong>Accept</strong>. The same names with new values need no ask." },
        ],
      },
      {
        id: "shared-folder",
        title: "The shared folder and its rules",
        blocks: [
          { type: "paragraph", html: "The shared folder is <code>.tortie-shared</code> inside the project, on each Mac. Git ignores it, so nothing in it is committed. Tortie keeps it up to date and never runs anything in it." },
          { type: "paragraph", html: "On your Mac, make a <code>rules</code> folder inside it for the files you want agents on both Macs to read and run, such as scripts. Only your Mac changes the rules. Tortie takes a new version once the folder has held still for two seconds." },
          { type: "paragraph", html: "After Start, a notice on the other Mac says your Mac changed a rule, with <strong>Review</strong>. Review shows each changed file and its difference, with <strong>Not now</strong> and <strong>Accept</strong>. Until Accept, that Mac's sessions keep the rules it accepted before. A change of even one byte asks again." },
          { type: "note", title: "A version is all or nothing", html: "Rules are plain text: up to 256 files, each at most 256 KB, and 4 MB in all, named with letters, numbers, dots, dashes and underscores, none starting with a dot, and no symbolic links. If one file breaks this, no new version is made and the last one stays. The Shared folder line on the share sheet and in Settings names the file and why." },
        ],
      },
      {
        id: "phases",
        title: "Take a phase",
        blocks: [
          { type: "paragraph", html: "Each copy of the folder holds one command, <code>.tortie-shared/bin/shared</code>. An agent can run it to take a phase before it works on it and to leave notes for the other Mac, and so can you, in a terminal. Tortie never runs it, and tells no agent about it or about the rules, so point your agents to them in the instructions you give them." },
          { type: "code", label: "What it does", code: "shared status                 the phases held, and notes to this Mac\nshared wait [<seconds>]       wait until something changes\nshared take <key> [<stage>]   take a phase\nshared stage <key> <stage>    move your phase to another stage\nshared free <key>             let your phase go\nshared note <to> <text>       leave a note for the other Mac\nshared done <note>            clear a note, by the id status prints" },
          { type: "paragraph", html: "A key names a phase: up to 64 lowercase letters, numbers, dots, dashes and underscores. A stage is up to 32 lowercase letters, numbers and dashes, and a take that names none is <code>taken</code>. A take, stage, free, note or done answers in one line, and the command exits 0 when it was done, 1 when it was refused and 2 when it was not answered." },
          { type: "code", label: "A take of a phase the other Mac holds is refused (times in UTC)", code: "$ .tortie-shared/bin/shared take 12 build\nrefused. 12 is held by <your Mac> since 16:02Z" },
          { type: "paragraph", html: "When both Macs take the same phase at once, exactly one is told <code>12 is yours</code>. <code>status</code> and <code>wait</code> read the folder and work without Tortie. The others need Tortie open on that Mac, and say at once when it is not." },
        ],
      },
      {
        id: "team",
        title: "See the team in the session dock",
        blocks: [
          { type: "paragraph", html: "On both Macs, the project's tab lists the other Mac's Claude Code sessions in the project, whether sessions sit on top or down the right. With sessions down the right (View, then Sessions on Right), the dock also shows the team under that Mac's own sessions:" },
          { type: "list", items: [
            "The other Mac's name, with its sessions under it. Their dots go hollow while it does not answer.",
            "<strong>Phases</strong>, one row for each phase a Mac holds: its key, its stage and that Mac's badge, or <strong>you</strong> for your own.",
            "The release lock: <strong>No train</strong>, or <strong>Train</strong> and its stage while a Mac holds the key <code>release</code>.",
            "On your Mac, <strong>Setting up</strong> and the step the other Mac is on, while it sets itself up.",
            "How many <strong>files not read</strong>, when a file in the folder does not parse. Hover for each one and why.",
          ] },
          { type: "paragraph", html: "Nothing in the list takes or frees a phase: only the command does. The other Mac's sessions open like any shared session, and their menu has only copy rows." },
        ],
      },
      {
        id: "their-sessions",
        title: "Read and type into the other Mac's sessions",
        blocks: [
          { type: "paragraph", html: "When a Mac joins as an orchestrator, your Mac can read its Claude Code sessions in the project, as the <strong>You give</strong> row on its join sheet says. They are listed in your project's tab, and open like any shared session: watch one live, scroll back, and select and copy text." },
          { type: "paragraph", html: "The other Mac's owner decides whether you may type into them. On their Mac, in Settings, then Shared Projects, they press <strong>Read and write</strong> beside <strong>You give</strong> under the project, read the line it shows, and press <strong>Allow</strong>. <strong>Read</strong> takes it back at once." },
          { type: "paragraph", html: "Typing then works as <a href=\"#read-and-write\">Let the other Mac type</a> describes, the other way round, and the session's header on their Mac shows that your Mac wrote and when." },
        ],
      },
      {
        id: "asleep",
        title: "While your Mac is asleep",
        blocks: [
          { type: "paragraph", html: "The phases are kept on your Mac, so the other Mac can take a phase or leave a note only while your Mac is awake with Tortie open." },
          { type: "list", items: [
            "A take or a note asked meanwhile is not answered. Within about 20 seconds the command says your Mac is not answering and exits 2. Nothing is kept to send later.",
            "A strip over that Mac's sessions in the project says your Mac is not answering, and its release row adds the time it was last current.",
            "Sessions on the other Mac keep running, and <code>shared status</code> still reads its last copy of the folder.",
            "When your Mac answers again, the other Mac catches up on everything it missed in one go.",
          ] },
        ],
      },
      {
        id: "stop-sharing",
        title: "Stop sharing",
        blocks: [
          { type: "list", items: [
            "Press <strong>Remove</strong> on the notice that says a Mac joined.",
            "Press <strong>Remove</strong> beside the Mac in Settings, then Shared Projects.",
            "Right-click the Mac in the Shared with list and choose Remove…, which asks first.",
            "Press <strong>Cancel invite</strong> to stop a link nobody has used, on the share sheet or in that Settings page.",
            "On the other Mac, press <strong>Leave</strong> in Settings, then Shared Projects. Your Mac lists it until you remove it.",
            "Turn the connection off in Settings, then Phone. That stops your phone reaching this Mac too.",
          ] },
          { type: "paragraph", html: "Remove works at once. The other Mac can no longer read or type, and its strip says your Mac is not answering. The other Mac is also listed with your phones in Settings, then Phone, where Remove does the same. Closing the project on your Mac does not stop sharing." },
          { type: "paragraph", html: "Removing an orchestrator Mac also stops its takes and your reading of its sessions. If you sent it keys, Tortie says it keeps them. A phase it held stays until you free it with <code>shared free</code> on your Mac. Leave forgets the keys on that Mac and keeps its copy of the code and of the shared folder. On your Mac, the shared folder and its phases stay after the last orchestrator link or Mac is gone." },
        ],
      },
      {
        id: "what-is-shared",
        title: "What is shared and what is not",
        blocks: [
          { type: "list", items: [
            "Of your sessions, only those of that one project on your Mac: every agent's and your shells in its folder (a link made before 0.123.0 reaches fewer, and an orchestrator link Claude Code's alone). Other projects and sessions on your remote machines are never shared.",
            "Read lets the other Mac read those sessions: their screens, what scrolled past, and their conversations. Read and write adds typing, pasting, answering questions and sending messages.",
            "A link gives Read only. Read and write needs your Allow on your Mac.",
            "Neither Mac can start, end, remove or rename a session on the other.",
            "An orchestrator share adds the shared folder: its rules, which only your Mac changes, and its phases and notes, which agents on both Macs write through its command.",
            "Apart from the shared folder, Tortie sends no project files. The other Mac clones the code from the project's remote, so work you have not pushed stays on your Mac.",
            "As an orchestrator, the other Mac gives your Mac its Claude Code sessions in the project to read, and lets you type only once its owner allows it.",
            "Keys go only when you press Send keys, only the names you chose, and only to that Mac.",
            "Each Mac checks every request from the other against these limits.",
            "Your phone works as before. The same connection serves both.",
          ] },
        ],
      },
      {
        id: "safety",
        title: "Keep it safe",
        blocks: [
          { type: "list", items: [
            "A link works once, for the first Mac that presses Join with it, until the minute on its line or until you cancel it.",
            "Whoever uses it first joins, so send it only to the person you mean, and treat it like a password until it is used.",
            "When a Mac joins, your Mac shows a notice with the name that Mac gave itself and the project, and <strong>Remove</strong>. If you did not expect it, press Remove.",
            "If the person you sent it to sees “This link no longer works.”, someone may have used it first. Look in Settings, then Shared Projects, and remove any Mac you do not expect.",
            "At Read and write the other Mac can tell Claude Code what to do and answer its questions, and Claude Code does that work on your Mac. Allow it only for someone you trust with that. The same holds the other way round when an orchestrator's owner lets your Mac type.",
            "On the join sheet, Project and From are only what the link says. Join only links from people you know.",
            "Each Mac checks the names the other sends, and draws no control character or text-direction override in them. A rules file that holds one is refused.",
            "Tortie never runs anything from the shared folder: only an agent or a person runs its command. The other Mac's owner accepts each new version of the rules before that Mac's sessions get it, and Start accepts the first.",
            "Start uses the other Mac's own Claude Code launch defaults. With Skip all permissions off there, its orchestrator asks before it acts, like any Claude Code session.",
            "A key you send cannot be taken back. Send keys only to a Mac you trust with them.",
          ] },
        ],
      },
      {
        id: "limits",
        title: "Know the current limits",
        blocks: [
          { type: "list", items: [
            "The other Mac watches at most two sessions live at once. A third on screen waits its turn and keeps its last picture meanwhile.",
            "Clicking a link opens Tortie only in a release of Tortie. In a copy you built yourself, inside Tortie itself, or where a chat app does not make the link clickable, choose Join a Shared Project… and paste it.",
            "A shared tab holds sessions only. It has no files, search, source control or Context, and no new session starts there.",
            "Files cannot be dropped into a shared session.",
            "The other Mac scrolls back up to 3,000 lines, and draws each session at the size it has on your Mac.",
            "At most eight links can be open at once.",
            "If you move the project's folder, the other Mac sees no sessions.",
            "An orchestrator share is built for two Macs: yours and one other.",
            "The phases and the release show only when your sessions sit down the right.",
            "A Mac on 0.119.0 says an orchestrator link is not a Tortie link until it updates.",
            "There is no choice of folder for the other Mac's copy of the code.",
            "After Leave, joining the same project again puts the code in a fresh copy, such as <code>~/app-2</code>, which Into names. The first copy stays as it was until you remove it.",
            "A link or Mac you shared before 0.123.0 keeps what it reached until you share again. A Mac on 0.121.0 or older that joins a new link shows every session as Claude Code's.",
            "<code>git clean -fdx</code> or <code>git stash --all</code> takes the shared folder away. Tortie writes it again at the next change, and <code>git stash pop</code> then refuses until you delete the folder. On your Mac, either one also takes your rules files away, and Tortie makes a new version of the rules with none in it. After <code>git clean -fdx</code>, Tortie cannot put them back, so keep a copy.",
            "Typing into the other Mac's sessions shows up a little more slowly than the other way round, and typing that cannot reach that Mac within a second is not sent.",
            "A change the other Mac's own agent makes can reach your screen a few seconds late.",
          ] },
        ],
      },
    ],
  },
  {
    path: "/docs/supported-agents/",
    slug: "supported-agents",
    title: "Supported agents",
    description: "See which agents Tortie can launch and how resume, history, and attachments vary.",
    lead: "Tortie launches 13 coding-agent CLIs and plain shells. Resume and conversation history are separate capabilities and vary by agent.",
    sections: [
      {
        id: "launchable-agents",
        title: "Launchable agents",
        blocks: [
          { type: "table", headers: ["Agent", "Current note"], rows: [
            ["Claude Code", "Launch, activity, resume, attachments, and Catch Me Up integration. Its sessions are the only ones a <a href=\"/docs/shared-projects/\">shared project</a> shares."],
            ["Cursor CLI", "Launchable terminal agent. Some attachment behavior is inferred."],
            ["Codex CLI", "Launch, activity, resume, attachments, and Catch Me Up integration."],
            ["Gemini CLI", "Launch and resume machinery exist; full resume round-trip remains unproven."],
            ["Factory Droid CLI", "Early. Launch exists; resume capture remains unverified."],
            ["CodeWhale", "Launchable terminal agent."],
            ["Antigravity CLI", "Development status; support depth is still being measured."],
            ["Muse Code", "Launchable terminal agent."],
            ["Qwen Code", "Launchable; safe resume depends on the original project directory."],
            ["Pi", "Launchable; safe resume depends on the original project directory."],
            ["Oh My Pi", "Launchable; the pi successor. Resumes from any directory, and joins Catch Me Up."],
            ["Grok", "Launch and Catch Me Up integration; no SpecStory capture provider."],
            ["opencode", "Launch, resume, and restore. No SpecStory capture provider yet, and safe resume depends on the project directory."],
          ] },
          { type: "paragraph", html: "Tortie also supports ordinary shell sessions. Cursor IDE and VS Code Copilot are capture-only observers, not terminal agents Tortie can launch." },
        ],
      },
      {
        id: "resume-and-history",
        title: "Resume and history are different",
        blocks: [
          { type: "paragraph", html: "Resume continues an agent's own conversation after its process ends. Optional SpecStory capture writes a readable conversation history. An agent can support one without supporting the other." },
          { type: "note", title: "No blanket continuity claim", html: "When Tortie lacks exact resume evidence, it restores the directory and saved terminal output without claiming that the conversation returned." },
        ],
      },
      {
        id: "agent-settings",
        title: "Set launch behavior per agent",
        blocks: [
          { type: "paragraph", html: "Settings lets you choose a default agent, assign per-agent shortcuts, and save launch flags. Tortie marks dangerous flags instead of hiding their effect." },
          { type: "paragraph", html: "If an agent is missing, Tortie shows a copyable installation command. It does not run the command for you." },
        ],
      },
      {
        id: "custom-agents",
        title: "Add a custom agent definition",
        blocks: [
          { type: "paragraph", html: "Custom agents are data-only JSON definitions. They can describe a command, arguments, icon, activity behavior, and safe resume shape without loading third-party code into Tortie's own processes." },
          { type: "paragraph", html: "Tortie asks before a new definition starts a process. Read the <a href=\"https://github.com/gregce/tortie/blob/main/resources/config/README.md\">custom agent configuration guide</a> before adding one." },
        ],
      },
    ],
  },
  {
    path: "/docs/keyboard-shortcuts/",
    slug: "keyboard-shortcuts",
    title: "Keyboard shortcuts",
    description: "Use the complete Tortie shortcut map for projects, sessions, terminals, files, search, source control, and layout.",
    lead: "Shortcuts are scoped to where your keyboard is. The same chord can do different work in a terminal, editor, list, or palette without colliding.",
    sections: [
      {
        id: "sessions",
        title: "Sessions and attention",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘T</kbd>", "Open the new-session sheet", "Anywhere"],
            ["<kbd>F2</kbd>", "Rename the highlighted or active session", "Anywhere"],
            ["<kbd>⌥⌘↓</kbd> / <kbd>⌥⌘↑</kbd>", "Move to the next or previous session", "Anywhere"],
            ["<kbd>⌥⌘←</kbd> / <kbd>⌥⌘→</kbd>", "Move between split panes", "Anywhere"],
            ["<kbd>⌘J</kbd>", "List sessions that need input across every project", "Anywhere"],
            ["<kbd>↑</kbd> / <kbd>↓</kbd>, then <kbd>Return</kbd>", "Choose a session and hand the keyboard to its terminal", "Session list"],
            ["<kbd>⌘⌫</kbd>", "Ask to end the highlighted session", "Sessions needing input"],
          ] },
          { type: "note", title: "Ending has no global shortcut", html: "Use a session's menu or trailing action and confirm. <kbd>⌘⌫</kbd> only works in the Sessions Needing Input list, where a closed project's session would otherwise have no direct surface." },
        ],
      },
      {
        id: "projects",
        title: "Projects",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘O</kbd>", "Open a folder as a project", "Anywhere"],
            ["<kbd>⇧⌘N</kbd>", "Create a folder-backed project and optionally initialise Git", "Anywhere"],
            ["<kbd>⌘1</kbd> to <kbd>⌘8</kbd>", "Select a project by its position", "Anywhere"],
            ["<kbd>⌘9</kbd>", "Select the rightmost project", "Anywhere"],
            ["<kbd>⌃Tab</kbd> / <kbd>⌃⇧Tab</kbd>", "Move to the next or previous project", "Outside the editor"],
          ] },
          { type: "paragraph", html: "Closing a project is menu-only and asks first. It removes the tab from the window but leaves its sessions running." },
        ],
      },
      {
        id: "terminal",
        title: "Terminal and scrollback",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘C</kbd>", "Copy selected text", "Terminal"],
            ["<kbd>⌃C</kbd>", "Interrupt the foreground agent or command", "Terminal"],
            ["<kbd>⌘A</kbd>", "Select all visible output", "Terminal"],
            ["<kbd>⌘K</kbd>", "Clear the screen and session history without ending the process", "Terminal"],
            ["<kbd>⇧PgUp</kbd> / <kbd>⇧PgDn</kbd>", "Move through scrollback one screen at a time", "Terminal"],
            ["<kbd>⇧Return</kbd>", "Add a new line without sending the prompt", "Supported agent terminal"],
          ] },
        ],
      },
      {
        id: "editor-and-files",
        title: "Editor and files",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘S</kbd>", "Save the active file", "Anywhere"],
            ["<kbd>⌘E</kbd>", "Show or hide the editor", "Anywhere"],
            ["<kbd>⇧⌘]</kbd> / <kbd>⌥⌘→</kbd>", "Move to the next editor tab", "Editor"],
            ["<kbd>⇧⌘[</kbd> / <kbd>⌥⌘←</kbd>", "Move to the previous editor tab", "Editor"],
            ["<kbd>⌃Tab</kbd> / <kbd>⌃⇧Tab</kbd>", "Walk recent editor tabs and release Control to choose", "Editor"],
            ["<kbd>⌘W</kbd>", "Close the active editor tab only", "Anywhere"],
            ["<kbd>⌘F</kbd>", "Find text in the active file", "Editor"],
            ["<kbd>Return</kbd>", "Open a file or expand and collapse a folder", "Explorer"],
            ["<kbd>⌫</kbd>", "Ask to move the selected local item to Trash", "Explorer"],
          ] },
          { type: "note", title: "Command W is deliberately narrow", html: "<kbd>⌘W</kbd> closes the front editor tab. It does not close a project, end a session, or close the Tortie window." },
        ],
      },
      {
        id: "redline",
        title: "Redline",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌥↓</kbd> / <kbd>⌥↑</kbd>", "Step to the next or previous change, coming round at the ends", "Redline"],
            ["<kbd>⌥⌫</kbd>", "Put the change you are on back to what it was, and move to the next", "Redline"],
            ["<kbd>⇧⌥⌫</kbd>", "Undo the last rewind in this tab", "Redline"],
            ["<kbd>⌥↩</kbd>", "Accept the change you are on, stop marking it, and move to the next", "Redline"],
            ["<kbd>⌘Z</kbd>", "Take back what you typed, which is not the same as undoing a rewind", "Redline"],
          ] },
          { type: "note", title: "Accept all has no shortcut", html: "Accept all clears every marking in the file and cannot be undone, so it is a button at the top of the redline and a row in the Edit menu, and never a keystroke." },
        ],
      },
      {
        id: "search",
        title: "Quick Open and search",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘P</kbd>", "Find a file by name or path; press again to include every open project", "Anywhere"],
            ["<kbd>Return</kbd>", "Open the highlighted file in the reusable preview", "Quick Open"],
            ["<kbd>⌘Return</kbd>", "Keep the highlighted file in a new tab", "Quick Open"],
            ["<kbd>⇧⌘F</kbd>", "Search file contents in the project", "Anywhere"],
            ["<kbd>⇧⌘O</kbd>", "Find a symbol in the file; use <code>#</code> for project symbols", "Anywhere"],
            ["<kbd>⌥⌘C</kbd>", "Toggle case-sensitive matching", "Search view"],
            ["<kbd>⌥⌘W</kbd>", "Toggle whole-word matching", "Search view"],
            ["<kbd>⌥⌘R</kbd>", "Toggle regular-expression matching", "Search view"],
            ["<kbd>F4</kbd> / <kbd>⇧F4</kbd>", "Move to the next or previous result", "Anywhere"],
          ] },
        ],
      },
      {
        id: "source-control",
        title: "Source control",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘Return</kbd>", "Commit staged changes with the message in the box", "Source Control"],
            ["<kbd>Space</kbd> or <kbd>S</kbd>", "Stage or unstage the highlighted files", "Source Control"],
            ["<kbd>Return</kbd>", "Open the highlighted diff", "Source Control"],
            ["<kbd>⌘A</kbd>", "Select all changes", "Source Control"],
            ["<kbd>⌫</kbd>", "Ask to discard the selected working-tree changes", "Source Control"],
          ] },
        ],
      },
      {
        id: "views-and-layout",
        title: "Views and layout",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⇧⌘E</kbd>", "Show Explorer or return focus to the session", "Anywhere"],
            ["<kbd>⌃⇧G</kbd>", "Show Source Control or return focus to the session", "Anywhere"],
            ["<kbd>⌃⇧C</kbd>", "Show Context or return focus to the session", "Anywhere"],
            ["<kbd>⇧⌘U</kbd>", "Open Catch Me Up for the session, split, or project", "Anywhere"],
            ["<kbd>⌘B</kbd>", "Collapse or restore the sidebar", "Anywhere"],
            ["<kbd>⇧⌘B</kbd>", "Let the open file fill the window", "Anywhere"],
            ["<kbd>⇧⌘Return</kbd>", "Let the focused session, split, or file fill the window; press it again to go back", "Anywhere"],
            ["<kbd>⌘+</kbd> / <kbd>⌘-</kbd>", "Enlarge or reduce text in the focused region", "Anywhere"],
            ["<kbd>⌘0</kbd>", "Reset zoom in the focused region", "Anywhere"],
            ["<kbd>⇧⌘0</kbd>", "Reset zoom in every region", "Anywhere"],
          ] },
          { type: "paragraph", html: "Project tabs can sit across the top or down the left. Sessions can sit across the top or down the right. These controls are in the View menu and beside their respective tab strips; they do not have keyboard shortcuts." },
        ],
      },
      {
        id: "application",
        title: "Application",
        blocks: [
          { type: "table", headers: ["Shortcut", "Action", "Where"], rows: [
            ["<kbd>⌘/</kbd>", "Open the in-app shortcut overlay", "Anywhere"],
            ["<kbd>⌘,</kbd>", "Open Settings", "Anywhere"],
            ["<kbd>Esc</kbd>", "Close the topmost menu, overlay, or modal", "Anywhere"],
            ["<kbd>⌘Q</kbd>", "Quit Tortie while leaving live local sessions running", "Anywhere"],
          ] },
        ],
      },
      {
        id: "agent-shortcuts",
        title: "Assign per-agent session shortcuts",
        blocks: [
          { type: "paragraph", html: "Open Settings, then Keyboard, to record a dedicated shortcut for starting a particular agent. Tortie checks the chord against its built-in map and other assigned agents before saving it." },
          { type: "note", title: "The live keymap wins", html: "The <kbd>⌘/</kbd> overlay and Settings read the app's canonical keymap. If this page and the installed release ever differ, use the shortcut shown by the app." },
        ],
      },
    ],
  },
];

export const docsPageByPath = new Map(docsPages.map((page) => [page.path, page]));
