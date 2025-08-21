<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <!-- Header -->
    <header class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-indigo-700">User Dashboard</h1>
      <div class="flex gap-3">
        <!-- Profile Button -->
        <router-link
          to="/profile"
          class="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        >
          My Profile
        </router-link>

        <!-- Logout Button -->
        <router-link
          to="/login"
          class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </router-link>
      </div>
    </header>

    <!-- Content -->
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <!-- Report Lost Item -->
      <div class="card">
        <h2 class="card-title">Report Lost Item</h2>
        <p class="card-description">
          Submit a report for an item you’ve lost.
        </p>
        <!-- Add router-link for navigation -->
        <router-link
          to="/report-lost-item"
          class="card-button"
        >
          Report
        </router-link>
      </div>

      <!-- Report Found Item -->
      <div class="card">
        <h2 class="card-title">Report Found Item</h2>
        <p class="card-description">
          Submit details and images of an item you’ve found.
        </p>
        <!-- Replace button with router-link for Report Found Item -->
        <router-link
          to="/report-found-item"
          class="card-button"
        >
          Report
        </router-link>
      </div>

      <!-- My Reports -->
      <div class="card">
        <h2 class="card-title">My Reports</h2>
        <p class="card-description">
          View the list of lost or found items you submitted.
        </p>
        <!-- Replace button with router-link for My Reports -->
        <router-link
          to="/my-reports"
          class="card-button"
        >
          View
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserDashboard'
};
</script>

<style scoped>
/* General Styles */
body {
  font-family: 'Arial', sans-serif;
}

/* Header Styles */
header {
  background-color: #f8fafc; /* Light background for header */
  padding: 1rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Card Styles */
.card {
  background-color: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

/* Card Title Styles */
.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #4a5568; /* Gray-800 */
  margin-bottom: 0.5rem;
}

/* Card Description Styles */
.card-description {
  color: #718096; /* Gray-600 */
  margin-bottom: 1rem;
}

/* Button Styles */
.card-button {
  width: 100%;
  background-color: #4c51bf; /* Indigo-600 */
  color: white;
  padding: 0.5rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.2s;
}

.card-button:hover {
  background-color: #434190; /* Indigo-700 */
  transform: translateY(-1px);
}

/* Responsive Styles */
@media (max-width: 768px) {
  .card {
    padding: 1rem;
  }
}
</style>
