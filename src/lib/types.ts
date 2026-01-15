/**
 * Position interface for geographical coordinates
 */
export interface Position {
  lat: number;
  lng: number;
}

/**
 * Bounds interface for rectangular area
 */
export interface Bounds {
  minLat: number;
  minLng: number;
  maxLat: number;
  maxLng: number;
}

/**
 * Map configuration options
 */
export interface MapOptions {
  center: Position;
  zoom: number;
  zoomControl?: boolean;
  minZoom?: number;
  maxZoom?: number;
  width?: string;
  height?: string;
  draggable?: boolean;
  touchZoom?: boolean;
  scrollWheelZoom?: boolean;
  doubleClickZoom?: boolean;
  boxZoom?: boolean;
  keyboard?: boolean;
  googleview?: boolean;
}

/**
 * Marker interface
 */
export interface Marker {
  id?: string;
  position: Position;
  title?: string;
  draggable?: boolean;
  icon?: string;
  popupContent?: string;
  onClick?: () => void;
}

/**
 * Polygon interface
 */
export interface Polygon {
  id?: string;
  positions: Position[];
  color?: string;
  fillColor?: string;
  fillOpacity?: number;
  weight?: number;
  onClick?: () => void;
}

/**
 * Polyline interface
 */
export interface Polyline {
  id?: string;
  positions: Position[];
  color?: string;
  weight?: number;
  opacity?: number;
  lineCap?: 'butt' | 'round' | 'square';
  lineJoin?: 'bevel' | 'round' | 'miter';
  onClick?: () => void;
}

/**
 * Circle interface
 */
export interface Circle {
  id?: string;
  position: Position;
  radius: number;
  color?: string;
  fillColor?: string;
  fillOpacity?: number;
  weight?: number;
  onClick?: () => void;
}

/**
 * Rectangle interface
 */
export interface Rectangle {
  id?: string;
  bounds: Bounds;
  color?: string;
  fillColor?: string;
  fillOpacity?: number;
  weight?: number;
  onClick?: () => void;
}

/**
 * Layer type union
 */
export type Layer = Marker | Polygon | Polyline | Circle | Rectangle;

/**
 * Event callback types
 */
export type MapReadyCallback = (map: any) => void;
export type LayerClickCallback<T extends Layer> = (layer: T, index: number) => void;
