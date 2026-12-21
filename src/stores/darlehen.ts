import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useTilgungsplan } from "@/composables/tilgungsplan";
import type { TilgungsplanDaten } from "@/utils/tilgung.ts";

/*
  Dieser Pinia Store enthält alle Grunddaten zu einem Annuitätendarlehen.
*/
export const useDarlehenStore = defineStore(
  "Darlehen",
  () => {
    const Name = ref("<unbenannt>");
    const Darlehenssumme = ref(0);
    const Zinssatz = ref(0);
    const Beginn = ref(0);
    const Laufzeit = ref(0);
    const Tilgungssatz = ref(0);

    const Tilgungsplaene = ref<TilgungsplanDaten[]>([]); // TODO initialisieren

    const ready = computed(() => {
      if (
        Darlehenssumme.value <= 0 ||
        Zinssatz.value <= 0.0 ||
        Beginn.value <= 0 ||
        Laufzeit.value <= 0 ||
        Tilgungssatz.value <= 0
      ) {
        return false;
      }
      return true;
    });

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
      ready,
    };
  },
  {
    persist: true,
  },
);
