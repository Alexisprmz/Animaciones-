import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context'
import HomeScreen from './src/screens/HomeScreen'
import PerfilScreen from './src/screens/PerfilScreen'
import ConfigScreen from './src/screens/ConfigScreen'

const Stack = createNativeStackNavigator()

const App = () => {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName='Inicio'
          screenOptions={{
            headerTitleAlign: 'right',
            headerStyle: {
              backgroundColor: '#F4511E',
            },
            headerTintColor: '#fff'
          }}
        >
          <Stack.Screen
            name='Inicio'
            component={HomeScreen}
            options={{
              title: 'Menu Principal',
              headerStyle: {
                backgroundColor: '#10B981',
              },
              headerTintColor: '#fff',
            }}
          />
          <Stack.Screen
            name='Perfil' 
            component={PerfilScreen}
            options={{
              title: 'Mi Perfil',
              headerStyle: {
                backgroundColor: '#3B82F6',
              },
              headerTintColor: '#fff',
            }}
          />
          <Stack.Screen
            name='Config'
            component={ConfigScreen}
            options={{
              title: 'Ajustes',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App; 