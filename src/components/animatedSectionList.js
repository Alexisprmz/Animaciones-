import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'

const SECTION_DATA = [
  { title: 'Sección A', data: ['A1', 'A2', 'A3'] },
  { title: 'Sección B', data: ['B1', 'B2', 'B3'] },
  { title: 'Sección C', data: ['C1', 'C2', 'C3'] },
]

const FLAT_ITEMS = SECTION_DATA.flatMap((s) => s.data)

const AnimatedSectionList = () => {
  const [headerOpacity] = useState(new Animated.Value(0))
  const itemScales = useRef(
    SECTION_DATA.flatMap((s) => s.data.map(() => new Animated.Value(0)))
  ).current

  useEffect(() => {
    Animated.timing(headerOpacity, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()

    const animations = itemScales.map((anim, i) =>
      Animated.spring(anim, {
        toValue: 1,
        friction: 5,
        tension: 30,
        delay: i * 150,
        useNativeDriver: true,
      })
    )
    Animated.stagger(100, animations).start()
  }, [])

  const renderSectionHeader = ({ section }) => (
    <Animated.View style={[styles.sectionHeader, { opacity: headerOpacity }]}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </Animated.View>
  )

  const renderItem = ({ item }) => {
    const idx = FLAT_ITEMS.indexOf(item)
    return (
      <Animated.View
        style={[
          styles.item,
          {
            transform: [{ scale: itemScales[idx] || 0 }],
            opacity: itemScales[idx] || 0,
          },
        ]}
      >
        <Text style={styles.itemText}>{item}</Text>
      </Animated.View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Animated.SectionList</Text>
      <Animated.SectionList
        sections={SECTION_DATA}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item, index) => item + index}
        style={styles.list}
      />
      <Text style={styles.caption}>timing (headers) + spring (items)</Text>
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
    maxHeight: 300,
    width: '100%',
  },
  sectionHeader: {
    backgroundColor: '#f8c291',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  sectionHeaderText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  item: {
    backgroundColor: '#82ccdd',
    padding: 12,
    marginVertical: 4,
    borderRadius: 6,
    marginLeft: 10,
  },
  itemText: {
    color: '#333',
    fontSize: 14,
  },
  caption: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
})

export default AnimatedSectionList
