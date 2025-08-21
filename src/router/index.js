import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import UserDashboard from '../views/UserDashboard.vue'
import Profile from '../views/Profile.vue'
// Import the ReportLostItem page
import ReportLostItem from '../views/ReportLostItem.vue'
import ReportFoundItem from '../views/ReportFoundItem.vue'
import ReportDetails from '../components/ReportDetails.vue';
import MyReports from '../components/MyReport.vue';
import MatchedItems from '../views/MatchedItemPage.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/dashboard', name: 'Dashboard', component: UserDashboard },
  { path: '/profile', name: 'Profile', component: Profile },
  // Add route for the Report Lost Item page
  { path: '/report-lost-item', name: 'ReportLostItem', component: ReportLostItem },
  { path: '/report-found-item', name: 'ReportfoundItem', component: ReportFoundItem },
  { path: '/report-details/:id', component: ReportDetails, meta: { requiresAuth: true } },
  { path: '/my-reports', component: MyReports, meta: { requiresAuth: true } },
  { path: '/matched-items', component: MatchedItems, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
