<script setup>
import { reactive, ref, computed } from 'vue'
import {
  Handshake,
  Store,
  FileCheck2,
  Send,
  CheckCircle2,
  Sprout,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  AlertCircle
} from 'lucide-vue-next'
import { partnerData, navLinks } from '../data/proposalData'

const form = reactive({
  name: '',
  organization: '',
  email: '',
  interest: partnerData.partnershipTypes[0],
  message: ''
})

const submitted = ref(false)
const formError = ref('')
const nameInput = ref(null)
const emailInput = ref(null)

const isFormValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return form.name.trim().length > 0 && emailRegex.test(form.email.trim())
})

const whatsappUrl = computed(() => {
  const text = [
    'Hello Noviiee Adventures Co. Ltd,',
    `Name: ${form.name.trim() || 'Prospective Partner'}`,
    form.organization.trim() ? `Organization: ${form.organization.trim()}` : '',
    `Interest: ${form.interest}`,
    form.message.trim() ? `Details: ${form.message.trim()}` : ''
  ]
    .filter(Boolean)
    .join('\n')

  return `https://wa.me/${partnerData.contact.whatsappNumber}?text=${encodeURIComponent(text)}`
})
const validateForm = () => {
  formError.value = ''

  if (!form.name.trim()) {
    formError.value = 'Please enter your name before sending an inquiry.'
    nameInput.value?.focus()
    return false
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
    formError.value = 'Please enter a valid email address before sending an inquiry.'
    emailInput.value?.focus()
    return false
  }

  return true
}

const handleSubmit = () => {
  if (!validateForm()) return

  const subject = `Partnership Inquiry (${form.interest}) - ${form.organization.trim() || form.name.trim()}`
  const body = [
    `Name: ${form.name.trim()}`,
    `Organization: ${form.organization.trim() || 'N/A'}`,
    `Email: ${form.email.trim()}`,
    `Partnership Track: ${form.interest}`,
    '',
    'Message:',
    form.message.trim() || 'Interested in discussing partnership / due diligence.'
  ].join('\n')

  window.location.href = `mailto:${partnerData.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  submitted.value = true
}

const handleWhatsApp = () => {
  if (!validateForm()) return
  window.open(whatsappUrl.value, '_blank', 'noopener,noreferrer')
  submitted.value = true
}

const resetForm = () => {
  form.name = ''
  form.organization = ''
  form.email = ''
  form.interest = partnerData.partnershipTypes[0]
  form.message = ''
  formError.value = ''
  submitted.value = false
}
</script>

<template>
  <section id="partner" class="partner-section">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">{{ partnerData.eyebrow }}</span>
        <h2 class="section-title">{{ partnerData.title }}</h2>
        <p class="section-lead">{{ partnerData.lead }}</p>
      </div>

      <div class="partner-grid">
        <!-- Left: Contact Info, Commercial Model & Declaration -->
        <div class="partner-info">
          <div class="info-card">
            <div class="info-head">
              <Phone :size="20" class="info-icon" />
              <h3>Direct Contact Information</h3>
            </div>

            <ul class="contact-list">
              <li>
                <MapPin :size="17" class="contact-bullet" />
                <span>{{ partnerData.contact.location }}</span>
              </li>
              <li>
                <Mail :size="17" class="contact-bullet" />
                <a :href="`mailto:${partnerData.contact.email}`">
                  {{ partnerData.contact.email }}
                </a>
              </li>
              <li>
                <Phone :size="17" class="contact-bullet" />
                <a :href="`tel:${partnerData.contact.phoneDisplay.replace(/\s+/g, '')}`">
                  {{ partnerData.contact.phoneDisplay }}
                </a>
              </li>
            </ul>
          </div>

          <div class="info-card">
            <div class="info-head">
              <Store :size="20" class="info-icon" />
              <h3>Revenue Streams &amp; Off-Take</h3>
            </div>

            <div class="streams-wrap">
              <span
                v-for="stream in partnerData.revenueStreams"
                :key="stream"
                class="stream-tag"
              >
                {{ stream }}
              </span>
            </div>

            <p class="buyers-note">
              <strong>Target Buyers:</strong> {{ partnerData.targetBuyers }}
            </p>
          </div>

          <div class="declaration-card">
            <div class="decl-top">
              <FileCheck2 :size="20" />
              <span>Official Declaration • {{ partnerData.declaration.date }}</span>
            </div>
            <p class="decl-text">{{ partnerData.declaration.statement }}</p>
            <div class="decl-meta">
              <strong>{{ partnerData.declaration.company }}</strong>
              <span>{{ partnerData.declaration.location }}</span>
            </div>
          </div>
        </div>

        <!-- Right: Simple Inquiry Form -->
        <div class="form-card">
          <div class="form-head">
            <Handshake :size="22" class="form-icon" />
            <div>
              <h3>Send a Partnership Inquiry</h3>
              <p>Reach out for grant due diligence, investment, or produce supply.</p>
            </div>
          </div>

          <div v-if="submitted" class="success-box" role="status">
            <CheckCircle2 :size="36" class="success-icon" />
            <h4>Inquiry Ready to Send</h4>
            <p>
              Thank you, <strong>{{ form.name }}</strong>. Your email draft to
              <strong>{{ partnerData.contact.email }}</strong> has been prepared, or you
              can message our team directly on WhatsApp below.
            </p>
            <div class="success-actions">
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                <MessageCircle :size="17" />
                <span>Send via WhatsApp</span>
              </a>
              <button type="button" class="btn btn-outline" @click="resetForm">
                Reset Form
              </button>
            </div>
          </div>

          <form v-else class="inquiry-form" novalidate @submit.prevent="handleSubmit">
  <p v-if="formError" class="form-error" role="alert">
    <AlertCircle :size="16" />
    <span>{{ formError }}</span>
  </p>

  <div class="form-row">
    <label class="field">
      <span>Your Name *</span>
      <input
        ref="nameInput"
        v-model="form.name"
        type="text"
        required
        placeholder="e.g. Grace Wanjiku"
        @input="formError = ''"
      />
    </label>

    <label class="field">
      <span>Organization / Business</span>
      <input
        v-model="form.organization"
        type="text"
        placeholder="e.g. Agribusiness Fund / Hotel"
      />
    </label>
  </div>

  <div class="form-row">
    <label class="field">
      <span>Email Address *</span>
      <input
        ref="emailInput"
        v-model="form.email"
        type="email"
        required
        placeholder="name@organization.org"
        @input="formError = ''"
      />
    </label>

    <label class="field">
      <span>Partnership Interest</span>
      <select v-model="form.interest">
        <option
          v-for="option in partnerData.partnershipTypes"
          :key="option"
          :value="option"
        >
          {{ option }}
        </option>
      </select>
    </label>
  </div>

  <label class="field">
    <span>Message</span>
    <textarea
      v-model="form.message"
      rows="4"
      placeholder="Share details on grant guidelines, site visits, or off-take orders..."
    />
  </label>

  <div class="form-actions">
  <button
    type="submit"
    class="btn btn-primary submit-btn"
    :disabled="!isFormValid"
  >
    <Send :size="17" />
    <span>Send via Email</span>
  </button>

  <button
    type="button"
    class="btn btn-outline whatsapp-btn"
    :disabled="!isFormValid"
    @click="handleWhatsApp"
  >
    <MessageCircle :size="17" />
    <span>WhatsApp</span>
  </button>
</div>
</form>
        </div>
      </div>
    </div>
  </section>

  <!-- Site Footer -->
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <div class="footer-logo">
          <Sprout :size="20" />
          <span>Noviiee Adventures Co. Ltd</span>
        </div>
        <p class="footer-loc">
          <MapPin :size="15" />
          <span>{{ partnerData.contact.location }}</span>
        </p>
      </div>

      <nav class="footer-nav" aria-label="Footer Navigation">
        <a v-for="link in navLinks" :key="link.id" :href="`#${link.id}`">
          {{ link.label }}
        </a>
        <a href="#partner">Partner With Us</a>
      </nav>

      <p class="footer-copy">
        © 2026 Noviiee Adventures Co. Ltd • Integrated Poultry &amp; Mixed Livestock Project
      </p>
    </div>
  </footer>
</template>

<style scoped>
.partner-section {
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

.partner-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 2rem;
  align-items: start;
}

.partner-info {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.info-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 1.75rem;
  box-shadow: var(--shadow-sm);
}

.info-head {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.info-icon {
  color: var(--color-accent-green);
}

.info-head h3 {
  font-size: 1.12rem;
  font-weight: 700;
}

.contact-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.contact-list li {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.94rem;
  color: var(--color-text-main);
}

.contact-list a {
  font-weight: 600;
  color: var(--color-primary);
}

.contact-list a:hover {
  text-decoration: underline;
}

.contact-bullet {
  flex-shrink: 0;
  color: var(--color-accent-green);
}

.streams-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.stream-tag {
  background-color: var(--color-accent-soft);
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.35rem 0.8rem;
  border-radius: var(--radius-pill);
}

.buyers-note {
  font-size: 0.88rem;
  color: var(--color-text-muted);
  line-height: 1.55;
}

.declaration-card {
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  padding: 1.65rem 1.75rem;
  box-shadow: var(--shadow-md);
}

.decl-top {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-accent-soft);
  margin-bottom: 0.75rem;
}

.decl-text {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1rem;
}

.decl-meta {
  padding-top: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  display: flex;
  flex-direction: column;
  font-size: 0.88rem;
}

.decl-meta span {
  opacity: 0.82;
  font-size: 0.82rem;
}

.form-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: var(--shadow-sm);
}

.form-head {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
  margin-bottom: 1.5rem;
}

.form-icon {
  flex-shrink: 0;
  color: var(--color-primary);
  margin-top: 2px;
}

.form-head h3 {
  font-size: 1.22rem;
  font-weight: 700;
  margin-bottom: 0.2rem;
}

.form-head p {
  font-size: 0.88rem;
  color: var(--color-text-muted);
}

.inquiry-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
.form-error {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius-sm);
  background-color: var(--color-earth-soft);
  border: 1px solid var(--color-earth-accent);
  color: var(--color-text-main);
  font-size: 0.85rem;
  font-weight: 600;
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field span {
  font-size: 0.83rem;
  font-weight: 600;
  color: var(--color-text-main);
}

.field input,
.field select,
.field textarea {
  width: 100%;
  padding: 0.72rem 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-main);
  font-family: var(--font-body);
  font-size: 0.92rem;
  color: var(--color-text-main);
  transition: border-color var(--transition-fast);
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--color-accent-green);
  background-color: var(--color-surface);
}

.form-actions {
  display: flex;
  gap: 0.85rem;
  margin-top: 0.35rem;
}

.submit-btn {
  flex: 1;
}

.whatsapp-btn {
  flex-shrink: 0;
}

.success-box {
  text-align: center;
  padding: 2rem 1rem;
  background-color: var(--color-bg-alt);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.success-icon {
  color: var(--color-accent-green);
}

.success-box p {
  font-size: 0.93rem;
  color: var(--color-text-muted);
  max-width: 44ch;
}

.success-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.4rem;
}

.site-footer {
  background-color: var(--color-primary-dark);
  color: var(--color-text-inverse);
  padding: 2.75rem 0;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.footer-brand {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.1rem;
}

.footer-loc {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.88rem;
  color: var(--color-accent-soft);
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.35rem;
  padding: 1.1rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.88rem;
}

.footer-nav a {
  color: rgba(255, 255, 255, 0.85);
  transition: color var(--transition-fast);
}

.footer-nav a:hover {
  color: var(--color-accent-soft);
}

.footer-copy {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.68);
}

.submit-btn:disabled,
.whatsapp-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 920px) {
  .partner-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 580px) {
  .form-row,
  .form-actions {
    grid-template-columns: 1fr;
    flex-direction: column;
  }
}
</style>
