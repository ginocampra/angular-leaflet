# Angular Leaflet

A powerful Angular component to integrate Leaflet maps with complete support for markers, polygons, polylines, circles, and rectangles.

![Angular Leaflet Example](./images/itworks.png)

Developed following the same philosophy of the [react-native-leaflet](https://github.com/ginocampra/react-native-leaflet) project, adapting its concepts for the Angular ecosystem.

## ✨ Features

- 🗺️ Complete Leaflet integration
- 📍 Support for Markers
- 🔷 Support for Polygons
- 📏 Support for Polylines
- ⭕ Support for Circles
- ▭ Support for Rectangles
- 🎯 Complete TypeScript with well-defined types
- ⚙️ Highly configurable and extensible
- 🔧 Map control methods via refs
- 📦 Ready for npm publication

## 📦 Installation

```bash
npm install angular-leaflet leaflet @types/leaflet
```

or with yarn:

```bash
yarn add angular-leaflet leaflet @types/leaflet
```

## 🚀 Basic Usage

### Default Values

The component includes default values centered on **Tatuí - SP, Brazil**. If you don't pass any props, the map will display with these defaults:

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <!-- Map with default values (no props needed) -->
    <lib-leaflet-map></lib-leaflet-map>
  `,
  styles: [
    `
      lib-leaflet-map {
        display: block;
        width: 100%;
        height: 600px;
      }
    `
  ]
})
export class AppComponent {}
```

**Default configuration includes:**
- **Center**: Tatuí - SP (-23.347509137997484, -47.84753617004771)
- **Zoom**: 18 (min: 13, max: 18)
- **Title**: "Initial Map"
- **1 Marker** at Tatuí - SP
- **1 Polygon** with 4 points
- **1 Polyline** with 4 points
- **1 Circle** with 80.68m radius
- **1 Rectangle** 

You can also import and customize the defaults:

```typescript
import { 
  DEFAULT_MAP_OPTIONS,
  DEFAULT_MARKERS,
  DEFAULT_POLYGONS 
} from 'angular-leaflet';

@Component({
  selector: 'app-root',
  template: `
    <lib-leaflet-map
      [options]="customOptions"
      [initialMarkers]="DEFAULT_MARKERS"
    ></lib-leaflet-map>
  `
})
export class AppComponent {
  customOptions = {
    ...DEFAULT_MAP_OPTIONS,
    zoom: 15 // Override only zoom
  };
  
  DEFAULT_MARKERS = DEFAULT_MARKERS;
}
```

### 1. Import the module

```typescript
import { LeafletMapModule } from 'angular-leaflet';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, LeafletMapModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

### 2. Use the component

```typescript
import { Component } from '@angular/core';
import { MapOptions, Marker } from 'angular-leaflet';

@Component({
  selector: 'app-root',
  template: `
    <lib-leaflet-map
      [options]="mapOptions"
      [initialMarkers]="markers"
      (mapReady)="onMapReady($event)"
      (markerClick)="onMarkerClick($event)"
    ></lib-leaflet-map>
  `,
  styles: [
    `
      lib-leaflet-map {
        display: block;
        width: 100%;
        height: 600px;
      }
    `
  ]
})
export class AppComponent {
  mapOptions: MapOptions = {
    center: { lat: -23.5505, lng: -46.6333 },
    zoom: 12,
    height: '600px',
    width: '100%'
  };

  markers: Marker[] = [
    {
      position: { lat: -23.5505, lng: -46.6333 },
      title: 'São Paulo',
      popupContent: 'Largest city in Brazil'
    }
  ];

  onMapReady(map: any): void {
    console.log('Map initialized:', map);
  }

  onMarkerClick(event: any): void {
    console.log('Marker clicked:', event);
  }
}
```

## 📚 Advanced Examples

### With Polygons, Polylines and Circles

```typescript
import { Component } from '@angular/core';
import {
  MapOptions,
  Marker,
  Polygon,
  Polyline,
  Circle
} from 'angular-leaflet';

@Component({
  selector: 'app-advanced',
  template: `
    <lib-leaflet-map
      [options]="mapOptions"
      [initialMarkers]="markers"
      [initialPolygons]="polygons"
      [initialPolylines]="polylines"
      [initialCircles]="circles"
      (mapReady)="onMapReady($event)"
      (markerClick)="onMarkerClick($event)"
      (polygonClick)="onPolygonClick($event)"
    ></lib-leaflet-map>
  `
})
export class AdvancedComponent {
  mapOptions: MapOptions = {
    center: { lat: -23.5505, lng: -46.6333 },
    zoom: 12,
    zoomControl: true,
    minZoom: 10,
    maxZoom: 18,
    height: '600px',
    draggable: true,
    googleview: false
  };

  markers: Marker[] = [
    {
      position: { lat: -23.5505, lng: -46.6333 },
      title: 'São Paulo',
      draggable: false
    }
  ];

  polygons: Polygon[] = [
    {
      positions: [
        { lat: -23.54, lng: -46.64 },
        { lat: -23.54, lng: -46.62 },
        { lat: -23.56, lng: -46.62 },
        { lat: -23.56, lng: -46.64 }
      ],
      color: '#3388ff',
      fillColor: '#3388ff',
      fillOpacity: 0.2
    }
  ];

  polylines: Polyline[] = [
    {
      positions: [
        { lat: -23.5505, lng: -46.6333 },
        { lat: -23.5505, lng: -46.6 },
        { lat: -23.6, lng: -46.6 }
      ],
      color: '#ff0000',
      weight: 3
    }
  ];

  circles: Circle[] = [
    {
      position: { lat: -23.6, lng: -46.65 },
      radius: 1000,
      color: '#00ff00',
      fillOpacity: 0.3
    }
  ];

  onMapReady(map: any): void {
    console.log('Map ready');
  }

  onMarkerClick(event: any): void {
    console.log('Marker clicked:', event);
  }

  onPolygonClick(event: any): void {
    console.log('Polygon clicked:', event);
  }
}
```

### With Programmatic Control

```typescript
import { Component, ViewChild } from '@angular/core';
import { LeafletMapComponent, MapOptions } from 'angular-leaflet';

@Component({
  selector: 'app-controls',
  template: `
    <div>
      <button (click)="fitBounds()">Fit Bounds</button>
      <button (click)="goToSaoPaulo()">Go to São Paulo</button>
      <button (click)="addMarker()">Add Marker</button>

      <lib-leaflet-map
        #mapComponent
        [options]="mapOptions"
      ></lib-leaflet-map>
    </div>
  `,
  styles: [
    `
      lib-leaflet-map {
        display: block;
        width: 100%;
        height: 600px;
      }

      button {
        margin: 10px 5px;
        padding: 10px 20px;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }

      button:hover {
        background-color: #0056b3;
      }
    `
  ]
})
export class ControlsComponent {
  @ViewChild('mapComponent') mapComponent!: LeafletMapComponent;

  mapOptions: MapOptions = {
    center: { lat: -23.5505, lng: -46.6333 },
    zoom: 12
  };

  fitBounds(): void {
    this.mapComponent.fitBounds();
  }

  goToSaoPaulo(): void {
    this.mapComponent.setCenter({ lat: -23.5505, lng: -46.6333 }, 15);
  }

  addMarker(): void {
    this.mapComponent.addMarker({
      position: { lat: -23.5505, lng: -46.6333 },
      title: 'New Marker',
      popupContent: 'Added programmatically'
    });
  }
}
```

## 🎛️ Component Props

### LeafletMapComponent

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| options | MapOptions | Yes | Map configuration options |
| title | string | No | Map title |
| initialMarkers | Marker[] | No | Array of initial markers |
| initialPolygons | Polygon[] | No | Array of initial polygons |
| initialPolylines | Polyline[] | No | Array of initial polylines |
| initialCircles | Circle[] | No | Array of initial circles |
| initialRectangles | Rectangle[] | No | Array of initial rectangles |
| onMapReady | (map: L.Map) => void | No | Callback when map is ready |
| onMarkerClick | (marker: Marker, index: number) => void | No | Callback when marker is clicked |
| onPolygonClick | (polygon: Polygon, index: number) => void | No | Callback when polygon is clicked |
| onPolylineClick | (polyline: Polyline, index: number) => void | No | Callback when polyline is clicked |
| onCircleClick | (circle: Circle, index: number) => void | No | Callback when circle is clicked |
| onRectangleClick | (rectangle: Rectangle, index: number) => void | No | Callback when rectangle is clicked |
| className | string | No | Custom CSS class |
| containerStyle | React.CSSProperties | No | Custom container styles |

### MapOptions

```typescript
interface MapOptions {
  center: Position;              // Initial map position
  zoom: number;                  // Initial zoom level
  zoomControl?: boolean;         // Show zoom controls (default: true)
  minZoom?: number;              // Minimum zoom
  maxZoom?: number;              // Maximum zoom
  width?: string;                // Map width (default: "100%")
  height?: string;               // Map height (default: "600px")
  draggable?: boolean;           // Allow dragging map (default: true)
  touchZoom?: boolean;           // Touch zoom (default: true)
  scrollWheelZoom?: boolean;     // Zoom with mouse wheel (default: true)
  doubleClickZoom?: boolean;     // Zoom with double click (default: true)
  boxZoom?: boolean;             // Box zoom (default: true)
  keyboard?: boolean;            // Keyboard controls (default: true)
  googleview?: boolean;          // Add Google Street View (default: false)
}
```

### Marker

```typescript
interface Marker {
  id?: string;
  position: Position;
  title?: string;
  draggable?: boolean;
  icon?: string;
  popupContent?: string;
  onClick?: () => void;
}
```

### Polygon

```typescript
interface Polygon {
  id?: string;
  positions: Position[];
  color?: string;
  fillColor?: string;
  fillOpacity?: number;
  weight?: number;
  onClick?: () => void;
}
```

### Polyline

```typescript
interface Polyline {
  id?: string;
  positions: Position[];
  color?: string;
  weight?: number;
  opacity?: number;
  lineCap?: 'butt' | 'round' | 'square';
  lineJoin?: 'bevel' | 'round' | 'miter';
  onClick?: () => void;
}
```

### Circle

```typescript
interface Circle {
  id?: string;
  position: Position;
  radius: number;
  color?: string;
  fillColor?: string;
  fillOpacity?: number;
  weight?: number;
  onClick?: () => void;
}
```

### Rectangle

```typescript
interface Rectangle {
  id?: string;
  bounds: Bounds;
  color?: string;
  fillColor?: string;
  fillOpacity?: number;
  weight?: number;
  onClick?: () => void;
}
```

## 📖 Ref Methods

You can access the following methods through the component ref:

```typescript
// Add marker programmatically
mapComponent.addMarker(marker);

// Remove marker by index
mapComponent.removeMarker(0);

// Add polygon
mapComponent.addPolygon(polygon);

// Remove polygon
mapComponent.removePolygon(0);

// Add polyline
mapComponent.addPolyline(polyline);

// Remove polyline
mapComponent.removePolyline(0);

// Add circle
mapComponent.addCircle(circle);

// Remove circle
mapComponent.removeCircle(0);

// Add rectangle
mapComponent.addRectangle(rectangle);

// Remove rectangle
mapComponent.removeRectangle(0);

// Fit zoom to show all elements
mapComponent.fitBounds();

// Get map center
const center = mapComponent.getCenter();

// Set new center
mapComponent.setCenter({ lat: -23.5505, lng: -46.6333 }, 15);

// Get Leaflet instance
const map = mapComponent.getMap();

// Get all markers
const markers = mapComponent.getMarkers();

// Clear all layers
mapComponent.clearLayers();
```

## 🛠️ Utility Functions

```typescript
import {
  calculateDistance,
  getCenterPoint,
  formatPosition,
  isPositionInBounds,
  getBoundsFromPositions
} from 'angular-leaflet';

// Calculate distance between two points (in meters)
const distance = calculateDistance(pos1, pos2);

// Get center point of multiple positions
const center = getCenterPoint(positions);

// Format position for display
const formatted = formatPosition(position, 6);

// Check if position is within bounds
const inBounds = isPositionInBounds(position, bounds);

// Get bounds of an array of positions
const bounds = getBoundsFromPositions(positions);
```

## � Integration with PHP/Backend

If you're receiving data from a PHP backend or API, here's how to convert and use it:

### PHP Data Format (Backend)

```php
<?php
$options = [
    'center' => [
        'lat' => -23.347509137997484,
        'lng' => -47.84753617004771
    ],
    'googleview' => true,
    'zoom' => 18,
    'zoomControl' => true,
    'minZoom' => 13,
    'maxZoom' => 18,
    'width' => '100%',
    'height' => '600px'
];

$initialMarkers = [
    [
        'position' => [
            'lat' => -23.347509137997484,
            'lng' => -47.84753617004771
        ],
        'draggable' => false,
        'title' => 'Tatuí - SP'
    ]
];

$initialPolygons = [
    [
        [-23.34606370264136, -47.84818410873414],
        [-23.34575341324051, -47.84759938716888],
        [-23.34615728184211, -47.84729361534119],
        [-23.34651189716213, -47.84792125225068]
    ]
];

$initialPolylines = [
    [
        [-23.348914298657980, -47.850147485733040],
        [-23.347850469110245, -47.848109006881714],
        [-23.349209805352476, -47.847293615341194],
        [-23.347781516900888, -47.844675779342660]
    ]
];

$initialRectangles = [
    [
        [-23.347683013682527, -47.85067319869996],
        [-23.346727528670904, -47.84879565238953]
    ]
];

$initialCircles = [
    [
        'position' => [
            'lat' => -23.346569922234977,
            'lng' => -47.84376382827759
        ],
        'radius' => 80.68230575309364
    ]
];

$title = 'Initial Map';

// Return as JSON
echo json_encode([
    'options' => $options,
    'markers' => $initialMarkers,
    'polygons' => $initialPolygons,
    'polylines' => $initialPolylines,
    'circles' => $initialCircles,
    'rectangles' => $initialRectangles,
    'title' => $title
]);
?>
```

### Angular Component (Frontend)

```typescript
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { 
  MapOptions, 
  Marker, 
  Polygon, 
  Polyline, 
  Circle, 
  Rectangle 
} from 'angular-leaflet';

@Component({
  selector: 'app-map-from-api',
  template: `
    <lib-leaflet-map
      *ngIf="mapData"
      [options]="mapData.options"
      [title]="mapData.title"
      [initialMarkers]="mapData.markers"
      [initialPolygons]="mapData.polygons"
      [initialPolylines]="mapData.polylines"
      [initialCircles]="mapData.circles"
      [initialRectangles]="mapData.rectangles"
    ></lib-leaflet-map>
  `
})
export class MapFromApiComponent implements OnInit {
  mapData: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get('/api/map-data').subscribe((data: any) => {
      this.mapData = this.transformData(data);
    });
  }

  // Transform PHP format to Angular format
  transformData(data: any) {
    return {
      options: data.options,
      title: data.title,
      markers: data.markers,
      polygons: data.polygons?.map((polygon: number[][]) => ({
        positions: polygon.map(([lat, lng]) => ({ lat, lng }))
      })) || [],
      polylines: data.polylines?.map((polyline: number[][]) => ({
        positions: polyline.map(([lat, lng]) => ({ lat, lng }))
      })) || [],
      circles: data.circles || [],
      rectangles: data.rectangles?.map((rectangle: number[][]) => ({
        bounds: {
          minLat: rectangle[0][0],
          minLng: rectangle[0][1],
          maxLat: rectangle[1][0],
          maxLng: rectangle[1][1]
        }
      })) || []
    };
  }
}
```

## �📁 Project Structure

```
angular-leaflet/
├── src/
│   ├── lib/
│   │   ├── leaflet-map.component.ts     # Main component
│   │   ├── leaflet-map.service.ts       # Map control service
│   │   ├── leaflet-map.module.ts        # Angular module
│   │   ├── types.ts                     # Type definitions
│   │   ├── utils.ts                     # Utility functions
│   │   └── index.ts                     # Main exports
│   └── example/
│       ├── basic-example.component.ts   # Basic example
│       └── advanced-example.component.ts # Advanced example
├── dist/                                # Compiled build
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE.md
```

## 🔧 Available Scripts

```bash
# Build the project
npm run build

# Development with watch
npm run build:watch

# Run tests
npm run test

# Lint code
npm run lint

# Prepare for publication
npm run prepublishOnly
```

## 🤝 Compatibility

- Angular 16+
- Leaflet 1.7.0+
- Node.js 14+

## 📄 License

MIT License © 2026 - See [LICENSE.md](./LICENSE.md) for details.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the project
2. Create a branch for your feature (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📮 Support

To report issues or suggest improvements, [open an issue](https://github.com/your-username/angular-leaflet/issues).

## 🎯 Inspiration

This project was developed following the same philosophy and approach of the
excellent [react-native-leaflet](https://github.com/ginocampra/react-native-leaflet) project, adapting its concepts for the Angular ecosystem.
