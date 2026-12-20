# Agent instructions

## Local review and pull requests

For every change to this repository, including documentation and tooling, follow this workflow.

1. Start a local preview from the repository root with `python -m http.server 8318 --bind 127.0.0.1 --directory public` or reuse a running preview of the same worktree. Use the installed Python 3 executable if `python` is unavailable. If the port is busy, choose a free one. Verify the latest changes, leave the server running and give the user a direct local link to review.
2. Always submit the changes in a pull request. Open a draft by default or update the existing PR for this work. Share the PR link with the user.
3. Leave the PR open for review. Merge only when the user explicitly asks to merge that specific PR. Approval of the design, a request to submit a PR or permission to merge a previous PR does not authorize a merge. Keep auto-merge off.

## Screenshots in every PR

Embed at least one current screenshot directly in the PR description using Markdown image syntax and a URL GitHub can render. Capture the finished result after the final edits and show the affected area clearly. For documentation or tooling changes, capture the rendered documentation or the relevant local preview. Refresh the images when the result changes and verify that the images load. Screenshots shared only in chat, file links or PR comments do not satisfy this requirement.

## The Baddie Uncle Show

For episode updates, follow the [episode skill](.agents/skills/add-baddie-uncle-episode/SKILL.md).
