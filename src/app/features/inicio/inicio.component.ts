import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ConfiguracoesQuizService } from '../../core/services/configuracoes-quiz.service';
import { CommonModule } from '@angular/common';
import { Linguagem } from '../../core/enums/linguagem.enum';
import { Dificuldade } from '../../core/enums/dificuldade.enum';
import {
  CustomSelectComponent,
  SelectOption,
} from '../../shared/components/custom-select/custom-select.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CustomSelectComponent],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
})
export class InicioComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private configService = inject(ConfiguracoesQuizService);

  form: FormGroup;

  provedoresOptions: SelectOption[] = [
    { value: 'gemini', label: 'Google Gemini' },
    { value: 'openai', label: 'OpenAI (ChatGPT)' },
    { value: 'claude', label: 'Anthropic (Claude)' },
  ];

  linguagensOptions: SelectOption[] = Object.values(Linguagem).map((lang) => ({
    value: lang,
    label: lang,
  }));

  dificuldadesOptions: SelectOption[] = Object.values(Dificuldade).map((diff) => ({
    value: diff,
    label: diff,
  }));

  quantidadesOptions: SelectOption[] = [5, 10, 15, 20].map((qtd) => ({
    value: qtd,
    label: `${qtd} questões`,
  }));

  constructor() {
    const configAtual = this.configService.obterConfigAtual();
    this.form = this.fb.group({
      modoDemo: [configAtual.modoDemo],
      chaveApi: [configAtual.chaveApi, Validators.required],
      provedor: [configAtual.provedor, Validators.required],
      linguagem: [configAtual.linguagem, Validators.required],
      dificuldade: [configAtual.dificuldade, Validators.required],
      quantidadeQuestoes: [configAtual.quantidadeQuestoes, Validators.required],
    });

    this.aplicarEstadoDemo(configAtual.modoDemo);

    this.form
      .get('modoDemo')
      ?.valueChanges.pipe(takeUntilDestroyed())
      .subscribe((ativo: boolean) => {
        this.aplicarEstadoDemo(ativo);
      });
  }

  get modoDemoAtivo(): boolean {
    return !!this.form.get('modoDemo')?.value;
  }

  private aplicarEstadoDemo(ativo: boolean) {
    const chaveCtrl = this.form.get('chaveApi');
    const langCtrl = this.form.get('linguagem');
    const diffCtrl = this.form.get('dificuldade');
    const qtdCtrl = this.form.get('quantidadeQuestoes');

    if (ativo) {
      chaveCtrl?.clearValidators();
      chaveCtrl?.updateValueAndValidity();

      langCtrl?.setValue(Linguagem.CSharp);
      diffCtrl?.setValue(Dificuldade.Intermediario);
      qtdCtrl?.setValue(5);

      langCtrl?.disable();
      diffCtrl?.disable();
      qtdCtrl?.disable();
    } else {
      chaveCtrl?.setValidators(Validators.required);
      chaveCtrl?.updateValueAndValidity();

      langCtrl?.enable();
      diffCtrl?.enable();
      qtdCtrl?.enable();
    }
  }

  iniciarQuiz() {
    if (this.form.valid) {
      const valores = this.form.getRawValue();
      this.configService.atualizarConfig({
        ...valores,
        quantidadeQuestoes: Number(valores.quantidadeQuestoes),
      });
      this.router.navigate(['/quiz']);
    }
  }
}
