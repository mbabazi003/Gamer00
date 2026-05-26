<!-- <template>
  <div class="container mt-5">
    <h2>Contact Form</h2>
    <form @submit.prevent="submitForm">
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input
          v-model="form.name"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': errors.name }"
          placeholder="Your name"
        />
        <div v-if="errors.name" class="invalid-feedback">
          {{ errors.name }}
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label">Email</label>
        <input
          v-model="form.email"
          type="email"
          class="form-control"
          :class="{ 'is-invalid': errors.email }"
        />
        <div v-if="errors.email" class="invalid-feedback">
          {{ errors.email }}
        </div>
      </div>

      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? 'Sending...' : 'Submit' }}
      </button>
    </form>

    <div v-if="success" class="alert alert-success mt-3">
      Form submitted successfully!
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'

const form = reactive({
  name: '',
  email: ''
})

const errors = ref({})
const loading = ref(false)
const success = ref(false)

const submitForm = async () => {
  errors.value = {}           // clear previous errors
  loading.value = true

  try {
    const response = await axios.post('/api/contact', form)
    success.value = true
    // reset form if needed: Object.assign(form, { name: '', email: '' })
  } catch (err) {
    if (err.response?.status === 422) {
      // Laravel / typical API validation errors
      errors.value = err.response.data.errors || {}
    } else {
      errors.value = { general: 'Something went wrong. Try again.' }
    }
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script> -->

<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-8 col-lg-6">
        <div class="form-shell">
        <h2 class="mb-4 text-center">Contact Form</h2>

        <form @submit.prevent="submitForm">
          <div class="mb-3">
            <label class="form-label">Name</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.name }"
              placeholder="Your full name"
              required
            />
            <div v-if="errors.name" class="invalid-feedback">
              {{ errors.name }}
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="form-control"
              :class="{ 'is-invalid': errors.email }"
              placeholder="your@email.com"
              required
            />
            <div v-if="errors.email" class="invalid-feedback">
              {{ errors.email }}
            </div>
          </div>

          <div class="d-grid">
            <button 
              type="submit" 
              class="btn btn-primary btn-lg"
              :disabled="loading"
            >
              {{ loading ? 'Sending...' : 'Submit Form' }}
            </button>
          </div>
        </form>

        <!-- Success message -->
        <div v-if="success" class="alert alert-success mt-4 text-center">
          ✅ Form submitted successfully! Thank you.
        </div>

        <!-- General error message -->
        <div v-if="errors.general" class="alert alert-danger mt-4">
          {{ errors.general }}
        </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'

const form = reactive({
  name: '',
  email: ''
})

const errors = ref({})
const loading = ref(false)
const success = ref(false)

const submitForm = async () => {
  errors.value = {}      // Clear old errors
  loading.value = true
  success.value = false

  try {
    await axios.post('/api/contact', form)   // removed unused 'response'
    
    success.value = true
    // Reset form after success
    form.name = ''
    form.email = ''
    
  } catch (err) {
    console.error('Form submission error:', err)

    if (err.response?.status === 422) {
      // Backend validation errors (e.g. Laravel)
      errors.value = err.response.data.errors || {}
    } else if (err.response) {
      errors.value.general = err.response.data.message || 'Server error occurred'
    } else {
      errors.value.general = 'Cannot connect to server. Is your backend running?'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped> 
/* Add some spacing and center the form */
.container {
  margin-top: 50px;
} 

.form-shell {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, #e5e7eb);
  border-radius: 12px;
  color: var(--page-text, #111827);
  padding: 1.5rem;
}

.form-label {
  color: var(--page-text, #111827);
}

.form-control {
  background: var(--input-bg, #ffffff);
  border-color: var(--input-border, #cbd5e1);
  color: var(--page-text, #111827);
}

.form-control:focus {
  background: var(--input-bg, #ffffff);
  border-color: var(--accent-color, #0f766e);
  box-shadow: 0 0 0 0.2rem rgba(15, 118, 110, 0.25);
  color: var(--page-text, #111827);
}

/* Style the submit button */
.btn-primary {
  background: var(--accent-color, #0f766e);
  border-color: var(--accent-color, #0f766e);
  font-size: 1.25rem;
  padding: 10px;
}

/* Style the success message */
.alert-success {
  font-size: 1.2rem;
} 
/* Style the error message */
.alert-danger {
  font-size: 1.2rem;
}           
</style>
