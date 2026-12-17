import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path, SvgXml } from 'react-native-svg';
import type { RootStackParamList } from '../App';
import { usePortfolio } from '../portfolio/context';
import { formatCurrency } from '../lib/formatters';

type Props = NativeStackScreenProps<RootStackParamList, 'Portfolio'>;

export default function PortfolioScreen({ navigation }: Props) {
  const { portfolioPositions, portfolioTotals, startRebalance } =
    usePortfolio();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0B10" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Mi Portafolio</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Valor actual</Text>
          <Text style={styles.summaryValue}>
            {formatCurrency(portfolioTotals.totalValue)}
          </Text>
        </View>

        <View style={styles.cashCard}>
          <View style={styles.cashLeft}>
            <View style={styles.cashIconWrap}>
              <Text style={styles.cashIconText}>$</Text>
            </View>
            <Text style={styles.cashLabel}>Cash disponible</Text>
          </View>
          <Text style={styles.cashValue}>
            {formatCurrency(portfolioTotals.cash)}
          </Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerText, styles.colAsset]}>Activo</Text>
            <Text style={[styles.headerText, styles.colValue]}>
              Valor actual
            </Text>
            <Text style={[styles.headerText, styles.colInvested]}>
              Invertido
            </Text>
          </View>

          {portfolioPositions.map((item, index) => (
            <View
              key={item.symbol}
              style={[
                styles.row,
                index === portfolioPositions.length - 1 && styles.rowLast,
              ]}
            >
              <View style={[styles.assetCell, styles.colAsset]}>
                <View style={styles.assetIconWrap}>
                  <SvgXml xml={item.iconSvg} width={28} height={28} />
                </View>
                <Text style={styles.assetSymbol}>{item.symbol}</Text>
              </View>
              <Text style={[styles.amountText, styles.colValue]}>
                {formatCurrency(item.currentValue)}
              </Text>
              <Text style={[styles.amountText, styles.colInvested]}>
                {formatCurrency(item.investedValue)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => {
            startRebalance();
            navigation.navigate('Rebalance');
          }}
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
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B10',
  },
  scroll: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
  },
  footer: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#0B0B10',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 24,
  },
  summary: {
    marginBottom: 18,
  },
  summaryLabel: {
    color: '#A1A1B5',
    fontSize: 18,
    fontWeight: '400',
    marginBottom: 4,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '700',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  cashCard: {
    backgroundColor: '#13131A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#232330',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cashLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cashIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#133627',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cashIconText: {
    color: '#3FE08D',
    fontSize: 15,
    fontWeight: '700',
  },
  cashLabel: {
    color: '#B5B5C7',
    fontSize: 15,
    fontWeight: '500',
  },
  cashValue: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  table: {
    backgroundColor: '#13131A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#232330',
    overflow: 'hidden',
    marginBottom: 32,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A24',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#232330',
  },
  headerText: {
    color: '#A1A1B5',
    fontSize: 14,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#20202C',
  },
  rowLast: {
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
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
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
});
