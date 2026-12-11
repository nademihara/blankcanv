<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import wipLogo from "./assets/icons/wiplogo.webp";

const headerIsland = ref(false);
let previousScrollY = window.scrollY;
let accumulatedScrollDelta = 0;
let scrollFramePending = false;

function setHeaderIsland(shouldFloat) {
  headerIsland.value = shouldFloat;
}

function updateHeaderFromScroll() {
  scrollFramePending = false;
  const currentScrollY = window.scrollY;
  const scrollDelta = currentScrollY - previousScrollY;
  previousScrollY = currentScrollY;

  if (currentScrollY <= 24) {
    accumulatedScrollDelta = 0;
    setHeaderIsland(false);
    return;
  }

  if (Math.sign(scrollDelta) !== Math.sign(accumulatedScrollDelta)) {
    accumulatedScrollDelta = scrollDelta;
  } else {
    accumulatedScrollDelta += scrollDelta;
  }

  if (accumulatedScrollDelta >= 12) {
    setHeaderIsland(true);
    accumulatedScrollDelta = 0;
  } else if (accumulatedScrollDelta <= -12) {
    setHeaderIsland(false);
    accumulatedScrollDelta = 0;
  }
}

function handleScroll() {
  if (scrollFramePending) return;
  scrollFramePending = true;
  window.requestAnimationFrame(updateHeaderFromScroll);
}

onMounted(() => {
  if (!window.matchMedia("(max-width: 767px)").matches) {
    window.addEventListener("scroll", handleScroll, { passive: true });
  }
});
onBeforeUnmount(() => window.removeEventListener("scroll", handleScroll));
</script>

<template>
  <header class="site-header border-b border-gray-200" :class="{ island: headerIsland }">
    <nav class="site-nav mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <div class="flex items-center gap-2">
        <a href="https://www.instagram.com/wip_pas/" class="text-xl font-bold">
          <img :src="wipLogo" alt="Logo" width="160" height="90" decoding="async" fetchpriority="high" class="h-10 w-auto" />
        </a>
      </div>
      <ul class="flex gap-6 text-sm font-medium">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/bidang">Bidang</RouterLink></li>
        <li><RouterLink to="/project">Project</RouterLink></li>
      </ul>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>

  <footer class="border-t border-gray-200">
    <div class="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-500">
      &copy; Lorem ipsummm!
    </div>
  </footer>
</template>
