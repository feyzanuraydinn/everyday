export type RootStackParamList = {
  Home: undefined;
  HabitDetail: {habitId: string};
  Stats: undefined;
  AddHabit: undefined;
  EditHabit: {habitId: string};
  SettingsRoot: undefined;
};

export type SettingsStackParamList = {
  SettingsMain: undefined;
  General: undefined;
  Theme: undefined;
  Language: undefined;
  Archived: undefined;
  Export: undefined;
  Reorder: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
