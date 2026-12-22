# ConvoEd Docs

Use Node.js 20 or later. Run `npm ci` and `npm start` in this directory. Run `npm run typecheck` and `npm run build` to verify the site. Set `DOCS_URL` to the site's public origin before a production build. Local builds default to http://localhost:3000.

The introduction in [intro.md](docs/intro.md) is the homepage. Give new guides a `slug` beginning with `/docs/` to keep their URLs under the existing guide paths.

## Video tutorials

Set each entry's `id` in [videos.ts](src/components/videos.ts) to the YouTube video ID (the value of `v` in a watch URL). Leave it empty to show the placeholder. Use public or unlisted videos with embedding enabled. Anyone who can read the docs can access the linked videos.

Tutorials use Markdown with the shared YouTubeVideo component. It displays the upload’s YouTube thumbnail and loads the player only when the reader selects play. If the thumbnail fails to load, the title remains playable. Set `sidebar_position` in the page front matter to order guides within each category.

Follow the narration’s sequence and use current interface labels. Keep the written guide focused on essential choices and steps. Leave demo names and detailed examples in the video.
