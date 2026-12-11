<script setup lang="ts">
import { computed } from "vue";
import MonthlyTable from "./components/MonthlyTable.vue";

import NaviDrawerLeft from "./components/NaviDrawerLeft.vue";
import NaviDrawerRight from "./components/NaviDrawerRight.vue";
import AppBar from "./components/AppBar.vue";

import { useAppStore } from "./stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();

const selected_tilgungsplan = computed(
  () => storeDarlehen.xplaene[storeApp.plan_index],
);

const version = __APP_VERSION__;
const commit = __COMMIT_HASH__;
</script>

<template>
  <v-app class="rounded rounded-md">
    <AppBar />

    <NaviDrawerLeft :saving="0.0" />
    <NaviDrawerRight :tilgungsplaene="storeDarlehen.xplaene" />

    <v-main
      class="d-flex align-center justify-center"
      style="padding: 1em; margin-top: 3em; border: 0"
    >
      <div>
        <div style="margin-bottom: 1em; display: flex; gap: 1em">
          <button
            v-for="(plan, index) in storeDarlehen.xplaene"
            class="button"
            :class="{ selected: storeApp.plan_index == index }"
            @click="storeApp.plan_index = index"
          >
            {{ plan.daten.Id }}
          </button>
        </div>
        <MonthlyTable :tilgungsplan="selected_tilgungsplan" />
        <!--
        <hr style="margin-top: 5em; margin-bottom: 5em" />
        <MonthlyTableOld :plan="plan" />-->
      </div>
    </v-main>

    <v-footer color="surface-light" name="footer" app>
      <child>
        Version:
        <a
          :href="
            'https://github.com/CachingFoX/darlehen-rechner/releases/tag/' +
            version
          "
          >{{ version }}</a
        >
        Hash:
        <a
          :href="
            'https://github.com/CachingFoX/darlehen-rechner/commit/' + commit
          "
          >{{ commit }}</a
        >
      </child>
    </v-footer>
  </v-app>
</template>

<style scoped>
.button {
  padding: 1em;
  width: 100%;
}
.button.selected {
  border: 3px solid #f00;
}
.header {
  font-size: 48pt;
  font-weight: 200;
  color: #222;
  border-bottom: 2px solid #222;
  line-height: 1;
}
.version {
  margin-bottom: 0.5em;
  padding-bottom: 0.15em;
}
</style>
