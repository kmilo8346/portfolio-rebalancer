import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, Text } from 'react-native';
import { PortfolioProvider } from './portfolio/context';
import AddStockModal from './screens/AddStockModal';
import PortfolioScreen from './screens/PortfolioScreen';
import RebalanceScreen from './screens/RebalanceScreen';
import ReviewScreen from './screens/ReviewScreen';

export type RootStackParamList = {
  Portfolio: undefined;
  Rebalance: undefined;
  Review: undefined;
  AddStock: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PortfolioProvider>
      <NavigationContainer>
      <Stack.Navigator initialRouteName="Portfolio">
        <Stack.Screen
          name="Portfolio"
          component={PortfolioScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Rebalance"
          component={RebalanceScreen}
          options={{
            title: 'Rebalancear',
            headerStyle: { backgroundColor: '#0B0B10' },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',
            headerTitleStyle: { fontSize: 22, fontWeight: '700' },
            headerShadowVisible: false,
            headerBackButtonDisplayMode: 'minimal',
            contentStyle: { backgroundColor: '#0B0B10' },
          }}
        />
        <Stack.Screen
          name="Review"
          component={ReviewScreen}
          options={{
            title: 'Revisar cambios',
            headerStyle: { backgroundColor: '#0B0B10' },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',
            headerTitleStyle: { fontSize: 22, fontWeight: '700' },
            headerShadowVisible: false,
            headerBackButtonDisplayMode: 'minimal',
            contentStyle: { backgroundColor: '#0B0B10' },
          }}
        />
        <Stack.Screen
          name="AddStock"
          component={AddStockModal}
          options={({ navigation }) => ({
            presentation: 'fullScreenModal',
            title: 'Agregar activo',
            headerStyle: { backgroundColor: '#0B0B10' },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',
            headerTitleStyle: { fontSize: 22, fontWeight: '700' },
            headerShadowVisible: false,
            headerBackVisible: false,
            headerLeft: () => null,
            headerRight: () => (
              <Pressable
                onPress={() => navigation.goBack()}
                hitSlop={10}
                style={({ pressed }) => ({
                  paddingLeft: 12,
                  paddingRight: 20,
                  paddingVertical: 6,
                  opacity: pressed ? 0.6 : 1,
                })}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '500' }}>
                  ✕
                </Text>
              </Pressable>
            ),
            contentStyle: { backgroundColor: '#0B0B10' },
          })}
        />
      </Stack.Navigator>
      </NavigationContainer>
    </PortfolioProvider>
  );
}
