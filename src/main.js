import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import App from "./App.vue";
import HomePage from "./pages/HomePage.vue";
import "./input.css";
import "./style.css";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "home", component: HomePage },
    { path: "/bidang", name: "bidang", component: () => import("./pages/BidangPage.vue") },
    { path: "/project", name: "project", component: () => import("./pages/ProjectPage.vue") },
  ],
});

createApp(App).use(router).mount("#app");
