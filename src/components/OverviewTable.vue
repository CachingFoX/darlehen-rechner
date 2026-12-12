<script setup lang="ts">
import { ref, computed, watch } from "vue";
import ConfirmInput from "./ConfirmInput.vue";
import ValueCurrency from "./ValueCurrency.vue";
import ValuePercent from "./ValuePercent.vue";
import { textMonatLangJahr, textZeitspanne } from "../utils/time.ts";

import { useDarlehenStore } from "../stores/darlehen.ts";

const storeDarlehen = useDarlehenStore();
</script>

<template>
  <div class="table-container">
    <div class="table-main">
      <div>xxx</div>
    </div>
  </div>
</template>

<style scoped>
.table-container {
  margin-bottom: 1.5em;
}

.col-span-2 {
  grid-column: span 2;
}

.table-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.table {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}

.centeritem {
  display: grid;
  place-items: center; /* horizontal + vertikal */
  line-height: 1.3;
}
</style>
