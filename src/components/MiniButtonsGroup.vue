<script setup lang="ts">
import type { PropType } from "vue";
import type { ButtonDef } from "@/components/ButtonDef.ts";

const props = defineProps({
  buttons: { type: Array as PropType<ButtonDef[]>, default: [] },
  monthId: { type: String, default: "" },
});
</script>

<template>
  <v-btn-group variant="outlined" divided size="small">
    <v-btn
      v-for="(button, index) in props.buttons"
      :key="index"
      :icon="button.icon"
      @click="button.click(props.monthId)"
      :disabled="button.disabled(props.monthId)"
    />
  </v-btn-group>
</template>

<style scoped>
.btngroup {
  border-radius: 0;
  border: 1px solid #000;
  padding: 2px 7px;
}

.btngroup:first-of-type {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  margin-left: 0.5em;
}

.btngroup:last-of-type {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}
</style>
