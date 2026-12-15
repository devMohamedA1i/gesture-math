export interface Point {
  x: number;
  y: number;
}

export function pinchScale(startDistance: number, currentDistance: number): number {
  if (startDistance <= 0) throw new Error('startDistance must be positive');
  return currentDistance / startDistance;
}

export function clampScale(scale: number, min = 1, max = 4): number {
  return Math.max(min, Math.min(max, scale));
}

export function zoomAroundPoint(
  scale: number,
  focal: Point,
  center: Point,
): { scale: number; translate: Point } {
  // Keep the focal point stationary: translate so focal maps to itself.
  return {
    scale,
    translate: {
      x: (focal.x - center.x) * (1 - scale),
      y: (focal.y - center.y) * (1 - scale),
    },
  };
}

export function focalAfterZoom(focal: Point, scale: number, center: Point, translate: Point): Point {
  return {
    x: (focal.x - center.x) * scale + center.x + translate.x,
    y: (focal.y - center.y) * scale + center.y + translate.y,
  };
}

export function velocityFromSamples(samples: Array<{ t: number } & Point>): Point {
  if (samples.length < 2) return { x: 0, y: 0 };
  const first = samples[0]!;
  const last = samples[samples.length - 1]!;
  const dt = (last.t - first.t) / 1000;
  if (dt === 0) return { x: 0, y: 0 };
  return { x: (last.x - first.x) / dt, y: (last.y - first.y) / dt };
}

export interface InertiaOptions {
  friction?: number;
  minVelocity?: number;
}

export function projectInertia(point: Point, velocity: Point, opts: InertiaOptions = {}): { end: Point; durationMs: number } {
  const friction = opts.friction ?? 0.004;
  const minVelocity = opts.minVelocity ?? 50;
  const speed = Math.hypot(velocity.x, velocity.y);
  if (speed < minVelocity) return { end: { ...point }, durationMs: 0 };
  const distance = speed * friction * 1000 * 0.16;
  const ux = velocity.x / speed;
  const uy = velocity.y / speed;
  const travel = Math.min(distance, speed * 1.2);
  return {
    end: { x: point.x + ux * travel, y: point.y + uy * travel },
    durationMs: Math.round(travel * 2),
  };
}

export function rubberBand(overscroll: number, dimension: number, coefficient = 0.55): number {
  if (overscroll <= 0) return 0;
  if (dimension <= 0) throw new Error('dimension must be positive');
  return (1 - 1 / (overscroll * coefficient / dimension + 1)) * dimension;
}

export function inverseRubberBand(distance: number, dimension: number, coefficient = 0.55): number {
  if (distance <= 0) return 0;
  if (distance >= dimension) return Number.POSITIVE_INFINITY;
  return (distance / (dimension - distance) / coefficient) * dimension;
}

export function swipeDirection(point: Point, threshold = 24): 'left' | 'right' | 'up' | 'down' | null {
  if (Math.max(Math.abs(point.x), Math.abs(point.y)) < threshold) return null;
  if (Math.abs(point.x) >= Math.abs(point.y)) return point.x > 0 ? 'right' : 'left';
  return point.y > 0 ? 'down' : 'up';
}
