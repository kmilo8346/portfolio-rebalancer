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
import Svg, { Circle, Path, SvgXml } from 'react-native-svg';
import type { RootStackParamList } from '../App';
import { formatPercent } from '../lib/formatters';
import { usePortfolio } from '../portfolio/context';

type Props = NativeStackScreenProps<RootStackParamList, 'Rebalance'>;

export default function RebalanceScreen({ navigation }: Props) {
  const {
    rebalanceItems,
    rebalanceTotalPercent,
    hasRebalanceChanges,
    incrementRebalanceTarget,
    decrementRebalanceTarget,
  } = usePortfolio();
  const isTotalValid = rebalanceTotalPercent.toDecimalPlaces(10).eq(100);
  const canReview = isTotalValid && hasRebalanceChanges;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0B10" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Ajusta la distribución objetivo de tu portafolio.{'\n'}Debe sumar
          100%.
        </Text>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerText, styles.colAsset]}>Activo</Text>
            <Text style={[styles.headerText, styles.colCurrent]}>Actual</Text>
            <Text style={[styles.headerText, styles.colTargetHeader]}>
              Objetivo
            </Text>
          </View>

          {rebalanceItems.map((item, index) => (
            <View
              key={item.symbol}
              style={[
                styles.row,
                index === rebalanceItems.length - 1 && styles.rowLast,
              ]}
            >
              <View style={[styles.assetCell, styles.colAsset]}>
                <View style={styles.assetIconWrap}>
                  <SvgXml xml={item.iconSvg} width={28} height={28} />
                </View>
                <Text style={styles.assetSymbol}>{item.symbol}</Text>
              </View>
              <Text style={[styles.currentText, styles.colCurrent]}>
                {formatPercent(item.currentPercent)}
              </Text>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => decrementRebalanceTarget(item.symbol)}
                  disabled={item.targetPercent.lte(0)}
                  style={({ pressed }) => [
                    styles.stepperBtn,
                    item.targetPercent.lte(0) && styles.stepperBtnDisabled,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.stepperBtnText}>−</Text>
                </Pressable>
                <Text style={styles.stepperValue}>
                  {formatPercent(item.targetPercent)}
                </Text>
                <Pressable
                  onPress={() => incrementRebalanceTarget(item.symbol)}
                  disabled={item.targetPercent.gte(100)}
                  style={({ pressed }) => [
                    styles.stepperBtn,
                    item.targetPercent.gte(100) && styles.stepperBtnDisabled,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.stepperBtnText}>+</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        <Pressable
          onPress={() => navigation.navigate('AddStock')}
          style={({ pressed }) => [
            styles.addAssetButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
            <Circle
              cx={12}
              cy={12}
              r={9.5}
              stroke="#B6AAFF"
              strokeWidth={1.8}
            />
            <Path
              d="M12 8V16M8 12H16"
              stroke="#B6AAFF"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </Svg>
          <Text style={styles.addAssetText}>Agregar activo</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total asignado</Text>
          <View style={styles.totalRight}>
            <Text
              style={
                isTotalValid ? styles.totalValueValid : styles.totalValueError
              }
            >
              {formatPercent(rebalanceTotalPercent)}
            </Text>
            {!isTotalValid && (
              <View style={styles.errorBadge}>
                <Text style={styles.errorBadgeText}>!</Text>
              </View>
            )}
          </View>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Review')}
          disabled={!canReview}
          style={({ pressed }) => [
            styles.reviewButton,
            canReview && styles.reviewButtonValid,
            pressed && canReview && styles.buttonPressed,
          ]}
        >
          <Text
            style={[
              styles.reviewButtonText,
              canReview && styles.reviewButtonTextValid,
            ]}
          >
            Revisar cambios
          </Text>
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
    paddingTop: 12,
    paddingBottom: 24,
  },
  subtitle: {
    color: '#D4D4E0',
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 24,
  },
  table: {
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
    backgroundColor: '#1A1A24',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#232330',
  },
  headerText: {
    color: '#B8B8CC',
    fontSize: 14,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#20202C',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  colAsset: {
    flex: 1.05,
  },
  colCurrent: {
    flex: 0.75,
    textAlign: 'center',
  },
  colTargetHeader: {
    width: 140,
    textAlign: 'center',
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
    marginRight: 8,
  },
  assetSymbol: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  currentText: {
    color: '#E8E8F0',
    fontSize: 14,
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  stepper: {
    width: 140,
    height: 40,
    backgroundColor: '#181822',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3A3A4E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  stepperBtn: {
    width: 28,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtnDisabled: {
    opacity: 0.3,
  },
  stepperBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '400',
    lineHeight: 22,
  },
  stepperValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  addAssetButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: '#0E0E16',
    borderWidth: 1.5,
    borderColor: '#7B6BF2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  addAssetText: {
    color: '#D9D2FF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    backgroundColor: '#0B0B10',
  },
  totalCard: {
    backgroundColor: '#14141C',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#282838',
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  totalLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  totalRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  totalValueValid: {
    color: '#3FE08D',
    fontSize: 18,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  totalValueError: {
    color: '#E05A66',
    fontSize: 18,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  errorBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E05A66',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBadgeText: {
    color: '#14141C',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 17,
  },
  reviewButton: {
    backgroundColor: '#3D3763',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewButtonValid: {
    backgroundColor: '#6C56F5',
  },
  reviewButtonText: {
    color: '#B5B2E6',
    fontSize: 18,
    fontWeight: '600',
  },
  reviewButtonTextValid: {
    color: '#FFFFFF',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
