import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {Card} from '@/components/ui/Card';
import {HabitIcon} from '@/components/habits/HabitIcon';

interface HabitListItemProps {
  icon: string;
  color: string;
  name: string;
  iconSize?: 'sm' | 'md' | 'lg';
  rightSlot?: React.ReactNode;
  className?: string;
}

export function HabitListItem({
  icon,
  color,
  name,
  iconSize = 'md',
  rightSlot,
  className,
}: HabitListItemProps) {
  return (
    <Card className={cn('flex-row items-center p-4', className)}>
      <HabitIcon icon={icon} color={color} size={iconSize} />
      <Text variant="body" className="ml-3 flex-1 font-medium" numberOfLines={1}>
        {name}
      </Text>
      {rightSlot}
    </Card>
  );
}
