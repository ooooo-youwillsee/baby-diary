import { createRouter, createWebHashHistory } from "vue-router";
import OverviewView from "../views/OverviewView.vue";
import ProfileView from "../views/ProfileView.vue";
import RecordsView from "../views/RecordsView.vue";
import StatsView from "../views/StatsView.vue";
import TimelineView from "../views/TimelineView.vue";

export const routes = [
  {
    path: "/",
    redirect: "/overview"
  },
  {
    path: "/overview",
    name: "overview",
    component: OverviewView
  },
  {
    path: "/records",
    name: "records",
    component: RecordsView
  },
  {
    path: "/timeline",
    name: "timeline",
    component: TimelineView
  },
  {
    path: "/stats",
    name: "stats",
    component: StatsView
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfileView
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/overview"
  }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes
});
