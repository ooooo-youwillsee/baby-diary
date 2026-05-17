<script setup>
defineProps({
  dialog: {
    type: Object,
    required: true
  }
});

defineEmits(["close"]);
</script>

<template>
  <van-dialog
    :show="dialog.open"
    :title="dialog.title"
    confirm-button-text="知道了"
    teleport="body"
    @confirm="$emit('close')"
    @close="$emit('close')"
  >
    <p class="dialog-message">{{ dialog.message }}</p>
  </van-dialog>
</template>
