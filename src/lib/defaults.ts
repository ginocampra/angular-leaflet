import { MapOptions, Marker, Polygon, Polyline, Circle, Rectangle } from './types';

/**
 * Default map options - Tatuí - SP, Brazil
 */
export const DEFAULT_MAP_OPTIONS: MapOptions = {
  center: {
    lat: -23.347509137997484,
    lng: -47.84753617004771
  },
  googleview: true,
  zoom: 18,
  zoomControl: true,
  minZoom: 13,
  maxZoom: 18,
  width: '100%',
  height: '600px'
};

/**
 * Default marker - Tatuí - SP
 */
export const DEFAULT_MARKERS: Marker[] = [
  {
    position: {
      lat: -23.347509137997484,
      lng: -47.84753617004771
    },
    draggable: false,
    title: 'Tatuí - SP'
  }
];

/**
 * Default polygon
 */
export const DEFAULT_POLYGONS: Polygon[] = [
  {
    positions: [
      { lat: -23.34606370264136, lng: -47.84818410873414 },
      { lat: -23.34575341324051, lng: -47.84759938716888 },
      { lat: -23.34615728184211, lng: -47.84729361534119 },
      { lat: -23.34651189716213, lng: -47.84792125225068 }
    ]
  }
];

/**
 * Default polyline
 */
export const DEFAULT_POLYLINES: Polyline[] = [
  {
    positions: [
      { lat: -23.348914298657980, lng: -47.850147485733040 },
      { lat: -23.347850469110245, lng: -47.848109006881714 },
      { lat: -23.349209805352476, lng: -47.847293615341194 },
      { lat: -23.347781516900888, lng: -47.844675779342660 }
    ]
  }
];

/**
 * Default rectangle
 */
export const DEFAULT_RECTANGLES: Rectangle[] = [
  {
    bounds: {
      minLat: -23.347683013682527,
      minLng: -47.85067319869996,
      maxLat: -23.346727528670904,
      maxLng: -47.84879565238953
    }
  }
];

/**
 * Default circle
 */
export const DEFAULT_CIRCLES: Circle[] = [
  {
    position: {
      lat: -23.346569922234977,
      lng: -47.84376382827759
    },
    radius: 80.68230575309364
  }
];

/**
 * Default title
 */
export const DEFAULT_TITLE = 'Initial Map';
