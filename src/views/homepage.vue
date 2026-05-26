<template>
  <div class="home-container">
    <h1>Welcome to My Vue 2 App</h1>
    <p>This is the home page - everything starts here</p>
    <GameEntryLink />

    <div v-if="showMessage" class="alert">
      Hello! You're seeing this because showMessage is true.
      <button @click="showMessage = false">Hide</button>
    </div>
    <button v-else @click="showMessage = true">Show secret message</button>

    <h3>Quick todo list (static for now)</h3>
    <ul>
      <li v-for="(item, index) in todos" :key="index">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script>
import GameEntryLink from "@/components/GameEntryLink.vue";

export default {
  name: "HomePage",
  components: {
    GameEntryLink,
  },
  data() {
    return {
      showMessage: false,
      todos: [
        "Learn Vue 2 basics",
        "Create cool components",
        "Add routing & state management",
        "Deploy to production",
      ],
    };
  },
};
</script>

<style scoped>
.home-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
  text-align: center;
}

h1 {
  color: var(--page-heading, #1f2937);
}

button {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  margin: 0.5rem;
  cursor: pointer;
  background: var(--accent-color, #0f766e);
  color: #ffffff;
  border: none;
  border-radius: 6px;
}

button:hover {
  opacity: 0.92;
}

.alert {
  margin: 1.5rem 0;
  padding: 1rem;
  background: var(--alert-bg, #fff7d6);
  border: 1px solid var(--alert-border, #f1df8b);
  border-radius: 6px;
  color: var(--page-text, #111827);
}
</style>
