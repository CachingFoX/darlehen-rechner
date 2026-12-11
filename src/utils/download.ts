import { useDarlehenStore } from "../stores/darlehen.ts";

export function downloadData(blob: Blob, filename = "unknown") {
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();

  // cleanup
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadJSON(data: object, filename = "darlehen.json") {
  const json = JSON.stringify(data, null, 2); // null, 2 = hübsch formatiert
  const blob = new Blob([json], { type: "application/json" });
  downloadData(blob, filename);
}

export function downloadDarlehenDaten() {
  const storeDarlehen = useDarlehenStore();

  let data = {
    Version: 1,
    Darlehen: storeDarlehen.$state,
  };

  downloadJSON(data);
}
