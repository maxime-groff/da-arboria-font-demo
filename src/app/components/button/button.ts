import { Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

@Component({
  selector: 'app-button',
  imports: [],
  template: `
    <button
      class="btn"
      [class]="'btn--' + variant()"
      [attr.disabled]="disabled() || null"
    >
      <ng-content />
    </button>
  `,
  styles: `
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 24px;
      height: 44px;
      border-radius: 8px;
      border: 2px solid transparent;
      font-size: 16px;
      font-weight: 700;
      font-family: inherit;
      line-height: 1;
      letter-spacing: 0.01em;
      cursor: pointer;
      transition: background 120ms, border-color 120ms, color 120ms;
      white-space: nowrap;
      border-radius: 9999px;

      &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    }

    .btn--primary {
      background: var(--color-primary);
      color: #fff;
      border-color: var(--color-primary);
      text-transform: uppercase;

      &:hover:not(:disabled) { background: var(--color-primary-dark); border-color: var(--color-primary-dark); }
    }

    .btn--secondary {
      background: #fff;
      color: var(--color-primary);
      border-color: var(--color-primary);

      &:hover:not(:disabled) { background: var(--color-primary-light); }
    }

    .btn--ghost {
      background: transparent;
      color: #1a1a1a;
      border-color: #ccc;

      &:hover:not(:disabled) { background: #efefef; }
    }
  `,
})
export class Button {
  variant = input<ButtonVariant>('primary');
  disabled = input(false);
}
