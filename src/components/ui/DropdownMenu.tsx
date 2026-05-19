import {forwardRef, useEffect, useState, type RefObject} from 'react';
import {View, Pressable, Modal, Dimensions} from 'react-native';
import Animated from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';

import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {useModalAnimation} from '@/hooks/useModalAnimation';

interface DropdownMenuItem {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
}

interface AnchorPosition {
  top: number;
  right?: number;
  left?: number;
}

interface DropdownMenuProps {
  className?: string;
  visible: boolean;
  onClose: () => void;
  anchorRef?: RefObject<View | null>;
  anchorPosition?: AnchorPosition;
  items: DropdownMenuItem[];
}

const MENU_WIDTH = 200;
const SCREEN_PADDING = 12;

export const DropdownMenu = forwardRef<View, DropdownMenuProps>(
  ({className, visible, onClose, anchorRef, anchorPosition, items}, ref) => {
    const {t} = useTranslation();
    const [position, setPosition] = useState<{
      top: number;
      right?: number;
      left?: number;
    }>({top: 0, right: 16});

    const {modalVisible, contentStyle} = useModalAnimation(visible, {
      type: 'fade',
      backdropOpacity: 0,
    });

    useEffect(() => {
      if (!visible) return;

      if (anchorPosition) {
        setPosition(anchorPosition);
        return;
      }

      if (anchorRef?.current) {
        anchorRef.current.measureInWindow(
          (x: number, y: number, width: number, height: number) => {
            const screenWidth = Dimensions.get('window').width;
            const anchorRight = screenWidth - x - width;
            const menuRight = Math.max(SCREEN_PADDING, anchorRight);

            // Ensure menu doesn't go off-screen left
            if (screenWidth - menuRight - MENU_WIDTH < SCREEN_PADDING) {
              setPosition({
                top: y + height + 4,
                left: SCREEN_PADDING,
              });
            } else {
              setPosition({
                top: y + height + 4,
                right: menuRight,
              });
            }
          },
        );
      }
    }, [visible, anchorRef, anchorPosition]);

    return (
      <Modal
        transparent
        visible={modalVisible}
        animationType="none"
        statusBarTranslucent
        onRequestClose={onClose}>
        <Pressable
          className="flex-1"
          onPress={onClose}
          role="button"
          aria-label={t('common.closeMenu')}>
          <Animated.View
            ref={ref}
            style={[
              {
                position: 'absolute',
                top: position.top,
                ...(position.left != null ? {left: position.left} : {}),
                ...(position.right != null ? {right: position.right} : {}),
              },
              contentStyle,
            ]}
            className={cn(
              'min-w-[200px] rounded-xl bg-white p-1 shadow-lg dark:bg-zinc-800',
              className,
            )}
            role="menu">
            {items.map((item, index) => (
              <View key={item.label}>
                <Pressable
                  onPress={() => {
                    item.onPress();
                    onClose();
                  }}
                  className="flex-row items-center gap-3 rounded-lg px-4 py-3 active:bg-zinc-100 dark:active:bg-zinc-700"
                  role="menuitem"
                  aria-label={item.label}>
                  {item.icon}
                  <Text className="text-base text-zinc-700 dark:text-zinc-200">
                    {item.label}
                  </Text>
                </Pressable>
                {index < items.length - 1 && (
                  <View className="mx-2 h-px bg-zinc-200 dark:bg-zinc-700" />
                )}
              </View>
            ))}
          </Animated.View>
        </Pressable>
      </Modal>
    );
  },
);

DropdownMenu.displayName = 'DropdownMenu';
