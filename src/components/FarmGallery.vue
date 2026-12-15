<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Camera, Expand, X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { galleryData } from '../data/proposalData'

const activeCategory = ref('all')
const lightboxIndex = ref(null)

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') return galleryData.items
  return galleryData.items.filter(
    (item) => item.category === activeCategory.value
  )
})

const currentPhoto = computed(() => {
  if (lightboxIndex.value === null) return null
  return filteredItems.value[lightboxIndex.value] || null
})

const openLightbox = (index) => {
  lightboxIndex.value = index
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxIndex.value = null
  document.body.style.overflow = ''
}

const nextPhoto = () => {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % filteredItems.value.length
}

const prevPhoto = () => {
  if (lightboxIndex.value === null) return
  lightboxIndex.value =
    (lightboxIndex.value - 1 + filteredItems.value.length) %
    filteredItems.value.length
}

const handleKeydown = (e) => {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextPhoto()
  if (e.key === 'ArrowLeft') prevPhoto()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="gallery" class="gallery-section">
    <div class="container">
      <div class="gallery-top">
        <div class="section-header">
          <span class="eyebrow">{{ galleryData.eyebrow }}</span>
          <h2 class="section-title">{{ galleryData.title }}</h2>
          <p class="section-lead">{{ galleryData.lead }}</p>
        </div>

        <div class="category-tabs" role="group" aria-label="Filter farm gallery">
          <button
            v-for="cat in galleryData.categories"
            :key="cat.key"
            type="button"
            class="cat-btn"
            :class="{ active: activeCategory === cat.key }"
            @click="activeCategory = cat.key"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div class="gallery-grid">
        <figure
          v-for="(item, index) in filteredItems"
          :key="item.id"
          class="gallery-card"
          tabindex="0"
          role="button"
          :aria-label="`View full photo: ${item.title}`"
          @click="openLightbox(index)"
          @keydown.enter.prevent="openLightbox(index)"
        >
          <div class="photo-wrap">
            <img :src="item.image" :alt="item.title" loading="lazy" />
            <span class="zoom-badge" aria-hidden="true">
              <Expand :size="16" />
            </span>
          </div>

          <figcaption class="photo-caption">
            <div class="caption-head">
              <Camera :size="15" class="cam-icon" />
              <h3>{{ item.title }}</h3>
            </div>
            <p>{{ item.caption }}</p>
          </figcaption>
        </figure>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div
      v-if="currentPhoto"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="currentPhoto.title"
      @click.self="closeLightbox"
    >
      <button
        type="button"
        class="lb-close"
        aria-label="Close photo preview"
        @click="closeLightbox"
      >
        <X :size="24" />
      </button>

      <button
        type="button"
        class="lb-nav lb-prev"
        aria-label="Previous photo"
        @click="prevPhoto"
      >
        <ChevronLeft :size="28" />
      </button>

      <div class="lb-content">
        <img :src="currentPhoto.image" :alt="currentPhoto.title" />
        <div class="lb-info">
          <h4>{{ currentPhoto.title }}</h4>
          <p>{{ currentPhoto.caption }}</p>
        </div>
      </div>

      <button
        type="button"
        class="lb-nav lb-next"
        aria-label="Next photo"
        @click="nextPhoto"
      >
        <ChevronRight :size="28" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.gallery-section {
  padding: var(--section-pad-y) 0;
  background-color: var(--color-bg-main);
}

.gallery-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  margin-bottom: 2.75rem;
}

.section-header {
  max-width: 620px;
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
  margin-bottom: 0.75rem;
}

.section-lead {
  font-size: 1.05rem;
  color: var(--color-text-muted);
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.cat-btn {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.cat-btn:hover {
  border-color: var(--color-accent-green);
  color: var(--color-primary);
}

.cat-btn.active {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.gallery-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.gallery-card:hover,
.gallery-card:focus-visible {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  outline: 2px solid var(--color-accent-green);
}

.photo-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: var(--color-primary-dark);
}

.photo-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.gallery-card:hover .photo-wrap img {
  transform: scale(1.04);
}

.zoom-badge {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-pill);
  background-color: rgba(20, 54, 40, 0.85);
  color: var(--color-text-inverse);
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.gallery-card:hover .zoom-badge,
.gallery-card:focus-visible .zoom-badge {
  opacity: 1;
}

.photo-caption {
  padding: 1.15rem 1.25rem;
}

.caption-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.35rem;
}

.cam-icon {
  flex-shrink: 0;
  color: var(--color-accent-green);
}

.caption-head h3 {
  font-size: 1rem;
  font-weight: 700;
}

.photo-caption p {
  font-size: 0.86rem;
  color: var(--color-text-muted);
  line-height: 1.45;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  background-color: rgba(15, 32, 24, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.lb-content {
  max-width: 880px;
  width: 100%;
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.lb-content img {
  width: 100%;
  max-height: 70vh;
  object-fit: cover;
}

.lb-info {
  padding: 1.15rem 1.5rem;
}

.lb-info h4 {
  font-size: 1.12rem;
  margin-bottom: 0.25rem;
}

.lb-info p {
  font-size: 0.92rem;
  color: var(--color-text-muted);
}

.lb-close,
.lb-nav {
  position: fixed;
  background-color: rgba(255, 255, 255, 0.14);
  color: var(--color-text-inverse);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: var(--radius-pill);
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.lb-close:hover,
.lb-nav:hover {
  background-color: var(--color-accent-green);
}

.lb-close {
  top: 1.25rem;
  right: 1.25rem;
}

.lb-prev {
  left: 1.25rem;
}

.lb-next {
  right: 1.25rem;
}

@media (max-width: 920px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 580px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }

  .lb-prev {
    left: 0.65rem;
  }

  .lb-next {
    right: 0.65rem;
  }
}
</style>
