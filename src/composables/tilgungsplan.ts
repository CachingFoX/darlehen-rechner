import { computed } from "vue";
import {
  ref,
  watchEffect,
  toValue,
  type Ref,
  type MaybeRefOrGetter,
} from "vue";
import { useDarlehenStore } from "@/stores/darlehen";
import type { TilgungsplanDaten, TilgungsMonat } from "@/utils/tilgung.ts";
import { calc_tilgungsverlauf } from "@/utils/tilgung.ts";

export function useTilgungsplan(daten: MaybeRefOrGetter<TilgungsplanDaten>) {
  const storeDarlehen = useDarlehenStore();

  const letzer_monat = computed<TilgungsMonat | undefined>(() => {
    return monate.value.at(-1);
  });

  const letzer_monat_zinsbindung = computed<TilgungsMonat | undefined>(() => {
    return monate.value.at(storeDarlehen.Laufzeit - 1);
  });

  const laufzeit_total = computed<number>(() => {
    return monate.value.length;
  });

  const zinsen_total = computed<number>(() => {
    if (letzer_monat.value) {
      return letzer_monat.value.zins_total;
    }
    return 0;
  });

  const aktuller_monat = computed<TilgungsMonat | undefined>(() => {
    let index: number = storeDarlehen.aktuellMonatsIndex();
    let r = monate.value.at(index);
    if (r == undefined) {
      return monate.value.at(-1);
    }
    return r;
  });

  const monate = computed<TilgungsMonat[]>(() => {
    return calc_tilgungsverlauf(
      storeDarlehen.Darlehenssumme,
      storeDarlehen.Zinssatz,
      storeDarlehen.Tilgungssatz,
      storeDarlehen.Beginn,
      storeDarlehen.Laufzeit,
      toValue(daten),
    );
  });

  return {
    monate,
    letzer_monat,
    aktuller_monat,
    zinsen_total,
    laufzeit_total,
    letzer_monat_zinsbindung,
  };
}
