<script setup>
import { Leaf, ClipboardCheck, ShieldAlert, CheckCircle2 } from 'lucide-vue-next'
import { sustainabilityData } from '../data/proposalData'

const pillarIcons = {
  Leaf,
  ClipboardCheck
}
</script>

<template>
  <section id="sustainability" class="sustainability-section">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">{{ sustainabilityData.eyebrow }}</span>
        <h2 class="section-title">{{ sustainabilityData.title }}</h2>
        <p class="section-lead">{{ sustainabilityData.lead }}</p>
      </div>

      <!-- ESG & Governance Cards -->
      <div class="pillars-grid">
        <article
          v-for="pillar in sustainabilityData.pillars"
          :key="pillar.title"
          class="pillar-card"
        >
          <div class="pillar-head">
            <div class="pillar-icon">
              <component :is="pillarIcons[pillar.icon]" :size="22" />
            </div>
            <h3>{{ pillar.title }}</h3>
          </div>

          <ul class="pillar-list">
            <li v-for="point in pillar.points" :key="point">
              <CheckCircle2 :size="17" class="pillar-check" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Risk Mitigation Matrix -->
      <div class="risk-box">
        <div class="risk-header">
          <ShieldAlert :size="20" class="risk-icon" />
          <h3>Proactive Risk Management Framework</h3>
        </div>

        <div class="risk-grid">
          <article
            v-for="item in sustainabilityData.risks"
            :key="item.risk"
            class="risk-item"
          >
            <span class="risk-label">{{ item.risk }}</span>
            <p class="risk-mitigation">{{ item.mitigation }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sustainability-section {
  padding: var(--section-pad-y) 0;
  background-color: var(--color-bg-alt);
}

.section-header {
  max-width: 700px;
  margin-bottom: 3rem;
}

.eyebrow {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent-green);
  margin-bottom: 0.5rem;
}

.section-title {
  font-size: clamp(1.75rem, 3vw, 2.35rem);
  font-weight: 800;
  margin-bottom: 0.85rem;
}

.section-lead {
  font-size: 1.05rem;
  color: var(--color-text-muted);
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
  margin-bottom: 2rem;
}

.pillar-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.85rem;
  box-shadow: var(--shadow-sm);
}

.pillar-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.25rem;
}

.pillar-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background-color: var(--color-accent-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
}

.pillar-head h3 {
  font-size: 1.2rem;
  font-weight: 700;
}

.pillar-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pillar-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.93rem;
  color: var(--color-text-main);
}

.pillar-check {
  flex-shrink: 0;
  color: var(--color-accent-green);
  margin-top: 3px;
}

.risk-box {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.85rem;
  box-shadow: var(--shadow-sm);
}

.risk-header {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.35rem;
}

.risk-icon {
  color: var(--color-earth-accent);
}

.risk-header h3 {
  font-size: 1.18rem;
  font-weight: 700;
}

.risk-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.15rem;
}

.risk-item {
  background-color: var(--color-bg-main);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.15rem;
}

.risk-label {
  display: inline-block;
  font-family: var(--font-heading);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 0.4rem;
}

.risk-mitigation {
  font-size: 0.86rem;
  color: var(--color-text-muted);
  line-height: 1.5;
}

@media (max-width: 920px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }

  .risk-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .risk-grid {
    grid-template-columns: 1fr;
  }
}
</style>
