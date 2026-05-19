import {ScrollView} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ModalScreen} from '@/components/layout/ModalScreen';
import {ModalHeader} from '@/components/layout/ModalHeader';
import {HabitForm} from '@/components/forms/HabitForm';
import type {HabitFormData} from '@/lib/validations/habit';

interface HabitFormScreenProps {
  title: string;
  mode: 'create' | 'edit';
  defaultValues?: Partial<HabitFormData>;
  onClose: () => void;
  onSubmit: (data: HabitFormData) => void;
}

/** Shared modal shell for AddHabit / EditHabit — only the title, mode, and
 *  defaults differ between the two screens. */
export function HabitFormScreen({
  title,
  mode,
  defaultValues,
  onClose,
  onSubmit,
}: HabitFormScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ModalScreen onClose={onClose}>
      <ModalHeader title={title} />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{paddingBottom: insets.bottom + 20}}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <HabitForm mode={mode} defaultValues={defaultValues} onSubmit={onSubmit} />
      </ScrollView>
    </ModalScreen>
  );
}
