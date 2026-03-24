
import useSound from 'use-sound';

const SOUND_URLS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
  alert: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  notification: 'https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3',
  scan: 'https://assets.mixkit.co/active_storage/sfx/2567/2567-preview.mp3',
};

export const useAppSounds = () => {
  const [playClick] = useSound(SOUND_URLS.click, { volume: 0.5 });
  const [playSuccess] = useSound(SOUND_URLS.success, { volume: 0.6 });
  const [playAlert] = useSound(SOUND_URLS.alert, { volume: 0.5 });
  const [playNotification] = useSound(SOUND_URLS.notification, { volume: 0.4 });
  const [playScan] = useSound(SOUND_URLS.scan, { volume: 0.5 });

  return {
    playClick,
    playSuccess,
    playAlert,
    playNotification,
    playScan,
  };
};
