import {useRef, useEffect, useCallback, useMemo, memo} from 'react';
import {View, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import {haptics} from '@/lib/haptics';

import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

const ITEM_HEIGHT = 48;
const VISIBLE_COUNT = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_COUNT;
const PAD = Math.floor(VISIBLE_COUNT / 2); // 2

// Repeat data enough times that edges are unreachable in practice
const LOOPS = 40;
const MID = Math.floor(LOOPS / 2);

interface WheelColumnProps {
  count: number; // 24 for hours, 60 for minutes
  selected: number;
  onSelect: (value: number) => void;
  label: string;
}

const WheelColumn = memo(function WheelColumn({
  count,
  selected,
  onSelect,
  label,
}: WheelColumnProps) {
  const flatListRef = useRef<FlatList<number>>(null);
  const isScrollingRef = useRef(false);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const mountedRef = useRef(false);
  // Tracks if the latest selected change came from user scroll
  const scrollCausedChangeRef = useRef(false);
  const recenterTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Repeated circular data: [0,1,...,count-1, 0,1,...,count-1, ...] × LOOPS
  const data = useMemo(
    () => Array.from({length: count * LOOPS}, (_, i) => i % count),
    [count],
  );

  const getOffset = useCallback(
    (value: number) => (MID * count + value) * ITEM_HEIGHT,
    [count],
  );

  // Stable refs for mount-only effect (avoids eslint-disable)
  const getOffsetRef = useRef(getOffset);
  getOffsetRef.current = getOffset;

  // Cleanup re-center timer on unmount
  useEffect(() => {
    return () => {
      if (recenterTimerRef.current) clearTimeout(recenterTimerRef.current);
    };
  }, []);

  // Scroll to initial position after mount (delayed for Modal animation)
  useEffect(() => {
    const timer = setTimeout(() => {
      flatListRef.current?.scrollToOffset({
        offset: getOffsetRef.current(selectedRef.current),
        animated: false,
      });
      mountedRef.current = true;
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Sync when selected changes externally (NOT from user scroll)
  useEffect(() => {
    if (scrollCausedChangeRef.current) {
      // This change came from our own scroll — skip re-scroll
      scrollCausedChangeRef.current = false;
      return;
    }
    if (mountedRef.current && !isScrollingRef.current) {
      flatListRef.current?.scrollToOffset({
        offset: getOffset(selected),
        animated: false,
      });
    }
  }, [selected, getOffset]);

  const handleMomentumEnd = useCallback(
    (e: {nativeEvent: {contentOffset: {y: number}}}) => {
      isScrollingRef.current = false;
      const offsetY = e.nativeEvent.contentOffset.y;
      const rawIndex = Math.round(offsetY / ITEM_HEIGHT);
      // Modulo that handles negative values correctly
      const value = ((rawIndex % count) + count) % count;

      if (value !== selectedRef.current) {
        haptics.selection();
        // Mark that this state change comes from scroll, so sync effect skips
        scrollCausedChangeRef.current = true;
        onSelect(value);
      }

      // Silently re-center to middle group if user drifted far
      const idealOffset = (MID * count + value) * ITEM_HEIGHT;
      if (Math.abs(offsetY - idealOffset) > count * ITEM_HEIGHT * 5) {
        if (recenterTimerRef.current) clearTimeout(recenterTimerRef.current);
        recenterTimerRef.current = setTimeout(() => {
          flatListRef.current?.scrollToOffset({
            offset: idealOffset,
            animated: false,
          });
        }, 50);
      }
    },
    [count, onSelect],
  );

  const handleScrollBegin = useCallback(() => {
    isScrollingRef.current = true;
  }, []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const renderItem = useCallback(
    ({item}: {item: number}) => {
      const isCenter = item === selectedRef.current;
      return (
        <View
          style={{height: ITEM_HEIGHT}}
          className="items-center justify-center">
          <Text
            className={cn(
              'text-2xl',
              isCenter
                ? 'font-bold text-white'
                : 'font-medium text-zinc-600',
            )}>
            {String(item).padStart(2, '0')}
          </Text>
        </View>
      );
    },
    [],
  );

  const keyExtractor = useCallback((_: number, index: number) => String(index), []);

  return (
    <View
      style={{height: PICKER_HEIGHT, overflow: 'hidden'}}
      aria-label={`${label}: ${String(selected).padStart(2, '0')}`}
      accessibilityRole="adjustable">
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={handleScrollBegin}
        onMomentumScrollEnd={handleMomentumEnd}
        nestedScrollEnabled
        bounces={false}
        extraData={selected}
        contentContainerStyle={{
          paddingTop: PAD * ITEM_HEIGHT,
          paddingBottom: PAD * ITEM_HEIGHT,
        }}
      />
      {/* Center highlight band */}
      <View
        pointerEvents="none"
        className="absolute left-0 right-0 border-y border-zinc-300 dark:border-zinc-700"
        style={{
          top: PAD * ITEM_HEIGHT,
          height: ITEM_HEIGHT,
        }}
      />
    </View>
  );
});

interface ScrollTimePickerProps {
  className?: string;
  hour: number;
  minute: number;
  onHourChange: (hour: number) => void;
  onMinuteChange: (minute: number) => void;
}

export const ScrollTimePicker = memo(function ScrollTimePicker({
  className,
  hour,
  minute,
  onHourChange,
  onMinuteChange,
}: ScrollTimePickerProps) {
  const {t} = useTranslation();

  return (
    <View className={cn('flex-row items-center justify-center', className)}>
      <WheelColumn count={24} selected={hour} onSelect={onHourChange} label={t('habit.hour')} />
      <View className="mx-2 items-center justify-center" style={{height: PICKER_HEIGHT}}>
        <Text className="text-2xl font-bold text-zinc-400">:</Text>
      </View>
      <WheelColumn count={60} selected={minute} onSelect={onMinuteChange} label={t('habit.minute')} />
    </View>
  );
});
