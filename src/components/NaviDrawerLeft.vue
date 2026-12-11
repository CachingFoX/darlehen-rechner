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

      <div style="margin-top: 1em" v-if="!storeApp.edit_mode">
        <div class="heading">Name</div>
        <div>{{ storeDarlehen.Name }}</div>
        <div class="heading">Darlehenssumme</div>

        <div>
          <ValueCurrency :value="storeDarlehen.Darlehenssumme" />
        </div>
        <div class="heading">Zinssatz</div>
        <div><ValuePercent :value="storeDarlehen.Zinssatz" /></div>
        <div class="heading">Tilgungssatz</div>
        <div><ValuePercent :value="storeDarlehen.Tilgungssatz" /></div>
        <div class="heading">Bereitstellung</div>
        <div>{{ textMonatLangJahr(storeDarlehen.Beginn) }}</div>
        <div class="heading">Laufzeit</div>
        <div>
          {{ textZeitspanne(storeDarlehen.Laufzeit) }}
          ({{
            textMonatLangJahr(storeDarlehen.Beginn + storeDarlehen.Laufzeit)
          }})
        </div>
      </div>

      <div v-else style="margin-top: 1em">
        <div>
          <v-number-input
            control-variant="hidden"
            label="Darlehenssume"
            :hide-details="true"
            :inset="false"
            variant="outlined"
            density="compact"
            v-model="storeDarlehen.Darlehenssumme"
            suffix="€"
          />

          <v-number-input
            style="margin-top: 1em"
            :reverse="false"
            controlVariant="split"
            label="Zinssatz"
            :hideInput="false"
            :inset="false"
            variant="outlined"
            size="small"
            :min="0"
            :step="0.005"
            :precision="5"
            density="compact"
            v-model="storeDarlehen.Zinssatz"
            suffix="%"
          />
          <v-number-input
            style="margin-top: 0em"
            :reverse="false"
            controlVariant="split"
            label="Tilgungsatz"
            :hideInput="false"
            :inset="false"
            variant="outlined"
            size="small"
            :min="0"
            :step="0.005"
            :precision="5"
            density="compact"
            v-model="storeDarlehen.Tilgungssatz"
            suffix="%"
          />
        </div>
      </div>
      <hr />

      <div class="table">
        <div>Darlehenssumme</div>
        <div class="col-span-2">
          <ConfirmInput
            v-model="storeDarlehen.Darlehenssumme"
            placeholder="Darlehenssumme"
            type="number"
            unit="€"
          >
            <ValueCurrency :value="storeDarlehen.Darlehenssumme" />
          </ConfirmInput>
        </div>

        <div>Zinssatz</div>
        <div class="col-span-2">
          <ConfirmInput v-model="storeDarlehen.Zinssatz" type="number" unit="%">
            <ValuePercent :value="storeDarlehen.Zinssatz" />
          </ConfirmInput>
        </div>

        <div>Tilgungssatz</div>
        <div class="col-span-2">
          <ConfirmInput
            v-model="storeDarlehen.Tilgungssatz"
            type="number"
            unit="%"
          >
            <ValuePercent :value="storeDarlehen.Tilgungssatz" />
          </ConfirmInput>
        </div>

        <div>Bereitstellung</div>
        <div class="col-span-2">
          <ConfirmInput
            type="number"
            v-model="storeDarlehen.Beginn"
            unit="Monate"
          >
            {{ textMonatLangJahr(storeDarlehen.Beginn) }}
          </ConfirmInput>
        </div>

        <div>Laufzeit</div>
        <div class="col-span-2">
          <ConfirmInput
            type="number"
            v-model="storeDarlehen.Laufzeit"
            unit="Monate"
          >
            {{ textZeitspanne(storeDarlehen.Laufzeit) }}
          </ConfirmInput>
        </div>
      </div>
    </v-container>
  </v-navigation-drawer>
</template>

<style scoped>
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
