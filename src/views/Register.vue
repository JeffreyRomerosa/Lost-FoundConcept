<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 relative">
    <!-- Back Button -->
    <router-link
      to="/"
      class="absolute top-4 right-4 text-sm font-medium text-indigo-600 hover:underline"
    >
      ← Back to Home
    </router-link>

    <!-- Register Card -->
    <div class="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
      <h2 class="text-2xl font-bold text-center text-indigo-700 mb-6">Register</h2>

      <form class="space-y-4">
        <!-- Full Name -->
        <div>
          <label class="block text-gray-600 mb-1">Full Name</label>
          <input
            type="text"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter your name"
          />
        </div>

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

        <!-- Confirm Password -->
        <div>
          <label class="block text-gray-600 mb-1">Confirm Password</label>
          <input
            type="password"
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            placeholder="Confirm your password"
          />
        </div>

        <!-- User Role -->
        <div>
          <label class="block text-gray-600 mb-1">Register As</label>
          <select
            class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          >
            <option value="" disabled selected>Select your role</option>
            <option value="student">Student / Staff</option>
            <option value="osas">OSAS Staff</option>
            <option value="security">Security Staff</option>
          </select>
        </div>

        <!-- Terms and Conditions -->
        <div class="flex items-center">
          <input type="checkbox" id="terms" class="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
          <label for="terms" class="ml-2 text-gray-600 text-sm">
            I agree to the
            <a href="#" class="text-indigo-600 hover:underline">Terms and Conditions</a>
          </label>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
        >
          Register
        </button>
      </form>

      <!-- Redirect to Login -->
      <p class="text-sm text-gray-500 mt-4 text-center">
        Already have an account?
        <router-link to="/login" class="text-indigo-600 hover:underline">
          Login
        </router-link>
      </p>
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
  min-height: 100vh; /* Full height for the container */
}

.relative {
  position: relative; /* Positioning for the back button */
}

/* Back Button styles */
.text-sm {
  font-size: 0.875rem; /* Smaller font size for the back button */
}

.font-medium {
  font-weight: 500; /* Medium font weight */
}

.text-indigo-600 {
  color: #4c51bf; /* Indigo color for the back button */
}

.hover\:underline:hover {
  text-decoration: underline; /* Underline on hover */
}

/* Register Card styles */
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

/* Input and Select styles */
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

/* Checkbox styles */
.h-4 {
  height: 1rem; /* Height for checkbox */
}

.w-4 {
  width: 1rem; /* Width for checkbox */
}

.text-indigo-600 {
  color: #4c51bf; /* Indigo color for links */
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

/* Redirect to Login styles */
.text-sm {
  font-size: 0.875rem; /* Smaller font size for redirect text */
}

.text-gray-500 {
  color: #718096; /* Gray color for redirect text */
}

.mt-4 {
  margin-top: 1rem; /* Margin above redirect text */
}

.text-center {
  text-align: center; /* Center text alignment */
}
</style>
