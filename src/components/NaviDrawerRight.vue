<script setup lang="ts">
import TilgungsDetails from "./TilgungsDetails.vue";

const props = defineProps({
  tilgungsplaene: { type: Object, default: null },
});
</script>

<template>
  <v-navigation-drawer location="right">
    <v-container>
      <TilgungsDetails
        :tilgungsplan="plan"
        :plan="plan"
        v-for="(plan, index) in props.tilgungsplaene"
        style="margin-top: 1em"
        :key="index"
      />
    </v-container>
  </v-navigation-drawer>
</template>

<style scoped>
.headline {
  font-size: 16pt;
  font-weight: bold;
  text-align: center;
}
.heading {
  font-weight: bold;
}
.value {
  font-size: 24pt;
  font-weight: 1000;
  font-style: italic;
  color: #00f000;
}
.centeritem {
  display: grid;
  place-items: center; /* horizontal + vertikal */
  line-height: 1.3;
  display: inline-flex;
  flex-direction: column;
  border: 3px solid #ccc;
  width: 100%;
  padding: 20px 0;
}
</style>
