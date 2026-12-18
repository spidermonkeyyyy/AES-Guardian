import type {
  HotspotGeometry,
  HotspotNormalizedPoint,
  ImageHotspotTarget,
} from '../activities';

export const HOTSPOT_VIEWBOX_WIDTH = 320;
export const HOTSPOT_VIEWBOX_HEIGHT = 260;
export const MIN_PRACTICAL_TOUCH_RADIUS = 24;

export interface HotspotContainerSize {
  width: number;
  height: number;
}

export interface HotspotArtworkRect {
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
}

export interface HotspotPanOffset {
  x: number;
  y: number;
}

function isNormalizedValue(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 1;
}

function isValidContainerSize(size: HotspotContainerSize): boolean {
  return (
    Number.isFinite(size.width) &&
    Number.isFinite(size.height) &&
    size.width > 0 &&
    size.height > 0
  );
}

/**
 * Validates circle and polygon hotspot geometry against normalized `[0, 1]`
 * bounds and rejects degenerate/collapsed shapes before SVG rendering or hit testing.
 */
export function isValidHotspotGeometry(geometry: unknown): geometry is HotspotGeometry {
  if (!geometry || typeof geometry !== 'object' || Array.isArray(geometry)) return false;
  const record = geometry as Record<string, unknown>;
  if (record.type === 'circle') {
    return (
      typeof record.cx === 'number' &&
      typeof record.cy === 'number' &&
      typeof record.radius === 'number' &&
      isNormalizedValue(record.cx) &&
      isNormalizedValue(record.cy) &&
      Number.isFinite(record.radius) &&
      record.radius > 0 &&
      record.radius <= 0.5
    );
  }
  if (record.type !== 'polygon' || !Array.isArray(record.points) || record.points.length < 3) {
    return false;
  }
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  for (const rawPoint of record.points) {
    if (!rawPoint || typeof rawPoint !== 'object' || Array.isArray(rawPoint)) return false;
    const pt = rawPoint as Record<string, unknown>;
    if (
      typeof pt.x !== 'number' ||
      typeof pt.y !== 'number' ||
      !isNormalizedValue(pt.x) ||
      !isNormalizedValue(pt.y)
    ) {
      return false;
    }
    minX = Math.min(minX, pt.x);
    maxX = Math.max(maxX, pt.x);
    minY = Math.min(minY, pt.y);
    maxY = Math.max(maxY, pt.y);
  }
  return maxX > minX && maxY > minY;
}

/**
 * Computes the fitted `preserveAspectRatio="xMidYMid meet"` artwork rectangle
 * inside a measured layout container so normalized coordinates track rendered SVG pixels.
 */
export function getFittedArtworkRect(
  containerSize: HotspotContainerSize,
  viewBoxWidth = HOTSPOT_VIEWBOX_WIDTH,
  viewBoxHeight = HOTSPOT_VIEWBOX_HEIGHT,
): HotspotArtworkRect {
  if (!isValidContainerSize(containerSize) || viewBoxWidth <= 0 || viewBoxHeight <= 0) {
    return { x: 0, y: 0, width: 0, height: 0, scale: 0 };
  }
  const scale = Math.min(
    containerSize.width / viewBoxWidth,
    containerSize.height / viewBoxHeight,
  );
  const width = viewBoxWidth * scale;
  const height = viewBoxHeight * scale;
  return {
    x: (containerSize.width - width) / 2,
    y: (containerSize.height - height) / 2,
    width,
    height,
    scale,
  };
}

export function clampHotspotPan(
  pan: HotspotPanOffset,
  zoomScale: number,
  containerSize: HotspotContainerSize,
): HotspotPanOffset {
  if (!isValidContainerSize(containerSize) || !Number.isFinite(zoomScale) || zoomScale <= 1) {
    return { x: 0, y: 0 };
  }
  const maxX = containerSize.width * (zoomScale - 1) / 2;
  const maxY = containerSize.height * (zoomScale - 1) / 2;
  const rawX = Number.isFinite(pan.x) ? pan.x : 0;
  const rawY = Number.isFinite(pan.y) ? pan.y : 0;
  return {
    x: Math.max(-maxX, Math.min(maxX, rawX)),
    y: Math.max(-maxY, Math.min(maxY, rawY)),
  };
}

/**
 * Translates frame-local touch coordinates through active `(pan, scale)` transforms
 * and fitted SVG `xMidYMid meet` artwork bounds into normalized `[0, 1]` coordinates.
 */
export function translateTouchPointToNormalized({
  locationX,
  locationY,
  containerSize,
  zoomScale = 1,
  pan = { x: 0, y: 0 },
  viewBoxWidth = HOTSPOT_VIEWBOX_WIDTH,
  viewBoxHeight = HOTSPOT_VIEWBOX_HEIGHT,
}: {
  locationX: number;
  locationY: number;
  containerSize: HotspotContainerSize;
  zoomScale?: number;
  pan?: HotspotPanOffset;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
}): HotspotNormalizedPoint | null {
  if (
    !Number.isFinite(locationX) ||
    !Number.isFinite(locationY) ||
    !Number.isFinite(zoomScale) ||
    zoomScale <= 0 ||
    !isValidContainerSize(containerSize)
  ) {
    return null;
  }
  const artwork = getFittedArtworkRect(containerSize, viewBoxWidth, viewBoxHeight);
  if (artwork.width <= 0 || artwork.height <= 0) return null;

  const centerX = containerSize.width / 2;
  const centerY = containerSize.height / 2;
  const unpannedX = (locationX - (Number.isFinite(pan.x) ? pan.x : 0) - centerX) / zoomScale + centerX;
  const unpannedY = (locationY - (Number.isFinite(pan.y) ? pan.y : 0) - centerY) / zoomScale + centerY;

  return {
    x: (unpannedX - artwork.x) / artwork.width,
    y: (unpannedY - artwork.y) / artwork.height,
  };
}

export function pointInPolygon(
  point: HotspotNormalizedPoint,
  polygon: HotspotNormalizedPoint[],
): boolean {
  if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y) || polygon.length < 3) {
    return false;
  }
  let inside = false;
  for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index++) {
    const current = polygon[index];
    const prior = polygon[previous];
    if (
      !Number.isFinite(current.x) ||
      !Number.isFinite(current.y) ||
      !Number.isFinite(prior.x) ||
      !Number.isFinite(prior.y)
    ) {
      return false;
    }
    const denominator = prior.y - current.y;
    const intersect =
      ((current.y > point.y) !== (prior.y > point.y)) &&
      denominator !== 0 &&
      (point.x < (prior.x - current.x) * (point.y - current.y) / denominator + current.x);
    if (intersect) inside = !inside;
  }
  return inside;
}

interface HotspotHitMetrics {
  hit: boolean;
  isDirectHit: boolean;
  centerDistancePx: number;
  areaScore: number;
}

function getGeometryCenter(geometry: HotspotGeometry): HotspotNormalizedPoint {
  if (geometry.type === 'circle') {
    return { x: geometry.cx, y: geometry.cy };
  }
  const count = geometry.points.length || 1;
  const sum = geometry.points.reduce(
    (acc, pt) => ({ x: acc.x + pt.x, y: acc.y + pt.y }),
    { x: 0, y: 0 },
  );
  return { x: sum.x / count, y: sum.y / count };
}

function getGeometryArea(geometry: HotspotGeometry): number {
  if (geometry.type === 'circle') {
    return Math.PI * geometry.radius * geometry.radius;
  }
  let doubleArea = 0;
  for (let i = 0; i < geometry.points.length; i += 1) {
    const a = geometry.points[i];
    const b = geometry.points[(i + 1) % geometry.points.length];
    doubleArea += a.x * b.y - b.x * a.y;
  }
  return Math.abs(doubleArea) / 2;
}

function measureGeometryHit(
  geometry: HotspotGeometry,
  point: HotspotNormalizedPoint,
  size: HotspotContainerSize,
): HotspotHitMetrics {
  if (
    !isValidHotspotGeometry(geometry) ||
    !point ||
    !Number.isFinite(point.x) ||
    !Number.isFinite(point.y) ||
    !isValidContainerSize(size)
  ) {
    return { hit: false, isDirectHit: false, centerDistancePx: Number.POSITIVE_INFINITY, areaScore: Number.POSITIVE_INFINITY };
  }

  const artwork = getFittedArtworkRect(size);
  if (artwork.width <= 0 || artwork.height <= 0) {
    return { hit: false, isDirectHit: false, centerDistancePx: Number.POSITIVE_INFINITY, areaScore: Number.POSITIVE_INFINITY };
  }

  const center = getGeometryCenter(geometry);
  const centerDistancePx = Math.hypot(
    (point.x - center.x) * artwork.width,
    (point.y - center.y) * artwork.height,
  );
  const areaScore = getGeometryArea(geometry);

  if (geometry.type === 'circle') {
    const rawRadiusPx = geometry.radius * artwork.width;
    const practicalRadiusPx = Math.max(rawRadiusPx, MIN_PRACTICAL_TOUCH_RADIUS);
    const isDirectHit = centerDistancePx <= rawRadiusPx;
    return {
      hit: centerDistancePx <= practicalRadiusPx,
      isDirectHit,
      centerDistancePx,
      areaScore,
    };
  }

  if (pointInPolygon(point, geometry.points)) {
    return {
      hit: true,
      isDirectHit: true,
      centerDistancePx,
      areaScore,
    };
  }

  const nearEdge = geometry.points.some((current, index) => {
    const end = geometry.points[(index + 1) % geometry.points.length];
    const dx = (end.x - current.x) * artwork.width;
    const dy = (end.y - current.y) * artwork.height;
    const lengthSquared = dx * dx + dy * dy;
    const px = (point.x - current.x) * artwork.width;
    const py = (point.y - current.y) * artwork.height;
    if (lengthSquared === 0) {
      return Math.hypot(px, py) <= MIN_PRACTICAL_TOUCH_RADIUS;
    }
    const parameter = Math.max(0, Math.min(1, (px * dx + py * dy) / lengthSquared));
    const nearestX = px - parameter * dx;
    const nearestY = py - parameter * dy;
    return Math.hypot(nearestX, nearestY) <= MIN_PRACTICAL_TOUCH_RADIUS;
  });

  return {
    hit: nearEdge,
    isDirectHit: false,
    centerDistancePx,
    areaScore,
  };
}

export function hitTestGeometry(
  geometry: HotspotGeometry,
  point: HotspotNormalizedPoint,
  size: HotspotContainerSize,
): boolean {
  return measureGeometryHit(geometry, point, size).hit;
}

/**
 * Resolves overlapping hotspot hits deterministically:
 * direct interior hit > closest center in rendered px > smallest area > array index.
 */
export function selectHotspotTarget(
  targets: ImageHotspotTarget[],
  point: HotspotNormalizedPoint,
  size: HotspotContainerSize,
): ImageHotspotTarget | undefined {
  const candidates = targets
    .map((target, index) => ({
      target,
      index,
      metrics: measureGeometryHit(target.geometry, point, size),
    }))
    .filter((candidate) => candidate.metrics.hit);

  if (candidates.length === 0) return undefined;

  candidates.sort((left, right) => {
    if (left.metrics.isDirectHit !== right.metrics.isDirectHit) {
      return left.metrics.isDirectHit ? -1 : 1;
    }
    const distDiff = left.metrics.centerDistancePx - right.metrics.centerDistancePx;
    if (Math.abs(distDiff) > 1e-6) return distDiff;
    const areaDiff = left.metrics.areaScore - right.metrics.areaScore;
    if (Math.abs(areaDiff) > 1e-6) return areaDiff;
    return left.index - right.index;
  });

  return candidates[0].target;
}
