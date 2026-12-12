<script setup lang="ts">
import AppBar from "@/components/AppBar.vue";
import MainArea from "@/components/MainArea.vue";
import NaviDrawerLeft from "@/components/NaviDrawerLeft.vue";
import VersionInfo from "@/components/VersionInfo.vue";

import { useGoTo } from "vuetify";

const goTo = useGoTo();

const scrollToTop = () => {
  goTo(0, { duration: 400 });
};

const scrollToBottom = () => {
  // Scrollt bis zur maximalen Dokumentenhöhe
  goTo(document.documentElement.scrollHeight, { duration: 400 });
};

const scrollToCurrentMonth = () => {
  const el = document.getElementById("RowCurrentMonth");

  // 2. Falls gefunden, sanft in die Fenstermitte scrollen
  el?.scrollIntoView({
    behavior: "smooth",
    block: "center",
    inline: "nearest",
  });
};
</script>

<template>
  <v-app xclass="rounded rounded-md">
    <v-app-bar title="Annuitätendarlehen Rechner">
      <AppBar />
    </v-app-bar>

    <v-navigation-drawer location="left" permanent>
      <NaviDrawerLeft />
      <template v-slot:append><VersionInfo /></template>
    </v-navigation-drawer>

    <v-main class="d-flex align-center justify-center">
      <v-container>
        <MainArea />
      </v-container>
    </v-main>

    <div class="fab-stack">
      <v-fab icon="mdi-arrow-up" _color="primary" @click="scrollToTop" />
      <v-fab icon="mdi-calendar-today" @click="scrollToCurrentMonth" />
      <v-fab icon="mdi-arrow-down" @click="scrollToBottom" />
    </div>
  </v-app>
</template>

<style scoped>
.fab-stack {
  position: fixed;
  /* 64px NavBar + 32px Abstand nach unten = 96px */
  top: 96px;
  right: 24px;
  z-index: 1000;

  /* Untereinander anordnen */
  display: flex;
  flex-direction: column;
  /* Zentriert unterschiedlich große Buttons (z.B. default & small) sauber an einer Achse */
  align-items: center;
  /* Abstand zwischen den einzelnen Buttons */
  gap: 16px;
}
</style>
