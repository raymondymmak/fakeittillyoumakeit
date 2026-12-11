# Fake It Till You Make It

Raymond Mak’s UC Berkeley COLWRIT R4A writing portfolio. A standalone Next.js App Router and Tailwind app.

## Run or deploy

With Node.js 22, run `npm ci` and `npm run dev` from the repository root. To check a release, run `npm run lint` and `npm run build`. The build produces `out/`, a static export with crawlable HTML for every route. To serve that export locally, run `npx serve@14 out`.

Import `raymondymmak/fakeittillyoumakeit` into Vercel as a new project. Keep **Root Directory** at the repository root, use the **Next.js** framework preset, and leave the build and output overrides unset. No environment variables are needed. Assign `fakeittillyoumakeit.vercel.app` to the production project; canonical URLs and the sitemap already use that hostname. If Vercel says it is unavailable, update `site.url` in `lib/site.ts` to the domain you do assign. Use the production URL for the course submission. Leave production access public so search engines can crawl it.

## Edit the portfolio

- `data/project-1.md`, `data/project-1-original.md`, `data/project-2.md`, and `data/project-3.md` hold the manuscripts. Keep the first Markdown heading as the title and separate paragraphs with blank lines. Home and byline word counts are generated from essay prose only; they omit titles, media captions, and bibliography entries. The home total omits the original draft as well.
- Edit `data/project-1-sources.md`, `data/project-2-sources.md`, or `data/project-3-sources.md` to update Works Cited on both the corresponding final essay and the combined `/works-cited` page. When Essay II and its bibliography are complete, remove the revision notice in `components/essay.tsx` and the source-status notice in `components/project-sources.tsx`.
- To fill the four Essay II photo slots, add `joss-paper-bag.jpg`, `ching-ming-burning.jpg`, `paper-game-consoles.jpg`, and `internet-memorial-service.jpg` under `public/figures/`. The original captions are in `data/project-2.md`; if you edit the start of a caption, update its match in `lib/manuscript.ts`.
- Edit `data/process/project-1.md`, `data/process/project-2.md`, or `data/process/project-3.md` for the process timelines. Keep six ordered headings in the form `## Step 1 · Title (Notebook section)`, a single `**What changed:**` summary line, a blank line, and `**From my notebook:**` followed by the excerpts as Markdown blockquotes. Keep the excerpts verbatim, label them with their notebook sections where available, and leave out private correspondence. Link directly to a step with `/project-1/process?step=3`.
- Expand `data/reflection.md` when the letter is ready. Remove the outline notice in `app/reflection/page.tsx` once the letter is drafted.

Rebuild after edits. Only add material that can be published publicly, including photos and screenshots; do not include grades or private instructor correspondence.
