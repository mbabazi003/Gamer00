<template>
  <section class="about">
    <h1>About Our Vue Project</h1>

    <p class="intro">
      This project is a hands-on <strong>Vue application</strong> built to
      practice routing, component structure, forms, theme settings, and simple
      interactive features in one place.
    </p>

    <div class="cards">
      <div class="card">
        <h3>What This Project Includes</h3>
        <p>
          The app currently includes a home page, an API-style form page, a
          contact form, a settings page with theme controls, and a custom 404
          page. Each page helps demonstrate a different part of Vue development.
        </p>
      </div>

      <div class="card">
        <h3>What We Are Learning</h3>
        <p>
          This Vue project is useful for learning component-based design,
          reactive data, event handling, form submission, local state updates,
          and how Vue Router connects multiple pages together.
        </p>
      </div>

      <div class="card">
        <h3>Why This Project Matters</h3>
        <p>
          It gives us a small but practical website where we can keep adding new
          features, improve styling, and understand how a real Vue app grows
          over time.
        </p>
      </div>
    </div>
  </section>
</template>
 
<script setup>
// No logic needed for now
</script>

<style scoped>
.about {
  padding: 40px;
  max-width: 1000px;
  margin: auto;
}

h1 {
  text-align: center;
  color: var(--page-heading, #1f2937);
  margin-bottom: 20px;
}

.intro {
  text-align: center;
  font-size: 18px;
  margin-bottom: 40px;
  color: var(--page-muted, #6b7280);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e5e7eb);
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.card h3 {
  color: var(--page-heading, #1f2937);
  margin-bottom: 10px;
}

.card p {
  color: var(--page-text, #111827);
  line-height: 1.6;
}
</style>

