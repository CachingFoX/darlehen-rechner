<script setup lang="ts">
import { useAppStore } from "@/stores/app.ts";

const storeApp = useAppStore();
</script>

<template>
  <div
    class="pa-3 text-caption text-medium-emphasis"
    style="text-align: center; font-size: 9pt"
  >
    Version
    <a
      class="monospace"
      target="_blank"
      :href="
        'https://github.com/CachingFoX/darlehen-rechner/releases/tag/' +
        storeApp.version
      "
      >{{ storeApp.version }}</a
    >
    &nbsp; Commit
    <a
      class="monospace"
      target="_blank"
      :href="
        'https://github.com/CachingFoX/darlehen-rechner/commit/' +
        storeApp.commit
      "
      >{{ storeApp.commit }}</a
    >
  </div>
</template>

<style scoped>
a {
  text-decoration: none;
}
</style>
