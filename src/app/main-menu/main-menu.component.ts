import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppComponent } from '../app.component';


@Component({
  selector: 'app-main-menu',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.scss'
})
export class MainMenuComponent {

  constructor(public app : AppComponent){
    
  }
  nome = 'Ryan'
  public estaCarregando : boolean = false
  public mostrarSeletorDeDificuldade: boolean = false

  public mudarMostrarSeletorDeDificuldade(){
    this.mostrarSeletorDeDificuldade = !this.mostrarSeletorDeDificuldade
  }

  
}
