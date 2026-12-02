import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '../theme';

export default function StarRating({ value = 0, size = 14, onChange }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.row}>
      {stars.map((star) => {
        const filled = star <= Math.round(value);
        const icon = (
          <Ionicons
            name={filled ? 'star' : 'star-outline'}
            size={size}
            color={filled ? colors.star : '#CBBDA6'}
          />
        );

        if (!onChange) {
          return (
            <View key={star} style={styles.staticStar}>
              {icon}
            </View>
          );
        }

        return (
          <Pressable
            key={star}
            onPress={() => onChange(star === value ? 0 : star)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`Avaliar com ${star} ${star === 1 ? 'estrela' : 'estrelas'}`}
            style={({ pressed }) => [styles.starButton, pressed && styles.starPressed]}
          >
            {icon}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  staticStar: {
    marginRight: 2,
  },
  starButton: {
    padding: 2,
    marginRight: 2,
    borderRadius: 8,
  },
  starPressed: {
    opacity: 0.6,
  },
});
