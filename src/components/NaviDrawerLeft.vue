<script setup lang="ts">
import { computed, ref } from "vue";
import DarlehenInfo from "@/components/DarlehenInfo.vue";

import { useAppStore } from "@/stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen.ts";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();
</script>

<template>
  <v-navigation-drawer>
    <v-container>
      <DarlehenInfo />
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
