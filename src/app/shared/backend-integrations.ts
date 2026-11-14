import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { copy } from '../content/copy';
import { BackendIntegrationsContent } from '../content/projects';
import { Locale } from '../content/profile';
import { Icon } from './icon';

@Component({
  selector: 'app-backend-integrations',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="integration-panel"
      [attr.data-integrations-for]="backendName()"
      [attr.aria-labelledby]="backendName() + '-integrations-title'"
    >
      <div class="integration-heading">
        <h4 [id]="backendName() + '-integrations-title'">{{ text().title }}</h4>
        <p class="integration-summary">{{ content().summary[locale()] }}</p>
      </div>
      <div class="integration-flow" role="group" [attr.aria-label]="text().flow">
        <div class="flow-node">
          <app-icon name="code" /><strong>{{ text().frontend }}</strong>
        </div>
        <app-icon class="flow-arrow" name="arrow-right" />
        <div class="flow-node flow-main">
          <app-icon name="database" />
          <span>
            <small>{{ text().mainBackend }}</small>
            <strong>{{ backendName() }}</strong>
          </span>
        </div>
        <app-icon class="flow-arrow" name="arrow-right" />
        <ul class="flow-services" [attr.aria-label]="text().services">
          @for (service of content().services; track service.id) {
            <li><app-icon name="layers" />{{ service.name }}</li>
          }
        </ul>
      </div>
      <p class="integration-ownership">
        <app-icon name="check" />{{ content().ownership[locale()] }}
      </p>
      <div class="integration-grid">
        @for (service of content().services; track service.id; let index = $index) {
          <article class="integration-card" [attr.data-integration]="service.id">
            <span class="integration-index" aria-hidden="true">0{{ index + 1 }}</span>
            <h5>{{ service.name }}</h5>
            <p>{{ service.description[locale()] }}</p>
          </article>
        }
      </div>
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
    .integration-heading h4 {
      font-size: 22px;
      font-weight: 500;
      letter-spacing: -0.035em;
    }
    .integration-summary {
      max-width: 760px;
      font-size: var(--text-body);
      color: var(--muted);
      line-height: 1.75;
      margin: 13px 0 20px;
    }
    .integration-flow {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) auto minmax(0, 1.2fr) auto minmax(0, 1.2fr);
      align-items: center;
      gap: 14px;
      padding: 4px 0 24px;
      border-bottom: 1px solid var(--line-strong);
    }
    .flow-node,
    .flow-services li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px;
      border: 1px solid var(--line-strong);
      border-radius: 7px;
      background: var(--surface);
      font-size: var(--text-small);
      overflow-wrap: anywhere;
    }
    .flow-node strong {
      font-weight: 600;
    }
    .flow-main {
      border-color: var(--accent-deep);
    }
    .flow-node small {
      display: block;
      font-size: var(--text-small);
      color: var(--muted);
      margin-bottom: 4px;
    }
    .flow-node app-icon,
    .flow-services app-icon {
      width: 17px;
      height: 17px;
      color: var(--accent-deep);
    }
    .flow-arrow {
      color: var(--accent-deep);
    }
    .flow-services {
      display: grid;
      gap: 8px;
    }
    .flow-services li {
      padding-block: 10px;
    }
    .integration-ownership {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: var(--text-small);
      color: var(--muted);
      margin: 20px 0;
    }
    .integration-ownership app-icon {
      width: 15px;
      height: 15px;
      color: var(--accent-deep);
    }
    .integration-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
    }
    .integration-card {
      padding: 20px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
    }
    .integration-index {
      color: var(--muted);
      font: var(--text-small) monospace;
    }
    .integration-card h5 {
      margin: 8px 0 10px;
      font-size: 17px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .integration-card p {
      color: var(--muted);
      font-size: var(--text-body);
      line-height: 1.75;
    }
    @media (max-width: 960px) {
      .integration-grid,
      .integration-flow {
        grid-template-columns: 1fr;
      }
      .flow-arrow {
        justify-self: center;
        transform: rotate(90deg);
      }
    }
    @media (max-width: 760px) {
      .integration-panel {
        padding: 24px;
      }
    }
  `,
})
export class BackendIntegrations {
  readonly backendName = input.required<string>();
  readonly content = input.required<BackendIntegrationsContent>();
  readonly locale = input.required<Locale>();
  readonly text = computed(() => copy[this.locale()].integrations);
}
