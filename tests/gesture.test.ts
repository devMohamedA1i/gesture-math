import { describe, expect, it } from 'vitest';
import {
  pinchScale, projectInertia, rubberBand, swipeDirection, velocityFromSamples, zoomAroundPoint,
} from '../src/gesture';

describe('gesture math', () => {
  it('scales pinch distances', () => {
    expect(pinchScale(100, 200)).toBe(2);
    const zoom = zoomAroundPoint(2, { x: 150, y: 100 }, { x: 100, y: 100 });
    expect(zoom.scale).toBe(2);
  });

  it('projects inertia along velocity', () => {
    const result = projectInertia({ x: 0, y: 0 }, { x: 1000, y: 0 });
    expect(result.end.x).toBeGreaterThan(0);
    expect(result.end.y).toBe(0);
    const still = projectInertia({ x: 5, y: 5 }, { x: 1, y: 0 });
    expect(still.end).toEqual({ x: 5, y: 5 });
    expect(still.durationMs).toBe(0);
  });

  it('rubber-bands and classifies swipes', () => {
    const banded = rubberBand(100, 1000);
    expect(banded).toBeGreaterThan(0);
    expect(banded).toBeLessThan(100);
    expect(velocityFromSamples([{ t: 0, x: 0, y: 0 }, { t: 100, x: 50, y: 0 }])).toEqual({ x: 500, y: 0 });
    expect(swipeDirection({ x: 60, y: 10 })).toBe('right');
    expect(swipeDirection({ x: 2, y: 2 })).toBeNull();
  });
});
