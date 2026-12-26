export interface FirstTimeSecurityModalProps {
  visible: boolean;
  onSetupPasscode: () => void;
  onSkip: () => void;
}

export interface PasscodeLockOverlayProps {
  visible: boolean;
  onUnlock: (pin: string) => boolean;
}

export interface PasscodeSetupModalProps {
  visible: boolean;
  isChangingPasscode: boolean;
  currentPasscode: string | null;
  onClose: () => void;
  onSavePasscode: (pin: string) => void;
}

export type SetupStep = 'verify' | 'create' | 'confirm';
