<script setup lang="ts">
import { ref, computed } from "vue";
import OverviewTable from "./components/OverviewTable.vue";
import MonthlyTable from "./components/MonthlyTable.vue";
import DownUpload from "./components/DownUpload.vue";

import { useBaseKreditStore, useRealKreditStore } from "./stores/kredit.ts";
import { useAppStore } from "./stores/app.ts";

const storeApp = useAppStore();

const plaene = [useBaseKreditStore(), useRealKreditStore()];
const plan = computed(() => plaene[storeApp.plan_index]);
const version = __APP_VERSION__;
const commit = __COMMIT_HASH__;
</script>

<template>
  <div class="header">Annuitätendarlehen Rechner</div>

  <div class="version">
    Version:
    <a
      :href="
        'https://github.com/CachingFoX/darlehen-rechner/releases/tag/' + version
      "
      >{{ version }}</a
    >
    Hash:
    <a
      :href="'https://github.com/CachingFoX/darlehen-rechner/commit/' + commit"
      >{{ commit }}</a
    >
  </div>

  <div style="margin-bottom: 1em; display: flex; gap: 1em">
    <DownUpload style="width: 67%" />
    <button
      style="width: 33%"
      class="button"
      @click="storeApp.edit_mode = !storeApp.edit_mode"
    >
      Edit {{ storeApp.edit_mode ? "deaktivieren" : "aktivieren" }}
    </button>
  </div>

  <OverviewTable :plan-origin="plaene[0]" :plan-current="plan" />

  <div style="margin-bottom: 1em; display: flex; gap: 1em">
    <button
      v-for="(plan, index) in plaene"
      class="button"
      :class="{ selected: storeApp.plan_index == index }"
      @click="storeApp.plan_index = index"
    >
      {{ plan.id }}
    </button>
  </div>
  <MonthlyTable :plan="plan" />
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
