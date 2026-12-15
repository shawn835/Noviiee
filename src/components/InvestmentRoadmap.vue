<script setup>
import { ref, computed } from 'vue'
import { Wallet, Calendar, CheckCircle2, Info } from 'lucide-vue-next'
import { financialsData } from '../data/proposalData'

const activeFilter = ref('all')
const activePhaseIndex = ref(0)

const filters = [
  { key: 'all', label: 'All Lines (10)' },
  { key: 'livestock', label: 'Livestock & Poultry' },
  { key: 'infrastructure', label: 'Housing & Water' },
  { key: 'operations', label: 'Feed, Health & Market' },
  { key: 'capital', label: 'Working Capital' }
]

const formatKes = (num) => `KSh ${num.toLocaleString('en-KE')}`

const getShare = (amount) =>
  ((amount / financialsData.totalBudget) * 100).toFixed(1)

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') return financialsData.budgetItems
  return financialsData.budgetItems.filter(
    (item) => item.group === activeFilter.value
  )
})

const selectedPhase = computed(
  () => financialsData.phases[activePhaseIndex.value]
)
</script>

<template>
  <section id="financials" class="financials-section">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">{{ financialsData.eyebrow }}</span>
        <h2 class="section-title">{{ financialsData.title }}</h2>
        <p class="section-lead">{{ financialsData.lead }}</p>
      </div>

      <div class="financials-grid">
        <!-- Left: Budget Allocation -->
        <div class="budget-panel">
          <div class="panel-header">
            <div class="panel-title-wrap">
              <Wallet :size="20" class="panel-icon" />
              <h3>Proposed Budget Breakdown</h3>
            </div>
            <span class="total-pill">Total: {{ formatKes(financialsData.totalBudget) }}</span>
          </div>

          <div class="filter-bar" role="group" aria-label="Filter budget items">
            <button
              v-for="f in filters"
              :key="f.key"
              type="button"
              class="filter-btn"
              :class="{ active: activeFilter === f.key }"
              @click="activeFilter = f.key"
            >
              {{ f.label }}
            </button>
          </div>

          <div class="budget-list">
            <div
              v-for="item in filteredItems"
              :key="item.id"
              class="budget-row"
            >
              <div class="budget-row-top">
                <span class="budget-name">{{ item.component }}</span>
                <span class="budget-amount">
                  {{ formatKes(item.amount) }}
                  <small>({{ getShare(item.amount) }}%)</small>
                </span>
              </div>
              <div class="progress-track">
                <div
                  class="progress-fill"
                  :style="{ width: `${getShare(item.amount)}%` }"
                />
              </div>
            </div>
          </div>

          <p class="budget-note">
            <Info :size="16" class="note-icon" />
            <span>{{ financialsData.budgetNote }}</span>
          </p>
        </div>

        <!-- Right: 24-Month Implementation Timeline & Outcomes -->
        <div class="timeline-col">
          <div class="timeline-panel">
            <div class="panel-header">
              <div class="panel-title-wrap">
                <Calendar :size="20" class="panel-icon" />
                <h3>24-Month Implementation Timeline</h3>
              </div>
            </div>

            <div class="phase-tabs" role="tablist" aria-label="Implementation phases">
              <button
                v-for="(phase, idx) in financialsData.phases"
                :key="phase.id"
                type="button"
                role="tab"
                :aria-selected="activePhaseIndex === idx"
                class="phase-tab"
                :class="{ active: activePhaseIndex === idx }"
                @click="activePhaseIndex = idx"
              >
                {{ phase.period }}
              </button>
            </div>

            <div class="phase-detail">
              <span class="phase-period-label">{{ selectedPhase.period }}</span>
              <h4 class="phase-heading">{{ selectedPhase.title }}</h4>
              <ul class="phase-list">
                <li
                  v-for="point in selectedPhase.deliverables"
                  :key="point"
                >
                  <CheckCircle2 :size="17" class="phase-check" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="outcomes-card">
            <h4>Expected Project Outcomes</h4>
            <div class="outcomes-grid">
              <div
                v-for="outcome in financialsData.outcomes"
                :key="outcome"
                class="outcome-chip"
              >
                {{ outcome }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.financials-section {
  padding: var(--section-pad-y) 0;
  background-color: var(--color-bg-main);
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

.financials-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 2rem;
  align-items: start;
}

.budget-panel,
.timeline-panel,
.outcomes-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
}

.panel-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.panel-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.panel-icon {
  color: var(--color-accent-green);
}

.panel-header h3 {
  font-size: 1.2rem;
  font-weight: 700;
}

.total-pill {
  background-color: var(--color-earth-soft);
  color: var(--color-earth-accent);
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-pill);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.5rem;
}

.filter-btn {
  padding: 0.4rem 0.8rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-alt);
  color: var(--color-text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-btn:hover {
  border-color: var(--color-accent-green);
  color: var(--color-primary);
}

.filter-btn.active {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

.budget-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.budget-row-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
  font-size: 0.92rem;
}

.budget-name {
  font-weight: 600;
  color: var(--color-text-main);
}

.budget-amount {
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--color-primary);
  white-space: nowrap;
}

.budget-amount small {
  font-weight: 500;
  color: var(--color-text-muted);
}

.progress-track {
  width: 100%;
  height: 7px;
  border-radius: var(--radius-pill);
  background-color: var(--color-bg-alt);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: var(--radius-pill);
  background-color: var(--color-accent-green);
  transition: width var(--transition-base);
}

.budget-note {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.82rem;
  color: var(--color-text-muted);
  line-height: 1.5;
}

.note-icon {
  flex-shrink: 0;
  color: var(--color-primary-mid);
  margin-top: 2px;
}

.timeline-col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.phase-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.25rem;
}

.phase-tab {
  padding: 0.45rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-main);
  color: var(--color-text-muted);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.phase-tab.active {
  background-color: var(--color-accent-soft);
  border-color: var(--color-accent-green);
  color: var(--color-primary);
}

.phase-detail {
  background-color: var(--color-bg-alt);
  border-radius: var(--radius-md);
  padding: 1.25rem;
}

.phase-period-label {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-accent-green);
}

.phase-heading {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0.25rem 0 0.9rem;
}

.phase-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.phase-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.9rem;
  color: var(--color-text-main);
}

.phase-check {
  flex-shrink: 0;
  color: var(--color-primary-mid);
  margin-top: 2px;
}

.outcomes-card h4 {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.9rem;
}

.outcomes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.65rem;
}

.outcome-chip {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.65rem 0.8rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--color-primary);
}

@media (max-width: 960px) {
  .financials-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .outcomes-grid {
    grid-template-columns: 1fr;
  }
}
</style>
