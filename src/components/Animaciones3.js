import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useState, useEffect } from 'react'

const Animaciones3 = () => {
  const [animacion] = useState(new Animated.Value(14))
  useEffect(() => {
    Animated.timing(animacion, {
       toValue: 40, //valor al que va a llegar
       duration: 500, //duracion de la animacion
       useNativeDriver: false, // usar el driver nativo (false para fontSize)
    }).start();
  }, [])

  return (
        <Animated.Text style={[styles.texto,{fontSize:animacion}]}>Animacion 3</Animated.Text>
    )
  }

  const styles = StyleSheet.create({
  texto: {
    fontSize: 30,
    textAlign: 'center'
  }
})

export default Animaciones3