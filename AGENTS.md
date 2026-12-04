<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep all Home films in one video element, advancing on `ended` and restarting after the final film; this preserves one visual stage and sequential playback.
- Keep the single sequential home player as the full-bleed Home background behind the introduction, with native playback and audio controls; preserve access to every film.
- Keep downloaded software logos in asset pointers and resolve them with the public hosting origin; this preserves compatibility with Vercel.
- Serve browser-compatible H.264 copies for videos that need transcoding while retaining uploaded originals; this keeps playback reliable without altering source media.
- Apply one-shot viewport motion to individual portfolio items through a shared observer, with reduced-motion and cleanup support; this keeps long galleries smooth without animating playback controls or cropping media.
- Keep portfolio sections in the existing single-page route and pair semantic-token styling with shared viewport reveals and progressive CSS view-timeline motion; this preserves navigation and keeps animation dependency-light.
