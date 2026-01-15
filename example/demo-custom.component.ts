import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeafletMapComponent } from '../src/lib/leaflet-map.component';
import { MapOptions, Marker, DEFAULT_MAP_OPTIONS, DEFAULT_MARKERS } from '../src/lib/index';

/**
 * Demo component with custom configuration
 */
@Component({
  selector: 'app-demo-custom',
  standalone: true,
  imports: [CommonModule, LeafletMapComponent],
  template: `
    <div class="demo-container">
      <h1>Angular Leaflet - Demo com Configuração Customizada</h1>
      
      <div class="controls">
        <button (click)="addRandomMarker()">➕ Adicionar Marcador</button>
        <button (click)="fitBounds()">🔍 Ajustar Zoom</button>
        <button (click)="goToTatui()">📍 Ir para Tatuí</button>
        <button (click)="useDefaults()">🔄 Usar Padrões</button>
      </div>

      <div class="info-box">
        <h2>📊 Status Atual</h2>
        <p><strong>Centro:</strong> {{ currentCenter }}</p>
        <p><strong>Zoom:</strong> {{ currentZoom }}</p>
        <p><strong>Marcadores:</strong> {{ markers.length }}</p>
      </div>

      <lib-leaflet-map
        #mapComponent
        [options]="mapOptions"
        [initialMarkers]="markers"
        (mapReady)="onMapReady($event)"
        (markerClick)="onMarkerClick($event)"
        class="map-demo"
      ></lib-leaflet-map>

      <div class="info-box success">
        <h3>✅ Funcionalidades Testadas:</h3>
        <ul>
          <li>Configuração customizada do mapa</li>
          <li>Adição dinâmica de marcadores</li>
          <li>Controle programático (zoom, centro)</li>
          <li>Uso de valores padrão como base</li>
          <li>Eventos de clique</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .demo-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 20px;
    }

    .controls {
      display: flex;
      gap: 10px;
      margin: 20px 0;
      flex-wrap: wrap;
    }

    button {
      padding: 12px 20px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: background 0.2s;
    }

    button:hover {
      background: #2980b9;
    }

    button:active {
      transform: scale(0.98);
    }

    .info-box {
      background: #f8f9fa;
      border-left: 4px solid #3498db;
      padding: 20px;
      margin: 20px 0;
      border-radius: 4px;
    }

    .info-box.success {
      border-left-color: #27ae60;
      background: #e8f5e9;
    }

    .info-box h2, .info-box h3 {
      margin-top: 0;
      color: #2c3e50;
    }

    .info-box p {
      margin: 8px 0;
      color: #555;
    }

    .info-box ul {
      margin: 10px 0;
      padding-left: 25px;
    }

    .info-box li {
      margin: 8px 0;
      color: #555;
    }

    .map-demo {
      display: block;
      width: 100%;
      height: 600px;
      margin: 20px 0;
      border: 2px solid #ddd;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  `]
})
export class DemoCustomComponent {
  @ViewChild('mapComponent') mapComponent!: LeafletMapComponent;

  mapOptions: MapOptions;
  markers: Marker[];
  currentCenter = 'Carregando...';
  currentZoom = 18;

  constructor() {
    // Iniciar com valores padrão e customizar
    this.mapOptions = {
      ...DEFAULT_MAP_OPTIONS,
      zoom: 15 // Override apenas o zoom
    };

    this.markers = [...DEFAULT_MARKERS];
  }

  onMapReady(map: any): void {
    console.log('✅ Mapa inicializado:', map);
    this.updateStatus();
  }

  onMarkerClick(event: any): void {
    console.log('🖱️ Marcador clicado:', event);
    alert(`Marcador clicado: ${event.marker.title || 'Sem título'}`);
  }

  addRandomMarker(): void {
    const baseLatMap = this.mapOptions.center.lat;
    const baseLngMap = this.mapOptions.center.lng;
    const randomLat = baseLatMap + (Math.random() - 0.5) * 0.01;
    const randomLng = baseLngMap + (Math.random() - 0.5) * 0.01;

    const newMarker: Marker = {
      position: { lat: randomLat, lng: randomLng },
      title: `Marcador ${this.markers.length + 1}`,
      draggable: true,
      popupContent: `Lat: ${randomLat.toFixed(6)}, Lng: ${randomLng.toFixed(6)}`
    };

    this.mapComponent.addMarker(newMarker);
    this.markers.push(newMarker);
    console.log('➕ Marcador adicionado:', newMarker);
  }

  fitBounds(): void {
    this.mapComponent.fitBounds();
    console.log('🔍 Zoom ajustado para mostrar todos os elementos');
  }

  goToTatui(): void {
    const tatuiPosition = DEFAULT_MAP_OPTIONS.center;
    this.mapComponent.setCenter(tatuiPosition, 18);
    this.currentCenter = `Tatuí - SP (${tatuiPosition.lat.toFixed(4)}, ${tatuiPosition.lng.toFixed(4)})`;
    this.currentZoom = 18;
    console.log('📍 Navegado para Tatuí - SP');
  }

  useDefaults(): void {
    // Resetar para valores padrão
    this.mapOptions = { ...DEFAULT_MAP_OPTIONS };
    this.markers = [...DEFAULT_MARKERS];
    this.currentZoom = DEFAULT_MAP_OPTIONS.zoom;
    window.location.reload(); // Recarregar para aplicar defaults
  }

  private updateStatus(): void {
    const center = this.mapComponent.getCenter();
    if (center) {
      this.currentCenter = `${center.lat.toFixed(6)}, ${center.lng.toFixed(6)}`;
    }
  }
}
