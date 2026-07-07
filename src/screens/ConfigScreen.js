import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'

const ConfigScreen = ({navigation}) => {

  const regresarAlInicioYLimpiar = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Inicio' }],
    });
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Ajustes del sistema</Text>
      <Text style={styles.subtitulo}>Configuración de la aplicación</Text>
      <Pressable style={[styles.boton, styles.botonGris]} onPress={regresarAlInicioYLimpiar}>
        <Text style={styles.botonTexto}>Volver al Inicio</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 10
  },
  subtitulo: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 30,
    textAlign: 'center'
  },
  boton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  botonGris: {
    backgroundColor: '#9CA3AF', 
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  }
})

export default ConfigScreen