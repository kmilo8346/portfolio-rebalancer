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
import { SvgXml } from 'react-native-svg';
import type { RootStackParamList } from '../App';
import { formatCurrency, formatPercent } from '../lib/formatters';
import { usePortfolio } from '../portfolio/context';

type Props = NativeStackScreenProps<RootStackParamList, 'Review'>;

export default function ReviewScreen({ navigation }: Props) {
  const { rebalanceReview, applyRebalance } = usePortfolio();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0B10" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Estas son las operaciones para alcanzar la nueva distribución objetivo.
        </Text>

        <View style={styles.tableCard}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerText, styles.colAsset]} numberOfLines={1}>
              Activo
            </Text>
            <Text style={[styles.headerText, styles.colActual]} numberOfLines={1}>
              Actual
            </Text>
            <Text style={[styles.headerText, styles.colTarget]} numberOfLines={1}>
              Objetivo
            </Text>
            <Text style={[styles.headerText, styles.colOp]} numberOfLines={1}>
              Operación
            </Text>
          </View>

          {rebalanceReview.map((op, index) => {
            const isBuy = op.action === 'buy';

            return (
              <View
                key={op.symbol}
                style={[
                  styles.row,
                  index === rebalanceReview.length - 1 && styles.rowLast,
                ]}
              >
                <View style={[styles.assetCell, styles.colAsset]}>
                  <View style={styles.iconWrap}>
                    <SvgXml xml={op.iconSvg} width={22} height={22} />
                  </View>
                  <Text style={styles.symbol}>{op.symbol}</Text>
                </View>
                <Text
                  style={[styles.percentText, styles.colActual]}
                  numberOfLines={1}
                >
                  {formatPercent(op.currentPercent)}
                </Text>
                <Text
                  style={[styles.percentText, styles.colTarget]}
                  numberOfLines={1}
                >
                  {formatPercent(op.targetPercent)}
                </Text>
                <View style={[styles.opCell, styles.colOp]}>
                  <View
                    style={[
                      styles.opBadge,
                      isBuy ? styles.buyBadge : styles.sellBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.opText,
                        isBuy ? styles.buyText : styles.sellText,
                      ]}
                    >
                      {isBuy
                        ? `↑ Comprar ${formatCurrency(op.amount)}`
                        : `↓ Vender ${formatCurrency(op.amount)}`}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => {
            applyRebalance();
            navigation.popToTop();
          }}
          style={({ pressed }) => [
            styles.applyButton,
            pressed && styles.applyButtonPressed,
          ]}
        >
          <Text style={styles.applyButtonText}>Aplicar rebalanceo</Text>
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
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 24,
  },
  subtitle: {
    color: '#D5D5E2',
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 22,
  },
  tableCard: {
    backgroundColor: '#13131A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#232330',
    overflow: 'hidden',
    marginBottom: 22,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1B1B24',
    paddingVertical: 13,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#242432',
  },
  headerText: {
    color: '#B5B5C7',
    fontSize: 12,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#20202C',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  colAsset: {
    flex: 1,
    minWidth: 64,
  },
  colActual: {
    width: 50,
    textAlign: 'right',
  },
  colTarget: {
    width: 52,
    textAlign: 'right',
  },
  colOp: {
    flex: 1.2,
    minWidth: 86,
    maxWidth: 132,
    textAlign: 'center',
  },
  assetCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconWrap: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  percentText: {
    color: '#E8E8F0',
    fontSize: 12.5,
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  opCell: {
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  opBadge: {
    width: '100%',
    minHeight: 32,
    borderRadius: 9,
    paddingVertical: 7,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sellBadge: {
    backgroundColor: '#3A1822',
  },
  buyBadge: {
    backgroundColor: '#133627',
  },
  opText: {
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '600',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  sellText: {
    color: '#F26D80',
  },
  buyText: {
    color: '#3FE08D',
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
  applyButton: {
    backgroundColor: '#6C56F5',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButtonPressed: {
    opacity: 0.85,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
