import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeafletMapComponent } from './leaflet-map.component';
import { LeafletMapService } from './leaflet-map.service';

@NgModule({
  imports: [CommonModule, LeafletMapComponent],
  exports: [LeafletMapComponent]
})
export class LeafletMapModule {
  static forRoot(): ModuleWithProviders<LeafletMapModule> {
    return {
      ngModule: LeafletMapModule,
      providers: [LeafletMapService]
    };
  }
}
