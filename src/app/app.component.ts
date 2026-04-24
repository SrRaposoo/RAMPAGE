import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainMenuComponent } from "./main-menu/main-menu.component";
import { CampoComponent } from "./campo/campo.component";
import { GameMapComponent } from "./components/game-map/game-map.component";
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MainMenuComponent, CampoComponent, GameMapComponent, NgIf],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  public title = 'rampage';

  public etapa: string = 'campo'

  public mudarEtapa(nomeDaEtapa: string) {
    this.etapa = nomeDaEtapa
  }

}
