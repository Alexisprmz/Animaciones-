import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useState, useEffect } from 'react'

const AnimatedScrollView = () => {
  const [scrollX] = useState(new Animated.Value(0))
  const [headerScale] = useState(new Animated.Value(0))

  useEffect(() => {
    Animated.timing(scrollX, {
      toValue: 1,
      duration: 4000,
      useNativeDriver: true,
    }).start()

    Animated.spring(headerScale, {
      toValue: 1,
      friction: 3,
      tension: 20,
      useNativeDriver: true,
    }).start()
  }, [])

  const scrollPosition = scrollX.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  })

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.title, { transform: [{ scale: headerScale }] }]}>
        Animated.ScrollView
      </Animated.Text>
      <Animated.ScrollView
        horizontal
        style={[styles.scrollView, { transform: [{ translateX: scrollPosition }] }]}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <View key={n} style={styles.card}>
            <Text style={styles.cardText}>Card {n}</Text>
          </View>
        ))}
      </Animated.ScrollView>
      <Text style={styles.caption}>timing (scroll) + spring (header)</Text>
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
  scrollView: {
    height: 100,
  },
  card: {
    width: 100,
    height: 80,
    backgroundColor: '#6a89cc',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cardText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  caption: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
})

export default AnimatedScrollView
