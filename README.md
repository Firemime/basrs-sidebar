# Basic Right Sidebar (DSH)

[English](README.md) · [简体中文](README.zh-CN.md)

![npm version](https://img.shields.io/npm/v/basrs-sidebar) ![npm downloads](https://img.shields.io/npm/dw/basrs-sidebar) ![license](https://img.shields.io/npm/l/basrs-sidebar)

> A right sidebar foundation plugin for **DeepSeek Harness**: two-level navigation (Functions / Sessions), workspace/session breadcrumb in the session topbar, session overview with log download, the native trajectory view, and configurable topbar decluttering — **UI-only, no new capabilities, no source patches**.

Works on **Windows · macOS · Linux** — pure JavaScript, no native dependencies (renders in the DSH Web GUI).

```sh
dsh plugin --profile web add basrs-sidebar
```

**Getting started** · [Why this plugin](#why-this-plugin) · [Highlights](#highlights) · [Screenshots](#screenshots) · [Install](#install) · [Configure](#configure) · [Relationship with DSH](#relationship-with-dsh) · [Develop](#develop) · [Community](#community) · [License](#license)

---

## Why this plugin

Basic Right Sidebar is a **UI-only enhancement** for DSH: it introduces no new capabilities — it surfaces DSH's native features inside the right sidebar, and is meant to be the **foundation plugin** every feature-enhancing right sidebar builds on.

The native DSH left sidebar is rich, but when it is collapsed — or when you simply prefer a right-hand workflow — sessions, workspaces and panel switches become unreachable without extra clicks. Basic Right Sidebar brings those native controls to the right edge of the screen.

### The two breadcrumbs

Both breadcrumbs were designed by comparing the native UI and other right-sidebar implementations:

- **Session topbar · Workspace/Session breadcrumb** — switch sessions and workspaces right from the session topbar while the native left sidebar is collapsed.
- **Sidebar header · Functions/Overview breadcrumb** — switch between the sidebar's multiple views from the sidebar header itself.

### Navigation structure

One-level categories, each with its own panels:

| Level 1 | Panels |
| --- | --- |
| Sessions (会话管理) | Overview |
| Functions (功能区) | Overview · Trajectory |

## Highlights

**Two-level navigation** — Functions / Sessions menus switch panels (Overview · Trajectory / Overview). Everything is one click away from the sidebar header.

**Workspace/session breadcrumb** — switch workspaces and sessions right from the session topbar; no need to expand the left sidebar.

**Session overview** — session meta info, log stats (time span, event counts, size) and one-click log download (zip).

**Native trajectory view** — pixel-identical with the DSH native trajectory UI; no system source changes required.

**Sidebar controls** — expand/collapse and fullscreen from the topbar, plus "open by default" after load (a manual collapse is always respected).

**Configurable topbar decluttering** — hide duplicated topbar elements individually: session log · session mode · subagents · background jobs · chat/trajectory tab bar.

**Built-in foundations** — an icon library (native-first) and a reusable component library ship with the plugin, so extending the sidebar is a matter of writing components, not fighting the DOM.

## Screenshots

Right sidebar UI in the session view:

**Function area / Overview (non-fullscreen)**

![Function area / Overview](docs/screenshots/image-7.png)

**Function area / Trajectory (non-fullscreen)**

![Function area / Trajectory](docs/screenshots/image-8.png)

**Session management / Overview (non-fullscreen)**

![Session management / Overview](docs/screenshots/image-9.png)

**Function area / Trajectory (fullscreen)**

![Function area / Trajectory (fullscreen)](docs/screenshots/image-10.png)

**Right sidebar collapsed**

![Right sidebar collapsed](docs/screenshots/image-11.png)

**Plugin configuration UI**

![Plugin configuration UI](docs/screenshots/image-12.png)

![Plugin configuration UI (continued)](docs/screenshots/image-13.png)

## Install

`basrs-sidebar` is a **bundle** (a config layer packaged as an npm package, see the [official plugin docs](https://deepseek-harness.github.io/deepseek-harness/develop/basic/publish)). Install it into a profile with the `dsh plugin` command — it links the package and appends it to `dsh.profile.bundles` automatically:

```sh
# from an npm registry
dsh plugin --profile web add basrs-sidebar

# or a local directory / packed tarball
dsh plugin --profile web add ./basrs-sidebar
dsh plugin --profile web add ./basrs-sidebar-1.0.0.tgz

# or straight from git (no build step needed — this plugin ships plain JS)
dsh plugin --profile web add github:xinspark/DSH-Basic-Right-Sidebar#<sha>
```

Then start the web UI: `dsh web` (or `dsh --profile web`). The first `add` initializes the profile with `@deepseek-ai/dsh-base` automatically.

To remove it: `dsh plugin --profile web remove basrs-sidebar` (removes both the dependency and the bundle layer).

The plugin's bundle patch (`cordis.patch.yml`) registers the host and client rows automatically. The browser half is served per-request, so client-side changes only need a page refresh; host-side changes need a restart.

## Configure

Open **Settings → Plugins → Basic Right Sidebar**:

| Option | Description |
| --- | --- |
| Open right sidebar by default | Auto-expand the sidebar on load; manual collapse is never overridden. |
| Hide duplicated session topbar elements | Master switch; when on, choose which of the following to hide: **session log · session mode · subagents · background jobs · chat/trajectory tab bar**. |
| Show workspace/session breadcrumb | The breadcrumb on the left of the session topbar; off restores the native topbar. |

Settings persist to `$DSH_HOME/plugins/basrs-sidebar/settings.json`. The plugin ships its own persistence endpoint (`/bsrs-settings`): DSH's settings wire only exposes an allowlisted set of namespaces, so third-party namespaces cannot use it.

## Relationship with DSH

Basic Right Sidebar is a **community plugin built on the official [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)** — it is not an official DeepSeek product.

Everything it shows is DSH's own data and UI, re-arranged:

- The sidebar is rendered into the official `details` slot; the breadcrumb and toggle into `conversation.session.header.actions` / `conversation.session.header.utilities`; the config card into `settings.plugin.item`.
- The trajectory view is the official DSH trajectory component, vendored and lazy-loaded — pixel-identical, no system source changes.
- The icon library prefers native icons so the sidebar never looks alien next to the official UI.

If you prefer the command line, or you want to contribute to the core, use the official repository.

## Develop

- **`index.js`** — host half: session log stats, last-todos snapshot, and settings persistence (`GET/POST /bsrs-settings`).
- **`lib/client.js`** — browser half (UMD, registered into DSH `clientModules`). Structure, top to bottom:
  1. Vendored official trajectory view (lazy-loaded; normally you don't touch it).
  2. **Icon library** (`createIconLibrary`) — native icons preferred; add new icons per the rules at the top of the library.
  3. **Component library** (`createComponentLibrary`) — `SectionCard`, dropdown menus, `Tag`, `StateDot`, `TodoList`/`TodoGlyph`/`ProgressGlyph`, task-status normalization, time formatting, shared CSS.
  4. `apply(ctx)` — registers the slots: `details` (sidebar), `conversation.session.header.actions` (breadcrumb), `conversation.session.header.utilities` (sidebar toggle), `settings.plugin.item` (config card); ships built-in zh/en dictionaries that follow DSH's language switch.

Extension cheatsheet:

- **Add a panel** — add an entry to the `panels` list in `apply` and write the render component.
- **Add copy** — add a key to `BSR_ZH` / `BSR_EN`.
- **Add an icon** — register it in the icon library (native first, custom fallback).

## Community

- [GitHub Issues](https://github.com/xinspark/DSH-Basic-Right-Sidebar/issues) — bugs, feature requests and questions.
- [GitHub Discussions](https://github.com/xinspark/DSH-Basic-Right-Sidebar/discussions) — ideas and general talk about extending the sidebar.
- Topic [`dsh-plugin`](https://github.com/topics/dsh-plugin) — the community plugin topic this project is tagged with.

## Ecosystem

Projects and resources around the DeepSeek Harness ecosystem that we find useful:

| Project | What it is | Link |
| --- | --- | --- |
| DeepSeek Harness | The official project: "Everything is a Plugin." | [GitHub](https://github.com/deepseek-ai/deepseek-harness) |
| dsh-TUI | Full-screen interactive terminal UI for DSH. | [GitHub](https://github.com/ccch1mneyyy/dsh-TUI) |
| Awesome DSH Plugin | Community-curated list of DSH plugins. | [GitHub](https://github.com/AdamPlatin123/awesome-dsh-plugins) |
| dsh-market | Plugin marketplace covering 1500+ DSH plugins. | [GitHub](https://github.com/2BingLing/dsh-market) |
| DSH-Plugins-Marketplace | In-GUI plugin marketplace built on the `dsh-plugin` topic. | [GitHub](https://github.com/bradeGithub/DSH-Plugins-Marketplace) |

Want your project listed here? Open a PR or start a Discussion.

## License

[MIT](LICENSE) — free and open source.

Basic Right Sidebar is a community plugin for DeepSeek Harness; it is **not** an official DeepSeek product. If someone tries to sell you this plugin, please refuse.
