<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <header>
      <h1 class="text-2xl font-bold text-indigo-700">Report Details</h1>
    </header>
    <div v-if="report">
      <h2 class="text-xl font-semibold">{{ report.itemName }}</h2>
      <p class="mt-2">{{ report.description }}</p>
      <p class="mt-2">Status: <span :class="getStatusClass(report.status)">{{ report.status }}</span></p>
      <!-- Display additional information or actions -->
    </div>
    <div v-else>
      <p>Loading...</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReportDetails',
  data() {
    return {
      report: null
    };
  },
  created() {
    const reportId = this.$route.params.id;
    // Fetch report details based on the reportId
    this.fetchReportDetails(reportId);
  },
  methods: {
    fetchReportDetails(id) {
      // Fetch the report details from your API or data source
      this.report = {
        id: id,
        itemName: "Lost Wallet",
        description: "A black leather wallet with cards.",
        status: "Pending"
      };
    },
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
