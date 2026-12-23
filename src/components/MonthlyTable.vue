<script setup lang="ts">
import { ref, computed, watch, onBeforeMount, onMounted } from "vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import ValueUnit from "./ValueUnit.vue";
import MiniButtonsGroup from "@/components/MiniButtonsGroup.vue";
import { textMonatLangJahr, textZeitspanne } from "../utils/time.ts";
import type { ButtonDef } from "@/components/ButtonDef.ts";
import { calc } from "@/utils/calc.ts";
import type { DataEintrag } from "@/utils/calc.ts";

import {
  textMonatLang,
  textMonatKurz,
  aktueller_monat_absolute,
} from "../utils/time.ts";
import { useDarlehenStore } from "../stores/darlehen.ts";
import { useAppStore } from "../stores/app.ts";
import { monthId, parseMonthId } from "@/utils/tilgung.ts";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();

const props = defineProps({
  tilgungsplan: { type: Object, default: null },
});

let delta = ref<Record<string, DataEintrag>>({});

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

const enable = false;
const disable = true;

const tilgung_dec = (monthId: string) => {
  if (monthId in props.tilgungsplan.daten.Tilgungsraten) {
    props.tilgungsplan.daten.Tilgungsraten[monthId] = Math.max(
      props.tilgungsplan.daten.Tilgungsraten[monthId] - 0.01,
      0,
    );
  } else {
    props.tilgungsplan.daten.Tilgungsraten[monthId] = Math.max(
      storeDarlehen.Tilgungssatz - 0.01,
      0,
    );
  }
};
const tilgung_inc = (monthId: string) => {
  if (monthId in props.tilgungsplan.daten.Tilgungsraten) {
    props.tilgungsplan.daten.Tilgungsraten[monthId] =
      props.tilgungsplan.daten.Tilgungsraten[monthId] + 0.01;
  } else {
    props.tilgungsplan.daten.Tilgungsraten[monthId] =
      storeDarlehen.Tilgungssatz + 0.01;
  }
};
const tilgung_del = (monthId: string) => {
  delete props.tilgungsplan.daten.Tilgungsraten[monthId];
};
const tilgung_xxx = (_monthId: string) => {
  let previous_month = monthId(parseMonthId(_monthId) - 1);
  if (_monthId) {
    props.tilgungsplan.daten.Tilgungsraten[_monthId] =
      props.tilgungsplan.daten.Tilgungsraten[previous_month];
  }
};

const tilgung_del_disabled = (monthId: string): boolean => {
  return monthId in props.tilgungsplan.daten.Tilgungsraten ? enable : disable;
};
const tilgung_xxx_disabled = (monthId: string): boolean => {
  return monthId ? enable : disable;
};
const tilgung_dec_disabled = (monthId: string) => {
  return enable;
};
const tilgung_inc_disabled = (monthId: string) => {
  return enable;
};

const zinstage = (monthId: string) => {
  if (monthId in props.tilgungsplan.daten.Zinstage) {
    return props.tilgungsplan.daten.Zinstage[monthId] + " Tage";
  }
  return "30 Tage";
};

const zinstage2 = (monthId: string) => {
  if (monthId in props.tilgungsplan.daten.Zinstage) {
    return props.tilgungsplan.daten.Zinstage[monthId] + " Tage";
  }
  return "30 Tage";
};

const zinstage_dec = (monthId: string) => {
  if (monthId in props.tilgungsplan.daten.Zinstage) {
    props.tilgungsplan.daten.Zinstage[monthId] = Math.max(
      props.tilgungsplan.daten.Zinstage[monthId] - 1,
      0,
    );
  } else {
    props.tilgungsplan.daten.Zinstage[monthId] = 29;
  }
};
const zinstage_inc = (monthId: string) => {
  if (monthId in props.tilgungsplan.daten.Zinstage) {
    props.tilgungsplan.daten.Zinstage[monthId] = Math.min(
      props.tilgungsplan.daten.Zinstage[monthId] + 1,
      30,
    );
  } else {
    props.tilgungsplan.daten.Zinstage[monthId] = 1;
  }
};

const zinstage_del = (monthId: string) => {
  delete props.tilgungsplan.daten.Zinstage[monthId];
};

const zinstage_zero = (monthId: string) => {
  props.tilgungsplan.daten.Zinstage[monthId] = 0;
};

const zinstage_dec_disabled = (monthId: string) => {
  return monthId in props.tilgungsplan.daten.Zinstage
    ? props.tilgungsplan.daten.Zinstage[monthId] <= 0
      ? disable
      : enable
    : enable;
};
const zinstage_inc_disabled = (monthId: string) => {
  return monthId in props.tilgungsplan.daten.Zinstage
    ? props.tilgungsplan.daten.Zinstage[monthId] >= 30
      ? disable
      : enable
    : disable;
};
const zinstage_del_disabled = (monthId: string): boolean => {
  return monthId in props.tilgungsplan.daten.Zinstage ? enable : disable;
};

const zinstage_zero_disabled = (monthId: string): boolean => {
  return monthId in props.tilgungsplan.daten.Zinstage
    ? props.tilgungsplan.daten.Zinstage[monthId] == 0
      ? disable
      : enable
    : enable;
};

const sondertilgung_del = (monthId: string) => {
  delete props.tilgungsplan.daten.Sondertilgungen[monthId];
};

const sondertilgung_del_disabled = (monthId: string): boolean => {
  return monthId in props.tilgungsplan.daten.Sondertilgungen ? enable : disable;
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

console.log(props.tilgungsplan);
console.log(props.tilgungsplan.Name.value);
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
            <ValueCurrency :value="rate.restschulden * -1" class="monospace" />
          </td>
          <td class="right">
            <ValuePercent :value="rate.tilgung" class="monospace pr-3" />
            <MiniButtonsGroup
              :buttons="buttons_tilgung"
              :month-id="rate.monthId"
              v-show="storeApp.edit_mode"
            />
          </td>
          <td class="right">
            <ValueCurrency :value="rate.rate - rate.zins" class="monospace" />
          </td>
          <td class="right">
            <ValueCurrency :value="rate.zins * -1" class="monospace" />

            <span class="pl-4 pr-2" v-show="storeApp.edit_mode">{{
              zinstage(rate.monthId)
            }}</span>

            <MiniButtonsGroup
              :buttons="buttons_zinsen"
              :month-id="rate.monthId"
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
                v-model="props.tilgungsplan.daten.Sondertilgungen[rate.monthId]"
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
                  @click="sondertilgung_del(rate.monthId)"
                  :disabled="sondertilgung_del_disabled(rate.monthId)"
                ></v-btn>
              </v-btn-group>
            </div>
          </td>
          <td class="body right">
            <ValueCurrency :value="rate.zins_total" class="monospace" />
          </td>
        </tr>

        <tr
          v-if="delta && rate.monthId in delta"
          :class="{
            'current-month': rate.monat_absolute == aktueller_monat,
            past: rate.monat_absolute < aktueller_monat,
          }"
        >
          <td></td>
          <td></td>
          <td colspan="2" style="text-align: right">
            <div v-if="delta[rate.monthId]?.Tilgung">
              <div v-if="delta?.[rate.monthId]?.Tilgung?.delta.zinsen != 0">
                <ValueCurrency
                  :value="
                    Math.abs(delta?.[rate.monthId]?.Tilgung?.delta.zinsen ?? 0)
                  "
                  class="monospace"
                />
                {{
                  (delta?.[rate.monthId]?.Tilgung?.delta.zinsen ?? 0) > 0
                    ? "mehr"
                    : "weniger"
                }}
                Zinsen
              </div>

              <div v-if="delta?.[rate.monthId]?.Tilgung?.delta.dauer">
                {{
                  textZeitspanne(
                    Math.abs(delta?.[rate.monthId]?.Tilgung?.delta.dauer ?? 0),
                  )
                }}
                {{
                  (delta?.[rate.monthId]?.Tilgung?.delta.dauer ?? 0) > 0
                    ? "länger"
                    : "kürzer"
                }}
              </div>
            </div>
          </td>
          <td></td>
          <td></td>
          <td style="text-align: right">
            <div v-if="delta?.[rate.monthId]?.Sondertilgung">
              <div
                v-if="delta?.[rate.monthId]?.Sondertilgung?.delta.zinsen != 0"
              >
                <ValueCurrency
                  :value="
                    Math.abs(
                      delta?.[rate.monthId]?.Sondertilgung?.delta.zinsen ?? 0,
                    )
                  "
                  class="monospace"
                />
                {{
                  (delta?.[rate.monthId]?.Sondertilgung?.delta.zinsen ?? 0) > 0
                    ? "mehr"
                    : "weniger"
                }}
                Zinsen
              </div>
              <div v-if="delta?.[rate.monthId]?.Sondertilgung?.delta.dauer">
                {{
                  textZeitspanne(
                    Math.abs(
                      delta?.[rate.monthId]?.Sondertilgung?.delta.dauer ?? 0,
                    ),
                  )
                }}
                {{
                  (delta?.[rate.monthId]?.Sondertilgung?.delta.dauer ?? 0) > 0
                    ? "länger"
                    : "kürzer"
                }}
              </div>
            </div>
          </td>
          <td></td>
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
