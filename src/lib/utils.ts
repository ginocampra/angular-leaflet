import { Position, Bounds } from './types';

/**
 * Calculate distance between two points in meters using Haversine formula
 */
export function calculateDistance(pos1: Position, pos2: Position): number {
  const R = 6371000; // Earth's radius in meters
  const dLat = (pos2.lat - pos1.lat) * (Math.PI / 180);
  const dLng = (pos2.lng - pos1.lng) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(pos1.lat * (Math.PI / 180)) *
      Math.cos(pos2.lat * (Math.PI / 180)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Get center point of multiple positions
 */
export function getCenterPoint(positions: Position[]): Position {
  if (positions.length === 0) {
    return { lat: 0, lng: 0 };
  }

  const sum = positions.reduce(
    (acc, pos) => ({
      lat: acc.lat + pos.lat,
      lng: acc.lng + pos.lng
    }),
    { lat: 0, lng: 0 }
  );

  return {
    lat: sum.lat / positions.length,
    lng: sum.lng / positions.length
  };
}

/**
 * Format position for display
 */
export function formatPosition(position: Position, decimals: number = 6): string {
  return `${position.lat.toFixed(decimals)}, ${position.lng.toFixed(decimals)}`;
}

/**
 * Check if position is within bounds
 */
export function isPositionInBounds(position: Position, bounds: Bounds): boolean {
  return (
    position.lat >= bounds.minLat &&
    position.lat <= bounds.maxLat &&
    position.lng >= bounds.minLng &&
    position.lng <= bounds.maxLng
  );
}

/**
 * Get bounds from an array of positions
 */
export function getBoundsFromPositions(positions: Position[]): Bounds {
  if (positions.length === 0) {
    return {
      minLat: 0,
      minLng: 0,
      maxLat: 0,
      maxLng: 0
    };
  }

  let minLat = positions[0].lat;
  let maxLat = positions[0].lat;
  let minLng = positions[0].lng;
  let maxLng = positions[0].lng;

  positions.forEach(pos => {
    if (pos.lat < minLat) minLat = pos.lat;
    if (pos.lat > maxLat) maxLat = pos.lat;
    if (pos.lng < minLng) minLng = pos.lng;
    if (pos.lng > maxLng) maxLng = pos.lng;
  });

  return { minLat, maxLat, minLng, maxLng };
}

/**
 * Generate unique ID
 */
export function generateId(): string {
  return `layer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
