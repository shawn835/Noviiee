<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Sprout, Menu, X } from 'lucide-vue-next'
import { navLinks, heroData } from '../data/proposalData'


const activeSection = ref('overview')
const mobileMenuOpen = ref(false)
let observer = null

const toggleMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMenu = () => {
  mobileMenuOpen.value = false
}

onMounted(() => {
  const sections = document.querySelectorAll('section[id]')
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      })
    },
    { rootMargin: '-35% 0px -55% 0px' }
  )

  sections.forEach((sec) => observer.observe(sec))
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <header class="navbar">
    <div class="container nav-inner">
      <a href="#overview" class="brand" @click="closeMenu">
        <span class="brand-icon">
          <Sprout :size="22" />
        </span>
        <div class="brand-text">
          <span class="brand-name">{{ heroData.companyName }}</span>
          <span class="brand-sub">Naivasha Agribusiness</span>
        </div>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav-link"
          :class="{ active: activeSection === link.id }"
        >
          {{ link.label }}
        </a>
        <a href="#partner" class="btn btn-primary nav-cta">Partner With Us</a>
      </nav>

      <button
        class="mobile-toggle"
        type="button"
        :aria-expanded="mobileMenuOpen"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <X v-if="mobileMenuOpen" :size="24" />
        <Menu v-else :size="24" />
      </button>
    </div>

    <div v-if="mobileMenuOpen" class="mobile-drawer">
      <a
        v-for="link in navLinks"
        :key="link.id"
        :href="`#${link.id}`"
        class="mobile-link"
        :class="{ active: activeSection === link.id }"
        @click="closeMenu"
      >
        {{ link.label }}
      </a>
      <a href="#partner" class="btn btn-primary mobile-cta" @click="closeMenu">
        Partner With Us
      </a>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--nav-height);
  background-color: rgba(250, 249, 245, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
}

.nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  display: grid;
  place-items: center;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1rem;
  color: var(--color-primary);
  line-height: 1.15;
}

.brand-sub {
  font-size: 0.75rem;
  color: var(--color-accent-green);
  font-weight: 600;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-muted);
  position: relative;
  padding: 0.35rem 0;
  transition: color var(--transition-fast);
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary);
  font-weight: 600;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2.5px;
  border-radius: var(--radius-pill);
  background-color: var(--color-accent-green);
}

.nav-cta {
  padding: 0.6rem 1.2rem;
  font-size: 0.875rem;
}

.mobile-toggle {
  display: none;
  background: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.45rem;
  color: var(--color-primary);
  cursor: pointer;
}

.mobile-drawer {
  display: none;
}

@media (max-width: 920px) {
  .desktop-nav {
    display: none;
  }

  .mobile-toggle {
    display: grid;
    place-items: center;
  }

  .mobile-drawer {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    background-color: var(--color-surface);
    padding: 1.25rem;
    border-bottom: 1px solid var(--color-border);
    box-shadow: var(--shadow-md);
  }

  .mobile-link {
    padding: 0.65rem 0.75rem;
    border-radius: var(--radius-sm);
    font-weight: 500;
    color: var(--color-text-main);
  }

  .mobile-link.active {
    background-color: var(--color-accent-soft);
    color: var(--color-primary);
    font-weight: 600;
  }

  .mobile-cta {
    margin-top: 0.5rem;
    width: 100%;
  }
}
</style>
