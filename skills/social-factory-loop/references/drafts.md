# Draft files

Agents hand posts to the dashboard by writing one file per post to `data/posts/<id>.json`. The id is lowercase letters, numbers and hyphens.

```json
{
  "status": "draft",
  "text": "The post exactly as it should appear on LinkedIn",
  "when": "2027-01-05T09:00:00.000Z",
  "angle": "Why this post is worth publishing",
  "review": "What the reviewer checked, and anything the user should know",
  "claims": [
    { "text": "A factual sentence copied exactly from the post", "source": "https://..." },
    { "text": "A factual sentence with no source found" }
  ]
}
```

- Always write `"status": "draft"`. The dashboard sets every other status.
- `when` is a suggested publish time in UTC. The user can change it.
- List every factual claim. One without a `source` blocks approval until the user edits or confirms it, so never add `confirmed` yourself.
- Don't change a file that is no longer a draft. For rejected posts, read `reason` before writing new ones.
