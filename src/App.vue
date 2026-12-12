<script setup lang="ts">
import AppBar from "@/components/AppBar.vue";
import MainArea from "@/components/MainArea.vue";
import NaviDrawerLeft from "@/components/NaviDrawerLeft.vue";
import VersionInfo from "@/components/VersionInfo.vue";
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
  </v-app>
</template>

<style scoped></style>
