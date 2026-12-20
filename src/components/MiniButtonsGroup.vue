<script setup lang="ts">
import type { PropType } from "vue";
import type { ButtonDef } from "@/components/ButtonDef.ts";

const props = defineProps({
  buttons: { type: Array as PropType<ButtonDef[]>, default: [] },
  index: { type: Number, default: 0 },
});
</script>

<template>
  <v-btn-group variant="outlined" divided size="small">
    <v-btn
      v-for="(button, index) in props.buttons"
      :key="index"
      :icon="button.icon"
      @click="button.click(Number(props.index))"
      :disabled="button.disabled(Number(props.index))"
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
