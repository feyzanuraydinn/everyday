import {forwardRef} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {useModalClose} from '@/components/layout/ModalScreen';

interface ModalHeaderProps {
  className?: string;
  title: string;
  rightAction?: React.ReactNode;
}

export const ModalHeader = forwardRef<View, ModalHeaderProps>(
  ({className, title, rightAction}, ref) => {
    const {t} = useTranslation();
    const close = useModalClose();

    return (
      <View
        ref={ref}
        className={cn(
          'flex-row items-center justify-between px-4 py-3',
          className,
        )}
      >
        <IconButton icon="close" onPress={close} haptic="selection" aria-label={t('common.close')} />

        <Text variant="h3" className="flex-1 text-center">
          {title}
        </Text>

        {rightAction ? (
          rightAction
        ) : (
          <View className="h-10 w-10" />
        )}
      </View>
    );
  },
);

ModalHeader.displayName = 'ModalHeader';
