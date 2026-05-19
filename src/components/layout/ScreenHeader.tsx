import {useCallback} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {useModalCloseOptional} from '@/components/layout/ModalScreen';

interface ScreenHeaderProps {
  className?: string;
  title: string;
  onBack: () => void;
  icon?: 'arrow-back' | 'close';
}

export function ScreenHeader({
  className,
  title,
  onBack,
  icon = 'arrow-back',
}: ScreenHeaderProps) {
  const {t} = useTranslation();
  const modalClose = useModalCloseOptional();

  // When icon is "close" and we're inside a ModalScreen, prefer animated close
  const handlePress = useCallback(() => {
    if (icon === 'close' && modalClose) {
      modalClose();
    } else {
      onBack();
    }
  }, [icon, modalClose, onBack]);

  return (
    <View
      className={cn(
        'flex-row items-center justify-between px-5 pb-3 pt-2',
        className,
      )}>
      <IconButton
        icon={icon}
        onPress={handlePress}
        haptic="selection"
        aria-label={icon === 'close' ? t('common.close') : t('common.back')}
      />
      <Text variant="h2">{title}</Text>
      <View className="h-10 w-10" />
    </View>
  );
}
