Optimized profile images used by the Hero and Navbar live in this folder:

- `profile-hero.webp` — hero portrait (768×768)
- `profile-avatar.webp` — navbar avatar (160×160)

Regenerate them from a square source photo with ImageMagick, e.g.:

```bash
convert square.jpg -resize 768x768^ -quality 82 profile-hero.webp
convert square.jpg -resize 160x160^ -quality 82 profile-avatar.webp
```

There is no automatic photo gallery: this folder previously fed a `Photos`
component that was never rendered, so it was removed.
