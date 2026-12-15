# ui-gesture-math

Pinch-zoom, pan inertia, swipe velocity, and rubber-band overscroll math primitives for touch interfaces. A TypeScript package for design systems, layouts, charts, and UI interaction that runs locally, with a test suite designed to pass completely offline.

## Problem

Gesture handlers need consistent math: scale ratios clamped, focal points held stationary, inertia projected, and edge overscroll resisted. These primitives keep that logic testable without a DOM.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { pinchScale, clampScale, rubberBand } from 'ui-gesture-math';

const scale = clampScale(pinchScale(startDist, currentDist), 1, 4);
const resisted = rubberBand(overscrollPx, viewportHeight);
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Pinch returns a distance ratio; `zoomAroundPoint` computes the translate that pins the focal point. Inertia projects along velocity with a friction-scaled travel distance. Rubber-band uses the classic `1 - 1/(x*c/d + 1)` curve with an exact inverse.

## Usage

```ts
import { velocityFromSamples, projectInertia } from 'ui-gesture-math';

const v = velocityFromSamples(samples);
const { end } = projectInertia(point, v);
```

## License

Apache-2.0. See [LICENSE](LICENSE).
