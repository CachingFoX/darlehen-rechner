<script setup lang="ts">
import { computed, ref } from "vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import { useDarlehenStore } from "../stores/darlehen.ts";
import {
  textMonatLangJahr,
  textZeitspanne,
  textZeitspanneShort,
} from "../utils/time.ts";

const props = defineProps({
  tilgungsplan: { type: Object, default: null },
});

const storeDarlehen = useDarlehenStore();

const laufzeit_prozent = computed(() => {
  /* +1 weil sonst nach dem letzten monat nie auf 100% zu kommen sind */
  const l =
    (props.tilgungsplan.aktuller_monat.value.monat_relative + 1) /
    props.tilgungsplan.monate.value.length;

  return Math.min(Math.floor(l * 100), 100);
});

const darlehn_prozent = computed(() => {
  const l =
    (storeDarlehen.Darlehenssumme -
      props.tilgungsplan.aktuller_monat.value.restschulden) /
    storeDarlehen.Darlehenssumme;
  return Math.min(Math.max(Math.floor(l * 100), 0), 100);
});

const verlauf_laufzeit = computed(() => {
  return (
    props.tilgungsplan.monate.value.length -
    props.tilgungsplan.laufzeit_without_modifications.value
  );
});

const verlauf_zinsen = computed(() => {
  return (
    props.tilgungsplan.zinsen_total.value -
    props.tilgungsplan.zinsen_without_modifications.value
  );
});
</script>

<template>
  <div v-if="props.tilgungsplan">
    <div>
      <div class="heading">Letzte Rate</div>
      <div>
        {{
          textMonatLangJahr(
            props.tilgungsplan.letzer_monat.value.monat_absolute,
          )
        }}
      </div>
      <div class="heading">Gesamtlaufzeit</div>
      <div>
        {{ textZeitspanne(props.tilgungsplan.monate.value.length) }}
      </div>
      <div class="heading">Zinsen</div>
      <div>
        <ValueCurrency :value="props.tilgungsplan.zinsen_total.value" />
      </div>

      <div class="heading">Ende Zinsbindung</div>
      <div v-if="props.tilgungsplan.letzer_monat_zinsbindung.value">
        {{
          textMonatLangJahr(
            props.tilgungsplan.letzer_monat_zinsbindung.value?.monat_absolute ??
              0,
          )
        }}
      </div>
      <div v-else>nach Rückzahlung</div>

      <div class="heading">Restschulden</div>
      <ValueCurrency
        :value="
          props.tilgungsplan.letzer_monat_zinsbindung.value?.restschulden ?? 0
        "
      />

      <div class="heading">Veränderung Zinsen</div>
      <ValueCurrency :value="Math.abs(verlauf_zinsen)" />&nbsp;
      <span v-if="verlauf_zinsen > 0">mehr</span>
      <span v-if="verlauf_zinsen < 0">weniger</span>

      <div class="heading">Veränderung Laufzeit</div>
      {{ textZeitspanne(Math.abs(verlauf_laufzeit)) }}
      <span v-if="verlauf_laufzeit > 0">länger</span>
      <span v-if="verlauf_laufzeit < 0">kürzer</span>
    </div>

    <v-progress
      style="margin-top: 1em; border: 1px solid #ccc; padding: 0.75em 1em"
      color="primary"
      label="Gesamtlaufzeit"
      :model-value="laufzeit_prozent"
    />
    <div style="display: flex; width: 100%; justify-content: space-between">
      <div class="xheading">Restlaufzeit</div>
      <div style="margin-left: auto">
        {{
          textZeitspanneShort(
            props.tilgungsplan.monate.value.length -
              props.tilgungsplan.aktuller_monat.value.monat_relative,
          )
        }}
      </div>
    </div>

    <v-progress
      style="margin-top: 1em; border: 1px solid #ccc; padding: 0.75em 1em"
      color="primary"
      label="Rückzahlung"
      :model-value="darlehn_prozent"
    />
    <div style="display: flex; width: 100%; justify-content: space-between">
      <div class="xheading">Restschulden</div>
      <div style="margin-left: auto">
        <ValueCurrency
          :value="props.tilgungsplan.aktuller_monat.value.restschulden ?? 0"
        />
      </div>
    </div>
  </div>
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
</style>
