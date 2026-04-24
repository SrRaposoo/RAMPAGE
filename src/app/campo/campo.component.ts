import { Component, Input, HostListener, OnInit, OnDestroy } from '@angular/core';
import { AppComponent } from '../app.component';
import { InterfaceComponent } from '../components/game-map/interface/interface.component';
import { PlayerComponent } from '../player/player.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-campo',
  standalone: true,
  imports: [InterfaceComponent, PlayerComponent, CommonModule],
  templateUrl: './campo.component.html',
  styleUrl: './campo.component.scss'
})
export class CampoComponent implements OnInit, OnDestroy {
  constructor(public app: AppComponent) {
    document.addEventListener('keydown', (event) => {

      if (event.key == 'Escape') {
        this.voltarProMenu()

      }
    })
  }

  voltarProMenu() {
    this.app.mudarEtapa('menu')
  }
  @Input() larguraContainer = 1200;
  @Input() alturaContainer = 600;
  @Input() spritesJogador = {
    up: 'assets/FRENTE.png',
    down: 'assets/VERRTICAL.png',
    left: 'assets/ANDANDO LADO.png',
    right: 'assets/ANDANDO LADO DIREITO.png'
  };


  posicaoX = 110;
  posicaoY = 110;
  direcaoAtual = 'left';

  private teclas = new Set<string>();
  private loopAtivo = false;
  private tamanhoPlayer = 80
  private velocidade = 5;

  ngOnInit() {
    this.loopAtivo = true;
    requestAnimationFrame(this.gameLoop);
  }


  ngOnDestroy() {
    this.loopAtivo = false
  }

  private gameLoop = () => {

    if (!this.loopAtivo) return;

    if (this.checkKey('ArrowUp', 'w')) {
      this.posicaoY -= this.velocidade;
      this.direcaoAtual = 'up';
    }
    if (this.checkKey('ArrowDown', 's')) {
      this.posicaoY += this.velocidade;
      this.direcaoAtual = 'down';

    }

    if (this.checkKey('ArrowLeft', 'a')) {
      this.posicaoX -= this.velocidade;
      this.direcaoAtual = 'left';
    }
    if (this.checkKey('ArrowRight', 'd')) {
      this.posicaoX += this.velocidade;
      this.direcaoAtual = 'right';
    }

    this.posicaoX = Math.max(0, Math.min(this.posicaoX, this.larguraContainer - this.tamanhoPlayer)),
      this.posicaoY = Math.max(0, Math.min(this.posicaoY, this.alturaContainer - this.tamanhoPlayer))

    requestAnimationFrame(this.gameLoop);
  }
  private checkKey(...keys: string[]) {
    return keys.some(k => this.teclas.has(k) || this.teclas.has(k.toLowerCase()))
  }



  get estiloContainer() {
    return { width: `${this.larguraContainer}px`, height: `${this.alturaContainer}px` };
  }

  get estiloJogador() {
    return {
      transform: `translate(${this.posicaoX}px, ${this.posicaoY}px)`,
      width: `${this.tamanhoPlayer}px`,
      height: `${this.tamanhoPlayer}px`
    };
  }

  get spriteAtual() {
    return this.spritesJogador[this.direcaoAtual as keyof typeof this.spritesJogador];
  }

  @HostListener('window:keydown', ['$event'])
  keyDown(e: KeyboardEvent) {
    this.teclas.add(e.key);
  }

  @HostListener('window:keyup', ['$event'])
  keyUp(e: KeyboardEvent) {
    this.teclas.delete(e.key);
  }
}







