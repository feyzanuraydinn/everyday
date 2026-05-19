import {useState} from 'react';
import {View, Share, Alert} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';

import {SETTINGS_ICON_COLORS} from '@/config/theme';
import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {Text} from '@/components/ui/Text';
import {Card} from '@/components/ui/Card';
import {Button} from '@/components/ui/Button';
import {ConfirmModal} from '@/components/shared/ConfirmModal';
import {useHabitStore} from '@/stores/useHabitStore';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {useSettingsNavigation} from '@/navigation/types';

export function ExportScreen() {
  const {t} = useTranslation();
  const navigation = useSettingsNavigation();
  const [importModalVisible, setImportModalVisible] = useState(false);

  const habits = useHabitStore(s => s.habits);
  const getAllCompletions = useCompletionStore(s => s.getAllCompletions);
  const settings = useSettingsStore(s => s.settings);

  const handleExport = async () => {
    haptics.medium();
    const completions = getAllCompletions();
    const data = JSON.stringify({habits, completions, settings}, null, 2);
    try {
      await Share.share({message: data, title: t('export.shareTitle')});
    } catch {
      // Ignore share errors
    }
  };

  const handleImportConfirm = () => {
    setImportModalVisible(false);
    Alert.alert(
      t('settings.importData'),
      t('settings.filePickerNeeded'),
    );
  };

  return (
    <ScreenWrapper>
      <ScreenHeader title={t('settings.export')} onBack={() => navigation.goBack()} />

      <View className="gap-4 px-5 pt-6">
        {/* Export Card */}
        <Card className="items-center gap-4 p-6">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-900/30">
            <MaterialIcons name="file-upload" size={28} color={SETTINGS_ICON_COLORS.purple} />
          </View>
          <Text variant="h3" className="text-center">
            {t('settings.exportData')}
          </Text>
          <Text variant="caption" className="text-center text-zinc-500">
            {t('home.exportDescription')}
          </Text>
          <Button
            label={t('settings.exportData')}
            variant="primary"
            size="lg"
            onPress={handleExport}
            className="w-full"
          />
        </Card>

        {/* Import Card */}
        <Card className="items-center gap-4 p-6">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-900/30">
            <MaterialIcons name="file-download" size={28} color={SETTINGS_ICON_COLORS.purple} />
          </View>
          <Text variant="h3" className="text-center">
            {t('settings.importData')}
          </Text>
          <Text variant="caption" className="text-center text-zinc-500">
            {t('home.importDescription')}
          </Text>
          <Button
            label={t('settings.importData')}
            variant="primary"
            size="lg"
            onPress={() => setImportModalVisible(true)}
            className="w-full"
          />
        </Card>
      </View>

      <ConfirmModal
        visible={importModalVisible}
        title={t('settings.importData')}
        message={t('settings.importWarning')}
        confirmLabel={t('common.confirm')}
        cancelLabel={t('common.cancel')}
        destructive
        onConfirm={handleImportConfirm}
        onCancel={() => setImportModalVisible(false)}
      />
    </ScreenWrapper>
  );
}
