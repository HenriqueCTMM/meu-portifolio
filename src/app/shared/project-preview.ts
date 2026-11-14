import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PreviewKind } from '../content/projects';

@Component({
  selector: 'app-project-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <div
    class="preview-stage"
    [class]="'preview-stage preview-' + kind()"
    aria-hidden="true"
  >
    @switch (kind()) {
      @case ('crm') {
        <div class="mock-window crm-window">
          <div class="mock-toolbar">
            <span class="mock-brand">in<span>duX</span>data</span><span class="mock-search"></span
            ><i class="mock-avatar">H</i>
          </div>
          <div class="crm-body">
            <div class="mock-sidebar">
              <i class="active"></i><i></i><i></i><i></i><i></i><i></i>
            </div>
            <div class="mock-content">
              <div class="mock-heading"></div>
              <div class="metric-row">
                <div><i></i><b></b><em></em></div>
                <div><i></i><b></b><em></em></div>
                <div><i></i><b></b><em></em></div>
              </div>
              <div class="chart-area">
                <div class="chart-heading"></div>
                <svg viewBox="0 0 300 90" preserveAspectRatio="none">
                  <path d="M0 80H300M0 50H300M0 20H300" stroke="#e8ece6" stroke-dasharray="3 3" />
                  <path
                    d="m0 75 30-12 30 4 30-25 30 10 30-30 30 8 30-20 30 8 30-15 30-3"
                    fill="none"
                    stroke="#68984e"
                    stroke-width="3"
                  />
                  <path
                    d="m0 75 30-12 30 4 30-25 30 10 30-30 30 8 30-20 30 8 30-15 30-3V90H0Z"
                    fill="#89b86d"
                    opacity=".12"
                  />
                </svg>
              </div>
              <div class="mock-table"><i></i><i></i><i></i></div>
            </div>
          </div>
        </div>
      }
      @case ('email') {
        <div class="mock-window email-window">
          <div class="mock-toolbar">
            <span class="email-mark">↗</span>
            <div class="mock-heading"></div>
            <i class="mock-avatar">H</i>
          </div>
          <div class="email-content">
            <span class="mini-eyebrow">CAMPAIGN MANAGER</span>
            <div class="mock-heading wide"></div>
            <div class="email-tabs"><i></i><i></i><i></i></div>
            <div class="campaign-row">
              <span class="campaign-icon">✉</span>
              <div><i></i><b></b></div>
              <em></em>
            </div>
            <div class="campaign-row">
              <span class="campaign-icon">✉</span>
              <div><i></i><b></b></div>
              <em></em>
            </div>
            <div class="campaign-row">
              <span class="campaign-icon">✉</span>
              <div><i></i><b></b></div>
              <em></em>
            </div>
          </div>
        </div>
        <div class="floating-envelope">✉<span>✓</span></div>
      }
      @case ('reservae') {
        <div class="reservation-card">
          <span class="reservation-brand">reserva<span>ê</span><i>✳</i></span>
          <div class="reservation-divider"></div>
          <span class="mini-eyebrow">A PLACE AT THE TABLE</span>
          <div class="reservation-tables">
            <i><b></b></i><i><b></b></i><i class="chosen"><b>✓</b></i
            ><i><b></b></i><i><b></b></i><i><b></b></i>
          </div>
          <div class="reservation-line"></div>
          <div class="reservation-action"><span></span>↗</div>
        </div>
        <span class="reservation-spark spark-one">✳</span
        ><span class="reservation-spark spark-two">✳</span>
      }
    }
  </div>`,
  styles: `
    :host {
      display: block;
      overflow: hidden;
    }
    .preview-stage {
      position: relative;
      height: 265px;
      padding-top: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      isolation: isolate;
    }
    .preview-crm {
      background: #e5eddd;
    }
    .preview-email {
      background: #e8e7f0;
    }
    .preview-reservae {
      background: #f0e8dc;
    }
    .mock-window {
      background: #fff;
      border: 1px solid #dadfd5;
      border-radius: 9px;
      box-shadow: 0 16px 30px #17251e14;
      overflow: hidden;
      color: #293329;
    }
    .crm-window {
      width: 80%;
      transform: translateY(22px) rotate(-3deg);
    }
    .mock-toolbar {
      display: flex;
      align-items: center;
      height: 37px;
      padding: 0 13px;
      border-bottom: 1px solid #eceee8;
      gap: 10px;
    }
    .mock-brand {
      font-size: var(--text-small);
      letter-spacing: -0.5px;
      font-weight: 700;
    }
    .mock-brand span {
      color: #405830;
    }
    .mock-search {
      height: 8px;
      width: 55px;
      background: #f0f2ed;
      border-radius: 2px;
      margin-left: auto;
    }
    .mock-avatar {
      font-size: var(--text-small);
      font-style: normal;
      width: 22px;
      height: 22px;
      flex-shrink: 0;
      background: #e7edde;
      border-radius: 50%;
      display: grid;
      place-items: center;
    }
    .crm-body {
      display: flex;
      min-height: 195px;
    }
    .mock-sidebar {
      width: 36px;
      border-right: 1px solid #eceee8;
      display: flex;
      align-items: center;
      flex-direction: column;
      padding-top: 14px;
      gap: 13px;
    }
    .mock-sidebar i {
      width: 9px;
      height: 9px;
      border-radius: 2px;
      background: #e4e8df;
    }
    .mock-sidebar .active {
      background: #7ca662;
      box-shadow: 0 0 0 5px #edf2e9;
    }
    .mock-content {
      padding: 15px;
      width: calc(100% - 36px);
    }
    .mock-heading {
      height: 7px;
      width: 75px;
      border-radius: 2px;
      background: #dce3d6;
    }
    .metric-row {
      display: flex;
      gap: 7px;
      margin: 12px 0;
    }
    .metric-row > div {
      border: 1px solid #e6eade;
      padding: 7px;
      border-radius: 4px;
      flex: 1;
    }
    .metric-row i,
    .metric-row b,
    .metric-row em {
      display: block;
      height: 4px;
      width: 26px;
      background: #e9ede4;
      margin-bottom: 5px;
      border-radius: 2px;
    }
    .metric-row b {
      height: 9px;
      width: 34px;
      background: #a5bb95;
    }
    .metric-row em {
      width: 18px;
      height: 3px;
      margin-bottom: 0;
    }
    .chart-area {
      border: 1px solid #e6eade;
      padding: 8px;
      border-radius: 4px;
    }
    .chart-heading {
      width: 45px;
      height: 4px;
      background: #dce3d6;
      margin-bottom: 7px;
    }
    .chart-area svg {
      width: 100%;
      height: 57px;
    }
    .mock-table {
      padding: 9px 0 0;
      display: grid;
      gap: 6px;
    }
    .mock-table i {
      height: 4px;
      background: linear-gradient(
        90deg,
        #dce3d6 15%,
        transparent 15% 25%,
        #e9ede4 25% 50%,
        transparent 50% 65%,
        #e9ede4 65% 90%,
        transparent 90%
      );
    }
    .email-window {
      width: 74%;
      transform: translate(-7px, 26px) rotate(-4deg);
      border-color: #dcd9e7;
    }
    .email-mark {
      width: 18px;
      height: 18px;
      background: #766197;
      color: #fff;
      text-align: center;
      line-height: 18px;
      border-radius: 4px;
      font-size: 14px;
    }
    .email-window .mock-avatar {
      margin-left: auto;
      background: #eee9f5;
    }
    .email-content {
      padding: 18px 15px;
    }
    .mini-eyebrow {
      font: var(--text-small) monospace;
      letter-spacing: 0.03em;
      color: #514e49;
    }
    .wide {
      width: 120px;
      height: 9px;
      margin-top: 7px;
      background: #b6aac8;
    }
    .email-tabs {
      display: flex;
      gap: 12px;
      margin: 14px 0 4px;
      padding-bottom: 9px;
      border-bottom: 1px solid #eeebf2;
    }
    .email-tabs i {
      width: 28px;
      height: 4px;
      background: #ded7e9;
    }
    .campaign-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 0;
      border-bottom: 1px solid #eeebf2;
    }
    .campaign-icon {
      display: grid;
      place-items: center;
      background: #f0ebf7;
      color: #8c78a8;
      width: 23px;
      height: 23px;
      border-radius: 4px;
      font-size: 17px;
    }
    .campaign-row > div {
      flex: 1;
    }
    .campaign-row i,
    .campaign-row b {
      display: block;
      width: 60%;
      height: 5px;
      background: #c7bed4;
      border-radius: 2px;
    }
    .campaign-row b {
      margin-top: 5px;
      width: 40%;
      height: 3px;
      background: #e8e3ef;
    }
    .campaign-row em {
      width: 24px;
      height: 9px;
      border-radius: 4px;
      background: #e7eedf;
    }
    .floating-envelope {
      position: absolute;
      right: 10%;
      top: 17%;
      width: 64px;
      height: 64px;
      background: #f7f4fc;
      box-shadow: 0 8px 24px #6257731c;
      border: 1px solid #d7cde3;
      border-radius: 15px;
      display: grid;
      place-items: center;
      font-size: 41px;
      color: #9079ac;
      transform: rotate(10deg);
    }
    .floating-envelope span {
      position: absolute;
      right: -5px;
      bottom: -5px;
      width: 24px;
      height: 24px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #d7edc2;
      font-size: var(--text-small);
      color: #425333;
    }
    .reservation-card {
      background: #fffdf8;
      width: 210px;
      padding: 18px;
      border-radius: 10px;
      box-shadow: 0 15px 30px #6d48251a;
      border: 1px solid #e5d8c4;
      transform: translateY(12px) rotate(5deg);
    }
    .reservation-brand {
      font-size: 23px;
      font-weight: 750;
      letter-spacing: -1.3px;
      color: #3b4a35;
      display: flex;
      align-items: center;
    }
    .reservation-brand > span {
      color: #ac6b45;
    }
    .reservation-brand i {
      font-style: normal;
      margin-left: auto;
      font-size: 20px;
      color: #ac6b45;
    }
    .reservation-divider {
      height: 1px;
      background: #e9e3d8;
      margin: 10px 0;
    }
    .reservation-tables {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px 12px;
      padding: 15px 4px 18px;
    }
    .reservation-tables > i {
      width: 29px;
      height: 29px;
      background: #efeee5;
      border: 1px solid #d7d9c6;
      border-radius: 5px;
      position: relative;
    }
    .reservation-tables b {
      position: absolute;
      inset: 5px;
      border: 1px solid #d7d9c6;
      border-radius: 3px;
      display: grid;
      place-items: center;
      font-size: var(--text-small);
      font-style: normal;
    }
    .reservation-tables .chosen {
      background: #d0dfc0;
      border-color: #91a17d;
    }
    .reservation-tables .chosen b {
      border-color: #91a17d;
      color: #456335;
    }
    .reservation-line {
      height: 4px;
      width: 70%;
      background: #e8e2d8;
      margin-bottom: 10px;
      border-radius: 2px;
    }
    .reservation-action {
      padding: 7px 10px;
      background: #4b6340;
      color: #fff;
      border-radius: 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: var(--text-small);
    }
    .reservation-action span {
      width: 60px;
      height: 4px;
      background: #cad7c1;
      border-radius: 2px;
    }
    .reservation-spark {
      position: absolute;
      font-size: 40px;
      color: #b17b55;
    }
    .spark-one {
      top: 32px;
      left: 17%;
      transform: rotate(15deg);
    }
    .spark-two {
      bottom: 40px;
      right: 15%;
      font-size: 24px;
    }
    @media (max-width: 600px) {
      .preview-stage {
        height: 250px;
      }
      .crm-window {
        max-width: 370px;
      }
      .email-window {
        max-width: 340px;
      }
    }
  `,
})
export class ProjectPreview {
  readonly kind = input.required<PreviewKind>();
}
