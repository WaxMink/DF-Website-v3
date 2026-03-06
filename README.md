# Demon Fighter Website v3

## Setup

Assets in this folder:
- `0-bg.png` – top overlay (always on top)
- `5-BG.png` – post-video red background
- `5-crypt left dark.png`, `5-crypt mid dark.png`, `5-crypt right dark.png` – crypt selection (default state)
- `5-crypt left.png`, `5-crypt mid.png`, `5-crypt right.png` – crypt selection (hover state)
- `WEBSITE video.mp4` – hero video (1920×1080)

## Running

Open `index.html` in a browser, or use a local server:

```bash
npx serve .
```

## Behavior

- **Phase 1**: Video plays centered with the edge overlay. Black page background; overlay creates a frame with no straight edges.
- **Phase 2**: When the video ends, fades to the red background (5-BG.png), then three crypt options fade in. Hovering a crypt scales it 10% and transitions to the light variant.
- **Fallback**: If the video fails to load or autoplay is blocked, the post-video phase appears after 5 seconds.
