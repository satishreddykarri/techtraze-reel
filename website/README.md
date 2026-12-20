# TechTraze website

A one-page 3D site for [@techtraze](https://www.instagram.com/techtraze/): a particle Pulse T logo over a moving node network, a rotating carousel of reels, a 3D helix tracking the 60-day System Design series, flip cards for upcoming topics and a searchable post log.

Everything is in `index.html` (plain HTML, CSS and JavaScript; [three.js r128](https://threejs.org/) loads from cdnjs).

## Adding a post

Add an entry to the `posts` array near the top of the first `<script>`:

```js
{date:"2026-12-21", day:1, title:"Why a UPI payment doesn't go through twice", format:"Reel",
 summary:"One line on what the post covers.",
 url:"https://www.instagram.com/techtraze/reel/XXXXXXXX/"}
```

`day` is the series day (leave it out for posts outside the series). `format` is `Reel` or `Carousel`. The carousel, helix, counts and log all update from this list.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server -d website 8000
```
