<template>
  <!-- Updated background to clean white with subtle green accents -->
  <div class="min-h-screen bg-white p-6">
    <!-- Enhanced header with green and white professional styling -->
    <header class="flex justify-between items-center mb-8 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <div class="flex items-center gap-3">
        <!-- Updated colored circle to professional green -->
        <div class="w-10 h-10 bg-green-600 rounded-lg shadow-md"></div>
        <h1 class="text-3xl font-bold text-gray-800">My Profile</h1>
      </div>
      <router-link
        to="/dashboard"
        class="px-6 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-all duration-200 shadow-md hover:shadow-lg font-medium border border-green-200"
      >
        ← Back to Dashboard
      </router-link>
    </header>

    <!-- Enhanced profile form with better layout and professional styling -->
    <div class="max-w-3xl mx-auto">
      <!-- Profile Avatar Section -->
      <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 mb-8">
        <div class="flex flex-col items-center mb-6">
          <!-- Updated avatar to professional green gradient -->
          <div class="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-4 shadow-lg"></div>
          <button class="text-green-600 hover:text-green-700 transition-colors font-medium">
            Change Profile Picture
          </button>
        </div>
      </div>

      <!-- Profile Form -->
      <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Enhanced form fields with better styling and semantic colors -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Full Name -->
            <div class="space-y-2">
              <label class="block text-gray-700 font-semibold text-sm uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                class="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-800 placeholder-gray-500"
                required
              />
            </div>

            <!-- Contact Number -->
            <div class="space-y-2">
              <label class="block text-gray-700 font-semibold text-sm uppercase tracking-wide">Contact Number</label>
              <input
                type="text"
                placeholder="Enter contact number"
                class="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-800 placeholder-gray-500"
                required
              />
            </div>
          </div>

          <!-- Email (read-only) -->
          <div class="space-y-2">
            <label class="block text-gray-700 font-semibold text-sm uppercase tracking-wide">Email Address</label>
            <input
              type="email"
              value="user@example.com"
              disabled
              class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-600"
            />
            <p class="text-xs text-gray-500">Email cannot be changed for security reasons</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Birthdate -->
            <div class="space-y-2">
              <label class="block text-gray-700 font-semibold text-sm uppercase tracking-wide">Birthdate</label>
              <input
                type="date"
                class="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-800"
                required
              />
            </div>

            <!-- Role (dropdown) -->
            <div class="space-y-2">
              <label class="block text-gray-700 font-semibold text-sm uppercase tracking-wide">Role</label>
              <select
                class="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-800"
                required
              >
                <option value="student">Student / Staff</option>
                <option value="osas">OSAS Staff</option>
                <option value="security">Security Staff</option>
              </select>
            </div>
          </div>

          <!-- Updated action buttons with professional green and white styling -->
          <div class="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
            <button
              type="submit"
              class="flex-1 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              Save Changes
            </button>
            <button
              type="button"
              class="flex-1 px-8 py-4 bg-white text-green-700 border-2 border-green-600 rounded-lg hover:bg-green-50 transition-all duration-200 shadow-md hover:shadow-lg font-semibold text-lg"
              @click="$router.push('/dashboard')"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    handleSubmit() {
      // Handle form submission logic here
      // For example, you can send the data to your API

      // After saving changes, redirect to the dashboard
      this.$router.push('/dashboard');
    }
  }
}
</script>

<style scoped>
/* Updated custom styles for green and white theme */
input:focus,
select:focus {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.15);
}

button {
  transform: translateY(0);
  transition: all 0.2s ease;
}

button:hover {
  transform: translateY(-2px);
}

.bg-white:hover {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f3f4f6;
}

::-webkit-scrollbar-thumb {
  background: #16a34a;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #22c55e;
}
</style>
