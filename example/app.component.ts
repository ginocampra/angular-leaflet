import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemoDefaultsComponent } from './demo-defaults.component';
import { DemoCustomComponent } from './demo-custom.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DemoDefaultsComponent, DemoCustomComponent],
  template: `
    <div class="app-container">
      <nav class="tabs">
        <button 
          [class.active]="currentTab === 'defaults'" 
          (click)="currentTab = 'defaults'"
        >
          🎯 Valores Padrão
        </button>
        <button 
          [class.active]="currentTab === 'custom'" 
          (click)="currentTab = 'custom'"
        >
          ⚙️ Customizado
        </button>
      </nav>

      <app-demo-defaults *ngIf="currentTab === 'defaults'"></app-demo-defaults>
      <app-demo-custom *ngIf="currentTab === 'custom'"></app-demo-custom>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: #f5f5f5;
    }

    .tabs {
      background: white;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      display: flex;
      gap: 10px;
      justify-content: center;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .tabs button {
      padding: 12px 30px;
      background: #ecf0f1;
      color: #34495e;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 500;
      transition: all 0.2s;
    }

    .tabs button:hover {
      background: #d5dbdb;
    }

    .tabs button.active {
      background: #3498db;
      color: white;
    }
  `]
})
export class AppComponent {
  currentTab: 'defaults' | 'custom' = 'defaults';
}
