import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAppStore = defineStore(
  "Darlehen_app",
  () => {
    const edit_mode = ref(false);
    const plan_index = ref(0);

    return { edit_mode, plan_index };
  },
  {
    persist: {
      omit: ["edit_mode"],
    },
  },
);
