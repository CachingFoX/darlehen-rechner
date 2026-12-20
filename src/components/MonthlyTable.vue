<script setup lang="ts">
import { ref, computed, watch, onBeforeMount } from "vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import ValueUnit from "./ValueUnit.vue";
import MiniButtonsGroup from "@/components/MiniButtonsGroup.vue";
import {
  useTilgungsplan,
  newTilgungsplanDaten,
} from "@/composables/tilgungsplan.ts";
import type { TilgungsplanDaten } from "@/composables/tilgungsplan";
import { textMonatLangJahr, textZeitspanne } from "../utils/time.ts";
import type { ButtonDef } from "@/components/ButtonDef.ts";

import {
  textMonatLang,
  textMonatKurz,
  aktueller_monat_absolute,
} from "../utils/time.ts";
import { useDarlehenStore } from "../stores/darlehen.ts";
import { useAppStore } from "../stores/app.ts";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();

const props = defineProps({
  tilgungsplan: { type: Object, default: null },
});

let delta = ref<Record<number, DataEintrag>>({});

watch(
  () => props.tilgungsplan,
  (newValue, oldValue) => {
    delta.value = calc(props.tilgungsplan.daten);
  },
  {
    deep: true, // Optional: reagiert auch, wenn sich Inhalte innerhalb des Arrays/Objekts ändern
    immediate: true, // Optional: läuft auch direkt einmal beim Initialisieren der Komponente
  },
);

interface Delta {
  zinsen: number;
  dauer: number;
}

interface Szenario {
  zinsen: number;
  dauer: number;
  delta: Delta;
}

interface DataEintrag {
  Sondertilgung?: Szenario;
  Tilgung?: Szenario;
}

function calc(sourceData: TilgungsplanDaten): Record<number, DataEintrag> {
  const targetData = ref(newTilgungsplanDaten());

  const y = useTilgungsplan(targetData);
  const data: Record<number, DataEintrag> = {};

  // Auswirkung von Änderung an der Rate (Tilgung und Zisen) auf den Tilgungsplan berechen/simulieren
  // Auswirkung von Änderung an Sondertilgung auf den Tilgungsplan berechen/simulieren.
  //  Die Sondertilgung wird immer als zweites (Add-on) berechnet
  const months = [
    ...new Set([
      ...Object.keys(sourceData.Tilgungsraten),
      ...Object.keys(sourceData.Zinstage),
      ...Object.keys(sourceData.Sondertilgungen),
    ]),
  ]
    .map(Number)
    .sort((a, b) => a - b);
  console.log(months);

  for (const month of months) {
    // Rate
    if (month in sourceData.Zinstage || month in sourceData.Tilgungsraten) {
      let _zinsen = y.zinsen_total.value;
      let _monate = y.laufzeit_total.value;

      if (month in sourceData.Zinstage) {
        targetData.value.Zinstage[month] = sourceData.Zinstage[month]!;
      }

      if (month in sourceData.Tilgungsraten) {
        targetData.value.Tilgungsraten[month] =
          sourceData.Tilgungsraten[month]!;
      }

      // NOTE: re-calc weil targetData reaktiv ist - optimieren durch manuelles antrigger der Berechnung
      data[month] ??= {};

      data[month]["Tilgung"] = {
        zinsen: y.zinsen_total.value,
        dauer: y.monate.value.length,
        delta: {
          zinsen: y.zinsen_total.value - _zinsen,
          dauer: y.monate.value.length - _monate,
        },
      };
    }

    // Sondertilgung‚
    if (month in sourceData.Sondertilgungen) {
      let _zinsen = y.zinsen_total.value;
      let _monate = y.monate.value.length;

      targetData.value.Sondertilgungen[month] =
        sourceData.Sondertilgungen[month]!;

      // NOTE: re-calc weil targetData reaktiv ist
      data[month] ??= {};

      data[month]["Sondertilgung"] = {
        zinsen: y.zinsen_total.value,
        dauer: y.monate.value.length,
        delta: {
          zinsen: y.zinsen_total.value - _zinsen,
          dauer: y.monate.value.length - _monate,
        },
      };
    }
  }
  return data;
}

const enable = false;
const disable = true;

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
const tilgung_dec_disabled = (index: number) => {
  return enable;
};
const tilgung_inc_disabled = (index: number) => {
  return enable;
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

const buttons_tilgung = ref<ButtonDef[]>([
  { icon: "mdi-minus", click: tilgung_dec, disabled: tilgung_dec_disabled },
  { icon: "mdi-plus", click: tilgung_inc, disabled: tilgung_inc_disabled },
  {
    icon: "mdi-trash-can-outline",
    click: tilgung_del,
    disabled: tilgung_del_disabled,
  },
  {
    icon: "mdi-transfer-down",
    click: tilgung_xxx,
    disabled: tilgung_xxx_disabled,
  },
]);
const buttons_zinsen = ref<ButtonDef[]>([
  { icon: "mdi-minus", click: zinstage_dec, disabled: zinstage_dec_disabled },
  { icon: "mdi-plus", click: zinstage_inc, disabled: zinstage_inc_disabled },
  {
    icon: "mdi-numeric-0-circle-outline",
    click: zinstage_zero,
    disabled: zinstage_zero_disabled,
  },
  {
    icon: "mdi-trash-can-outline",
    click: zinstage_del,
    disabled: zinstage_del_disabled,
  },
]);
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
          class="year-heading"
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
            <MiniButtonsGroup
              :buttons="buttons_tilgung"
              :index="Number(index)"
              v-show="storeApp.edit_mode"
            />
          </td>
          <td class="right">
            <ValueCurrency :value="rate.rate - rate.zins" class="monospace" />
          </td>
          <td class="right">
            <ValueCurrency :value="rate.zins * -1" class="monospace" />

            <span class="pl-4 pr-2" v-show="storeApp.edit_mode">{{
              zinstage(Number(index))
            }}</span>

            <MiniButtonsGroup
              :buttons="buttons_zinsen"
              :index="Number(index)"
              v-show="storeApp.edit_mode"
            />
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
          v-if="delta && Number(index) in delta"
          :class="{
            'current-month': rate.monat_absolute == aktueller_monat,
            past: rate.monat_absolute < aktueller_monat,
          }"
        >
          <td></td>
          <td></td>
          <td colspan="2" style="text-align: right">
            <div v-if="delta?.[Number(index)]?.Tilgung">
              <div v-if="delta?.[Number(index)]?.Tilgung?.delta.zinsen != 0">
                <ValueCurrency
                  :value="
                    Math.abs(delta?.[Number(index)]?.Tilgung?.delta.zinsen ?? 0)
                  "
                  class="monospace"
                />
                {{
                  (delta?.[Number(index)]?.Tilgung?.delta.zinsen ?? 0) > 0
                    ? "mehr"
                    : "weniger"
                }}
                Zinsen
              </div>

              <div v-if="delta?.[Number(index)]?.Tilgung?.delta.dauer">
                {{
                  textZeitspanne(
                    Math.abs(delta?.[Number(index)]?.Tilgung?.delta.dauer ?? 0),
                  )
                }}
                {{
                  (delta?.[Number(index)]?.Tilgung?.delta.dauer ?? 0) > 0
                    ? "länger"
                    : "kürzer"
                }}
              </div>
            </div>
          </td>
          <td></td>
          <td></td>
          <td style="text-align: right">
            <div v-if="delta?.[Number(index)]?.Sondertilgung">
              <div
                v-if="delta?.[Number(index)]?.Sondertilgung?.delta.zinsen != 0"
              >
                <ValueCurrency
                  :value="
                    Math.abs(
                      delta?.[Number(index)]?.Sondertilgung?.delta.zinsen ?? 0,
                    )
                  "
                  class="monospace"
                />
                {{
                  (delta?.[Number(index)]?.Sondertilgung?.delta.zinsen ?? 0) > 0
                    ? "mehr"
                    : "weniger"
                }}
                Zinsen
              </div>
              <div v-if="delta?.[Number(index)]?.Sondertilgung?.delta.dauer">
                {{
                  textZeitspanne(
                    Math.abs(
                      delta?.[Number(index)]?.Sondertilgung?.delta.dauer ?? 0,
                    ),
                  )
                }}
                {{
                  (delta?.[Number(index)]?.Sondertilgung?.delta.dauer ?? 0) > 0
                    ? "länger"
                    : "kürzer"
                }}
              </div>
            </div>
          </td>
          <td></td>
          <!-- <td colspan="1000" style="text-align: left">{{ delta[index] }}</td>-->
        </tr>

        <tr
          v-if="rate.monat_relative == storeDarlehen.Laufzeit - 1"
          class="ende-zinsbindung"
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
  border-collapse: collapse;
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

/* current month */

tr.current-month td {
  font-weight: bold;
  font-size: 13pt;
  padding: 5px;
}

tr.current-month {
  border-left: 2px solid #000;
  border-right: 2px solid #000;
}

/* oben: erste Zeile einer Gruppe (kein tr.border davor) */
tr.current-month:not(tr.current-month + tr.current-month) {
  border-top: 2px solid #000;
}

/* unten: letzte Zeile einer Gruppe (kein tr.border danach) */
tr.current-month:not(:has(+ tr.current-month)) {
  border-bottom: 2px solid #000;
}

tr.year-heading {
  font-weight: bold;
  font-size: 13pt;
  border-bottom: 1px solid #ccc;
}

tr.year-heading td {
  padding-top: 1em;
}

tr.ende-zinsbindung td {
  padding-top: 1em;
  padding-bottom: 1em;
  font-weight: bold;
  font-size: 13pt;
}
</style>
