<script setup lang="ts">
import { onMounted } from "vue";
import AppBar from "@/components/AppBar.vue";
import MainArea from "@/components/MainArea.vue";
import NaviDrawerLeft from "@/components/NaviDrawerLeft.vue";
import VersionInfo from "@/components/VersionInfo.vue";

import { useGoTo } from "vuetify";

import { useAppStore } from "@/stores/app.ts";
import { useDarlehenStore } from "@/stores/darlehen.ts";

const storeApp = useAppStore();
const storeDarlehen = useDarlehenStore();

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

onMounted(() => {
  if (storeApp.latest_commit_hash != storeApp.commit) {
    storeApp.show_dialog = true;
    storeApp.latest_commit_hash = storeApp.commit;
  }

  if (!storeDarlehen.ready) {
    storeApp.edit_mode = true;
  }
});
</script>

<template>
  <v-app class="rounded rounded-md">
    <v-app-bar title="Annuitätendarlehen Rechner">
      <AppBar />
    </v-app-bar>

    <v-navigation-drawer location="left" permanent>
      <NaviDrawerLeft />
      <template v-slot:append><VersionInfo /></template>
    </v-navigation-drawer>

    <v-main class="d-flex justify-center">
      <v-container>
        <MainArea v-if="storeDarlehen.ready" />
        <v-alert v-else type="warning" title="Warnung" text="" closable>
          Es liegt keine gültige Darlehenskonfiguration vor.
          <p>
            Konfigurieren Sie ein Darlehen oder Laden sie eine
            Darlehenskonfiguration hoch.
          </p>
        </v-alert>
      </v-container>
    </v-main>

    <div class="fab-stack">
      <v-fab icon="mdi-arrow-up" _color="primary" @click="scrollToTop" />
      <v-fab icon="mdi-calendar-today" @click="scrollToCurrentMonth" />
      <v-fab icon="mdi-arrow-down" @click="scrollToBottom" />
    </div>
  </v-app>

  <v-dialog max-width="500" v-model="storeApp.show_dialog">
    <template v-slot:activator="{ props: activatorProps }">
      <v-btn
        v-bind="activatorProps"
        color="surface-variant"
        text="Open Dialog"
        variant="flat"
      ></v-btn>
    </template>

    <template v-slot:default="{ isActive }">
      <v-card title="A new version is available">
        <v-card-text>
          <p><b>2026-12-13</b></p>
          <b>[IMPROVE]</b> Bei Tilgungssatz und Zinssatz können nun die
          Prozenzwerte direkt bearbeitet werden. <br />
          <b>[BUGFIX]</b>
          Tilgungssatz von 0% wird nun korrekt behandelt. Bei einem
          Tilgungssatzes von unter 0,5% werden nur die Monate bis zum Ende der
          Zinsbindung berechnet.
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            text="Close Dialog"
            @click="storeApp.show_dialog = false"
          ></v-btn>
        </v-card-actions>
      </v-card>
    </template>
  </v-dialog>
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
