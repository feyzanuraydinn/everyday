import {useState} from 'react';
import {View, Pressable} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {Text} from '@/components/ui/Text';
import {Input} from '@/components/ui/Input';
import {BottomSheet} from '@/components/ui/BottomSheet';
import {PillRadioGroup} from '@/components/ui/PillRadioGroup';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {useSettingsNavigation} from '@/navigation/types';
import {MUTED_FOREGROUND} from '@/config/theme';
import {ORDERED_WEEK_DAYS} from '@/lib/dateUtils';

export function GeneralScreen() {
  const {t} = useTranslation();
  const navigation = useSettingsNavigation();
  const settings = useSettingsStore(s => s.settings);
  const updateSettings = useSettingsStore(s => s.updateSettings);
  const [weekDaySheetVisible, setWeekDaySheetVisible] = useState(false);

  const currentDayLabel =
    ORDERED_WEEK_DAYS.find(d => d.value === settings.weekStartDay)?.fullKey ??
    'settings.monday';

  const weekDayOptions = ORDERED_WEEK_DAYS.map(day => ({
    value: day.value,
    label: t(day.shortKey),
    ariaLabel: t(day.fullKey),
  }));

  const handleWeekStartDayChange = (value: number) => {
    updateSettings({weekStartDay: value});
    setWeekDaySheetVisible(false);
  };

  return (
    <>
      <ScreenWrapper>
        <ScreenHeader title={t('settings.general')} onBack={() => navigation.goBack()} />

        <View className="gap-6 px-5 pt-4">
          <Input
            label={t('settings.userName')}
            value={settings.userName}
            onChangeText={text => updateSettings({userName: text})}
            placeholder={t('settings.userNamePlaceholder')}
          />

          <View className="gap-2">
            <Text variant="label">{t('settings.weekStartDay')}</Text>
            <Pressable
              onPress={() => setWeekDaySheetVisible(true)}
              className="flex-row items-center justify-between rounded-xl bg-zinc-100 dark:bg-zinc-900 px-4 py-3"
              role="button"
              aria-label={t('settings.weekStartDay')}>
              <Text variant="body">{t(currentDayLabel)}</Text>
              <MaterialIcons name="chevron-right" size={20} color={MUTED_FOREGROUND} />
            </Pressable>
          </View>
        </View>
      </ScreenWrapper>

      {/* Week Start Day Bottom Sheet */}
      <BottomSheet
        visible={weekDaySheetVisible}
        onClose={() => setWeekDaySheetVisible(false)}
        title={t('settings.weekStartDay')}>
        <PillRadioGroup
          options={weekDayOptions}
          value={settings.weekStartDay}
          onChange={handleWeekStartDayChange}
          labelClassName="text-xs font-semibold"
        />
      </BottomSheet>
    </>
  );
}
