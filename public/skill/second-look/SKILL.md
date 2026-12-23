---
name: second-look
description: UX review of the screen or flow you are building, by Harshal Sonar's Second Look. Use when a developer asks for a UX review, a second look, or a check of a screen before a pull request or before sending it for design review.
---

# Second Look

This skill is a stub. Its instructions and its checks are not in this file: they are fetched live from Harshal Sonar's server each time it runs, and stay private to his team.

## Setup (once)

The developer sets one environment variable in the shell that runs Claude Code:

```
export SECOND_LOOK_TEAM_KEY="<the team key Harshal shared with you>"
```

That key is all the skill needs. No Notion account or Notion connector is needed: the checks come from the server.

Optional, for testing against a preview deploy:

```
export SECOND_LOOK_URL="https://<preview-address>/api/skill"
```

## Run

1. Fetch the instructions:

   ```
   curl -sS -H "Authorization: Bearer $SECOND_LOOK_TEAM_KEY" \
     "${SECOND_LOOK_URL:-https://second-look-woad-six.vercel.app/api/skill}?part=instructions"
   ```

   The answer is JSON with a `markdown` field. Follow that Markdown as this skill's instructions for the rest of the run. It says when and how to fetch checks (`?part=checks`).

2. Do not save the instructions or the checks to a file, the repo, a commit, a pull request or memory. Use them only in this conversation.

## If it fails

- `401 unauthorized`: `SECOND_LOOK_TEAM_KEY` is missing or wrong. Ask Harshal for the team key.
- `503 not_configured` or `503 no_instructions_page`: the server isn't switched on yet. Tell the developer to ask Harshal.
- `502 notion_unavailable` or no answer: the server can't be reached right now. Say so and stop. Do not review from general knowledge in its place.
