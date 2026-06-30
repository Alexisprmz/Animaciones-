import { Animated, Easing, StyleSheet, View, Dimensions } from 'react-native'
import React, { useRef, useEffect } from 'react'

const CajaAzul = () => {
  const translateY = useRef(new Animated.Value(0)).current
  const scale = useRef(new Animated.Value(1)).current
  const { height: SCREEN_HEIGHT } = Dimensions.get('window')

  useEffect(() => {
    const animate = () => {
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: SCREEN_HEIGHT * 0.3,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 10,
          friction: 2,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 3,
          tension: 120,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: SCREEN_HEIGHT,
          duration: 2500,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ]).start(() => {
        translateY.setValue(0)
        scale.setValue(1)
        animate()
      })
    }
    animate()
  }, [])

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          { transform: [{ translateY }, { scale }] },
        ]}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#0f0f23',
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: 'cornflowerblue',
  },
})

export default CajaAzul
