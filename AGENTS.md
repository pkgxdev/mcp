# AGENTS: mcp

Public MCP server repository for pkgx tool execution and docs lookup.

## Core Commands

- `npm install`
- `npx tsc --noEmit`
- `npx @modelcontextprotocol/inspector ts-node ./main.ts`

## Always Do

- Keep least-privilege behavior for command execution and sandboxing.
- Preserve explicit non-root and deny-list protections.
- Add tests for parser, sandbox profile, and tool routing changes.

## Ask First

- Permission model changes for command execution.
- Any change that expands filesystem or network reach.

## Never Do

- Never weaken sandbox checks without explicit approval.
- Never introduce secret-bearing logs or unsafe defaults.
