import { Component } from '@angular/core';

@Component({
  selector: 'app-color-change',
  templateUrl: './color-change.page.html',
  styleUrls: ['./color-change.page.scss'],
})
export class ColorChangePage {

  red   = 0;
  green = 0;
  blue  = 255;

  btn1Color = '#3880ff';   // cor inicial do Botão 1
  bgColor   = 'var(--ion-background-color)'; // cor inicial do fundo

  get selectedColor(): string {
    return `rgb(${this.red}, ${this.green}, ${this.blue})`;
  }

  /** Botão 1 — aplica a cor selecionada no próprio botão */
  applyToButton() {
    this.btn1Color = this.selectedColor;
  }

  /** Botão 2 — aplica a cor selecionada no fundo da tela */
  applyToBackground() {
    this.bgColor = this.selectedColor;
  }
}
