import {View} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {ICON_MUTED_DARK} from '@/config/theme';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {cn} from '@/lib/utils';

interface EmptyStateProps {
  className?: string;
  icon?: string;
  iconSize?: number;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  className,
  icon = 'inbox',
  iconSize = 64,
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className={cn('flex-1 items-center justify-center px-8', className)}>
      <MaterialIcons name={icon} size={iconSize} color={ICON_MUTED_DARK} aria-hidden />
      <Text variant="h3" className="mt-4 text-center text-zinc-400">
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body" className="mt-2 text-center text-zinc-600">
          {subtitle}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          onPress={onAction}
          variant="primary"
          className="mt-6"
        />
      ) : null}
    </View>
  );
}
