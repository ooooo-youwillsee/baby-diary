<script setup>
defineProps({
  activeMenuItem: {
    type: Object,
    required: true
  },
  canInstall: {
    type: Boolean,
    required: true
  }
});

defineEmits(["install"]);
</script>

<template>
  <header class="app-topbar">
    <div>
      <p class="eyebrow">Baby Diary PWA</p>
      <h1>{{ activeMenuItem.label }}</h1>
    </div>
    <button v-if="canInstall" class="install-button" type="button" @click="$emit('install')">安装</button>
  </header>
</template>
