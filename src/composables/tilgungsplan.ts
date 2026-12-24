import { computed } from "vue";
import { toValue, type MaybeRefOrGetter } from "vue";
import { useDarlehenStore } from "@/stores/darlehen";
import type {
  TilgungsplanDaten,
  TilgungsMonat,
  TilgungsMonatPlus,
} from "@/utils/tilgung.ts";
import { calc_tilgungsverlauf, newTilgungsplanDaten } from "@/utils/tilgung.ts";
import { calc } from "@/utils/calc.ts";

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

  const monateWithoutModifications = computed<TilgungsMonat[]>(() => {
    return calc_tilgungsverlauf(
      storeDarlehen.Darlehenssumme,
      storeDarlehen.Zinssatz,
      storeDarlehen.Tilgungssatz,
      storeDarlehen.Beginn,
      storeDarlehen.Laufzeit,
      toValue(newTilgungsplanDaten()),
    );
  });

  const laufzeit_without_modifications = computed<number>(() => {
    return monateWithoutModifications.value.length;
  });
  const zinsen_without_modifications = computed<number | undefined>(() => {
    return monateWithoutModifications.value.at(-1)?.zins_total;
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

  const monatePlus = computed<TilgungsMonat[]>(() => {
    let monate = calc_tilgungsverlauf(
      storeDarlehen.Darlehenssumme,
      storeDarlehen.Zinssatz,
      storeDarlehen.Tilgungssatz,
      storeDarlehen.Beginn,
      storeDarlehen.Laufzeit,
      toValue(daten),
    );

    let changes = calc(toValue(daten)); // Change in the Repayment Schedule

    return monate.map(
      (month): TilgungsMonatPlus => ({
        ...month,
        changes: changes[month.monthId], // in case of not exists => undefined
      }),
    );
  });

  const Name = computed(() => {
    return toValue(daten).Name;
  });
  const Sondertilgungen = computed(() => {
    toValue(daten).Sondertilgungen;
  });
  const Tilgungsraten = computed(() => {
    toValue(daten).Tilgungsraten;
  });
  const Zinstage = computed(() => {
    toValue(daten).Zinstage;
  });

  return {
    monate,
    monatePlus,
    letzer_monat,
    aktuller_monat,
    zinsen_total,
    laufzeit_total,
    letzer_monat_zinsbindung,
    laufzeit_without_modifications,
    zinsen_without_modifications,

    Name,
    Sondertilgungen,
    Tilgungsraten,
    Zinstage,
  };
}
