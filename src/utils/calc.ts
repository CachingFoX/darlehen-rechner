import { ref, computed, watch, onBeforeMount } from "vue";
import { useTilgungsplan } from "@/composables/tilgungsplan.ts";
import { newTilgungsplanDaten } from "@/utils/tilgung.ts";
import type { TilgungsplanDaten } from "@/utils/tilgung.ts";

interface Delta {
  zinsen: number;
  dauer: number;
}

interface Szenario {
  zinsen: number;
  dauer: number;
  delta: Delta;
}

export interface DataEintrag {
  Sondertilgung?: Szenario;
  Tilgung?: Szenario;
}

export function calc(
  sourceData: TilgungsplanDaten,
): Record<number, DataEintrag> {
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
