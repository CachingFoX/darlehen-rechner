import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useTilgungsplan } from "@/composables/tilgungsplan";
import type { TilgungsplanDaten } from "@/composables/tilgungsplan";

/*
  Dieser Pinia Store enthält alle Grunddaten zu einem Annuitätendarlehen.
*/
export const useDarlehenStore = defineStore(
  "Darlehen",
  () => {
    const Name = ref("<unbenannt>");
    const Darlehenssumme = ref(50000);
    const Zinssatz = ref(0.05);
    const Beginn = ref(2020 * 12);
    const Laufzeit = ref(10 * 12);
    const Tilgungssatz = ref(0.01);

    const Tilgungsplaene = ref<TilgungsplanDaten[]>([]); // TODO initialisieren

    const xplaene = computed<any[]>((): any[] =>
      // Für besser Performance WeakMap nutzen
      Tilgungsplaene.value.map((daten) => ({
        daten,
        ...useTilgungsplan(daten),
      })),
    );

    const aktuellMonatsIndex = (): number => {
      const heute = new Date();
      const jahr: number = heute.getFullYear();
      const monatIndex: number = heute.getMonth();
      const monateSeitJahrNull: number = jahr * 12 + monatIndex;
      return Math.max(monateSeitJahrNull - Beginn.value, 0);
    };

    return {
      Name,
      Darlehenssumme,
      Zinssatz,
      Beginn,
      Laufzeit,
      Tilgungssatz,
      aktuellMonatsIndex,
      Tilgungsplaene,
      xplaene,
    };
  },
  {
    persist: true,
  },
);
