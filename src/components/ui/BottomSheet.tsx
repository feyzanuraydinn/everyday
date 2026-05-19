import {Modal, Pressable, View} from 'react-native';
import Animated from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';

import {BACKDROP_COLOR} from '@/config/theme';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {DragHandle} from '@/components/ui/DragHandle';
import {useModalAnimation} from '@/hooks/useModalAnimation';

interface BottomSheetProps {
  className?: string;
  visible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function BottomSheet({
  className,
  visible,
  onClose,
  title,
  subtitle,
  children,
}: BottomSheetProps) {
  const {t} = useTranslation();
  const insets = useSafeAreaInsets();
  const {modalVisible, mounted, backdropStyle, contentStyle} =
    useModalAnimation(visible, {type: 'slide'});

  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        {/* Animated backdrop */}
        <Animated.View style={[{flex: 1}, backdropStyle]}>
          <Pressable
            onPress={onClose}
            style={{backgroundColor: BACKDROP_COLOR, flex: 1}}
            role="button"
            aria-label={t('common.close')}
          />
        </Animated.View>

        {/* Animated sheet */}
        <Animated.View style={contentStyle}>
          <View
            className={cn(
              'rounded-t-2xl bg-white dark:bg-zinc-900',
              className,
            )}
            style={{paddingBottom: insets.bottom + 16}}
            role="dialog"
            aria-label={title}>
            <DragHandle />

            {title ? (
              <View className="px-5 pb-4">
                <Text variant="h2">{title}</Text>
                {subtitle ? (
                  <Text variant="caption" className="mt-1">
                    {subtitle}
                  </Text>
                ) : null}
              </View>
            ) : null}

            <View className="px-5">{mounted ? children : null}</View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
