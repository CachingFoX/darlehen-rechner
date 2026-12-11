import { useDarlehenStore } from "../stores/darlehen.ts";

interface VerlaufData {
  id?: string;
  name?: string;
  tilgungsplan?: Record<number, number>;
  sondertilgungsplan?: Record<number, number>;
  zinstageplan?: Record<number, number>;
}

interface DarlehenData {
  Version?: number;
  Darlehen?: object;
  Verlaeufe?: VerlaufData[];
}

function importiere(data: DarlehenData) {
  const storeDarlehen = useDarlehenStore();

  // Hier ggf. validieren, bevor der State überschrieben wird
  if (typeof data !== "object" || data === null) {
    throw new Error("Ungültiges JSON-Format");
  }
  if (!("Version" in data)) {
    throw new Error(
      "Ungültiges JSON-Format: Missing member 'Version' or 'version'",
    );
  }
  if (data.Version != 1) {
    throw new Error(
      "Ungültiges JSON-Format: Unknown/Unsupported version " + data.Version,
    );
  }

  if (data.Darlehen) {
    // TODO reset
    storeDarlehen.$patch(data.Darlehen);
  }
}

export function uploadDarlehenDaten() {
  const a = document.createElement("input");
  a.type = "file";
  a.accept = ".json,application/json";
  a.onchange = async (event: Event) => {
    if (event == null) {
      return;
    }

    const target = event.target as HTMLInputElement | null;
    const file = target?.files?.[0];

    if (!file) return; // Bricht ab, falls keine Datei gewählt wurde

    try {
      const text = await file.text();
      const json = JSON.parse(text) as DarlehenData;
      importiere(json);
    } catch (e) {
      let fehler =
        e instanceof SyntaxError
          ? "Die Datei enthält kein gültiges JSON."
          : e instanceof Error
            ? e.message
            : String(e);
      console.error(fehler);
    } finally {
      (event.target as HTMLInputElement).value = "";
    }
  };
  document.body.appendChild(a);
  a.click();

  // cleanup
  document.body.removeChild(a);
}
