import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function GradeDiffBadge({ difference }: { difference: number }) {
  // Theme classes rather than fixed hex: the old light-mode greens/reds sat as
  // pale blocks on a dark background.
  const tone =
    difference > 0
      ? 'bg-green-100 dark:bg-green-900'
      : difference < 0
        ? 'bg-red-100 dark:bg-red-900'
        : 'bg-muted';
  const fg =
    difference > 0
      ? 'text-green-700 dark:text-green-200'
      : difference < 0
        ? 'text-red-700 dark:text-red-200'
        : 'text-muted-foreground';
  return (
    <View className={`rounded px-1.5 py-0.5 ${tone}`}>
      <Text className={`text-[10px] font-semibold ${fg}`}>
        {difference > 0 ? '+' : ''}
        {difference.toFixed(1)}%
      </Text>
    </View>
  );
}
