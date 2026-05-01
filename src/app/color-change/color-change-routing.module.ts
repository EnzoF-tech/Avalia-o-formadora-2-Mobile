import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ColorChangePage } from './color-change.page';

const routes: Routes = [
  {
    path: '',
    component: ColorChangePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ColorChangePageRoutingModule {}
