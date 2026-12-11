// config.js — edit this to control what shows, and in what order.
//
// Add image or video paths. Paths are relative to index.html (same folder),
// or absolute. Drop your files in ./media/ and reference them like "media/x.jpg".
//
// Two shapes, pick whichever reads cleaner:
//
//   Plain path — type is auto-detected from the extension:
//     "media/intro.jpg",
//     "media/clip.mp4",
//
//   Object — set options explicitly:
//     { src: "media/clip.mp4", type: "video", loop: false, muted: true, autoplay: true }
//
// Video options (all optional):
//   loop      — repeat when it ends          (default false)
//   muted     — start muted (needed for autoplay)  (default true)
//   autoplay  — start playing on its own      (default true)

const SLIDES = [
  "media/sample-1.svg",
  "media/sample-2.svg",
  "media/sample-3.svg",

  // Videos work out of the box. Uncomment a line and point it at a real file:
  // { src: "media/clip.mp4", type: "video", loop: false, muted: true, autoplay: true },
];
