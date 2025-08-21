<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Main Card -->
      <div class="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20">
        <!-- Header Section -->
        <div class="text-center mb-8">
          <!-- Icon/Logo Area -->
          <div class="w-16 h-16 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>
          
          <!-- Title -->
          <h1 class="text-3xl font-bold text-slate-800 mb-3 tracking-tight">
            Lost & Found
          </h1>
          
          <!-- Subtitle -->
          <p class="text-slate-600 text-lg leading-relaxed">
            Reconnect with your belongings through our secure campus recovery system
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-3">
          <router-link
            to="/login"
            class="w-full block px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold text-center hover:from-indigo-700 hover:to-blue-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Sign In to Your Account
          </router-link>
          
          <router-link
            to="/register"
            class="w-full block px-6 py-3.5 rounded-xl bg-white text-slate-700 font-semibold text-center hover:bg-slate-50 border-2 border-slate-200 hover:border-slate-300 transform hover:scale-[1.02] transition-all duration-200"
          >
            Create New Account
          </router-link>
        </div>

        <!-- Features List -->
        <div class="mt-8 pt-6 border-t border-slate-200">
          <div class="grid grid-cols-1 gap-3 text-sm">
            <div class="flex items-center text-slate-600">
              <div class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              <span>Report lost items instantly</span>
            </div>
            <div class="flex items-center text-slate-600">
              <div class="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              <span>Browse found items catalog</span>
            </div>
            <div class="flex items-center text-slate-600">
              <div class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              <span>Secure verification process</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center mt-6">
        <p class="text-slate-500 text-sm">
          Trusted by students and faculty campus-wide
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Body styles */
body {
  font-family: 'Arial', sans-serif;
  background-color: #f8fafc; /* Light background color */
  color: #4a5568; /* Dark gray text */
}

/* Container styles */
.min-h-screen {
  min-height: 100vh; /* Full height for the container */
}

.bg-gradient-to-br {
  background: linear-gradient(to bottom right, #f8fafc, #ebf8ff, #c3dafe); /* Gradient background */
}

/* Main Card styles */
.bg-white\/80 {
  background-color: rgba(255, 255, 255, 0.8); /* Semi-transparent white */
}

.backdrop-blur-sm {
  backdrop-filter: blur(10px); /* Blur effect for the background */
}

.p-8 {
  padding: 2rem; /* Padding for the card */
}

.rounded-3xl {
  border-radius: 1.5rem; /* Rounded corners */
}

.shadow-2xl {
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15); /* Larger shadow for depth */
}

.border {
  border: 1px solid rgba(255, 255, 255, 0.2); /* Light border */
}

/* Header Section styles */
.text-center {
  text-align: center; /* Center text alignment */
}

.mb-8 {
  margin-bottom: 2rem; /* Margin below the header */
}

.w-16 {
  width: 4rem; /* Fixed width for the logo */
}

.h-16 {
  height: 4rem; /* Fixed height for the logo */
}

.bg-gradient-to-br {
  background: linear-gradient(to bottom right, #4c51bf, #3b82f6); /* Gradient for logo */
}

.shadow-lg {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2); /* Shadow for logo */
}

/* Title and Subtitle styles */
.text-slate-800 {
  color: #2d3748; /* Dark slate color for title */
}

.mb-3 {
  margin-bottom: 1rem; /* Margin below the title */
}

.text-slate-600 {
  color: #4a5568; /* Slate color for subtitle */
}

.text-lg {
  font-size: 1.125rem; /* Larger font size for subtitle */
}

/* Action Buttons styles */
.space-y-3 > * + * {
  margin-top: 0.75rem; /* Space between buttons */
}

.router-link {
  display: block; /* Block display for links */
}

/* Button styles */
.bg-gradient-to-r {
  background: linear-gradient(to right, #4c51bf, #3b82f6); /* Gradient for sign-in button */
}

.hover\:from-indigo-700:hover {
  background: linear-gradient(to right, #434190, #2563eb); /* Darker gradient on hover */
}

.hover\:to-blue-700:hover {
  background: linear-gradient(to right, #434190, #2563eb); /* Darker gradient on hover */
}

.transform {
  transition: transform 0.2s; /* Smooth transition for scaling */
}

.hover\:scale-\[1\.02\]:hover {
  transform: scale(1.02); /* Scale effect on hover */
}

.text-white {
  color: #ffffff; /* White text for buttons */
}

.font-semibold {
  font-weight: 600; /* Semi-bold text */
}

/* Features List styles */
.mt-8 {
  margin-top: 2rem; /* Margin above features list */
}

.pt-6 {
  padding-top: 1.5rem; /* Padding above features list */
}

.border-t {
  border-top: 1px solid #e2e8f0; /* Light border above features list */
}

.grid {
  display: grid; /* Grid display for features */
}

.text-sm {
  font-size: 0.875rem; /* Smaller font size for features */
}

/* Footer styles */
.text-center {
  text-align: center; /* Center text alignment */
}

.mt-6 {
  margin-top: 1.5rem; /* Margin above footer */
}

.text-slate-500 {
  color: #718096; /* Slate color for footer text */
}
</style>
