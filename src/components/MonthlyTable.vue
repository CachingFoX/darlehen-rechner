<script setup lang="ts">
import { ref, computed, watch, onBeforeMount } from "vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import ValueUnit from "./ValueUnit.vue";
import { useTilgungsplan } from "@/composables/tilgungsplan.ts";

import {
  textMonatLang,
  textMonatKurz,
  aktueller_monat_absolute,
} from "../utils/time.ts";
import { useDarlehenStore } from "../stores/darlehen.ts";
import { useAppStore } from "../stores/app.ts";

const storeApp = useAppStore();

const props = defineProps({
  tilgungsplan: { type: Object, default: null },
  daten: { type: Object, default: null },
});

watch(
  () => props.tilgungsplan,
  (neueDaten, alteDaten) => {
    console.log("Daten wurden geändert:", neueDaten);
  },
  {
    deep: true, // Optional: reagiert auch, wenn sich Inhalte innerhalb des Arrays/Objekts ändern
    immediate: true, // Optional: läuft auch direkt einmal beim Initialisieren der Komponente
  },
);

const enable = false;
const disable = true;

const storeDarlehen = useDarlehenStore();

const tilgung_dec = (index: number) => {
  if (index in props.tilgungsplan.daten.Tilgungsraten) {
    props.tilgungsplan.daten.Tilgungsraten[index] = Math.max(
      props.tilgungsplan.daten.Tilgungsraten[index] - 0.01,
      0,
    );
  } else {
    props.tilgungsplan.daten.Tilgungsraten[index] = Math.max(
      storeDarlehen.Tilgungssatz - 0.01,
      0,
    );
  }
};
const tilgung_inc = (index: number) => {
  if (index in props.tilgungsplan.daten.Tilgungsraten) {
    props.tilgungsplan.daten.Tilgungsraten[index] =
      props.tilgungsplan.daten.Tilgungsraten[index] + 0.01;
  } else {
    props.tilgungsplan.daten.Tilgungsraten[index] =
      storeDarlehen.Tilgungssatz + 0.01;
  }
};
const tilgung_del = (index: number) => {
  delete props.tilgungsplan.daten.Tilgungsraten[index];
};
const tilgung_xxx = (index: number) => {
  if (index) {
    props.tilgungsplan.daten.Tilgungsraten[index] =
      props.tilgungsplan.daten.Tilgungsraten[index - 1];
  }
};

const tilgung_del_disabled = (index: number): boolean => {
  return index in props.tilgungsplan.daten.Tilgungsraten ? enable : disable;
};
const tilgung_xxx_disabled = (index: number): boolean => {
  return index ? enable : disable;
};

const zinstage = (index: number) => {
  if (index in props.tilgungsplan.daten.Zinstage) {
    return props.tilgungsplan.daten.Zinstage[index] + " Tage";
  }
  return "30 Tage";
};

const zinstage2 = (index: number) => {
  if (index in props.tilgungsplan.daten.Zinstage) {
    return props.tilgungsplan.daten.Zinstage[index] + " Tage";
  }
  return "30 Tage";
};

const zinstage_dec = (index: number) => {
  if (index in props.tilgungsplan.daten.Zinstage) {
    props.tilgungsplan.daten.Zinstage[index] = Math.max(
      props.tilgungsplan.daten.Zinstage[index] - 1,
      0,
    );
  } else {
    props.tilgungsplan.daten.Zinstage[index] = 29;
  }
};
const zinstage_inc = (index: number) => {
  if (index in props.tilgungsplan.daten.Zinstage) {
    props.tilgungsplan.daten.Zinstage[index] = Math.min(
      props.tilgungsplan.daten.Zinstage[index] + 1,
      30,
    );
  } else {
    props.tilgungsplan.daten.Zinstage[index] = 1;
  }
};

const zinstage_del = (index: number) => {
  delete props.tilgungsplan.daten.Zinstage[index];
};

const zinstage_zero = (index: number) => {
  props.tilgungsplan.daten.Zinstage[index] = 0;
};

const zinstage_dec_disabled = (index: number) => {
  return index in props.tilgungsplan.daten.Zinstage
    ? props.tilgungsplan.daten.Zinstage[index] <= 0
      ? disable
      : enable
    : enable;
};
const zinstage_inc_disabled = (index: number) => {
  return index in props.tilgungsplan.daten.Zinstage
    ? props.tilgungsplan.daten.Zinstage[index] >= 30
      ? disable
      : enable
    : disable;
};
const zinstage_del_disabled = (index: number): boolean => {
  return index in props.tilgungsplan.daten.Zinstage ? enable : disable;
};

const zinstage_zero_disabled = (index: number): boolean => {
  return index in props.tilgungsplan.daten.Zinstage
    ? props.tilgungsplan.daten.Zinstage[index] == 0
      ? disable
      : enable
    : enable;
};

const sondertilgung_del = (index: number) => {
  delete props.tilgungsplan.daten.Sondertilgungen[index];
};

const sondertilgung_del_disabled = (index: number): boolean => {
  return index in props.tilgungsplan.daten.Sondertilgungen ? enable : disable;
};

const aktueller_monat = aktueller_monat_absolute();
</script>

<template>
  <table class="table">
    <thead>
      <tr>
        <th class="left">Monat</th>
        <th class="right">Kontostand</th>
        <th class="right">Tilgungrate</th>
        <th class="right">Tilgung</th>
        <th class="right">Zinsen</th>
        <th class="right">Rate</th>
        <th class="right">Sondertilgung</th>
        <th class="right">Zinsentotal</th>
      </tr>
    </thead>
    <tbody>
      <template
        v-for="(rate, index) in props.tilgungsplan.monate.value"
        :key="index"
      >
        <tr
          v-if="rate.monat_absolute % 12 == 0 || index == 0"
          class="subheader"
        >
          <td colspan="1000">
            {{ Math.floor(rate.monat_absolute / 12) }}
          </td>
        </tr>

        <tr
          :id="
            rate.monat_absolute == aktueller_monat
              ? 'RowCurrentMonth'
              : undefined
          "
          :class="{
            'current-month': rate.monat_absolute == aktueller_monat,
            past: rate.monat_absolute < aktueller_monat,
          }"
        >
          <td class="left">
            <!--
            {{ Math.floor(rate.monat_absolute / 12) }}
            {{ textMonatLang(rate.monat_absolute % 12) }}
             -->
            {{ textMonatKurz(rate.monat_absolute % 12) }}
          </td>
          <td class="right">
            <ValueCurrency :value="rate.darlehen * -1" class="monospace" />
          </td>
          <td class="right">
            <ValuePercent :value="rate.tilgung" class="monospace pr-3" />

            <v-btn-group
              variant="outlined"
              divided
              size="small"
              v-show="storeApp.edit_mode"
            >
              <v-btn
                icon="mdi-minus"
                @click="tilgung_dec(Number(index))"
              ></v-btn>
              <v-btn
                icon="mdi-plus"
                @click="tilgung_inc(Number(index))"
              ></v-btn>
              <v-btn
                icon="mdi-trash-can-outline"
                @click="tilgung_del(Number(index))"
                :disabled="tilgung_del_disabled(Number(index))"
              ></v-btn>
              <v-btn
                icon="mdi-transfer-down"
                @click="tilgung_xxx(Number(index))"
                :disabled="tilgung_xxx_disabled(Number(index))"
              ></v-btn>
            </v-btn-group>
          </td>
          <td class="right">
            <ValueCurrency :value="rate.rate - rate.zins" class="monospace" />
          </td>
          <td class="right">
            <ValueCurrency :value="rate.zins * -1" class="monospace" />

            <span class="pl-4 pr-2" v-show="storeApp.edit_mode">{{
              zinstage(Number(index))
            }}</span>

            <v-btn-group
              variant="outlined"
              divided
              size="small"
              v-show="storeApp.edit_mode"
            >
              <v-btn
                icon="mdi-minus"
                @click="zinstage_dec(Number(index))"
                :disabled="zinstage_dec_disabled(Number(index))"
              ></v-btn>
              <v-btn
                icon="mdi-plus"
                @click="zinstage_inc(Number(index))"
                :disabled="zinstage_inc_disabled(Number(index))"
              ></v-btn>
              <v-btn
                icon="mdi-numeric-0-circle-outline"
                @click="zinstage_zero(Number(index))"
                :disabled="zinstage_zero_disabled(Number(index))"
              ></v-btn>
              <v-btn
                icon="mdi-trash-can-outline"
                @click="zinstage_del(Number(index))"
                :disabled="zinstage_del_disabled(Number(index))"
              ></v-btn>
            </v-btn-group>
          </td>
          <td class="right">
            <ValueCurrency :value="rate.rate" class="monospace" />
          </td>
          <td class="right">
            <ValueCurrency
              :value="rate.sondertilgung"
              :zero="false"
              class="monospace"
              v-show="!storeApp.edit_mode"
            />
            <div class="d-flex align-start" v-show="storeApp.edit_mode">
              <v-number-input
                v-show="storeApp.edit_mode"
                class="input pl-3"
                control-variant="hidden"
                :hide-details="true"
                variant="outlined"
                density="compact"
                v-model="
                  props.tilgungsplan.daten.Sondertilgungen[Number(index)]
                "
                suffix="€"
                rounded="s-lg e-0"
              />
              <v-btn-group
                variant="outlined"
                density="compact"
                rounded="s-0 e-lg"
                style="height: 40px"
              >
                <v-btn
                  icon="mdi-trash-can-outline"
                  @click="sondertilgung_del(Number(index))"
                  :disabled="sondertilgung_del_disabled(Number(index))"
                ></v-btn>
              </v-btn-group>
            </div>
          </td>
          <td class="body right">
            <ValueCurrency :value="rate.zins_total" class="monospace" />
          </td>
        </tr>

        <tr
          v-if="rate.monat_relative == storeDarlehen.Laufzeit - 1"
          class="subheader2"
        >
          <td colspan="1000" style="text-align: center">
            <div style="background-color: #ddd">Ende der Zinsbindung</div>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>

<style scoped>
.table {
  width: 100%;
  border-spacing: 0px;
  border-collapse: separate;
}

tr th {
  font-weight: bold;
  font-size: 13pt;
  border-bottom: 2px solid #000;
}

tr.past td {
  background-color: lightgray;
  color: #888;
}

tr.current-month td {
  font-weight: bold;
  font-size: 13pt;
  border-top: 2px solid #000;
  border-bottom: 2px solid #000;
  padding: 5px;
}

tr.current-month td:first-child {
  border-left: 2px solid #000;
}
tr.current-month td:last-child {
  border-right: 2px solid #000;
}

tr.subheader td {
  padding-top: 1em;
  font-weight: bold;
  font-size: 13pt;
  border-bottom: 1px solid #ccc;
}

tr.subheader2 td {
  padding-top: 1em;
  padding-bottom: 1em;
  font-weight: bold;
  font-size: 13pt;
}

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
