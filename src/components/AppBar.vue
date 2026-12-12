<script setup lang="ts">
import { useAppStore } from "../stores/app.ts";
import { downloadDarlehenDaten } from "../utils/download.ts";
import { uploadDarlehenDaten } from "../utils/upload.ts";

const storeApp = useAppStore();

const menuItems = [
  { title: "CSV Export", action: () => console.log("Einstellungen") },
  { title: "Löschen", action: () => console.log("Einstellungen") },
  { title: "Einstellungen", action: () => console.log("Einstellungen") },
  { title: "Hilfe", action: () => console.log("Hilfe") },
];

const iconItems = [
  {
    label: "Download",
    icon: "mdi-file-download",
    action: downloadDarlehenDaten,
  },
  {
    label: "Upload",
    icon: "mdi-file-upload",
    action: uploadDarlehenDaten,
  },
  {
    label: "Bearbeiten",
    icon: "mdi-pencil",
    action: () => {
      storeApp.edit_mode = !storeApp.edit_mode;
    },
  },
];
</script>

<template>
  <v-app-bar title="Annuitätendarlehen Rechner">
    <v-btn
      v-for="(item, index) in iconItems"
      :key="index"
      @click="item.action"
      :icon="item.icon"
      variant="text"
      :aria-label="item.label"
    />

    <v-menu location="bottom end">
      <template #activator="{ props }">
        <v-btn
          icon="mdi-dots-vertical"
          variant="text"
          aria-label="Weitere Optionen"
          v-bind="props"
        />
      </template>

      <v-list>
        <v-list-item
          v-for="(item, index) in menuItems"
          :key="index"
          @click="item.action"
        >
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<style scoped></style>
