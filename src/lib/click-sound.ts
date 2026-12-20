const interactiveSelector = [
  'button:not(:disabled):not([aria-disabled="true"])',
  'a[href]:not([aria-disabled="true"])',
  'input[type="button"]:not(:disabled)',
  'input[type="submit"]:not(:disabled)',
  '[role="button"]:not([aria-disabled="true"])',
].join(',');

export function installClickSound() {
  const clickSound = new Audio(
    `${import.meta.env.BASE_URL}sounds/computer-mouse-click-352734.mp3`,
  );
  clickSound.preload = 'auto';
  clickSound.volume = 0.25;

  const handleClick = (event: MouseEvent) => {
    if (!event.isTrusted || !(event.target instanceof Element)) {
      return;
    }

    if (!event.target.closest(interactiveSelector)) {
      return;
    }

    clickSound.currentTime = 0;
    void clickSound.play().catch((error: unknown) => {
      console.error('Unable to play the UI click sound.', error);
    });
  };

  document.addEventListener('click', handleClick, true);
  return () => document.removeEventListener('click', handleClick, true);
}
