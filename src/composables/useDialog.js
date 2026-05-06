import { ref } from "vue";

export function useDialog() {
  const dialog = ref({ open: false, title: "", message: "" });

  function showDialog(title, message) {
    dialog.value = { open: true, title, message };
  }

  function closeDialog() {
    dialog.value.open = false;
  }

  return {
    dialog,
    showDialog,
    closeDialog
  };
}
