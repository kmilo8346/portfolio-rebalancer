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
import Svg, { Circle, Path } from 'react-native-svg';
import type { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Review'>;

export default function ReviewScreen({ navigation }: Props) {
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

          <View style={styles.row}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.iconWrap}>
                <Svg width={22} height={15} viewBox="0 0 36 24" fill="none">
                  <Path
                    d="M10.5 5C6.5 5 4 8.4 4 12.2C4 16 6.4 19 9.5 19C12.2 19 14.3 16.5 18 11.5C21.7 6.5 23.8 5 26.5 5C29.6 5 32 8 32 11.8C32 15.6 29.5 19 25.5 19C22.7 19 20.6 16.6 18 13C15.4 9.4 13.3 5 10.5 5Z"
                    stroke="#1D7BF2"
                    strokeWidth={3.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
              <Text style={styles.symbol}>META</Text>
            </View>
            <Text style={[styles.percentText, styles.colActual]}>50.0%</Text>
            <Text style={[styles.percentText, styles.colTarget]}>40.0%</Text>
            <View style={[styles.opCell, styles.colOp]}>
              <View style={[styles.opBadge, styles.sellBadge]}>
                <Text style={[styles.opText, styles.sellText]}>
                  ↓ Vender $1,000
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.iconWrap}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"
                    fill="#FFFFFF"
                  />
                </Svg>
              </View>
              <Text style={styles.symbol}>AAPL</Text>
            </View>
            <Text style={[styles.percentText, styles.colActual]}>30.0%</Text>
            <Text style={[styles.percentText, styles.colTarget]}>40.0%</Text>
            <View style={[styles.opCell, styles.colOp]}>
              <View style={[styles.opBadge, styles.buyBadge]}>
                <Text style={[styles.opText, styles.buyText]}>
                  ↑ Comprar $1,000
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.iconWrap}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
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
              <Text style={styles.symbol}>TSLA</Text>
            </View>
            <Text style={[styles.percentText, styles.colActual]}>20.0%</Text>
            <Text style={[styles.percentText, styles.colTarget]}>0.0%</Text>
            <View style={[styles.opCell, styles.colOp]}>
              <View style={[styles.opBadge, styles.sellBadge]}>
                <Text style={[styles.opText, styles.sellText]}>
                  ↓ Vender $2,000
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.row, styles.rowLast]}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={[styles.iconWrap, styles.iconNvda]}>
                <Svg width={18} height={14} viewBox="0 0 28 20" fill="none">
                  <Path
                    d="M2 10C6 4 12 2 20 4C15 6 12 8 11 10C13 12 16 13 21 12C17 16 10 17 2 10Z"
                    fill="#0B0B10"
                  />
                  <Circle cx={15} cy={9.5} r={2.2} fill="#76B900" />
                </Svg>
              </View>
              <Text style={styles.symbol}>NVDA</Text>
            </View>
            <Text style={[styles.percentText, styles.colActual]}>0.0%</Text>
            <Text style={[styles.percentText, styles.colTarget]}>20.0%</Text>
            <View style={[styles.opCell, styles.colOp]}>
              <View style={[styles.opBadge, styles.buyBadge]}>
                <Text style={[styles.opText, styles.buyText]}>
                  ↑ Comprar $2,000
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={[styles.summaryRow, styles.summaryRowBorder]}>
            <Text style={styles.summaryLabel}>Total compras</Text>
            <Text style={[styles.summaryValue, styles.buyTotal]}>
              +$3,000.00
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total ventas</Text>
            <Text style={[styles.summaryValue, styles.sellTotal]}>
              −$3,000.00
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => navigation.popToTop()}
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
    minWidth: 74,
  },
  colActual: {
    width: 46,
    textAlign: 'right',
  },
  colTarget: {
    width: 58,
    textAlign: 'right',
  },
  colOp: {
    flex: 1.2,
    minWidth: 112,
    maxWidth: 132,
    textAlign: 'center',
  },
  assetCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconWrap: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconNvda: {
    backgroundColor: '#76B900',
    borderRadius: 5,
  },
  symbol: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  percentText: {
    color: '#E8E8F0',
    fontSize: 13,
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
  summaryCard: {
    backgroundColor: '#15151E',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#252534',
    paddingHorizontal: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  summaryRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#232332',
  },
  summaryLabel: {
    color: '#ECECF4',
    fontSize: 16,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 17,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  buyTotal: {
    color: '#3FE08D',
  },
  sellTotal: {
    color: '#F26D80',
  },
  footer: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#0B0B10',
  },
  applyButton: {
    height: 56,
    borderRadius: 14,
    backgroundColor: '#6C5CE7',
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
    letterSpacing: 0.2,
  },
});
