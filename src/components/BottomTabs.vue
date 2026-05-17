<script setup>
const iconMap = {
  overview: "wap-home-o",
  records: "edit",
  timeline: "photo-o",
  stats: "bar-chart-o",
  profile: "manager-o"
};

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
  <van-tabbar
    :model-value="activeMenu"
    class="bottom-tabs"
    safe-area-inset-bottom
    aria-label="底部导航"
    @change="$emit('switch-menu', $event)"
  >
    <van-tabbar-item
      v-for="item in items"
      :key="item.key"
      :name="item.key"
      :icon="iconMap[item.key]"
    >
      {{ item.label }}
    </van-tabbar-item>
  </van-tabbar>
</template>
