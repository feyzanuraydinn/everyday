import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import type {
  RootStackParamList,
  SettingsStackParamList,
} from '@/types/navigation';

export function useAppNavigation() {
  return useNavigation<NativeStackNavigationProp<RootStackParamList>>();
}

export function useSettingsNavigation() {
  return useNavigation<NativeStackNavigationProp<SettingsStackParamList>>();
}
