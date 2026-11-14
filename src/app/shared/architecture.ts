import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { copy } from '../content/copy';
import { Locale } from '../content/profile';
import { Icon } from './icon';

@Component({
  selector: 'app-architecture',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <div class="architecture" aria-hidden="true">
    <div class="diagram-heading">
      <span><i></i>{{ text().label }}</span
      ><span class="diagram-index">HM / 001</span>
    </div>
    <div class="architecture-art">
      <span class="diagram-tag tag-top">&lt; / &gt;</span>
      <span class="diagram-tag tag-bottom">AWS + AZURE</span>
      <svg viewBox="0 0 440 330" fill="none" focusable="false">
        <defs>
          <linearGradient
            id="stack-front"
            x1="80"
            y1="150"
            x2="300"
            y2="300"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#9ac75f" />
            <stop offset="1" stop-color="#c4ef91" />
          </linearGradient>
          <pattern id="diagram-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#354338" />
          </pattern>
        </defs>
        <rect width="440" height="330" fill="url(#diagram-grid)" />
        <path
          d="m25 233 195 96 195-96M25 160 220 64l195 96M220 12v44m0 231v43M22 160h38m320 0h38"
          stroke="#4a604a"
          stroke-dasharray="4 6"
        />
        <path d="m83 221 137-70 137 70-137 70Z" fill="#2d4030" stroke="#657b57" />
        <path
          d="m83 221 137 70v22L83 244Zm137 70 137-70v23l-137 69Z"
          fill="#233628"
          stroke="#657b57"
        />
        <path d="m83 163 137-70 137 70-137 70Z" fill="#87b45a" stroke="#b4dd8a" />
        <path d="m83 163 137 70v23L83 186Z" fill="#729951" stroke="#b4dd8a" />
        <path d="m220 233 137-70v23l-137 70Z" fill="#9dc770" stroke="#b4dd8a" />
        <path d="m83 105 137-70 137 70-137 70Z" fill="#cef5a1" stroke="#e1ffc0" />
        <path d="m83 105 137 70v23L83 128Z" fill="url(#stack-front)" stroke="#e1ffc0" />
        <path d="m220 175 137-70v23l-137 70Z" fill="#add87c" stroke="#e1ffc0" />
        <path
          d="m185 104 19-10m-19 10 19 10m51-20 19 10-19 10m-22-31-17 42"
          stroke="#293c24"
          stroke-width="3.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="83" cy="221" r="4" fill="#d4f6ac" />
        <circle cx="357" cy="105" r="4" fill="#d4f6ac" />
      </svg>
    </div>
    <div class="diagram-legend">
      <span><app-icon name="code" />{{ text().app }}</span>
      <span><app-icon name="database" />{{ text().api }}</span>
      <span><app-icon name="cloud" />{{ text().cloud }}</span>
    </div>
    <div class="diagram-bottom">
      <span class="status-dot"></span>{{ text().footer }}<app-icon name="arrow-up-right" />
    </div>
  </div>`,
  styles: `
    :host {
      display: block;
    }
    .architecture {
      background: light-dark(#18251e, #2b382e);
      color: light-dark(#e2ebde, var(--ink));
      border: 1px solid light-dark(#2b3b30, #61745b);
      border-radius: 20px;
      padding: 24px 26px 18px;
      position: relative;
      box-shadow: 0 20px 50px #17251e0a;
    }
    .diagram-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 16px;
      font-size: var(--text-small);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .diagram-heading > span:first-child {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .diagram-heading i,
    .status-dot {
      width: 6px;
      height: 6px;
      background: #bfef8a;
      display: inline-block;
      border-radius: 50%;
    }
    .diagram-index {
      color: light-dark(#c2ceba, var(--muted));
      font-family: monospace;
    }
    .architecture-art {
      position: relative;
      margin: 18px -10px 0;
    }
    svg {
      width: 100%;
      display: block;
    }
    .diagram-tag {
      position: absolute;
      font: var(--text-small) monospace;
      color: light-dark(#c7d9c0, #e4efdd);
      border: 1px solid light-dark(#4a604a, #7d9075);
      background: light-dark(#1e2e23, #364538);
      border-radius: 5px;
      padding: 6px 9px;
      z-index: 1;
    }
    .tag-top {
      top: 18%;
      left: 6%;
    }
    .tag-bottom {
      bottom: 15%;
      right: 2%;
    }
    .diagram-legend {
      display: grid;
      grid-template-columns: 1fr 1fr 1.25fr;
      gap: 10px;
      padding: 8px 0 22px;
    }
    .diagram-legend span {
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: var(--text-small);
      color: light-dark(#c2ceba, var(--muted));
    }
    .diagram-legend app-icon {
      color: #b5dd91;
      width: 18px;
      height: 18px;
    }
    .diagram-bottom {
      display: flex;
      align-items: center;
      gap: 9px;
      border-top: 1px solid light-dark(#39483b, #61745b);
      padding-top: 16px;
      font: var(--text-small) / 1.6 var(--font-body);
      text-transform: uppercase;
      color: light-dark(#c6d9bc, #e4efdd);
    }
    .diagram-bottom app-icon {
      margin-left: auto;
      width: 15px;
      height: 15px;
    }
    @media (max-width: 600px) {
      .architecture {
        padding: 20px;
      }
      .architecture-art {
        max-width: 360px;
        margin: 0 auto;
      }
    }
  `,
})
export class Architecture {
  readonly locale = input.required<Locale>();
  readonly text = computed(() => copy[this.locale()].diagram);
}
