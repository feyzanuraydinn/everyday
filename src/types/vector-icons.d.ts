// Widen MaterialIcons `name` prop to accept `string`.
// Our app stores icon names as `string` (from MMKV/Zod) so we need this
// type bridge at the module level rather than casting at every usage site.
declare module '@react-native-vector-icons/material-icons' {
  import type {TextProps, TextStyle, Text} from 'react-native';
  import type {Ref, RefAttributes} from 'react';

  export const MaterialIcons: React.FC<
    TextProps & {
      name: string;
      size?: number;
      color?: TextStyle['color'];
      innerRef?: Ref<Text>;
    } & RefAttributes<Text>
  >;

  export type MaterialIconsIconName = string;

  export default MaterialIcons;
}
