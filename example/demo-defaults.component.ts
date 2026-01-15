import { Component } from '@angular/core';
import { LeafletMapComponent } from '../src/lib/leaflet-map.component';

/**
 * Demo component to test default values
 */
@Component({
  selector: 'app-demo-defaults',
  standalone: true,
  imports: [LeafletMapComponent],
  template: `
    <div class="demo-container">
      <h1>Angular Leaflet - Demo com Valores Padrão</h1>
      
      <div class="info-box">
        <h2>📍 Teste 1: Componente Sem Configuração</h2>
        <p>O mapa abaixo não recebe nenhuma prop - usa valores padrão de <strong>Tatuí - SP</strong></p>
      </div>

      <lib-leaflet-map class="map-demo"></lib-leaflet-map>

      <div class="info-box success">
        <h3>✅ Teste bem-sucedido se você ver:</h3>
        <ul>
          <li>Mapa centrado em Tatuí - SP</li>
          <li>1 marcador com título "Tatuí - SP"</li>
          <li>1 polígono (área azul)</li>
          <li>1 polilinha (linha vermelha)</li>
          <li>1 círculo</li>
          <li>1 retângulo</li>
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
      margin-bottom: 30px;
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
      margin: 10px 0;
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
export class DemoDefaultsComponent {
  constructor() {
    console.log('✅ DemoDefaultsComponent carregado');
    console.log('📍 O mapa usará valores padrão: Tatuí - SP');
  }
}
