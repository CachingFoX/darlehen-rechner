<script setup lang="ts">
import { ref, computed } from "vue";
import ValueCurrency from "@/components/ValueCurrency.vue";
import ValuePercent from "@/components/ValuePercent.vue";

import { textMonatLangJahr, textZeitspanne } from "@/utils/time.ts";
import { useAppStore } from "@/stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen.ts";

const storeDarlehen = useDarlehenStore();
const storeApp = useAppStore();

const tilgungssatz = computed({
  get() {
    return storeDarlehen.Tilgungssatz * 100;
  },
  set(newValue) {
    storeDarlehen.Tilgungssatz = isNaN(newValue) ? 0 : newValue / 100;
  },
});

const zinssatz = computed({
  get() {
    return storeDarlehen.Zinssatz * 100;
  },
  set(newValue) {
    storeDarlehen.Zinssatz = isNaN(newValue) ? 0 : newValue / 100;
  },
});
</script>

<template>
  <div style="margin-top: 1em">
    <div class="heading">Name</div>
    <v-text-field
      v-show="storeApp.edit_mode"
      class="input"
      control-variant="hidden"
      label="Name"
      :hide-details="true"
      :inset="false"
      variant="outlined"
      density="compact"
      v-model="storeDarlehen.Name"
    />
    <div v-show="!storeApp.edit_mode">{{ storeDarlehen.Name }}</div>

    <div class="heading">Darlehenssumme</div>

    <div v-show="!storeApp.edit_mode">
      <ValueCurrency :value="storeDarlehen.Darlehenssumme" />
    </div>
    <v-number-input
      v-show="storeApp.edit_mode"
      class="input"
      control-variant="hidden"
      label="Darlehenssume"
      :hide-details="true"
      :inset="false"
      variant="outlined"
      density="compact"
      v-model="storeDarlehen.Darlehenssumme"
      suffix="€"
    />

    <div class="heading">Zinssatz</div>
    <div v-show="!storeApp.edit_mode">
      <ValuePercent :value="storeDarlehen.Zinssatz" />
    </div>
    <v-number-input
      v-show="storeApp.edit_mode"
      class="input"
      :reverse="false"
      controlVariant="split"
      label="Zinssatz"
      :hide-details="true"
      :hideInput="false"
      :inset="false"
      variant="outlined"
      :min="0"
      :step="0.1"
      :precision="3"
      density="compact"
      v-model="zinssatz"
      suffix="%"
    />

    <div class="heading">Tilgungssatz</div>
    <div v-show="!storeApp.edit_mode">
      <ValuePercent :value="storeDarlehen.Tilgungssatz" />
    </div>
    <v-number-input
      v-show="storeApp.edit_mode"
      class="input"
      :reverse="false"
      controlVariant="split"
      label="Tilgungsatz"
      :hideInput="false"
      :hide-details="true"
      :inset="false"
      variant="outlined"
      :min="0"
      :step="0.1"
      :precision="3"
      density="compact"
      v-model="tilgungssatz"
      suffix="%"
    />

    <div class="heading">Bereitstellung</div>

    <v-number-input
      v-show="storeApp.edit_mode"
      class="input"
      control-variant="stacked"
      label="Bereitstellung"
      :hide-details="true"
      :inset="false"
      variant="outlined"
      density="compact"
      v-model="storeDarlehen.Beginn"
      suffix="Monate"
      :min="0"
    />
    <div>{{ textMonatLangJahr(storeDarlehen.Beginn) }}</div>

    <div class="heading">Laufzeit</div>
    <v-number-input
      v-show="storeApp.edit_mode"
      class="input"
      control-variant="stacked"
      label="Laufzeit"
      :hide-details="true"
      :inset="false"
      variant="outlined"
      density="compact"
      v-model="storeDarlehen.Laufzeit"
      suffix="Monate"
      :min="1"
    />

    <div>
      {{ textZeitspanne(storeDarlehen.Laufzeit) }}<br />
      {{ textMonatLangJahr(storeDarlehen.Beginn + storeDarlehen.Laufzeit) }}
    </div>
  </div>
</template>

<style scoped>
.input {
  margin-top: 0.5em;
}
.heading {
  font-weight: bold;
}
</style>
