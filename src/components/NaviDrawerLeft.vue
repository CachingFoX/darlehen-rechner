<script setup lang="ts">
import { computed, ref } from "vue";
import DarlehenInfo from "@/components/DarlehenInfo.vue";
import TilgungsDetails from "@/components/TilgungsDetails.vue";

import { useAppStore } from "@/stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen.ts";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();

const selected_tilgungsplan = computed(
  () => storeDarlehen.xplaene[storeApp.plan_index],
);
</script>

<template>
  <v-container>
    <DarlehenInfo />

    <v-divider style="margin-top: 2em; margin-bottom: 2em"></v-divider>

    <TilgungsDetails :tilgungsplan="selected_tilgungsplan" />
  </v-container>
</template>

<style scoped></style>
