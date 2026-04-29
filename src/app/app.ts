import { Component } from '@angular/core';
import { Button } from './components/button/button';

@Component({
  selector: 'app-root',
  imports: [Button],
  template: `
    <div class="page">
      <header class="page-header">
        <h1 class="page-title">Arboria — test métriques verticales</h1>
        <p class="page-meta">
          Comparaison <code>@font-face</code> natif vs overrides CSS
          (<code>ascent-override</code> / <code>descent-override</code> / <code>line-gap-override</code>)
        </p>
      </header>

      <div class="metrics-bar">
        <div class="metric">
          <span class="metric-label">UPM</span>
          <span class="metric-value">1000</span>
        </div>
        <div class="metric">
          <span class="metric-label">hhea ascent</span>
          <span class="metric-value problem">1023</span>
        </div>
        <div class="metric">
          <span class="metric-label">sTypoAscender</span>
          <span class="metric-value">823</span>
        </div>
        <div class="metric">
          <span class="metric-label">sTypoDescender</span>
          <span class="metric-value">−177</span>
        </div>
        <div class="metric">
          <span class="metric-label">sTypoLineGap</span>
          <span class="metric-value problem">200</span>
        </div>
        <div class="metric">
          <span class="metric-label">USE_TYPO_METRICS</span>
          <span class="metric-value problem">false</span>
        </div>
      </div>

      <div class="columns">
        <!-- ── Colonne SANS correctif ── -->
        <section class="column column--native">
          <div class="column-header">
            <span class="column-badge column-badge--native">Sans correctif</span>
            <h2 class="column-title">ArboriaNative</h2>
            <p class="column-desc">
              Font chargée telle quelle.<br>
              Le browser utilise <code>hhea ascent = 1023</code><br>
              (200 unités d'espace fantôme au-dessus).
            </p>
          </div>

          <div class="demo-section">
            <h3 class="demo-label">Boutons</h3>
            <div class="demo-group">
              <app-button variant="primary">Continuer</app-button>
              <app-button variant="secondary">Annuler</app-button>
              <app-button variant="ghost">En savoir plus</app-button>
            </div>
            <div class="demo-group">
              <app-button variant="primary" [disabled]="true">Désactivé</app-button>
            </div>
          </div>

          <!-- Règle de référence pour visualiser le décalage -->
          <div class="demo-section">
            <h3 class="demo-label">Alignement texte / baseline</h3>
            <div class="baseline-ruler">
              <span class="ruler-text">Sphinx of black quartz, judge my vow.</span>
            </div>
          </div>
        </section>

        <!-- ── Colonne AVEC correctif ── -->
        <section class="column column--fixed">
          <div class="column-header">
            <span class="column-badge column-badge--fixed">Avec correctif</span>
            <h2 class="column-title">ArboriaFixed</h2>
            <p class="column-desc">
              Overrides appliqués dans <code>@font-face</code>&nbsp;:<br>
              <code>ascent-override: 82.3%</code><br>
              <code>descent-override: 17.7%</code><br>
              <code>line-gap-override: 0%</code>
            </p>
          </div>

          <div class="demo-section">
            <h3 class="demo-label">Boutons</h3>
            <div class="demo-group">
              <app-button variant="primary">Continuer</app-button>
              <app-button variant="secondary">Annuler</app-button>
              <app-button variant="ghost">En savoir plus</app-button>
            </div>
            <div class="demo-group">
              <app-button variant="primary" [disabled]="true">Désactivé</app-button>
            </div>
          </div>

          <div class="demo-section">
            <h3 class="demo-label">Alignement texte / baseline</h3>
            <div class="baseline-ruler">
              <span class="ruler-text">Sphinx of black quartz, judge my vow.</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: `
    /* ── Layout ── */
    .page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 24px 80px;
    }

    .page-header {
      margin-bottom: 24px;
    }

    .page-title {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 8px;
      font-family: system-ui, sans-serif;
    }

    .page-meta {
      font-size: 14px;
      color: #555;
      font-family: system-ui, sans-serif;
    }

    code {
      font-family: 'SF Mono', 'Fira Code', monospace;
      background: #e8e8e8;
      padding: 1px 5px;
      border-radius: 3px;
      font-size: 0.875em;
    }

    /* ── Metrics bar ── */
    .metrics-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 10px;
      padding: 16px 20px;
      margin-bottom: 32px;
    }

    .metric {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 120px;
    }

    .metric-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #888;
      font-family: system-ui, sans-serif;
    }

    .metric-value {
      font-size: 15px;
      font-weight: 600;
      font-family: 'SF Mono', 'Fira Code', monospace;
      color: #1a1a1a;

      &.problem { color: #c1121f; }
    }

    /* ── Columns ── */
    .columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    .column {
      background: #fff;
      border-radius: 12px;
      border: 1px solid #e0e0e0;
      padding: 28px;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .column--native { font-family: 'ArboriaNative', sans-serif; }
    .column--fixed  { font-family: 'ArboriaFixed', sans-serif; }

    .column-header { display: flex; flex-direction: column; gap: 10px; }

    .column-badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 3px 10px;
      border-radius: 20px;
      width: fit-content;
      font-family: system-ui, sans-serif;
    }

    .column-badge--native {
      background: #fff3cd;
      color: #856404;
      border: 1px solid #ffc107;
    }

    .column-badge--fixed {
      background: #d1f0e0;
      color: #1a6b3a;
      border: 1px solid #40c074;
    }

    .column-title {
      font-size: 20px;
      font-weight: 700;
    }

    .column-desc {
      font-size: 13px;
      color: #555;
      line-height: 1.7;
      font-family: system-ui, sans-serif;
    }

    /* ── Demo sections ── */
    .demo-section { display: flex; flex-direction: column; gap: 12px; }

    .demo-label {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #999;
      border-bottom: 1px solid #efefef;
      padding-bottom: 8px;
      font-family: system-ui, sans-serif;
    }

    .demo-group {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
    }

    /* ── Baseline ruler ── */
    .baseline-ruler {
      position: relative;
      background: #f9f9f9;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      padding: 16px;
      /* ligne de baseline visible */
      background-image: repeating-linear-gradient(
        transparent,
        transparent 23px,
        #e0c8ff 23px,
        #e0c8ff 24px
      );
      background-position: 0 16px;
    }

    .ruler-text {
      font-size: 16px;
      line-height: 1.5;
      display: block;
    }
  `,
})
export class App {}
