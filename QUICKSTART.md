# Quick Start Guide

Get up and running with Angular Leaflet in 30 seconds!

## Installation

```bash
npm install angular-leaflet leaflet @types/leaflet
```

## Import Module

```typescript
import { LeafletMapModule } from 'angular-leaflet';

@NgModule({
  imports: [LeafletMapModule]
})
export class AppModule {}
```

## Use Component

### Option 1: With Default Values (Simplest)

No configuration needed! The map displays **Tatuí - SP, Brazil** with sample markers and shapes:

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <lib-leaflet-map></lib-leaflet-map>
  `,
  styles: ['lib-leaflet-map { display: block; width: 100%; height: 600px; }']
})
export class AppComponent {}
```

### Option 2: With Custom Configuration

```typescript
import { Component } from '@angular/core';
import { MapOptions, Marker } from 'angular-leaflet';

@Component({
  selector: 'app-root',
  template: `
    <lib-leaflet-map
      [options]="mapOptions"
      [initialMarkers]="markers"
    ></lib-leaflet-map>
  `,
  styles: ['lib-leaflet-map { display: block; width: 100%; height: 600px; }']
})
export class AppComponent {
  mapOptions: MapOptions = {
    center: { lat: -23.5505, lng: -46.6333 },
    zoom: 12
  };

  markers: Marker[] = [
    {
      position: { lat: -23.5505, lng: -46.6333 },
      title: 'São Paulo'
    }
  ];
}
```

## Done!

You now have a working map with markers. Check out:
- [README.md](./README.md) - Complete documentation
- [USAGE_EXAMPLES.md](./USAGE_EXAMPLES.md) - More examples including PHP integration
- [API_REFERENCE.md](./API_REFERENCE.md) - Full API reference

