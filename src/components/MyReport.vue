<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <!-- Header with proper flex spacing -->
    <header class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-indigo-700 whitespace-nowrap">My Reports</h1>
      <div class="flex-shrink-0"> <!-- Constrains the button's width -->
        <router-link
          to="/dashboard"
          class="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm"
        >
          Back
        </router-link>
      </div>
    </header>

    <!-- Reports List -->
    <div v-if="reports.length > 0" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="(report, index) in reports" :key="index" class="card">
        <h2 class="card-title">{{ report.itemName }}</h2>
        <p class="card-description">{{ report.description }}</p>
        <p class="text-sm text-gray-500">Status: <span :class="getStatusClass(report.status)">{{ report.status }}</span></p>
        <router-link :to="`/report-details/${report.id}`" class="card-button">
          View Details
        </router-link>
      </div>
    </div>

    <!-- No Reports Message -->
    <div v-else class="text-center text-gray-500">
      <p>You have not reported any items yet.</p>
      <router-link to="/report-lost-item" class="text-indigo-600 hover:underline">Report a lost item</router-link> or 
      <router-link to="/report-found-item" class="text-indigo-600 hover:underline">report a found item</router-link>.
    </div>
  </div>
</template>

<script>
export default {
  name: "MyReports",
  data() {
    return {
      reports: [
        {
          id: 1,
          itemName: "Lost Wallet",
          description: "A black leather wallet with cards.",
          status: "Pending"
        },
        {
          id: 2,
          itemName: "Found Phone",
          description: "An iPhone 12 found near the bus stop.",
          status: "Claimed"
        },
        // Add more reports dynamically or fetch from an API
      ]
    };
  },
  methods: {
    getStatusClass(status) {
      switch (status) {
        case "Pending":
          return "text-yellow-500";
        case "Claimed":
          return "text-green-500";
        case "Found":
          return "text-blue-500";
        default:
          return "text-gray-500";
      }
    }
  }
};
</script>

<style scoped>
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

/* Status Style */
.text-yellow-500 {
  color: #f59e0b; /* Yellow-500 */
}
.text-green-500 {
  color: #10b981; /* Green-500 */
}
.text-blue-500 {
  color: #3b82f6; /* Blue-500 */
}
.text-gray-500 {
  color: #6b7280; /* Gray-500 */
}
</style>