# Buffer facts

Read from Buffer's own pages on 2026-12-25. Limits and prices change, so recheck the linked page before relying on one in a new round.

## Free plan
- 3 channels (one channel is one social account). [Pricing](https://buffer.com/pricing.md)
- 10 scheduled posts per channel at one time. This is queue space, not a monthly total. [Posts and scheduling](https://developers.buffer.com/guides/posts-and-scheduling.html)
- 1 API key. 150 requests per 15 minutes, 600 per 24 hours, and 1,000 per channel per 30 days, up to 3,000. [Limits](https://developers.buffer.com/guides/api-limits.html)

## Publishing
- The API can create and schedule posts on LinkedIn, Instagram, TikTok and X.
- Scheduling modes are `addToQueue` and `customScheduled`.
- `saveToDraft: true` creates a draft in Buffer without publishing. [Draft example](https://developers.buffer.com/examples/create-draft-post.html)
- Images and video can be uploaded as files or fetched by Buffer from a public URL. [Media](https://developers.buffer.com/guides/hosting-media.html)
- Instagram personal profiles only support reminder notifications, not automatic posting.

- `deletePost` removes a post from Buffer, but not from LinkedIn once it's published.
- Post statuses: `draft`, `needs_approval`, `scheduled`, `sending`, `sent`, `error`. [PostStatus](https://developers.buffer.com/types/PostStatus.md)
- LinkedIn allows 3,000 characters, and every link counts as 24. [Limits by network](https://developers.buffer.com/guides/character-limits.html)

## Metrics
- Post metrics can be read with a personal API key, for your own workflows. Apps acting for other users can't read them, which matters once clients are added. [Metrics](https://developers.buffer.com/guides/post-metrics.html)

## Agent connection
- Buffer has an official MCP server at `https://mcp.buffer.com/mcp`. [MCP](https://developers.buffer.com/guides/integrations/mcp.html)
- Leave it unconnected for now. It would give agents a way to reach Buffer without going through the dashboard's approve action.

## Not confirmed
- How a LinkedIn document post (the usual way to do carousels there) looks once published. The API accepts documents by URL with a title and thumbnail, as the post's only attachment.
- Anything in `lib/buffer.ts` against a real account. So far it has only run against `tests/fake-buffer.mjs`, which was written from the docs.
- Whether Buffer allows several free accounts. Don't plan around it.
