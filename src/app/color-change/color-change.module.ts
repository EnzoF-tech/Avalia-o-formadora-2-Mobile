import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ColorChangePage } from './color-change.page';
import { ColorChangePageRoutingModule } from './color-change-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ColorChangePageRoutingModule
  ],
  declarations: [ColorChangePage]
})
export class ColorChangePageModule {}
