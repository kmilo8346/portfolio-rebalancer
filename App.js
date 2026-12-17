import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const Stack = createNativeStackNavigator();

function PortfolioScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.portfolioContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0B10" />
      <ScrollView
        contentContainerStyle={styles.portfolioContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.portfolioTitle}>Mi Portafolio</Text>

        <View style={styles.portfolioSummary}>
          <Text style={styles.portfolioSummaryLabel}>Valor actual</Text>
          <Text style={styles.portfolioSummaryValue}>$10,000.00</Text>
        </View>

        <View style={styles.portfolioTable}>
          <View style={styles.portfolioTableHeader}>
            <Text style={[styles.portfolioHeaderText, styles.colAsset]}>
              Activo
            </Text>
            <Text style={[styles.portfolioHeaderText, styles.colValue]}>
              Valor actual
            </Text>
            <Text style={[styles.portfolioHeaderText, styles.colInvested]}>
              Invertido
            </Text>
          </View>

          <View style={styles.portfolioRow}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.assetIconWrap}>
                <Svg width={28} height={20} viewBox="0 0 36 24" fill="none">
                  <Path
                    d="M10.5 5C6.5 5 4 8.4 4 12.2C4 16 6.4 19 9.5 19C12.2 19 14.3 16.5 18 11.5C21.7 6.5 23.8 5 26.5 5C29.6 5 32 8 32 11.8C32 15.6 29.5 19 25.5 19C22.7 19 20.6 16.6 18 13C15.4 9.4 13.3 5 10.5 5Z"
                    stroke="#1D7BF2"
                    strokeWidth={3.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
              <Text style={styles.assetSymbol}>META</Text>
            </View>
            <Text style={[styles.amountText, styles.colValue]}>$5,000.00</Text>
            <Text style={[styles.amountText, styles.colInvested]}>
              $4,000.00
            </Text>
          </View>

          <View style={styles.portfolioRow}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.assetIconWrap}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"
                    fill="#FFFFFF"
                  />
                </Svg>
              </View>
              <Text style={styles.assetSymbol}>AAPL</Text>
            </View>
            <Text style={[styles.amountText, styles.colValue]}>$3,000.00</Text>
            <Text style={[styles.amountText, styles.colInvested]}>
              $3,000.00
            </Text>
          </View>

          <View style={[styles.portfolioRow, styles.portfolioRowLast]}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.assetIconWrap}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M2 4.5C6.5 2.6 17.5 2.6 22 4.5L21 6.2C17 4.6 7 4.6 3 6.2L2 4.5Z"
                    fill="#E31937"
                  />
                  <Path
                    d="M4.2 7.6C7.6 6.5 10 6.4 12 8.2C14 6.4 16.4 6.5 19.8 7.6L18.7 9.5C16.8 8.9 15.2 8.8 14.1 9.1L12 21.5L9.9 9.1C8.8 8.8 7.2 8.9 5.3 9.5L4.2 7.6Z"
                    fill="#E31937"
                  />
                </Svg>
              </View>
              <Text style={styles.assetSymbol}>TSLA</Text>
            </View>
            <Text style={[styles.amountText, styles.colValue]}>$2,000.00</Text>
            <Text style={[styles.amountText, styles.colInvested]}>
              $3,000.00
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Rebalance')}
          style={({ pressed }) => [
            styles.rebalanceButton,
            pressed && styles.rebalanceButtonPressed,
          ]}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 4V20M8 20H16M5 7H19M5 7L2.5 13.5C2.5 15 3.6 16 5 16C6.4 16 7.5 15 7.5 13.5L5 7ZM19 7L16.5 13.5C16.5 15 17.6 16 19 16C20.4 16 21.5 15 21.5 13.5L19 7Z"
              stroke="#FFFFFF"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
          <Text style={styles.rebalanceButtonText}>Rebalancear</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function RebalanceScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Rebalance</Text>
      <View style={styles.actions}>
        <Pressable
          onPress={() => navigation.navigate('AddStock')}
          style={({ pressed }) => [
            styles.button,
            styles.buttonSecondary,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
            Open Add Stock Modal
          </Text>
        </Pressable>
        <Pressable
          onPress={() => navigation.navigate('Review')}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Go to Review</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ReviewScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Review</Text>
      <Pressable
        onPress={() => navigation.popToTop()}
        style={({ pressed }) => [
          styles.button,
          styles.buttonSuccess,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Apply Rebalance</Text>
      </Pressable>
    </View>
  );
}

function AddStockModal({ navigation }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Add Stock</Text>
      <Pressable
        onPress={() => navigation.goBack()}
        style={({ pressed }) => [
          styles.button,
          styles.buttonSecondary,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={[styles.buttonText, styles.buttonTextSecondary]}>
          Close
        </Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Portfolio">
        <Stack.Screen
          name="Portfolio"
          component={PortfolioScreen}
          options={{ headerShown: false }}
        />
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
  portfolioContainer: {
    flex: 1,
    backgroundColor: '#0B0B10',
  },
  portfolioContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
  portfolioTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 24,
  },
  portfolioSummary: {
    marginBottom: 28,
  },
  portfolioSummaryLabel: {
    color: '#A1A1B5',
    fontSize: 18,
    fontWeight: '400',
    marginBottom: 4,
  },
  portfolioSummaryValue: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '700',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  portfolioTable: {
    backgroundColor: '#13131A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#232330',
    overflow: 'hidden',
    marginBottom: 32,
  },
  portfolioTableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A24',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#232330',
  },
  portfolioHeaderText: {
    color: '#A1A1B5',
    fontSize: 14,
    fontWeight: '500',
  },
  portfolioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#20202C',
  },
  portfolioRowLast: {
    borderBottomWidth: 0,
  },
  colAsset: {
    flex: 1.05,
  },
  colValue: {
    flex: 1,
    textAlign: 'right',
    paddingRight: 10,
  },
  colInvested: {
    flex: 1,
    textAlign: 'right',
  },
  assetCell: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetIconWrap: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  assetSymbol: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  amountText: {
    color: '#F1F1F6',
    fontSize: 15,
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  rebalanceButton: {
    backgroundColor: '#6C56F5',
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  rebalanceButtonPressed: {
    opacity: 0.85,
  },
  rebalanceButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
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
