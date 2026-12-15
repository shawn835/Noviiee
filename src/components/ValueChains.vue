<script setup>
import {
  Feather,
  Layers,
  ShieldCheck,
  Milk,
  Wheat,
  Droplets,
  Check
} from 'lucide-vue-next'
import { enterprisesData } from '../data/proposalData'

const iconMap = {
  Feather,
  Layers,
  ShieldCheck,
  Milk,
  Wheat,
  Droplets
}
</script>

<template>
  <section id="enterprises" class="enterprises-section">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">{{ enterprisesData.eyebrow }}</span>
        <h2 class="section-title">{{ enterprisesData.title }}</h2>
        <p class="section-lead">{{ enterprisesData.lead }}</p>
      </div>

      <!-- 4 Core Value Chains -->
      <div class="chains-grid">
        <article
          v-for="chain in enterprisesData.chains"
          :key="chain.id"
          class="chain-card"
        >
          <div class="chain-media">
            <img :src="chain.image" :alt="chain.imageAlt" loading="lazy" />
            <span class="chain-tag">{{ chain.tag }}</span>
          </div>

          <div class="chain-body">
            <div class="chain-head">
              <div class="chain-icon">
                <component :is="iconMap[chain.icon]" :size="20" />
              </div>
              <h3 class="chain-title">{{ chain.title }}</h3>
            </div>

            <p class="chain-summary">{{ chain.summary }}</p>

            <ul class="chain-list">
              <li v-for="activity in chain.activities" :key="activity">
                <Check :size="16" class="list-check" />
                <span>{{ activity }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <!-- 2 Supporting Infrastructure Pillars -->
      <div class="infra-grid">
        <article
          v-for="pillar in enterprisesData.infrastructure"
          :key="pillar.title"
          class="infra-card"
        >
          <div class="infra-icon">
            <component :is="iconMap[pillar.icon]" :size="24" />
          </div>
          <div>
            <h3 class="infra-title">{{ pillar.title }}</h3>
            <p class="infra-desc">{{ pillar.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enterprises-section {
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

.chains-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
}

.chain-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.chain-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.chain-media {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background-color: var(--color-primary-dark);
}

.chain-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.chain-card:hover .chain-media img {
  transform: scale(1.03);
}

.chain-tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-pill);
  background-color: rgba(20, 54, 40, 0.88);
  color: var(--color-text-inverse);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.chain-body {
  padding: 1.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  flex: 1;
}

.chain-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.chain-icon {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  background-color: var(--color-accent-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
}

.chain-title {
  font-size: 1.22rem;
  font-weight: 700;
}

.chain-summary {
  font-size: 0.94rem;
  color: var(--color-text-muted);
}

.chain-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-top: auto;
  padding-top: 0.9rem;
  border-top: 1px solid var(--color-border);
}

.chain-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.9rem;
  color: var(--color-text-main);
}

.list-check {
  flex-shrink: 0;
  color: var(--color-accent-green);
  margin-top: 3px;
}

.infra-grid {
  margin-top: 2rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.infra-card {
  background-color: var(--color-surface);
  border: 1.5px solid var(--color-primary-mid);
  border-radius: var(--radius-md);
  padding: 1.65rem;
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
  box-shadow: var(--shadow-sm);
}

.infra-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  display: grid;
  place-items: center;
}

.infra-title {
  font-size: 1.12rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
}

.infra-desc {
  font-size: 0.92rem;
  color: var(--color-text-muted);
  line-height: 1.55;
}

@media (max-width: 860px) {
  .chains-grid,
  .infra-grid {
    grid-template-columns: 1fr;
  }
}
</style>
