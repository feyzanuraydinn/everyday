import {View} from 'react-native';

import {Text} from '@/components/ui/Text';
import {cn} from '@/lib/utils';

interface FormFieldProps {
  className?: string;
  label?: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({className, label, error, children}: FormFieldProps) {
  return (
    <View className={cn('gap-1.5', className)}>
      {label ? <Text variant="label">{label}</Text> : null}
      {children}
      {error ? (
        <Text className="text-sm text-red-500">{error}</Text>
      ) : null}
    </View>
  );
}
