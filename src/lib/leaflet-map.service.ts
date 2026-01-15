import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import * as L from 'leaflet';
import {
  Position,
  MapOptions,
  Marker,
  Polygon,
  Polyline,
  Circle,
  Rectangle,
  Bounds
} from './types';
import { getBoundsFromPositions, generateId } from './utils';

@Injectable({
  providedIn: 'root'
})
export class LeafletMapService {
  private map: L.Map | null = null;
  private markers: Map<string, any> = new Map();
  private polygons: Map<string, any> = new Map();
  private polylines: Map<string, any> = new Map();
  private circles: Map<string, any> = new Map();
  private rectangles: Map<string, any> = new Map();

  private mapReady$ = new BehaviorSubject<boolean>(false);
  private markerAdded$ = new BehaviorSubject<Marker | null>(null);
  private markerRemoved$ = new BehaviorSubject<string | null>(null);

  constructor() {}

  /**
   * Initialize the map
   */
  initMap(containerElementId: string, options: MapOptions): L.Map {
    this.map = L.map(containerElementId).setView(
      [options.center.lat, options.center.lng],
      options.zoom
    );

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: options.maxZoom || 19,
      minZoom: options.minZoom || 1
    }).addTo(this.map);

    // Configure map options
    const mapOptions: L.MapOptions = {};
    if (options.zoomControl === false) mapOptions.zoomControl = false;
    if (options.draggable === false) mapOptions.dragging = false;
    if (options.touchZoom === false) mapOptions.touchZoom = false;
    if (options.scrollWheelZoom === false) mapOptions.scrollWheelZoom = false;
    if (options.doubleClickZoom === false) mapOptions.doubleClickZoom = false;
    if (options.boxZoom === false) mapOptions.boxZoom = false;
    if (options.keyboard === false) mapOptions.keyboard = false;

    Object.assign(this.map.options, mapOptions);

    this.mapReady$.next(true);
    return this.map;
  }

  /**
   * Get the Leaflet map instance
   */
  getMap(): L.Map | null {
    return this.map;
  }

  /**
   * Set map center
   */
  setCenter(position: Position, zoom?: number): void {
    if (this.map) {
      this.map.setView([position.lat, position.lng], zoom);
    }
  }

  /**
   * Get map center
   */
  getCenter(): Position | null {
    if (!this.map) return null;
    const center = this.map.getCenter();
    return { lat: center.lat, lng: center.lng };
  }

  /**
   * Fit bounds to show all elements
   */
  fitBounds(): void {
    if (!this.map) return;

    const allPositions: Position[] = [];

    this.markers.forEach(marker => {
      if (marker.position) allPositions.push(marker.position);
    });

    this.polygons.forEach(polygon => {
      if (polygon.positions) allPositions.push(...polygon.positions);
    });

    this.polylines.forEach(polyline => {
      if (polyline.positions) allPositions.push(...polyline.positions);
    });

    this.circles.forEach(circle => {
      if (circle.position) allPositions.push(circle.position);
    });

    this.rectangles.forEach(rectangle => {
      const { minLat, maxLat, minLng, maxLng } = rectangle.bounds;
      allPositions.push(
        { lat: minLat, lng: minLng },
        { lat: maxLat, lng: maxLng }
      );
    });

    if (allPositions.length > 0) {
      const bounds = getBoundsFromPositions(allPositions);
      this.map.fitBounds([
        [bounds.minLat, bounds.minLng],
        [bounds.maxLat, bounds.maxLng]
      ]);
    }
  }

  /**
   * Add marker to map
   */
  addMarker(marker: Marker): string {
    if (!this.map) throw new Error('Map not initialized');

    const id = marker.id || generateId();
    const leafletMarker = L.marker([marker.position.lat, marker.position.lng], {
      draggable: marker.draggable || false,
      title: marker.title
    }).addTo(this.map);

    if (marker.popupContent) {
      leafletMarker.bindPopup(marker.popupContent);
    }

    if (marker.onClick) {
      leafletMarker.on('click', marker.onClick);
    }

    this.markers.set(id, { ...marker, leafletMarker });
    this.markerAdded$.next(marker);

    return id;
  }

  /**
   * Remove marker by ID
   */
  removeMarker(id: string | number): void {
    const marker = this.markers.get(String(id));
    if (marker && this.map) {
      this.map.removeLayer(marker.leafletMarker);
      this.markers.delete(String(id));
      this.markerRemoved$.next(String(id));
    }
  }

  /**
   * Get all markers
   */
  getMarkers(): Marker[] {
    return Array.from(this.markers.values()).map(m => ({
      id: m.id,
      position: m.position,
      title: m.title,
      draggable: m.draggable,
      popupContent: m.popupContent
    }));
  }

  /**
   * Add polygon to map
   */
  addPolygon(polygon: Polygon): string {
    if (!this.map) throw new Error('Map not initialized');

    const id = polygon.id || generateId();
    const leafletPolygon = L.polygon(
      polygon.positions.map(p => [p.lat, p.lng]),
      {
        color: polygon.color || '#3388ff',
        fillColor: polygon.fillColor || '#3388ff',
        fillOpacity: polygon.fillOpacity ?? 0.2,
        weight: polygon.weight || 2
      }
    ).addTo(this.map);

    if (polygon.onClick) {
      leafletPolygon.on('click', polygon.onClick);
    }

    this.polygons.set(id, { ...polygon, leafletPolygon });
    return id;
  }

  /**
   * Remove polygon by ID
   */
  removePolygon(id: string | number): void {
    const polygon = this.polygons.get(String(id));
    if (polygon && this.map) {
      this.map.removeLayer(polygon.leafletPolygon);
      this.polygons.delete(String(id));
    }
  }

  /**
   * Add polyline to map
   */
  addPolyline(polyline: Polyline): string {
    if (!this.map) throw new Error('Map not initialized');

    const id = polyline.id || generateId();
    const leafletPolyline = L.polyline(
      polyline.positions.map(p => [p.lat, p.lng]),
      {
        color: polyline.color || '#ff0000',
        weight: polyline.weight || 2,
        opacity: polyline.opacity ?? 1,
        lineCap: polyline.lineCap || 'round',
        lineJoin: polyline.lineJoin || 'round'
      }
    ).addTo(this.map);

    if (polyline.onClick) {
      leafletPolyline.on('click', polyline.onClick);
    }

    this.polylines.set(id, { ...polyline, leafletPolyline });
    return id;
  }

  /**
   * Remove polyline by ID
   */
  removePolyline(id: string | number): void {
    const polyline = this.polylines.get(String(id));
    if (polyline && this.map) {
      this.map.removeLayer(polyline.leafletPolyline);
      this.polylines.delete(String(id));
    }
  }

  /**
   * Add circle to map
   */
  addCircle(circle: Circle): string {
    if (!this.map) throw new Error('Map not initialized');

    const id = circle.id || generateId();
    const leafletCircle = L.circle([circle.position.lat, circle.position.lng], {
      radius: circle.radius,
      color: circle.color || '#3388ff',
      fillColor: circle.fillColor || '#3388ff',
      fillOpacity: circle.fillOpacity ?? 0.3,
      weight: circle.weight || 2
    }).addTo(this.map);

    if (circle.onClick) {
      leafletCircle.on('click', circle.onClick);
    }

    this.circles.set(id, { ...circle, leafletCircle });
    return id;
  }

  /**
   * Remove circle by ID
   */
  removeCircle(id: string | number): void {
    const circle = this.circles.get(String(id));
    if (circle && this.map) {
      this.map.removeLayer(circle.leafletCircle);
      this.circles.delete(String(id));
    }
  }

  /**
   * Add rectangle to map
   */
  addRectangle(rectangle: Rectangle): string {
    if (!this.map) throw new Error('Map not initialized');

    const id = rectangle.id || generateId();
    const { minLat, maxLat, minLng, maxLng } = rectangle.bounds;

    const leafletRectangle = L.rectangle(
      [
        [minLat, minLng],
        [maxLat, maxLng]
      ],
      {
        color: rectangle.color || '#3388ff',
        fillColor: rectangle.fillColor || '#3388ff',
        fillOpacity: rectangle.fillOpacity ?? 0.2,
        weight: rectangle.weight || 2
      }
    ).addTo(this.map);

    if (rectangle.onClick) {
      leafletRectangle.on('click', rectangle.onClick);
    }

    this.rectangles.set(id, { ...rectangle, leafletRectangle });
    return id;
  }

  /**
   * Remove rectangle by ID
   */
  removeRectangle(id: string | number): void {
    const rectangle = this.rectangles.get(String(id));
    if (rectangle && this.map) {
      this.map.removeLayer(rectangle.leafletRectangle);
      this.rectangles.delete(String(id));
    }
  }

  /**
   * Clear all layers
   */
  clearLayers(): void {
    this.markers.forEach(marker => {
      if (this.map) {
        this.map.removeLayer(marker.leafletMarker);
      }
    });
    this.markers.clear();

    this.polygons.forEach(polygon => {
      if (this.map) {
        this.map.removeLayer(polygon.leafletPolygon);
      }
    });
    this.polygons.clear();

    this.polylines.forEach(polyline => {
      if (this.map) {
        this.map.removeLayer(polyline.leafletPolyline);
      }
    });
    this.polylines.clear();

    this.circles.forEach(circle => {
      if (this.map) {
        this.map.removeLayer(circle.leafletCircle);
      }
    });
    this.circles.clear();

    this.rectangles.forEach(rectangle => {
      if (this.map) {
        this.map.removeLayer(rectangle.leafletRectangle);
      }
    });
    this.rectangles.clear();
  }

  /**
   * Destroy map
   */
  destroy(): void {
    this.clearLayers();
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
    this.mapReady$.next(false);
  }

  /**
   * Observable for map ready event
   */
  onMapReady(): Observable<boolean> {
    return this.mapReady$.asObservable();
  }

  /**
   * Observable for marker added event
   */
  onMarkerAdded(): Observable<Marker | null> {
    return this.markerAdded$.asObservable();
  }

  /**
   * Observable for marker removed event
   */
  onMarkerRemoved(): Observable<string | null> {
    return this.markerRemoved$.asObservable();
  }
}
