import {View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';

import {RING_BG} from '@/config/theme';
import {Text} from '@/components/ui/Text';

interface ProgressRingProps {
  className?: string;
  rate: number;
  color: string;
  size?: number;
  strokeWidth?: number;
  textClassName?: string;
}

export function ProgressRing({
  className,
  rate,
  color,
  size = 44,
  strokeWidth = 3.5,
  textClassName,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.min(Math.max(Math.round(rate), 0), 100);
  const strokeDashoffset = circumference * (1 - percent / 100);

  return (
    <View
      className={className}
      style={{width: size, height: size, alignItems: 'center', justifyContent: 'center'}}
      role="img"
      aria-label={`${percent}%`}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={RING_BG}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View className="absolute items-center justify-center">
        <Text
          variant="caption"
          className={textClassName ?? 'text-[11px] font-bold'}
          style={{color}}>
          {percent}%
        </Text>
      </View>
    </View>
  );
}
