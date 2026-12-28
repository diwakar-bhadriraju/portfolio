# Information architecture — walker.sh v1

```
/                     home — identity header + instrumented project index + research strip + now
/projects             ~/projects index — filter chips + full tree
/projects/[slug]      project page — man-chapter: SYNOPSIS · DESCRIPTION · ARCHITECTURE · MEASUREMENTS · STATUS
/research             experiments + papers + honest-labels (mom6 build)
/experience           roles · education · certifications · awards
/about                whoami(1) — narrative + principles + toolchain
/now                  current builds (editable, versioned in content/)
/contact              channels + webmcp pointer
/webmcp               the agent-facing surface — tool catalogue + support notes
```

Routes map 1:1 to content files under `content/`; the WebMCP registry reads the SAME files.
No /notes route: research/ verified there is no writing inventory; /now carries currency instead.

## Page → content mapping

| Route | Content | WebMCP tools served |
|---|---|---|
| / | profile + projects + research + now | get_profile · list_projects · get_now |
| /projects | projects/* | list/search/filter_projects |
| /projects/[slug] | one project file | get_project · _architecture · _measurements |
| /research | research/* | list_research · get_research · list_papers |
| /experience | experience | get_experience · get_education |
| /about | profile + experience | get_about · get_skills |
| /now | now | get_now |
| /contact | profile | get_contact |
| /webmcp | static + live registry | — (documentation) |

## Content rules (from the freeze)

- Status values only: `active | frozen | done | seed` → chip maps ok/warn/ok/fail.
- Every numeric claim carries a source string; no number without one.
- Excluded projects (user checkpoint): TimeMachine, voice-assistant, Prospectra, Vektor — absent from content.