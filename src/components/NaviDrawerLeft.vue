<script setup lang="ts">
import { computed, ref } from "vue";
import ConfirmInput from "./ConfirmInput.vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import { useDarlehenStore } from "../stores/darlehen.ts";
import { textMonatLangJahr, textZeitspanne } from "../utils/time.ts";
import { useAppStore } from "@/stores/app.ts";

const props = defineProps({
  saving: { type: Number, default: 0 },
});

const storeDarlehen = useDarlehenStore();
const storeApp = useAppStore();
</script>

<template>
  <v-navigation-drawer>
    <v-container>
      <!-- v-show="is_show"  -->
      <div class="centeritem" style="">
        <div class="headline">Ersparnis</div>
        <div class="value">
          <ValueCurrency :value="props.saving" />
        </div>
      </div>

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
          :step="0.005"
          :precision="5"
          density="compact"
          v-model="storeDarlehen.Zinssatz"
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
          :step="0.005"
          :precision="5"
          density="compact"
          v-model="storeDarlehen.Tilgungssatz"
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
    </v-container>
  </v-navigation-drawer>
</template>

<style scoped>
.input {
  margin-top: 0.5em;
}

.headline {
  font-size: 16pt;
  font-weight: bold;
  text-align: center;
}
.heading {
  font-weight: bold;
}
.value {
  font-size: 24pt;
  font-weight: 1000;
  font-style: italic;
  color: #00f000;
}
.centeritem {
  display: grid;
  place-items: center; /* horizontal + vertikal */
  line-height: 1.3;
  display: inline-flex;
  flex-direction: column;
  border: 3px solid #ccc;
  width: 100%;
  padding: 20px 0;
}

.table-container {
  margin-bottom: 1.5em;
}

.col-span-2 {
  grid-column: span 2;
}

.table-main {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

.table {
  display: grid;
  grid-template-columns: 1fr;
}
</style>
