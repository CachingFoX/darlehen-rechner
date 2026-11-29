import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAppStore = defineStore(
  "Darlehen_app",
  () => {
    const plan_index = ref(0);

    return { plan_index };
  },
  {
    persist: true,
  },
);
