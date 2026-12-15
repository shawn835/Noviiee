<script setup>
import {
  Building2,
  Bird,
  LandPlot,
  Award,
  Users,
  CheckCircle2
} from 'lucide-vue-next'
import { aboutData } from '../data/proposalData'

const factIcons = {
  Building2,
  Bird,
  LandPlot,
  Award
}
</script>

<template>
  <section id="about" class="about-section">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">{{ aboutData.eyebrow }}</span>
        <h2 class="section-title">{{ aboutData.title }}</h2>
        <p class="section-lead">{{ aboutData.lead }}</p>
      </div>

      <div class="about-grid">
        <!-- Left: Company Credentials & Strategic Fit -->
        <div class="facts-grid">
          <article
            v-for="fact in aboutData.companyFacts"
            :key="fact.label"
            class="fact-card"
          >
            <div class="fact-icon">
              <component :is="factIcons[fact.icon]" :size="20" />
            </div>
            <span class="fact-label">{{ fact.label }}</span>
            <h3 class="fact-value">{{ fact.value }}</h3>
          </article>
        </div>

        <!-- Right: Women & Youth Empowerment Spotlight -->
        <aside class="empowerment-card">
          <div class="empowerment-top">
            <span class="emp-badge">
              <Users :size="15" />
              {{ aboutData.empowerment.badge }}
            </span>
            <h3 class="emp-heading">{{ aboutData.empowerment.heading }}</h3>
            <p class="emp-summary">{{ aboutData.empowerment.summary }}</p>
          </div>

          <ul class="emp-list">
            <li
              v-for="item in aboutData.empowerment.pillars"
              :key="item"
              class="emp-item"
            >
              <CheckCircle2 :size="18" class="check-icon" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  padding: var(--section-pad-y) 0;
  background-color: var(--color-bg-main);
}

.section-header {
  max-width: 680px;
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

.about-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2rem;
  align-items: stretch;
}

.facts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.fact-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform var(--transition-fast), border-color var(--transition-fast);
}

.fact-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent-green);
}

.fact-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background-color: var(--color-accent-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
  margin-bottom: 1rem;
}

.fact-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.35rem;
}

.fact-value {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-primary);
}

.empowerment-card {
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
}

.emp-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-pill);
  background-color: rgba(216, 243, 220, 0.16);
  color: var(--color-accent-soft);
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.emp-heading {
  color: var(--color-text-inverse);
  font-size: 1.45rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.emp-summary {
  font-size: 0.96rem;
  color: rgba(255, 255, 255, 0.88);
  line-height: 1.6;
}

.emp-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
}

.emp-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.92rem;
  color: var(--color-text-inverse);
}

.check-icon {
  flex-shrink: 0;
  color: var(--color-accent-soft);
  margin-top: 2px;
}

@media (max-width: 920px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 540px) {
  .facts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
