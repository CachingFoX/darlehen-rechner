<script setup lang="ts">
import AppBar from "@/components/AppBar.vue";
import MainArea from "@/components/MainArea.vue";
import NaviDrawerLeft from "@/components/NaviDrawerLeft.vue";

import { useAppStore } from "@/stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen";

const storeDarlehen = useDarlehenStore();
</script>

<template>
  <v-app class="rounded rounded-md">
    <AppBar />

    <NaviDrawerLeft />

    <v-main class="d-flex align-center justify-center main">
      <MainArea />
    </v-main>
  </v-app>
</template>

<style scoped>
.main {
  padding: 1em;
  margin-top: 3em;
}
</style>
