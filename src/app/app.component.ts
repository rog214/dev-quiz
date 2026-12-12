import { Component, effect, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'dev-quiz';

  darkMode = signal<boolean>(this.carregarTema());

  constructor() {
    effect(() => {
      const isDark = this.darkMode();
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      try {
        localStorage.setItem('devquiz-theme', isDark ? 'dark' : 'light');
      } catch {
        // Ignora indisponibilidade de localStorage
      }
    });
  }

  private carregarTema(): boolean {
    try {
      return localStorage.getItem('devquiz-theme') === 'dark';
    } catch {
      return false;
    }
  }

  alternarTema() {
    this.darkMode.update((v) => !v);
  }
}
