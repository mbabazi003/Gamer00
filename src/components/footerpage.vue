<template>
  <footer class="footer">
    <div class="container">
      <p>© 2026 My Vue App</p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterPage'
}
</script>

<style>
.footer {
  background-color: var(--footer-bg, #eaf0f6);
  border-top: 1px solid var(--nav-border, #dbe4ee);
  color: var(--footer-text, #475569);
  text-align: center;
  padding: 15px 0;
  margin-top: 40px;
}

.container {
  max-width: 1000px;
  margin: auto;
}
</style>
