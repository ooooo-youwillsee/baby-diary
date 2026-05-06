<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  },
  activeMenu: {
    type: String,
    required: true
  }
});

defineEmits(["switch-menu"]);
</script>

<template>
  <nav class="bottom-tabs" aria-label="底部菜单">
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      :class="{ active: activeMenu === item.key }"
      @click="$emit('switch-menu', item.key)"
    >
      <span>{{ item.label.slice(0, 1) }}</span>
      <strong>{{ item.label }}</strong>
    </button>
  </nav>
</template>
