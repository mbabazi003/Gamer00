<template>
  <section class="settings-page">
    <div class="settings-header">
      <p class="eyebrow">Preferences</p>
      <h1>App Settings</h1>
      <p class="subtitle">Choose how the app looks and behaves. Your selections are saved in this browser.</p>
    </div>

    <div class="settings-grid">
      <div class="settings-card">
        <h2>Appearance</h2>

        <div class="option-block">
          <label for="theme-select">Theme mode</label>
          <select id="theme-select" v-model="settings.theme" @change="saveSettings">
            <option value="light">Bright Mode</option>
            <option value="dark">Dark Mode</option>
          </select>
        </div>

        <div class="option-block">
          <label for="accent-select">Accent color</label>
          <select id="accent-select" v-model="settings.accent" @change="saveSettings">
            <option value="teal">Teal</option>
            <option value="blue">Blue</option>
            <option value="orange">Orange</option>
          </select>
        </div>

        <div class="toggle-row">
          <div>
            <strong>Compact layout</strong>
            <p>Use tighter spacing for cards and tables.</p>
          </div>
          <input v-model="settings.compactMode" type="checkbox" @change="saveSettings" />
        </div>
      </div>

      <div class="settings-card">
        <h2>General</h2>

        <div class="toggle-row">
          <div>
            <strong>Email notifications</strong>
            <p>Receive updates and reminders by email.</p>
          </div>
          <input v-model="settings.notifications" type="checkbox" @change="saveSettings" />
        </div>

        <div class="option-block">
          <label for="language-select">Language</label>
          <select id="language-select" v-model="settings.language" @change="saveSettings">
            <option value="english">English</option>
            <option value="french">French</option>
            <option value="dutch">Dutch</option>
          </select>
        </div>

        <div class="option-block">
          <label for="font-size-select">Font size</label>
          <select id="font-size-select" v-model="settings.fontSize" @change="saveSettings">
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>
      </div>
    </div>

    <div class="preview-card" :class="{ compact: settings.compactMode }">
      <div class="preview-top">
        <div>
          <p class="preview-label">Live preview</p>
          <h2>Current Setup</h2>
        </div>
        <span class="status-pill">{{ settings.theme === 'dark' ? 'Dark active' : 'Light active' }}</span>
      </div>

      <div class="preview-content">
        <p><strong>Theme:</strong> {{ settings.theme }}</p>
        <p><strong>Accent:</strong> {{ settings.accent }}</p>
        <p><strong>Language:</strong> {{ settings.language }}</p>
        <p><strong>Notifications:</strong> {{ settings.notifications ? 'On' : 'Off' }}</p>
        <p><strong>Font size:</strong> {{ settings.fontSize }}</p>
      </div>
    </div>
  </section>
</template>

<script>
const STORAGE_KEY = 'app-settings'

export default {
  name: 'SettingPage',

  data() {
    return {
      settings: {
        theme: 'light',
        accent: 'teal',
        compactMode: false,
        notifications: true,
        language: 'english',
        fontSize: 'medium'
      }
    }
  },

  mounted() {
    this.loadSettings()
    this.applySettings()
  },

  methods: {
    loadSettings() {
      const savedSettings = localStorage.getItem(STORAGE_KEY)

      if (!savedSettings) {
        return
      }

      this.settings = {
        ...this.settings,
        ...JSON.parse(savedSettings)
      }
    },

    saveSettings() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings))
      this.applySettings()
    },

    applySettings() {
      document.body.classList.toggle('theme-dark', this.settings.theme === 'dark')
      document.body.classList.toggle('theme-light', this.settings.theme === 'light')
      document.body.classList.toggle('compact-mode', this.settings.compactMode)
      document.body.dataset.accent = this.settings.accent
      document.body.dataset.fontSize = this.settings.fontSize
    }
  }
}
</script>

<style scoped>
.settings-page {
  margin: 0 auto;
  max-width: 1080px;
  padding: 2rem 1rem 3rem;
}

.settings-header {
  margin-bottom: 1.5rem;
}

.eyebrow {
  color: #0f766e;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}

h1,
h2 {
  color: var(--page-heading, #1f2937);
}

.subtitle {
  color: var(--page-muted, #6b7280);
  margin-top: 0.5rem;
  max-width: 680px;
}

.settings-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.settings-card,
.preview-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e5e7eb);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
  padding: 1.5rem;
}

.settings-card h2,
.preview-card h2 {
  margin-bottom: 1.2rem;
}

.option-block {
  display: grid;
  gap: 0.45rem;
  margin-bottom: 1.2rem;
}

.option-block label,
.toggle-row strong,
.preview-label {
  color: var(--page-text, #111827);
}

.option-block select {
  background: var(--input-bg, #ffffff);
  border: 1px solid var(--input-border, #cbd5e1);
  border-radius: 10px;
  color: var(--page-text, #111827);
  padding: 0.8rem 0.9rem;
}

.toggle-row {
  align-items: center;
  background: var(--surface-bg, #f8fafc);
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
}

.toggle-row p {
  color: var(--page-muted, #6b7280);
  margin: 0.3rem 0 0;
}

input[type='checkbox'] {
  accent-color: var(--accent-color, #0f766e);
  height: 1.2rem;
  width: 1.2rem;
}

.preview-card {
  margin-top: 1.5rem;
}

.preview-card.compact {
  padding: 1rem;
}

.preview-top {
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.preview-label {
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
  text-transform: uppercase;
}

.status-pill {
  background: rgba(15, 118, 110, 0.14);
  border-radius: 999px;
  color: var(--accent-color, #0f766e);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.5rem 0.85rem;
}

.preview-content {
  color: var(--page-muted, #6b7280);
  display: grid;
  gap: 0.6rem;
  margin-top: 1rem;
}

.preview-content p {
  margin: 0;
}
</style>
