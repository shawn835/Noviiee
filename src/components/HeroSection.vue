<script setup>
import { MapPin, Droplets, Sprout, Users, ArrowRight } from 'lucide-vue-next'
import { heroData } from '../data/proposalData'

const iconMap = {
  MapPin,
  Droplets,
  Sprout,
  Users
}
</script>

<template>
  <section id="overview" class="hero">
    <div class="container">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="location-pill">
            <MapPin :size="15" />
            <span>{{ heroData.location }}</span>
          </div>

          <h1 class="hero-title">{{ heroData.headline }}</h1>
          <p class="hero-subtitle">{{ heroData.subheadline }}</p>

          <div class="hero-actions">
            <a href="#enterprises" class="btn btn-primary">
              <span>Explore Value Chains</span>
              <ArrowRight :size="18" />
            </a>
            <a href="#financials" class="btn btn-outline">View KSh 8M Plan</a>
          </div>
        </div>

        <div class="hero-media">
          <div class="image-frame">
            <img :src="heroData.heroImage" :alt="heroData.heroImageAlt" />
          </div>

          <div class="funding-card">
            <span class="funding-tag">{{ heroData.durationBadge }}</span>
            <strong class="funding-amount">{{ heroData.fundingBadge }}</strong>
            <span class="funding-note">Aligned with KeLCoP Naivasha Priorities</span>
          </div>
        </div>
      </div>

      <div class="highlights-grid">
        <article
          v-for="item in heroData.highlights"
          :key="item.value"
          class="highlight-card"
        >
          <div class="highlight-icon">
            <component :is="iconMap[item.icon]" :size="22" />
          </div>
          <div>
            <h2 class="highlight-value">{{ item.value }}</h2>
            <p class="highlight-label">{{ item.label }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 3.5rem 0 var(--section-pad-y);
  background: linear-gradient(
    180deg,
    var(--color-bg-alt) 0%,
    var(--color-bg-main) 100%
  );
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 3rem;
}

.location-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.95rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-accent-soft);
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
}

.hero-title {
  font-size: clamp(2.1rem, 3.6vw, 3.1rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 1.15rem;
}

.hero-subtitle {
  font-size: 1.08rem;
  color: var(--color-text-muted);
  max-width: 58ch;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.hero-media {
  position: relative;
}

.image-frame {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  border: 4px solid var(--color-surface);
  aspect-ratio: 4 / 3;
}

.image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.funding-card {
  position: absolute;
  bottom: -1.25rem;
  left: 1.25rem;
  right: 1.25rem;
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  padding: 1rem 1.25rem;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.funding-tag {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-accent-soft);
  font-weight: 600;
}

.funding-amount {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  font-weight: 700;
}

.funding-note {
  font-size: 0.82rem;
  opacity: 0.88;
}

.highlights-grid {
  margin-top: 4rem;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
}

.highlight-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  box-shadow: var(--shadow-sm);
}

.highlight-icon {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-sm);
  background-color: var(--color-accent-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
}

.highlight-value {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.2rem;
}

.highlight-label {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.4;
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .highlights-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .highlights-grid {
    grid-template-columns: 1fr;
  }

  .funding-card {
    position: static;
    margin-top: 1rem;
  }
}
</style>
