import { onMounted, ref } from "vue";

export function usePwaInstall(showDialog) {
  const canInstall = ref(false);
  const deferredInstallPrompt = ref(null);
  const isIosInstallPrompt = ref(false);

  async function installApp() {
    if (isIosInstallPrompt.value) {
      showDialog?.("添加到主屏幕", "请点击浏览器底部的分享按钮，然后选择“添加到主屏幕”。");
      return;
    }

    if (!deferredInstallPrompt.value) return;
    deferredInstallPrompt.value.prompt();
    await deferredInstallPrompt.value.userChoice;
    deferredInstallPrompt.value = null;
    canInstall.value = false;
  }

  onMounted(() => {
    const isIos =
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

    if (isIos && !isStandalone) {
      isIosInstallPrompt.value = true;
      canInstall.value = true;
    }

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      isIosInstallPrompt.value = false;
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
