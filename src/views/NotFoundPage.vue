<template>
  <section class="not-found-page">
    <div class="not-found-card">
      <p class="error-code">404</p>
      <h1>Page Not Found</h1>
      <p class="message">
        The page you are looking for does not exist or may have been moved.
      </p>
      <GameEntryLink />
      <router-link to="/" class="home-link">Back to Home</router-link>
    </div>
  </section>
</template>

<script>
import GameEntryLink from "@/components/GameEntryLink.vue";

export default {
  name: 'NotFoundPage',
  components: {
    GameEntryLink
  }
}
</script>

<style scoped>
.not-found-page {
  align-items: center;
  display: flex;
  justify-content: center;
  min-height: 70vh;
  padding: 2rem 1rem;
}

.not-found-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e5e7eb);
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  max-width: 520px;
  padding: 2.5rem 2rem;
  text-align: center;
  width: 100%;
}

.error-code {
  color: var(--accent-color, #0f766e);
  font-size: 4rem;
  font-weight: 800;
  line-height: 1;
  margin: 0 0 0.75rem;
}

h1 {
  color: var(--page-heading, #1f2937);
  margin-bottom: 0.75rem;
}

.message {
  color: var(--page-muted, #6b7280);
  margin-bottom: 1.5rem;
}

.home-link {
  background: var(--accent-color, #0f766e);
  border-radius: 10px;
  color: #ffffff;
  display: inline-block;
  margin-top: 0.75rem;
  padding: 0.85rem 1.25rem;
  text-decoration: none;
}

.home-link:hover {
  opacity: 0.92;
}
</style>
