import {useController, type Control, type FieldPath, type FieldValues} from 'react-hook-form';

import {Input} from '@/components/ui/Input';

interface TextFieldProps<T extends FieldValues> {
  className?: string;
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  multiline?: boolean;
}

export function TextField<T extends FieldValues>({
  className,
  control,
  name,
  label,
  placeholder,
  multiline = false,
}: TextFieldProps<T>) {
  const {field, fieldState} = useController({control, name});

  return (
    <Input
      className={className}
      label={label}
      error={fieldState.error?.message}
      value={field.value ?? ''}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      placeholder={placeholder}
      multiline={multiline}
    />
  );
}
