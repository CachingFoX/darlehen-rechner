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
  <v-navigation-drawer>
    <v-container>
      <DarlehenInfo />

      <v-divider style="margin-top: 2em; margin-bottom: 2em"></v-divider>

      <TilgungsDetails :tilgungsplan="selected_tilgungsplan" />
    </v-container>

    <template v-slot:append>
      <div
        class="pa-3 text-caption text-medium-emphasis"
        style="text-align: center; font-size: 9pt"
      >
        Version
        <a
          class="monospace"
          :href="
            'https://github.com/CachingFoX/darlehen-rechner/releases/tag/' +
            storeApp.version
          "
          >{{ storeApp.version }}</a
        >
        Commit
        <a
          class="monospace"
          :href="
            'https://github.com/CachingFoX/darlehen-rechner/commit/' +
            storeApp.commit
          "
          >{{ storeApp.commit }}</a
        >
      </div>
    </template>
  </v-navigation-drawer>
</template>

<style scoped>
a {
  text-decoration: none;
}
</style>
