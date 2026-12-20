import { computed } from "vue";
import {
  ref,
  watchEffect,
  toValue,
  type Ref,
  type MaybeRefOrGetter,
} from "vue";
import { useDarlehenStore } from "@/stores/darlehen";

export interface TilgungsplanDaten {
  Id: string;
  Name: string;
  Sondertilgungen: Record<number, number>;
  Tilgungsraten: Record<number, number>;
  Zinstage: Record<number, number>;
}
export interface TilgungsMonat {
  monat_absolute: number;
  monat_relative: number;
  darlehen: number;
  rate: number;
  tilgung: number;
  zins: number;
  zins_total: number;
  sondertilgung: number;
}

export function newTilgungsplanDaten(): TilgungsplanDaten {
  return {
    Id: "0",
    Name: "-",
    Sondertilgungen: {},
    Tilgungsraten: {},
    Zinstage: {},
  };
}

export function useTilgungsplan(daten: MaybeRefOrGetter<TilgungsplanDaten>) {
  const storeDarlehen = useDarlehenStore();

  function __monats_tilgungssatz(monat_index: number): number {
    if (monat_index in toValue(daten).Tilgungsraten) {
      return (
        toValue(daten).Tilgungsraten[monat_index] ?? storeDarlehen.Tilgungssatz
      );
    }
    return storeDarlehen.Tilgungssatz;
  }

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
    let d: number = storeDarlehen.Darlehenssumme * 100;
    let result = [];

    let index: number = 0;
    let zt: number = 0;

    let FirstZinsrate = storeDarlehen.Darlehenssumme * storeDarlehen.Zinssatz;

    while (d > 0 && index < 1200) {
      let _tage = toValue(daten).Zinstage[index] ?? 30;
      let _tilgungssatz = __monats_tilgungssatz(index);
      let _tilungsrate = storeDarlehen.Darlehenssumme * _tilgungssatz;
      let _sondertilgung = toValue(daten).Sondertilgungen[index] ?? 0;
      let _zinsrate = Math.round(
        (((d * storeDarlehen.Zinssatz) / 12) * _tage) / 30,
      );
      let rate = Math.round(
        ((_tilungsrate + (FirstZinsrate * _tage) / 30) / 12) * 100,
      );
      let real_rate = Math.min(d + _zinsrate, rate);
      d = d - real_rate + _zinsrate - _sondertilgung * 100;
      zt = zt + _zinsrate;
      result.push({
        monat_absolute: storeDarlehen.Beginn + index,
        monat_relative: index,
        darlehen: d / 100,
        rate: real_rate / 100,
        tilgung: _tilgungssatz,
        zins: _zinsrate / 100,
        zins_total: zt / 100,
        sondertilgung: _sondertilgung,
      });

      index++;

      if (
        storeDarlehen.Tilgungssatz < 0.005 &&
        index >= storeDarlehen.Laufzeit
      ) {
        break;
      }
    }
    return result;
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
