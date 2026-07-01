import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

export function ErrorView({ message }: { message: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Erro: {message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  text: { color: Colors.red, textAlign: 'center' },
});
