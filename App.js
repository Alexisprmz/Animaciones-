import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AnimatedImage from './src/components/animatedImage';

export default function App() {
  return (
    <View style={styles.container}>
      <AnimatedImage/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
