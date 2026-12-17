import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const Stack = createNativeStackNavigator();

function Button({ label, onPress, variant = 'primary' }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'secondary' && styles.buttonSecondary,
        variant === 'success' && styles.buttonSuccess,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          variant === 'secondary' && styles.buttonTextSecondary,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function PortfolioScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Portfolio</Text>
      <Button
        label="Go to Rebalance"
        onPress={() => navigation.navigate('Rebalance')}
      />
    </View>
  );
}

function RebalanceScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Rebalance</Text>
      <View style={styles.actions}>
        <Button
          label="Open Add Stock Modal"
          variant="secondary"
          onPress={() => navigation.navigate('AddStock')}
        />
        <Button
          label="Go to Review"
          onPress={() => navigation.navigate('Review')}
        />
      </View>
    </View>
  );
}

function ReviewScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Review</Text>
      <Button
        label="Apply Rebalance"
        variant="success"
        onPress={() => navigation.popToTop()}
      />
    </View>
  );
}

function AddStockModal({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Add Stock</Text>
      <Button
        label="Close"
        variant="secondary"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Portfolio">
        <Stack.Screen name="Portfolio" component={PortfolioScreen} />
        <Stack.Screen name="Rebalance" component={RebalanceScreen} />
        <Stack.Screen name="Review" component={ReviewScreen} />
        <Stack.Screen
          name="AddStock"
          component={AddStockModal}
          options={{ presentation: 'fullScreenModal', title: 'Add Stock' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 24,
  },
  actions: {
    width: '100%',
    maxWidth: 260,
    gap: 12,
  },
  button: {
    width: '100%',
    maxWidth: 260,
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#e2e8f0',
  },
  buttonSuccess: {
    backgroundColor: '#16a34a',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextSecondary: {
    color: '#0f172a',
  },
});
