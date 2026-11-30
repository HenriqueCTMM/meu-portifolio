import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-backend-integrations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="integration-panel" [attr.aria-labelledby]="titleId()">
      <h4 [id]="titleId()">{{ title() }}</h4>
      <p>{{ summary() }}</p>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .integration-panel {
      margin-top: 22px;
      padding: 28px;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: var(--surface-alt);
    }
    h4 {
      font-size: 22px;
      font-weight: 500;
      letter-spacing: -0.035em;
    }
    p {
      max-width: 760px;
      font-size: var(--text-body);
      color: var(--muted);
      line-height: 1.75;
      margin: 13px 0 0;
    }
    @media (max-width: 760px) {
      .integration-panel {
        padding: 24px;
      }
    }
  `,
})
export class BackendIntegrations {
  readonly titleId = input.required<string>();
  readonly title = input.required<string>();
  readonly summary = input.required<string>();
}
