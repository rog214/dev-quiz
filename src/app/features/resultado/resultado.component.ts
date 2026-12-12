import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ResultadoQuiz } from '../../core/models/quiz.model';
import { MarkdownPipe } from '../../shared/pipes/markdown.pipe';
import { limparMarkdown } from '../../shared/utils/texto.util';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-resultado',
  standalone: true,
  imports: [CommonModule, MarkdownPipe],
  templateUrl: './resultado.component.html',
  styleUrls: ['./resultado.component.scss']
})
export class ResultadoComponent implements OnInit {
  private router = inject(Router);

  readonly limparMarkdown = limparMarkdown;
  resultado: ResultadoQuiz | null = null;

  ngOnInit() {
    const nav = this.router.getCurrentNavigation() || { extras: { state: history.state } };
    this.resultado = nav.extras.state?.['resultado'];

    if (!this.resultado) {
      this.router.navigate(['/']);
    }
  }

  get percentualAcertos(): number {
    if (!this.resultado || this.resultado.questoes.length === 0) return 0;
    return Math.round((this.resultado.pontuacao / this.resultado.questoes.length) * 100);
  }

  novoTeste() {
    this.router.navigate(['/']);
  }
}
