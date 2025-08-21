<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()
const selectedRole = ref('student') // default role

function handleLogin(e) {
  e.preventDefault()
  // 🚀 Simulate successful login
  if (selectedRole.value === 'student' || selectedRole.value === 'staff') {
    router.push('/dashboard')
  } else if (selectedRole.value === 'osas') {
    router.push('/osas-dashboard')
  } else if (selectedRole.value === 'security') {
    router.push('/security-dashboard')
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
      <h2 class="text-2xl font-bold text-center text-indigo-700 mb-6">Login</h2>
      <form class="space-y-4" @submit="handleLogin">
        <!-- Email -->
        <div>
          <label class="block text-gray-600 mb-1">Email</label>
          <input
            type="email"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter your email"
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-gray-600 mb-1">Password</label>
          <input
            type="password"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter your password"
          />
        </div>

        <!-- Role Selection -->
        <div>
          <label class="block text-gray-600 mb-1">Login as</label>
          <select
            v-model="selectedRole"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          >
            <option value="student">Student / Staff</option>
            <option value="osas">OSAS Staff</option>
            <option value="security">Security Staff</option>
          </select>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
/* Body styles */
body {
  font-family: 'Arial', sans-serif;
  background-color: #f7fafc; /* Light gray background */
  color: #4a5568; /* Dark gray text */
}

/* Container styles */
.flex {
  display: flex;
}

.items-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.min-h-screen {
  min-height: 100vh;
}

/* Card styles */
.bg-white {
  background-color: #ffffff; /* White background for the card */
}

.rounded-2xl {
  border-radius: 1rem; /* Rounded corners */
}

.shadow-md {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); /* Subtle shadow */
}

.p-8 {
  padding: 2rem; /* Padding for the card */
}

/* Heading styles */
.text-indigo-700 {
  color: #4c51bf; /* Indigo color for the heading */
}

.mb-6 {
  margin-bottom: 1.5rem; /* Margin below the heading */
}

/* Form styles */
.space-y-4 > * + * {
  margin-top: 1rem; /* Space between form elements */
}

label {
  font-weight: 600; /* Bold labels */
}

/* Input styles */
input,
select {
  border: 1px solid #cbd5e0; /* Light gray border */
  border-radius: 0.5rem; /* Rounded corners */
  transition: border-color 0.2s; /* Smooth transition for focus */
}

input:focus,
select:focus {
  border-color: #4c51bf; /* Indigo border on focus */
  outline: none; /* Remove default outline */
}

/* Button styles */
.bg-indigo-600 {
  background-color: #4c51bf; /* Indigo background */
}

.bg-indigo-600:hover {
  background-color: #434190; /* Darker indigo on hover */
}

.text-white {
  color: #ffffff; /* White text for the button */
}

.font-semibold {
  font-weight: 600; /* Semi-bold text */
}

.transition {
  transition: background-color 0.2s; /* Smooth transition for button */
}
</style>

