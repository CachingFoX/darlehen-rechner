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

export interface TilgungsplanDaten {
  Id: string;
  Name: string;
  Sondertilgungen: Record<string, number>;
  Tilgungsraten: Record<string, number>;
  Zinstage: Record<string, number>;
}
export interface TilgungsMonat {
  monat_absolute: number;
  monat_relative: number;
  monthId: string;
  restschulden: number;
  rate: number;
  tilgung: number;
  zins: number;
  zins_total: number;
  sondertilgung: number;
}

export interface TilgungsMonatPlus {
  monat_absolute: number;
  monat_relative: number;
  monthId: string;
  restschulden: number;
  rate: number;
  tilgung: number;
  zins: number;
  zins_total: number;
  sondertilgung: number;
  changes: undefined | DataEintrag;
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

/**
 * Converts a month index into a human-readable `yyyy-mm` string.
 *
 * The index is the number of months elapsed since January of year 0.
 *
 * @param month - Non-negative integer month index.
 * @returns The formatted month. Years above 9999 use more than four digits.
 * @throws {RangeError} If `month` is not a non-negative safe integer.
 *
 * @example
 * monthId(0);     // "0000-01"
 * monthId(24323); // "2026-12"
 */
export function monthId(month: number): string {
  const MONTHS_PER_YEAR = 12;

  if (!Number.isSafeInteger(month) || month < 0) {
    throw new RangeError(`Invalid month index: ${month}`);
  }

  const year = Math.floor(month / MONTHS_PER_YEAR);
  const monthOfYear = (month % MONTHS_PER_YEAR) + 1;

  return `${String(year).padStart(4, "0")}-${String(monthOfYear).padStart(2, "0")}`;
}

/**
 * Converts a `yyyy-mm` string back into a month index.
 * This is the inverse of {@link monthId}.
 *
 * @param id - Month in `yyyy-mm` format, e.g. `"2026-12"`.
 * @returns The number of months elapsed since January of year 0.
 * @throws {RangeError} If `id` is malformed or the result is not a safe integer.
 *
 * @example
 * parseMonthId("0000-01"); // 0
 * parseMonthId("2026-12"); // 24323
 */
export function parseMonthId(id: string): number {
  /* Four-digit year (or longer without leading zeros), a hyphen, month 01-12. */
  const MONTH_ID_PATTERN = /^(\d{4}|[1-9]\d{4,})-(0[1-9]|1[0-2])$/;
  const MONTHS_PER_YEAR = 12;

  const match = MONTH_ID_PATTERN.exec(id);
  if (!match) {
    throw new RangeError(`Invalid month id: "${id}"`);
  }

  const month = Number(match[1]) * MONTHS_PER_YEAR + Number(match[2]) - 1;
  if (!Number.isSafeInteger(month)) {
    throw new RangeError(`Month id out of range: "${id}"`);
  }

  return month;
}

function get_Zinstage(daten: TilgungsplanDaten, _monthId: string): number {
  return daten.Zinstage[_monthId] ?? 30;
}
function get_Tilgungsraten(
  daten: TilgungsplanDaten,
  _monthId: string,
  tilgungssatz: number,
): number {
  return daten.Tilgungsraten[_monthId] ?? tilgungssatz;
}

function get_Sondertilgungen(
  daten: TilgungsplanDaten,
  _monthId: string,
): number {
  return daten.Sondertilgungen[_monthId] ?? 0;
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
    let month_id = monthId(beginn + index);
    let _tage = get_Zinstage(daten, month_id);
    let _tilgungssatz = get_Tilgungsraten(daten, month_id, tilgungssatz);
    let _sondertilgung = get_Sondertilgungen(daten, month_id);

    let _tilungsrate = darlehenssumme * _tilgungssatz;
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
      monthId: monthId(beginn + index),
      restschulden: restschulden / 100,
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
      // result[index-1].restschulden <= result[index-1].restschulden &&
      index >= laufzeit
    ) {
      break;
    }
  }
  return result;
}
