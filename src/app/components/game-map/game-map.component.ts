import { Component, Input, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

// @Component: É o decorador que diz ao Angular que essa classe é um Componente.
// - selector: 'app-game-map' -> permite usar <app-game-map> no HTML.
// - template/style -> onde estão os arquivos de visual deste componente.
@Component({
  selector: 'app-game-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-map.component.html',
  styleUrl: './game-map.component.scss'
})
export class GameMapComponent implements OnInit, OnDestroy {
  // ==========================================
  // 1. CONFIGURAÇÕES (INPUTS)
  // Valores que podem vir de fora (do pai)
  // ==========================================

  // Largura e altura da arena e pixels.
  // @Input() significa que quem usar <app-game-map [larguraContainer]="800"> pode mudar isso.
  @Input() larguraContainer = 600;
  @Input() alturaContainer = 400;
  @Input() spritesJogador = {
    up: 'assets/FRENTE.png',
    down: 'assets/VERRTICAL.png',
    left: 'assets/ANDANDO LADO.png',
    right: 'assets/ANDANDO LADO DIREITO.png'
  };

  // ==========================================
  // 2. ESTADO DO JOGO (VARIÁVEIS)
  // Aqui guardamos "como o jogo está agora"
  // ==========================================

  posicaoX = 110;  // Onde o player está no eixo Horizontal (pixels)
  posicaoY = 110;  // Onde o player está no eixo Vertical (pixels)
  direcaoAtual = 'left'; // Para onde ele está olhando ('up', 'down', 'left', 'right')

  // ==========================================
  // 3. CONTROLE INTERNO
  // Variáveis para a lógica funcionar
  // ==========================================

  // 'teclas' é um CONJUNTO (Set) de strings.
  // Ele guarda apenas as teclas que estão APERTADAS agora.
  // Exemplo: se seguro 'w' e 'a', ele terá { 'w', 'a' }.
  // Quando solto, removemos do conjunto.
   
  private teclas = new Set<string>();

  // Controla se o jogo está rodando ou pausado.
  private loopAtivo = false;

  // Tamanho do personagem em pixels (usado para bater nas paredes corretamente).
  private tamanhoPlayer = 40;

  // Velocidade: quantos pixels ele anda a cada frame (aprox 60x por segundo).
  private velocidade = 5;

  // ==========================================
  // 4. CICLO DE VIDA (INÍCIO E FIM)
  // ==========================================

  // ngOnInit: Roda assim que o componente aparece na tela.
  ngOnInit() {
    this.loopAtivo = true; // Dizemos "pode rodar!"
    requestAnimationFrame(this.gameLoop); // Iniciamos o loop
  }

  

  // ngOnDestroy: Roda quando o componente sai da tela (ex: mudou de página).
  ngOnDestroy() {
    this.loopAtivo = false; // Paramos o loop para não gastar bateria/processador à toa.
  }

  // ==========================================
  // 5. O LOOP DO JOGO (CORAÇÃO)
  // Esta função roda 60 vezes por segundo!
  // ==========================================
  private gameLoop = () => {
    // Se o jogo parou (loopAtivo = false), não fazemos nada e a função termina.
    if (!this.loopAtivo) return;

    // --- A. MOVIMENTO ---

    // Verificamos se 'ArrowUp' (seta cima) OU 'w' estão no conjunto de teclas apertadas.
    if (this.checkKey('ArrowUp', 'w')) {
      this.posicaoY -= this.velocidade; // Diminuir Y faz subir.
      this.direcaoAtual = 'up';         // Viramos o boneco para cima.
    }
    // Verificamos baixo/s...
    if (this.checkKey('ArrowDown', 's')) {
      this.posicaoY += this.velocidade; // Aumentar Y faz descer.
      this.direcaoAtual = 'down';
    }
    // Verificamos esquerda/a...
    if (this.checkKey('ArrowLeft', 'a')) {
      this.posicaoX -= this.velocidade; // Diminuir X vai para a esquerda.
      this.direcaoAtual = 'left';
    }
    // Verificamos direita/d...
    if (this.checkKey('ArrowRight', 'd')) {
      this.posicaoX += this.velocidade; // Aumentar X vai para a direita.
      this.direcaoAtual = 'right';
    }

    // --- B. COLISÃO (LIMITE DO MAPA) ---

    // Math.max(0, ...): Garante que nunca seja menor que 0 (não sai pela esquerda/topo).
    // Math.min(..., limite): Garante que nunca seja maior que o tamanho da arena.
    // (larguraContainer - tamanhoPlayer): Descontamos o tamanho do boneco para ele não entrar na parede.
    this.posicaoX = Math.max(0, Math.min(this.posicaoX, this.larguraContainer - this.tamanhoPlayer));
    this.posicaoY = Math.max(0, Math.min(this.posicaoY, this.alturaContainer - this.tamanhoPlayer));

    // --- C. PRÓXIMO FRAME ---

    // "Hey navegador, quando você for desenhar a tela de novo (daqui a ~16ms),
    // chame essa função gameLoop novamente!"
    // Isso cria o ciclo infinito do jogo.
    requestAnimationFrame(this.gameLoop);
  }

  // Função auxiliar para verificar as teclas de forma fácil
  // Recebe uma lista de teclas (ex: 'ArrowUp', 'w') e vê se ALGUMA delas está no Set.
  private checkKey(...keys: string[]) {
    return keys.some(k => this.teclas.has(k) || this.teclas.has(k.toLowerCase()));
  }

  // ==========================================
  // 6. GETTERS (PARA O HTML)
  // O HTML "puxa" esses valores para atualizar a tela
  // ==========================================

  // Define o tamanho da caixa do jogo
  get estiloContainer() {
    return { width: `${this.larguraContainer}px`, height: `${this.alturaContainer}px` };
  }

  // Define onde o jogador está na tela
  // Usamos 'transform: translate' porque é MUITO mais rápido para o navegador desenhar
  // do que mudar 'top' e 'left'. É o segredo da suavidade.
  get estiloJogador() {
    return {
      transform: `translate(${this.posicaoX}px, ${this.posicaoY}px)`,
      width: `${this.tamanhoPlayer}px`,
      height: `${this.tamanhoPlayer}px`
    };
  }

  // Retorna a imagem correta (costas, frente, lado) baseada na direção
  get spriteAtual() {
    // Acessa o objeto spritesJogador usando a chave da direção atual
    return this.spritesJogador[this.direcaoAtual as keyof typeof this.spritesJogador];
  }

  // ==========================================
  // 7. ESCUTAR TECLADO (INPUTS)
  // O Angular fica ouvindo o teclado globalmente
  // ==========================================

  // Quando ALGUÉM APERTA uma tecla...
  @HostListener('window:keydown', ['$event'])
  keyDown(e: KeyboardEvent) {
    // Adicionamos a tecla no nosso conjunto de "teclas ativas".
    this.teclas.add(e.key);
  }

  // Quando ALGUÉM SOLTA uma tecla...
  @HostListener('window:keyup', ['$event'])
  keyUp(e: KeyboardEvent) {
    // Removemos a tecla do conjunto. Ela não está mais ativa.
    this.teclas.delete(e.key);
  }
}
