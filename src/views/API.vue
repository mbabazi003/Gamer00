<template>
  <div class="api-page">
    <div class="form-card">
      <h1>API Form</h1>
      <p class="intro">Submit a name and email, and the entry will appear in the table below.</p>

      <form class="entry-form" @submit.prevent="submitForm">
        <div class="field">
          <label for="name">Name</label>
          <input
            id="name"
            v-model.trim="form.name"
            type="text"
            placeholder="Enter a name"
          />
        </div>

        <div class="field">
          <label for="email">Email</label>
          <input
            id="email"
            v-model.trim="form.email"
            type="email"
            placeholder="Enter an email"
          />
        </div>

        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

        <button type="submit">Add To Table</button>
      </form>
    </div>

    <div class="table-card">
      <h2>Submitted Entries</h2>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="entries.length === 0">
              <td colspan="3" class="empty-state">No entries yet.</td>
            </tr>
            <tr v-for="(entry, index) in entries" :key="entry.id">
              <td>{{ index + 1 }}</td>
              <td>{{ entry.name }}</td>
              <td>{{ entry.email }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'APIPage',

  data() {
    return {
      form: {
        name: '',
        email: ''
      },
      entries: [],
      errorMessage: ''
    }
  },

  methods: {
    submitForm() {
      if (!this.form.name || !this.form.email) {
        this.errorMessage = 'Please fill in both name and email.'
        return
      }

      this.entries.push({
        id: Date.now(),
        name: this.form.name,
        email: this.form.email
      })

      this.form.name = ''
      this.form.email = ''
      this.errorMessage = ''
    }
  }
}
</script>

<style scoped>
.api-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1rem 3rem;
}

.form-card,
.table-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e3e8ee);
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(31, 41, 55, 0.08);
  padding: 1.5rem;
}

.table-card {
  margin-top: 1.5rem;
}

h1,
h2 {
  color: var(--page-heading, #1f2937);
  margin-bottom: 0.75rem;
}

.intro {
  color: var(--page-muted, #6b7280);
  margin-bottom: 1.5rem;
}

.entry-form {
  display: grid;
  gap: 1rem;
}

.field {
  display: grid;
  gap: 0.4rem;
}

.field label {
  color: var(--page-text, #111827);
  font-weight: 600;
}

.field input {
  background: var(--input-bg, #ffffff);
  border: 1px solid var(--input-border, #cbd5e1);
  border-radius: 10px;
  color: var(--page-text, #111827);
  font-size: 1rem;
  padding: 0.85rem 1rem;
}

.field input:focus {
  border-color: var(--accent-color, #0f766e);
  box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.15);
  outline: none;
}

button {
  background: var(--accent-color, #0f766e);
  border: none;
  border-radius: 10px;
  color: #ffffff;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
  padding: 0.9rem 1.2rem;
  transition: background 0.2s ease;
}

button:hover {
  opacity: 0.92;
}

.error-message {
  color: var(--danger-text, #b91c1c);
  margin: 0;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  border-bottom: 1px solid var(--card-border, #e5e7eb);
  padding: 0.95rem 0.75rem;
  text-align: left;
}

th {
  background: var(--surface-bg, #f8fafc);
  color: var(--page-heading, #1f2937);
}

.empty-state {
  color: var(--page-muted, #6b7280);
  text-align: center;
}
</style>
