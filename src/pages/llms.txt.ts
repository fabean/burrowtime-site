import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const root = site ?? new URL('https://fabean.github.io/burrowtime-site/');
  const link = (path: string) => new URL(path, root).toString();
  const body = `# BurrowTime

> BurrowTime is an open-source, local-first time tracker for developers and coding agents. It includes a terminal UI, scriptable CLI, agent skills, and an MCP server. Time data remains in local Watson-compatible files.

## Documentation

- [Start here](${link('docs/')})
- [Installation](${link('docs/installation/')})
- [Sessions, local times, and messages](${link('docs/sessions/')})
- [Terminal UI and interactive editing](${link('docs/terminal-ui/')})
- [Agent time tracking](${link('docs/agent-time-tracking/')})
- [MCP server](${link('docs/mcp/')})
- [Optional Clockify plugin](${link('docs/clockify/')})
- [Optional Timetable connector](${link('docs/timetable/')})
- [CLI reference](${link('docs/cli/')})
- [Watson migration](${link('docs/watson/')})

## Source and releases

- [GitHub repository](https://github.com/fabean/BurrowTime)
- [Latest release](https://github.com/fabean/BurrowTime/releases/latest)

## Session workflows

BurrowTime v0.5.0 adds start/add --interactive, edit --interactive, optional -m/--message session notes, flexible local time input, and an Aggregate terminal view. Human timers can use options.time_precision minute; explicit seconds and agent timing remain exact. Log exports include messages, CLI aggregate --show-messages displays them, and m toggles messages independently in the terminal views. CLI aggregate accepts explicit --from/--to dates; shortcut ranges such as --week belong to log and report.

In v0.5.1, bare burrowtime start opens the start wizard when input and output are terminals. Global flags such as --data-dir are allowed; supplied projects or start-specific flags preserve normal command behavior. BURROWTIME_TUI=0 disables automatic entry, and scripts still require a project. Project and tag suggestions fit the terminal height, support Page Up/Page Down, and filter as you type. Tab selects a matching tag; Enter adds typed tags. Ctrl+U clears the search.

## Clockify export

The Clockify connector exports completed entries only when invoked. It offers client-aware project mapping, editable confirmation, optional per-entry rounding, tag-only descriptions, and a local upload ledger. Release archives include the connector; Go users can install its command with @latest.

## Timetable export

The Timetable connector exports completed entries only when invoked. It offers project mapping, editable confirmation, exact timestamps by default, optional rounding, and idempotent retries using stable frame IDs. Release archives include the connector; Go users can install its command with @latest.

## Agent safety rule

Tracking starts only when the user explicitly asks and provides a BurrowTime project plus a task or ticket. Integrations retain the exact agent session ID and must not stop timers they do not own.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
