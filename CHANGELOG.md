````markdown
# 📜 Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/)
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-01-15

### Added

- ✨ `LeafletMapComponent` with full Leaflet support
- 📍 Marker support with:
  - Customizable titles and popup content
  - Custom icons
  - Draggable markers
  - Event callbacks
- 🔷 Polygon support with:
  - Customizable colors
  - Fill opacity
  - Border weight
  - Click handlers
- 📏 Polyline support with:
  - Line styles (lineCap, lineJoin)
  - Colors and opacity
  - Click handlers
- ⭕ Circle support with:
  - Customizable radius
  - Colors and styles
  - Click handlers
- ▭ Rectangle support with:
  - Bounds definition
  - Colors and styles
  - Click handlers
- 🎯 Complete TypeScript types:
  - `Position` - Geographic coordinates
  - `MapOptions` - Map configuration
  - `Marker`, `Polygon`, `Polyline`, `Circle`, `Rectangle` - Element interfaces
  - `Bounds` - Area limits
- ⚙️ `LeafletMapService` with:
  - Map initialization
  - Layer management
  - Observables for events
  - Control methods (zoom, center, fit bounds)
- 🛠️ Utility functions:
  - `calculateDistance()` - Haversine distance
  - `getCenterPoint()` - Center point
  - `formatPosition()` - Coordinate formatting
  - `isPositionInBounds()` - Bounds checking
  - `getBoundsFromPositions()` - Bounds calculation
  - `generateId()` - ID generation
- 📋 Angular Module `LeafletMapModule` ready for import
- 📚 Complete documentation:
  - README.md with usage guides
  - API_REFERENCE.md with complete reference
  - QUICKSTART.md with quick start
  - STRUCTURE.md explaining structure
  - CONTRIBUTING.md for contributors
- 🧪 Functional examples:
  - Basic example with markers
  - Advanced example with all elements
  - Programmatic control examples
- 🎨 Included CSS styles:
  - Custom container support
  - Improved popup styles
  - Icon drop shadows

### Component Features

#### Inputs
- `options: MapOptions` - Required map configuration
- `title?: string` - Map title
- `initialMarkers?: Marker[]` - Initial markers
- `initialPolygons?: Polygon[]` - Initial polygons
- `initialPolylines?: Polyline[]` - Initial polylines
- `initialCircles?: Circle[]` - Initial circles
- `initialRectangles?: Rectangle[]` - Initial rectangles
- `containerStyle?: any` - Custom styles
- `className?: string` - CSS class

#### Outputs
- `mapReady: EventEmitter<L.Map>` - When map is ready
- `markerClick: EventEmitter<{marker, index}>` - Marker click
- `polygonClick: EventEmitter<{polygon, index}>` - Polygon click
- `polylineClick: EventEmitter<{polyline, index}>` - Polyline click
- `circleClick: EventEmitter<{circle, index}>` - Circle click
- `rectangleClick: EventEmitter<{rectangle, index}>` - Rectangle click

#### Public Methods
- `addMarker(marker: Marker): string`
- `removeMarker(index: number): void`
- `addPolygon(polygon: Polygon): string`
- `removePolygon(index: number): void`
- `addPolyline(polyline: Polyline): string`
- `removePolyline(index: number): void`
- `addCircle(circle: Circle): string`
- `removeCircle(index: number): void`
- `addRectangle(rectangle: Rectangle): string`
- `removeRectangle(index: number): void`
- `fitBounds(): void`
- `getCenter(): Position | null`
- `setCenter(position: Position, zoom?: number): void`
- `getMap(): L.Map | null`
- `getMarkers(): Marker[]`
- `clearLayers(): void`

### Compatibility

- Angular 16+, 17+, 18+, 19+, 20+, 21+
- Leaflet 1.7.0+, 1.8.0+, 1.9.0+
- Node.js 14+
- TypeScript 4.8+

### Dependencies

#### Production
- `@angular/core` ^21.1.0
- `@angular/common` ^21.1.0
- `@angular/platform-browser` ^21.1.0
- `@angular/platform-browser-dynamic` ^21.1.0
- `@angular/compiler` ^21.1.0
- `@angular/animations` ^21.1.0
- `leaflet` ^1.9.4
- `@types/leaflet` ^1.9.21
- `rxjs` ^7.8.2
- `tslib` ^2.8.1
- `zone.js` ^0.16.0

#### Development
- `typescript` ^5.9.3

### Build

- TypeScript compilation to ES2022
- Source maps included
- CommonJS output
- Tree-shaking support

### Documentation

- Over 2000+ lines of code and documentation
- 6 documentation files
- Functional examples included
- Complete API reference

---

## Future Roadmap

### Version 1.1.0 (Planned)
- [ ] Unit tests with Jasmine/Karma
- [ ] GeoJSON support
- [ ] Marker clustering
- [ ] Expanded custom icons/markers API

### Version 1.2.0 (Planned)
- [ ] Google Maps integration
- [ ] Performance optimizations for large datasets
- [ ] More examples with real-world use cases

### Version 2.0.0 (Future)
- [ ] Possible rewrite for standalone components
- [ ] Standalone directives
- [ ] Signals API when stabilized

---

## [Unreleased]

### Planned

- GeoJSON support
- Marker clustering
- Heatmaps
- Routing integration
- Drawing tools
- Data export/import
- Custom styling
- Accessibility improvements

---

## How to Report Bugs

If you found a bug, please:

1. Check if the bug hasn't already been reported in [Issues](https://github.com/seu-usuario/angular-leaflet/issues)
2. If not, create a new issue with:
   - Clear problem description
   - Steps to reproduce
   - Expected vs actual behavior
   - Angular, Leaflet, Node.js version
   - Your environment (OS, browser)

## How to Contribute

See [CONTRIBUTING.md](./CONTRIBUTING.md) for full details.

## License

This project is licensed under the MIT License - see [LICENSE.md](./LICENSE.md) for details.

---

## References

- [Leaflet Documentation](https://leafletjs.com/)
- [Angular Documentation](https://angular.io/docs)
- [React Native Leaflet Inspiration](https://github.com/ginocampra/react-native-leaflet)

---

**Last updated: January 15, 2026**

````
