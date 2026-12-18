# Photography publishing workflow

Each place is one self-contained folder. Its photographs, optional videos, and `index.md` stay together.

1. Select roughly 8–20 photographs. Keep RAW files and full-resolution 7008 × 4672 exports outside the repository. Before preparing the album, give each JPEG a short, descriptive lowercase filename such as `ice-lake.JPG` or `keel-billed-toucan.JPG`; use hyphens instead of spaces.
2. Create `_photography/new-place/index.md` by copying an existing album index. Set `slug` to the folder name, replace its photo list, and keep `published: false` while drafting.
3. Prepare and copy the web images with:

   ```bash
   bin/prepare-photos "/path/to/full-resolution-exports" new-place
   ```

   The command normalizes camera orientation, converts JPEGs to sRGB, limits the long edge to 2400 px, uses JPEG quality 82, removes embedded metadata, and updates the dimensions already listed in `index.md`. The source photographs are never modified. Use `--max-edge` or `--quality` only when an album needs different settings.
4. Fill in the title, date, location, cover, and optional camera/lens. Write specific alt text for every photograph; captions are optional. Orientation is inferred from the dimensions. Use a landscape 3:2 photograph for the album cover because location cards use that ratio; add `layout: wide` to any image that should span both gallery columns.
   - Most albums use a single `photos:` list. For a larger set within one place, use `photo_sections:` and give each section a `title`, optional `description`, and its own `photos:` list. This keeps related series such as wildlife and hummingbirds inside the same place folder.
   - A portrait with `layout: tall` spans two rows beside two landscapes on wider screens. See the Waipiʻo photograph in `_photography/hawaii-island/index.md`.
5. Optionally add a short narrative below the front matter.
6. Preview locally with `bundle exec jekyll serve`. When ready, change to `published: true`, commit, and push. The Photography page lists published places alphabetically. To show an album on the homepage, add `home_featured: true` and set its position with `home_order`.

The preparation command uses the macOS `sips` utility and `jpegtran` already available on this computer. `jpegtran` removes EXIF, GPS, HDR gain maps, and other embedded metadata before the final sRGB profile is restored. If `jpegtran` is missing on another Mac, install the `jpeg-turbo` package first. If the archive eventually grows to hundreds of photographs, move the image files to an image CDN while keeping the album metadata here.

## Short videos

Keep the original outside the repository. For a 4K landscape clip like the ones in the Hawaiʻi Island album, use FFmpeg to make a silent, streamable 1080p MP4 and a small JPEG preview. Run these commands outside the album folder, choosing a representative frame with `-ss` (seconds):

```bash
ffmpeg -n -i original.mov -map 0:v:0 -map_metadata -1 -map_chapters -1 -an \
  -vf 'scale=1920:-2:flags=lanczos:out_range=tv,setsar=1,format=yuv420p' \
  -c:v libx264 -crf 24 -preset slow -g 48 -movflags +faststart crater.mp4
ffmpeg -n -ss 3 -i crater.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 3 -update 1 crater-poster.jpg
```

Copy only the MP4 and its poster into the place folder. Copy the `videos:` list from `_photography/hawaii-island/index.md`, updating the filenames, video dimensions, duration, caption, and description of the action. The section heading (`video_title`) and introduction (`video_description`) are optional. The player shows the poster until a visitor presses play.
