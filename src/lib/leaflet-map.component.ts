import {
  Component,
  OnInit,
  OnDestroy,
  Input,
  Output,
  EventEmitter,
  ElementRef,
  AfterViewInit,
  ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeafletMapService } from './leaflet-map.service';
import {
  MapOptions,
  Marker,
  Polygon,
  Polyline,
  Circle,
  Rectangle,
  Position
} from './types';
import {
  DEFAULT_MAP_OPTIONS,
  DEFAULT_MARKERS,
  DEFAULT_POLYGONS,
  DEFAULT_POLYLINES,
  DEFAULT_CIRCLES,
  DEFAULT_RECTANGLES,
  DEFAULT_TITLE
} from './defaults';

@Component({
  selector: 'lib-leaflet-map',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="leaflet-map-container" [ngStyle]="containerStyle">
      <div
        [id]="'map-' + randomId"
        class="leaflet-map"
        [style.width]="options?.width || '100%'"
        [style.height]="options?.height || '600px'"
      ></div>
    </div>
  `,
  styles: [
    `
      .leaflet-map-container {
        width: 100%;
        height: 100%;
        position: relative;
      }

      .leaflet-map {
        width: 100%;
        height: 100%;
      }

      :host ::ng-deep .leaflet-container {
        background-color: #e0e0e0;
        outline: 0;
      }

      :host ::ng-deep .leaflet-popup-content-wrapper {
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      }

      :host ::ng-deep .leaflet-popup-tip {
        background-color: white;
      }

      :host ::ng-deep .leaflet-marker-icon {
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LeafletMapComponent implements OnInit, AfterViewInit, OnDestroy {
  private mapContainer?: HTMLElement;

  @Input() options?: MapOptions;
  @Input() title?: string;
  @Input() initialMarkers?: Marker[];
  @Input() initialPolygons?: Polygon[];
  @Input() initialPolylines?: Polyline[];
  @Input() initialCircles?: Circle[];
  @Input() initialRectangles?: Rectangle[];
  @Input() containerStyle: any = {};
  @Input() className?: string;

  @Output() mapReady = new EventEmitter<any>();
  @Output() markerClick = new EventEmitter<{ marker: Marker; index: number }>();
  @Output() polygonClick = new EventEmitter<{ polygon: Polygon; index: number }>();
  @Output() polylineClick = new EventEmitter<{ polyline: Polyline; index: number }>();
  @Output() circleClick = new EventEmitter<{ circle: Circle; index: number }>();
  @Output() rectangleClick = new EventEmitter<{ rectangle: Rectangle; index: number }>();

  private mapInitialized = false;
  private mapService: LeafletMapService;
  randomId: string;

  constructor() {
    // Create service instance directly to avoid DI issues in bundled environments
    this.mapService = new LeafletMapService();
    this.randomId = Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  getRandomId(): string {
    return this.randomId;
  }

  ngOnInit(): void {
    // Aplicar valores padrão se não forem fornecidos
    this.options = this.options || DEFAULT_MAP_OPTIONS;
    this.title = this.title || DEFAULT_TITLE;
    this.initialMarkers = this.initialMarkers || DEFAULT_MARKERS;
    this.initialPolygons = this.initialPolygons || DEFAULT_POLYGONS;
    this.initialPolylines = this.initialPolylines || DEFAULT_POLYLINES;
    this.initialCircles = this.initialCircles || DEFAULT_CIRCLES;
    this.initialRectangles = this.initialRectangles || DEFAULT_RECTANGLES;
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      const containerId = `map-${this.randomId}`;
      const container = document.getElementById(containerId) as HTMLElement;
      if (container) {
        this.mapContainer = container;
        this.initializeMap();
      }
    }, 50);
  }

  ngOnDestroy(): void {
    this.mapService.destroy();
  }

  /**
   * Initialize the map
   */
  private initializeMap(): void {
    if (!this.mapContainer) {
      console.error('Map container not found');
      return;
    }
    
    // Garantir que options não é undefined (foi definido no ngOnInit)
    if (!this.options) {
      console.error('Map options not initialized');
      return;
    }
    
    const containerId = this.mapContainer.id || this.getContainerId();
    if (!this.mapContainer.id) {
      this.mapContainer.id = containerId;
    }
    
    const map = this.mapService.initMap(containerId, this.options);

    this.mapInitialized = true;
    this.mapReady.emit(map);

    // Add initial markers
    if (this.initialMarkers) {
      this.initialMarkers.forEach((marker, index) => {
        const wrappedMarker = {
          ...marker,
          onClick: () => {
            this.markerClick.emit({ marker, index });
            marker.onClick?.();
          }
        };
        this.mapService.addMarker(wrappedMarker);
      });
    }

    // Add initial polygons
    if (this.initialPolygons) {
      this.initialPolygons.forEach((polygon, index) => {
        const wrappedPolygon = {
          ...polygon,
          onClick: () => {
            this.polygonClick.emit({ polygon, index });
            polygon.onClick?.();
          }
        };
        this.mapService.addPolygon(wrappedPolygon);
      });
    }

    // Add initial polylines
    if (this.initialPolylines) {
      this.initialPolylines.forEach((polyline, index) => {
        const wrappedPolyline = {
          ...polyline,
          onClick: () => {
            this.polylineClick.emit({ polyline, index });
            polyline.onClick?.();
          }
        };
        this.mapService.addPolyline(wrappedPolyline);
      });
    }

    // Add initial circles
    if (this.initialCircles) {
      this.initialCircles.forEach((circle, index) => {
        const wrappedCircle = {
          ...circle,
          onClick: () => {
            this.circleClick.emit({ circle, index });
            circle.onClick?.();
          }
        };
        this.mapService.addCircle(wrappedCircle);
      });
    }

    // Add initial rectangles
    if (this.initialRectangles) {
      this.initialRectangles.forEach((rectangle, index) => {
        const wrappedRectangle = {
          ...rectangle,
          onClick: () => {
            this.rectangleClick.emit({ rectangle, index });
            rectangle.onClick?.();
          }
        };
        this.mapService.addRectangle(wrappedRectangle);
      });
    }
  }

  /**
   * Generate unique container ID
   */
  private getContainerId(): string {
    return `leaflet-map-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Add marker programmatically
   */
  addMarker(marker: Marker): string {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    const wrappedMarker = {
      ...marker,
      onClick: () => {
        marker.onClick?.();
      }
    };
    return this.mapService.addMarker(wrappedMarker);
  }

  /**
   * Remove marker by index
   */
  removeMarker(index: number): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.removeMarker(index);
  }

  /**
   * Add polygon programmatically
   */
  addPolygon(polygon: Polygon): string {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    return this.mapService.addPolygon(polygon);
  }

  /**
   * Remove polygon by index
   */
  removePolygon(index: number): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.removePolygon(index);
  }

  /**
   * Add polyline programmatically
   */
  addPolyline(polyline: Polyline): string {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    return this.mapService.addPolyline(polyline);
  }

  /**
   * Remove polyline by index
   */
  removePolyline(index: number): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.removePolyline(index);
  }

  /**
   * Add circle programmatically
   */
  addCircle(circle: Circle): string {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    return this.mapService.addCircle(circle);
  }

  /**
   * Remove circle by index
   */
  removeCircle(index: number): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.removeCircle(index);
  }

  /**
   * Add rectangle programmatically
   */
  addRectangle(rectangle: Rectangle): string {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    return this.mapService.addRectangle(rectangle);
  }

  /**
   * Remove rectangle by index
   */
  removeRectangle(index: number): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.removeRectangle(index);
  }

  /**
   * Fit bounds to show all elements
   */
  fitBounds(): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.fitBounds();
  }

  /**
   * Get map center
   */
  getCenter(): Position | null {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    return this.mapService.getCenter();
  }

  /**
   * Set new center
   */
  setCenter(position: Position, zoom?: number): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.setCenter(position, zoom);
  }

  /**
   * Get Leaflet instance
   */
  getMap(): any {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    return this.mapService.getMap();
  }

  /**
   * Get all markers
   */
  getMarkers(): Marker[] {
    return this.mapService.getMarkers();
  }

  /**
   * Clear all layers
   */
  clearLayers(): void {
    if (!this.mapInitialized) {
      throw new Error('Map not initialized yet');
    }
    this.mapService.clearLayers();
  }
}
