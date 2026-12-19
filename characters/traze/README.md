# TechTraze presenter

The default presenter of this repo (`"character": "traze"`), animated by `engine/puppet.js`.

- `poses/*.webp`: ten gesture pictures, 1024x1536, transparent, all with the head in the same place and the
  Pulse T logo on the right side of the chest: rest, wave, explain, point_up, point_side, thumbs_up, shrug, think,
  arms_crossed, stop.
- `mouths/*.png`: five mouth patches (closed, smile, ee, ah, oo), 210x174 with soft edges, placed at x 404, y 270
  of a pose picture. The lip-sync picks one per syllable from the spoken words.

To add a pose, make it from the same base picture (same face, framing and plain grey background), cut it out to a
transparent WebP of the same size, check that the head lines up with the other poses, and add its name to `POSES`
(and any aliases to `ALIAS`) in `engine/puppet.js`. If a hand sits in front of the mouth, add the pose to `HANDCUT`
with the row above which the mouth patch may draw.
