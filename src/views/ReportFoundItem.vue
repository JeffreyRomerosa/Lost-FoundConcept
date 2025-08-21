<template>
  <div class="min-h-screen bg-gradient-to-br from-background via-card to-secondary/30 p-6">
    <!-- Improved header with better styling and semantic colors -->
    <header class="flex justify-between items-center mb-8 bg-card/80 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-border">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-primary rounded-lg"></div>
        <h1 class="text-3xl font-bold text-foreground">Report Found Item</h1>
      </div>
      <router-link
        to="/dashboard"
        class="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
      >
        ← Back to Dashboard
      </router-link>
    </header>

    <!-- Report Form Section -->
    <div class="max-w-3xl mx-auto">
      <!-- Lost Item Form -->
      <div class="bg-card/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-border">
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Item Type Selection -->
          <div class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Item Type</label>
            <select
              v-model="isIdType"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            >
              <option :value="false">General Item</option>
              <option :value="true">ID</option>
            </select>
          </div>

          <!-- Item Type Specific Fields for ID -->
          <div v-if="isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Full Name</label>
            <input
              v-model="itemData.fullName"
              type="text"
              placeholder="Enter your full name"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            />
          </div>

          <div v-if="isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">ID Number</label>
            <input
              v-model="itemData.idNumber"
              type="text"
              placeholder="Enter the ID number"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            />
          </div>

          <div v-if="isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Course</label>
            <input
              v-model="itemData.course"
              type="text"
              placeholder="Enter your course"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            />
          </div>

          <div v-if="isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Image of the ID</label>
            <input
              type="file"
              @change="handleImageUpload"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              accept="image/*"
              required
            />
            <p class="text-xs text-muted-foreground">Upload a clear image of the ID for better identification</p>
          </div>

          <!-- Item Type Specific Fields for General Item -->
          <div v-if="!isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Item Name</label>
            <input
              v-model="itemData.name"
              type="text"
              placeholder="Enter the name of the lost item"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            />
          </div>

          <div v-if="!isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Color</label>
            <input
              v-model="itemData.color"
              type="text"
              placeholder="Enter the color of the item"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            />
          </div>

          <div v-if="!isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Brand (Optional)</label>
            <input
              v-model="itemData.brand"
              type="text"
              placeholder="Enter the brand of the item (Optional)"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
            />
          </div>

          <div v-if="!isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Category</label>
            <select
              v-model="itemData.category"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            >
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="documents">Documents</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div v-if="!isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Last Seen Location</label>
            <input
              v-model="itemData.location"
              type="text"
              placeholder="Where did you last see the item?"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              required
            />
          </div>

          <div v-if="!isIdType" class="space-y-2">
            <label class="block text-foreground font-semibold text-sm uppercase tracking-wide">Image of the Item</label>
            <input
              type="file"
              @change="handleImageUpload"
              class="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 text-foreground"
              accept="image/*"
            />
            <p class="text-xs text-muted-foreground">Upload a clear image of the item for better identification (optional)</p>
          </div>

          <!-- Submit and Cancel Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
            <button
              type="submit"
              class="flex-1 px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              Submit Report
            </button>
            <button
              type="button"
              class="flex-1 px-8 py-4 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-all duration-200 shadow-md hover:shadow-lg font-semibold text-lg"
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
  data() {
    return {
      isIdType: false, // Set default item type to general item
      itemData: {
        name: "",
        color: "",
        brand: "",
        location: "",
        category: "electronics",
        fullName: "",
        idNumber: "",
        course: "",
        idImage: null, // To store the uploaded image for ID
        itemImage: null, // To store the uploaded image for general items
      },
    };
  },
  methods: {
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file && file.type.startsWith("image/")) {
        if (this.isIdType) {
          this.itemData.idImage = file;
        } else {
          this.itemData.itemImage = file;
        }
      } else {
        alert("Please upload a valid image file.");
      }
    },
    handleSubmit() {
      console.log(this.itemData);
      this.$router.push("/dashboard"); // Redirect to dashboard after submission
    },
  },
};
</script>

<style scoped>
/* Enhanced custom styles using semantic design tokens */
.bg-gradient-to-br {
  background: linear-gradient(135deg, var(--background), var(--card), var(--secondary));
}

/* Enhanced focus states */
input:focus,
select:focus,
textarea:focus {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Button hover animations */
button {
  transform: translateY(0);
  transition: all 0.2s ease;
}

button:hover {
  transform: translateY(-2px);
}

/* Card hover effects */
.bg-card\/90:hover {
  backdrop-filter: blur(12px);
}

/* Custom scrollbar for better UX */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: var(--muted);
}

::-webkit-scrollbar-thumb {
  background: var(--primary);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--accent);
}
</style>