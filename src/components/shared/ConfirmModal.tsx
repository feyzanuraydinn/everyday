import {View, Modal, Pressable} from 'react-native';
import Animated from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';

import {BACKDROP_COLOR} from '@/config/theme';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {useModalAnimation} from '@/hooks/useModalAnimation';

interface ConfirmModalProps {
  className?: string;
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const {t} = useTranslation();
  const {modalVisible, backdropStyle, contentStyle} = useModalAnimation(
    visible,
    {type: 'fade', backdropOpacity: 0.6},
  );

  return (
    <Modal
      transparent
      visible={modalVisible}
      animationType="none"
      statusBarTranslucent
      onRequestClose={onCancel}>
      <Animated.View
        style={[
          {flex: 1, alignItems: 'center', justifyContent: 'center'},
          backdropStyle,
        ]}>
        <Pressable
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: BACKDROP_COLOR,
          }}
          onPress={onCancel}
          role="button"
          aria-label={t('common.close')}
        />
        <Animated.View style={contentStyle}>
          <Pressable
            className="mx-8 w-full max-w-sm rounded-2xl bg-white dark:bg-zinc-900 p-6"
            onPress={e => e.stopPropagation()}
            role="alertdialog"
            aria-label={title}>
            <Text variant="h3" className="text-center">
              {title}
            </Text>
            <Text
              variant="body"
              className="mt-3 text-center text-zinc-500 dark:text-zinc-400">
              {message}
            </Text>
            <View className="mt-6 flex-row gap-3">
              <Button
                label={cancelLabel}
                variant="secondary"
                onPress={onCancel}
                className="flex-1"
              />
              <Button
                label={confirmLabel}
                variant={destructive ? 'destructive' : 'primary'}
                onPress={onConfirm}
                className="flex-1"
              />
            </View>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
