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
  <div v-if="dialog.open" class="dialog-backdrop" role="presentation" @click.self="$emit('close')">
    <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="saveDialogTitle">
      <h3 id="saveDialogTitle">{{ dialog.title }}</h3>
      <p>{{ dialog.message }}</p>
      <button class="primary-button" type="button" autofocus @click="$emit('close')">知道了</button>
    </section>
  </div>
</template>
