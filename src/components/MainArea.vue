<script setup lang="ts">
import MonthlyTable from "@/components/MonthlyTable.vue";

import { useAppStore } from "@/stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();
</script>

<template>
  <div>
    <v-sheet elevation="2">
      <v-tabs v-model="storeApp.plan_index" color="primary">
        <v-tab v-for="(plan, index) in storeDarlehen.xplaene" :value="index"
          >{{ plan.daten.Id }}
        </v-tab>
      </v-tabs>

      <v-divider></v-divider>

      <v-tabs-window v-model="storeApp.plan_index">
        <v-tabs-window-item
          v-for="(plan, index) in storeDarlehen.xplaene"
          :value="index"
          :key="index"
        >
          <v-sheet class="pa-8">
            <MonthlyTable
              :tilgungsplan="plan"
              v-if="storeApp.plan_index == index"
            />
          </v-sheet>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-sheet>
  </div>
</template>

<style scoped></style>
