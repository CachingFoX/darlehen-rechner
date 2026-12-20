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

export function calc_tilgungsverlauf(
  darlehenssumme: number,
  zinssatz: number,
  tilgungssatz: number,
  beginn: number,
  laufzeit: number,
  daten: TilgungsplanDaten,
) {
  let restschulden: number = darlehenssumme * 100;
  let result = [];

  let index: number = 0;
  let zt: number = 0;

  const FirstZinsrate = darlehenssumme * zinssatz;

  while (restschulden > 0 && index < 1200) {
    let _tage = daten.Zinstage[index] ?? 30;
    let _tilgungssatz = daten.Tilgungsraten[index] ?? tilgungssatz;
    let _tilungsrate = darlehenssumme * _tilgungssatz;
    let _sondertilgung = daten.Sondertilgungen[index] ?? 0;
    let _zinsrate = Math.round((((restschulden * zinssatz) / 12) * _tage) / 30);
    let rate = Math.round(
      // NOTE: Nicht ganz korrekt die Rate ist eigentlich nicht von den Zinstagen im Monat abhängig
      // Aber am Anfang funktinoiert dies
      // Für die korrekt darstellung bräuchte man eine Beitragsstellungsflag
      ((_tilungsrate + (FirstZinsrate * _tage) / 30) / 12) * 100,
    );
    let real_rate = Math.min(restschulden + _zinsrate, rate);
    restschulden = restschulden - real_rate + _zinsrate - _sondertilgung * 100;
    zt = zt + _zinsrate;
    result.push({
      monat_absolute: beginn + index,
      monat_relative: index,
      // TODO: rename member darlehen zu restschulden
      darlehen: restschulden / 100,
      rate: real_rate / 100,
      tilgung: _tilgungssatz,
      zins: _zinsrate / 100,
      zins_total: zt / 100,
      sondertilgung: _sondertilgung,
    });

    index++;

    // bei einer niedrigen Tilung (=0) wird die Berechnung nach Ende der Zinsbindung abgebrochen
    // TODO: statt auf tilgungssatz prüfen, prüfen ob die Darlehenssumme weniger wird
    if (
      tilgungssatz < 0.005 &&
      // index > 0 &&
      // result[index-1].darlehen <= result[index-1].darlehen &&
      index >= laufzeit
    ) {
      break;
    }
  }
  return result;
}
