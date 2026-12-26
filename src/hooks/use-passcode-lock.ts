import { useEffect, useState } from 'react';
import { Alert, AppState } from 'react-native';
import { loadPasscode, savePasscode } from '@/utils/passcode-storage';
import { loadFromStorageAsync, saveToStorage } from '@/utils/storage-helper';

export function usePasscodeLock() {
  const [appPasscode, setAppPasscode] = useState<string | null>(null);
  const [isAppLockEnabled, setIsAppLockEnabled] = useState(false);
  const [isAppLocked, setIsAppLocked] = useState(false);
  const [isFirstTimeSecurityModalVisible, setIsFirstTimeSecurityModalVisible] = useState(false);
  const [isPasscodeSetupModalVisible, setIsPasscodeSetupModalVisible] = useState(false);
  const [isChangingPasscode, setIsChangingPasscode] = useState(false);
  const canLock = isAppLockEnabled && appPasscode !== null;

  useEffect(() => {
    (async () => {
      const isEnabled = await loadFromStorageAsync('app_lock_enabled', false);
      const hasSeenIntro = await loadFromStorageAsync('has_seen_security_onboarding', false);
      const passcode = await loadPasscode(!hasSeenIntro && !isEnabled);
      setAppPasscode(passcode);
      setIsAppLockEnabled(isEnabled);
      if (passcode && isEnabled) setIsAppLocked(true);
      else if (!passcode && !hasSeenIntro) setIsFirstTimeSecurityModalVisible(true);
    })().catch((error) => console.warn('Could not load the passcode:', error));
  }, []);

  // Lock again whenever the user comes back to the app.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (next) => {
      if (next === 'active' && canLock) setIsAppLocked(true);
    });
    return () => subscription.remove();
  }, [canLock]);

  const openSetup = (isChanging: boolean) => {
    setIsFirstTimeSecurityModalVisible(false);
    setIsChangingPasscode(isChanging);
    setIsPasscodeSetupModalVisible(true);
  };

  const setLockEnabled = (isEnabled: boolean) => {
    setIsAppLockEnabled(isEnabled);
    saveToStorage('app_lock_enabled', isEnabled);
  };

  const handleSavePasscode = async (pin: string) => {
    try {
      await savePasscode(pin);
    } catch (error) {
      console.warn('Could not save the passcode:', error);
      Alert.alert('Passcode not saved', 'Your phone couldn’t store it. Please try again.');
      return;
    }
    setAppPasscode(pin);
    setLockEnabled(true);
    saveToStorage('has_seen_security_onboarding', true);
    setIsPasscodeSetupModalVisible(false);
  };

  const handleUnlockApp = (pin: string): boolean => {
    const isCorrect = pin === appPasscode;
    if (isCorrect) setIsAppLocked(false);
    return isCorrect;
  };

  const handleDismissFirstTimeSecurity = () => {
    saveToStorage('has_seen_security_onboarding', true);
    setIsFirstTimeSecurityModalVisible(false);
  };

  return {
    appPasscode, isAppLockEnabled, isAppLocked, isChangingPasscode,
    isFirstTimeSecurityModalVisible, isPasscodeSetupModalVisible, setIsPasscodeSetupModalVisible,
    handleSavePasscode, handleUnlockApp, handleDismissFirstTimeSecurity,
    handleLockApp: () => setIsAppLocked(true),
    handleToggleAppLock: () => (appPasscode ? setLockEnabled(!isAppLockEnabled) : openSetup(false)),
    handleStartChangePasscode: () => openSetup(true),
    handleOpenSetupFromFirstTime: () => openSetup(false),
  };
}
