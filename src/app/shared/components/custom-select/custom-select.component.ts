import {
  Component,
  ElementRef,
  HostListener,
  Input,
  forwardRef,
  inject,
  signal,
  ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  value: string | number;
  label: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-select.component.html',
  styleUrls: ['./custom-select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomSelectComponent),
      multi: true,
    },
  ],
})
export class CustomSelectComponent implements ControlValueAccessor {
  private elementRef = inject(ElementRef);

  @Input() options: SelectOption[] = [];
  @Input() id = '';
  @Input() placeholder = 'Selecione...';

  aberto = signal(false);
  valorAtual = signal<string | number | null>(null);
  desabilitado = signal(false);

  private onChange: (val: any) => void = () => {};
  private onTouched: () => void = () => {};

  get labelSelecionada(): string {
    const atual = this.valorAtual();
    const encontrada = this.options.find((o) => String(o.value) === String(atual));
    return encontrada ? encontrada.label : this.placeholder;
  }

  writeValue(value: string | number | null): void {
    this.valorAtual.set(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.desabilitado.set(isDisabled);
    if (isDisabled) {
      this.aberto.set(false);
    }
  }

  alternar() {
    if (this.desabilitado()) return;
    this.aberto.update((v) => !v);
    if (!this.aberto()) {
      this.onTouched();
    }
  }

  selecionar(opcao: SelectOption) {
    if (this.desabilitado()) return;
    this.valorAtual.set(opcao.value);
    this.onChange(opcao.value);
    this.onTouched();
    this.aberto.set(false);
  }

  estaSelecionado(opcao: SelectOption): boolean {
    return String(opcao.value) === String(this.valorAtual());
  }

  onKeyDown(event: KeyboardEvent) {
    if (this.desabilitado()) return;

    if (event.key === 'Escape') {
      this.aberto.set(false);
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!this.aberto()) {
        this.aberto.set(true);
        return;
      }
      const idx = this.options.findIndex((o) => this.estaSelecionado(o));
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const prox = (idx + delta + this.options.length) % this.options.length;
      this.selecionar(this.options[prox]);
    }
  }

  @HostListener('document:click', ['$event'])
  aoClicarFora(event: MouseEvent) {
    if (this.aberto() && !this.elementRef.nativeElement.contains(event.target)) {
      this.aberto.set(false);
      this.onTouched();
    }
  }
}
