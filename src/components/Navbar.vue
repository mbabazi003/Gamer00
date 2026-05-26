<template>
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand">MyApp</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link to="/" :class="{ active: $route.path === '/' }" class="nav-link">Home</router-link>
          </li>
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" id="pagesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              All Pages
            </a>
            <ul class="dropdown-menu" aria-labelledby="pagesDropdown">
              <li><router-link to="/" class="dropdown-item">Home</router-link></li>
              <li><router-link to="/dashboard" class="dropdown-item">Dashboard</router-link></li>
              <li><router-link to="/dashboard/profile" class="dropdown-item">Profile</router-link></li>
              <li><router-link to="/api" class="dropdown-item">API</router-link></li>
              <li><router-link to="/form" class="dropdown-item">Form</router-link></li>
              <li><router-link to="/about" class="dropdown-item">About</router-link></li>
              <li><router-link to="/setting" class="dropdown-item">Settings</router-link></li>
              <li><router-link to="/count1" class="dropdown-item">Counter</router-link></li>
              <li><hr class="dropdown-divider"></li>
              <li><router-link to="/not-found" class="dropdown-item">Not Found</router-link></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>

<style scoped>
.navbar {
  border-bottom: 1px solid var(--nav-border, #dbe4ee);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--nav-bg, #ffffff);
  padding: 14px 30px;
}

.navbar-brand,
.nav-link,
.dropdown-toggle {
  color: var(--nav-text, #1f2937) !important;
}

.navbar-brand {
  font-size: 22px;
  font-weight: 700;
}

.dropdown-menu {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e5e7eb);
}

.dropdown-item {
  color: var(--page-text, #111827);
}

.dropdown-item:hover {
  background: var(--surface-bg, #f8fafc);
  color: var(--accent-color, #0f766e);
}

.router-link-active {
  color: var(--accent-color, #0f766e) !important;
  border-bottom: 2px solid var(--accent-color, #0f766e);
  padding-bottom: 3px;
}
</style>
