import { View, Text, Animated, StyleSheet, TouchableWithoutFeedback } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'

const DATA = [
  { id: '1', title: 'Item 1' },
  { id: '2', title: 'Item 2' },
  { id: '3', title: 'Item 3' },
  { id: '4', title: 'Item 4' },
  { id: '5', title: 'Item 5' },
]

const AnimatedFlatList = () => {
  const [selected, setSelected] = useState(null)
  const fadeAnims = useRef(DATA.map(() => new Animated.Value(0))).current
  const springAnims = useRef(DATA.map(() => new Animated.Value(1))).current

  useEffect(() => {
    const animations = fadeAnims.map((anim, i) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: i * 200,
        useNativeDriver: true,
      })
    )
    Animated.stagger(100, animations).start()
  }, [])

  const presionarItem = (index) => {
    setSelected(index)
    Animated.spring(springAnims[index], {
      toValue: 0.85,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start()
  }

  const soltarItem = (index) => {
    setSelected(null)
    Animated.spring(springAnims[index], {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start()
  }

  const renderItem = ({ item, index }) => (
    <TouchableWithoutFeedback
      onPressIn={() => presionarItem(index)}
      onPressOut={() => soltarItem(index)}
    >
      <Animated.View
        style={[
          styles.item,
          {
            opacity: fadeAnims[index],
            transform: [{ scale: springAnims[index] }],
          },
          selected === index && styles.itemSelected,
        ]}
      >
        <Text style={styles.itemText}>{item.title}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  )

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Animated.FlatList</Text>
      <Animated.FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
      <Text style={styles.caption}>timing (fade-in) + spring (press)</Text>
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
  list: {
    maxHeight: 280,
    width: '100%',
  },
  item: {
    backgroundColor: '#78e08f',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
  itemSelected: {
    backgroundColor: '#38ada9',
  },
  itemText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  caption: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
})

export default AnimatedFlatList
