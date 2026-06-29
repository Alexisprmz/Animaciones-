import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useState, useEffect } from 'react'

const AnimatedImage = () => {
  const [opacity] = useState(new Animated.Value(0))
  const [scale] = useState(new Animated.Value(0.5))

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start()

    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Animated.Image</Text>
      <Animated.Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={[styles.image, { opacity, transform: [{ scale }] }]}
      />
      <Text style={styles.caption}>timing (fade) + spring (scale)</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  caption: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
})

export default AnimatedImage
