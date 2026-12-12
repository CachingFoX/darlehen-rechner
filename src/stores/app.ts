import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAppStore = defineStore(
  "Darlehen_app",
  () => {
    const edit_mode = ref(false);
    const plan_index = ref(0);

    const version = computed(() => __APP_VERSION__);
    const commit = computed(() => __COMMIT_HASH__);

    return { edit_mode, plan_index, version, commit };
  },
  {
    persist: {
      omit: ["edit_mode"],
    },
  },
);
