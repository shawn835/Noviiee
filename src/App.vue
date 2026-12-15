<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutImpact from './components/AboutImpact.vue'
import ValueChains from './components/ValueChains.vue'
import FarmGallery from './components/FarmGallery.vue'

import SustainabilityGovernance from './components/SustainabilityGovernance.vue'
import PartnershipFooter from './components/PartnershipFooter.vue'
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <AboutImpact />
    <ValueChains />
    <FarmGallery />

    <SustainabilityGovernance />
    <PartnershipFooter />
  </main>
</template>
