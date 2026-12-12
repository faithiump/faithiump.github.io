WHIMSY ASSETS (all pixel art, vector SVG, crisp at any size)

cat-wag-sprite.svg      Black cat, 6 frames side by side (tail wag + one blink). Each frame is 40 x 32 cells (5:4).
cat-still.svg           One frame of the cat (for reduced motion).
camera-flash-sprite.svg Vintage camera, 4 frames (idle, lens glint, small flash, big flash). Each frame is 34 x 26 cells.
camera-still.svg        One frame of the camera (reduced motion).
icons/                  sparkle-1/2/3 (twinkle), heart-1/2 (beat), paw, yarn, polaroid, cat-face.
                        sparkle-*-on-light.svg are for light mode (the white ones disappear on light backgrounds).

SPRITE ANIMATION (important):
A sprite sheet with N frames needs background-size: N*100% 100% and the animation must end at
(N / (N-1)) * 100% with steps(N). Examples:
  cat (6 frames):    background-size: 600% 100%;  @keyframes: to { background-position: 120% 0; }  animation: steps(6)
  camera (4 frames): background-size: 400% 100%;  @keyframes: to { background-position: 133.34% 0; } animation: steps(4)
