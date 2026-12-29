import { formatMoney } from '@/utils/money';
import { ScreenHeader, ScrollScreen } from '../ui/screen';
import { AppearanceSettings } from './appearance-settings';
import { DataSettings } from './data-settings';
import { PrivacySettings } from './privacy-settings';
import { SettingGroup, SettingRow } from './setting-row';
import { MorePageProps } from './types';

export function MorePage(props: MorePageProps) {
  return (
    <ScrollScreen>
      <ScreenHeader title="Settings" />

      <AppearanceSettings {...props} />

      <SettingGroup title="Money">
        <SettingRow icon="wallet-outline" label="Monthly budget" value={formatMoney(props.monthlyBudget)} onPress={props.onSetMonthlyBudget} />
        <SettingRow icon="pricetags-outline" label="Categories" value={String(props.categoryCount)} onPress={props.onManageCategories} />
        <SettingRow icon="cash-outline" label="Currency" value="INR (₹)" />
      </SettingGroup>

      <PrivacySettings {...props} />
      <DataSettings {...props} />
    </ScrollScreen>
  );
}
