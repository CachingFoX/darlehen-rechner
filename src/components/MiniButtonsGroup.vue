<script setup lang="ts">
import { ref, computed, watch, onBeforeMount } from "vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import ValueUnit from "./ValueUnit.vue";
import { useTilgungsplan } from "@/composables/tilgungsplan.ts";
import type { TilgungsplanDaten } from "@/composables/tilgungsplan";
import { textMonatLangJahr, textZeitspanne } from "../utils/time.ts";
import type { PropType } from "vue";
import type { ButtonDef } from "@/components/ButtonDef.ts";

import {
  textMonatLang,
  textMonatKurz,
  aktueller_monat_absolute,
} from "../utils/time.ts";
import { useDarlehenStore } from "../stores/darlehen.ts";
import { useAppStore } from "../stores/app.ts";

const storeApp = useAppStore();

const props = defineProps({
  buttons: { type: Array as PropType<ButtonDef[]>, default: [] },
  index: { type: Number, default: 0 },
});

let delta = ref({});
</script>

<template>
  <v-btn-group variant="outlined" divided size="small">
    <v-btn
      v-for="(button, index) in props.buttons"
      :key="index"
      :icon="button.icon"
      @click="button.click(Number(props.index))"
      :disabled="button.disabled(Number(props.index))"
    />
  </v-btn-group>
</template>

<style scoped>
.btngroup {
  border-radius: 0;
  border: 1px solid #000;
  padding: 2px 7px;
}

.btngroup:first-of-type {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  margin-left: 0.5em;
}

.btngroup:last-of-type {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}
</style>
