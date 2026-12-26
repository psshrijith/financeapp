import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { ScreenHeader, ScrollScreen, Section } from '../ui/screen';
import { Segmented } from '../ui/segmented';
import { THEME_OPTIONS } from './constants';
import { DataSettings } from './data-settings';
import { PrivacySettings } from './privacy-settings';
import { SettingGroup, SettingRow } from './setting-row';
import { MorePageProps } from './types';

export function MorePage(props: MorePageProps) {
  return (
    <ScrollScreen>
      <ScreenHeader title="Settings" />

      <Section title="Theme">
        <View className="mt-1 rounded-3xl bg-surface p-3">
          <Segmented options={THEME_OPTIONS} value={props.themeMode} onChange={props.onSelectTheme} />
        </View>
      </Section>

      <SettingGroup title="Money">
        <SettingRow icon="wallet-outline" label="Monthly budget" value={formatMoney(props.monthlyBudget)} onPress={props.onSetMonthlyBudget} />
        <SettingRow icon="pricetags-outline" label="Categories" value={String(props.categoryCount)} onPress={props.onManageCategories} />
        <SettingRow icon="grid-outline" label="Categories on Home" toggle={{ value: props.showCategorySplit, onChange: props.onToggleCategorySplit }} />
        <SettingRow icon="cash-outline" label="Currency" value="INR (₹)" />
      </SettingGroup>

      <PrivacySettings {...props} />
      <DataSettings {...props} />
    </ScrollScreen>
  );
}
