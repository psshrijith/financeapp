import { SettingGroup, SettingRow } from './setting-row';
import { PrivacySettingsProps } from './types';

export function PrivacySettings(props: PrivacySettingsProps) {
  return (
    <SettingGroup title="Privacy">
      {props.hasPasscode ? (
        <>
          <SettingRow
            icon="lock-closed-outline"
            label="Passcode lock"
            detail="Locks when you open or return to the app"
            toggle={{ value: props.isAppLockEnabled, onChange: props.onToggleAppLock }}
          />
          <SettingRow icon="key-outline" label="Change passcode" onPress={props.onChangePasscode} />
          {props.isAppLockEnabled ? <SettingRow icon="exit-outline" label="Lock now" onPress={props.onLockApp} /> : null}
        </>
      ) : (
        <SettingRow icon="lock-closed-outline" label="Set a passcode" detail="Ask for 4 digits to open the app" onPress={props.onToggleAppLock} />
      )}
    </SettingGroup>
  );
}
