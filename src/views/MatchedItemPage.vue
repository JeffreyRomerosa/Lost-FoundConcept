<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <header class="mb-6">
      <h1 class="text-3xl font-bold">Matched Items</h1>
    </header>
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="item in matchedItems" :key="item.id" class="card">
        <h2 class="card-title">{{ item.name }}</h2>
        <p class="card-description">{{ item.description }}</p>
        <p class="text-sm text-gray-500">Status: {{ item.status }}</p>
        <p class="text-sm text-gray-500">Claim at: {{ item.claimLocation }}</p>
        <router-link :to="`/matched-item/${item.id}`" class="button">View Details</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      matchedItems: [], // Fetch matched items from the backend
    };
  },
  created() {
    this.fetchMatchedItems();
  },
  methods: {
    fetchMatchedItems() {
      // Fetch matched items from the backend API
      // Example: this.matchedItems = await api.getMatchedItems();
    },
  },
};
</script>

<style scoped>
.card {
  background-color: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.card-title {
  font-size: 1.25rem;
  font-weight: 600;
}
.card-description {
  color: #718096; /* Gray-600 */
}
.button {
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: #4c51bf; /* Indigo-600 */
  color: white;
  border-radius: 0.375rem;
  text-decoration: none;
}
.button:hover {
  background-color: #434190; /* Indigo-700 */
}
</style>