<template>
  <div id="app-container">
    <NavBar />
    <router-view />
    <FooterPage />
  </div>
</template>

<script>
import FooterPage from './components/footerpage.vue'
import NavBar from './components/Navbar.vue'

export default {
  name: 'App',
  components: {
    NavBar,
    FooterPage
  },
  methods: {
    applyRouteScrollLock(route) {
      document.body.style.overflowY = route.meta && route.meta.lockScroll ? 'hidden' : ''
    }
  },
  watch: {
    $route: {
      immediate: true,
      handler(route) {
        this.applyRouteScrollLock(route)
      }
    }
  },
  mounted() {
    const savedSettings = localStorage.getItem('app-settings')

    if (!savedSettings) {
      document.body.classList.add('theme-light')
      document.body.dataset.accent = 'teal'
      document.body.dataset.fontSize = 'medium'
      return
    }

    const settings = JSON.parse(savedSettings)

    document.body.classList.toggle('theme-dark', settings.theme === 'dark')
    document.body.classList.toggle('theme-light', settings.theme !== 'dark')
    document.body.classList.toggle('compact-mode', Boolean(settings.compactMode))
    document.body.dataset.accent = settings.accent || 'teal'
    document.body.dataset.fontSize = settings.fontSize || 'medium'
  },
  beforeUnmount() {
    document.body.style.overflowY = ''
  }
}
</script>

<style>
body {
  background: var(--app-bg, #f4f7fb);
  color: var(--page-text, #111827);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
  transition: background 0.25s ease, color 0.25s ease;
}

body.theme-light {
  --app-bg: #f4f7fb;
  --page-text: #111827;
  --page-heading: #1f2937;
  --page-muted: #6b7280;
  --card-bg: #ffffff;
  --card-border: #e5e7eb;
  --surface-bg: #f8fafc;
  --input-bg: #ffffff;
  --input-border: #cbd5e1;
  --nav-bg: #ffffff;
  --nav-text: #1f2937;
  --nav-border: #dbe4ee;
  --footer-bg: #eaf0f6;
  --footer-text: #475569;
  --alert-bg: #fff7d6;
  --alert-border: #f1df8b;
  --danger-text: #b91c1c;
}

body.theme-dark {
  --app-bg: #0f172a;
  --page-text: #e5eef8;
  --page-heading: #f8fafc;
  --page-muted: #94a3b8;
  --card-bg: #111c34;
  --card-border: #25324a;
  --surface-bg: #16233d;
  --input-bg: #0f172a;
  --input-border: #334155;
  --nav-bg: #111c34;
  --nav-text: #e5eef8;
  --nav-border: #25324a;
  --footer-bg: #111827;
  --footer-text: #cbd5e1;
  --alert-bg: #3f3410;
  --alert-border: #6f5b16;
  --danger-text: #fca5a5;
}

body[data-accent='teal'] {
  --accent-color: #0f766e;
}

body[data-accent='blue'] {
  --accent-color: #2563eb;
}

body[data-accent='orange'] {
  --accent-color: #ea580c;
}

body[data-font-size='small'] {
  font-size: 14px;
}

body[data-font-size='medium'] {
  font-size: 16px;
}

body[data-font-size='large'] {
  font-size: 18px;
}

#app-container {
  min-height: 100vh;
  position: relative;
}

.background-video {
  height: 100%;
  left: 0;
  object-fit: cover;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: -1;
}


</style>
