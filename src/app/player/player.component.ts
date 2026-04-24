import { NgIf } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-player',
  standalone: true,
  imports: [NgIf],
  templateUrl: './player.component.html',
  styleUrl: './player.component.scss'
})
export class PlayerComponent {
  constructor(){
document.addEventListener('keydown',(tecla)=>{
    if(!tecla){
      

    }
if(tecla.key==='w' || tecla.key==='ArrowUp'){this.player=  'cima'}
if(tecla.key==='s' || tecla.key==='ArrowDown'){this.player=  'baixo'}
if(tecla.key==='a' || tecla.key==='ArrowLeft'){this.player=  'esquerda'}
if(tecla.key==='d' || tecla.key==='ArrowRight'){this.player=  'direita'}
  })
  }
  player : string = 'frente'
  
}
