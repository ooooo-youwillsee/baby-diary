import { onMounted, ref } from "vue";

export function usePwaInstall() {
  const canInstall = ref(false);
  const deferredInstallPrompt = ref(null);

  async function installApp() {
    if (!deferredInstallPrompt.value) return;
    deferredInstallPrompt.value.prompt();
    await deferredInstallPrompt.value.userChoice;
    deferredInstallPrompt.value = null;
    canInstall.value = false;
  }

  onMounted(() => {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt.value = event;
      canInstall.value = true;
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
        scope: import.meta.env.BASE_URL
      });
    }
  });

  return {
    canInstall,
    installApp
  };
}
