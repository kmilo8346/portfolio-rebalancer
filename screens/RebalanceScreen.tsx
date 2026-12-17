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

type Props = NativeStackScreenProps<RootStackParamList, 'Rebalance'>;

export default function RebalanceScreen({ navigation }: Props) {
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

          <View style={styles.row}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.assetIconWrap}>
                <Svg width={26} height={18} viewBox="0 0 36 24" fill="none">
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
            <Text style={[styles.currentText, styles.colCurrent]}>50.0%</Text>
            <View style={styles.stepper}>
              <Pressable style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepperValue}>40.0%</Text>
              <Pressable style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>+</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.assetIconWrap}>
                <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"
                    fill="#FFFFFF"
                  />
                </Svg>
              </View>
              <Text style={styles.assetSymbol}>AAPL</Text>
            </View>
            <Text style={[styles.currentText, styles.colCurrent]}>30.0%</Text>
            <View style={styles.stepper}>
              <Pressable style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepperValue}>40.0%</Text>
              <Pressable style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>+</Text>
              </Pressable>
            </View>
          </View>

          <View style={[styles.row, styles.rowLast]}>
            <View style={[styles.assetCell, styles.colAsset]}>
              <View style={styles.assetIconWrap}>
                <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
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
            <Text style={[styles.currentText, styles.colCurrent]}>20.0%</Text>
            <View style={styles.stepper}>
              <Pressable style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepperValue}>0.0%</Text>
              <Pressable style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>+</Text>
              </Pressable>
            </View>
          </View>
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
            <Text style={styles.totalValueError}>80.0%</Text>
            <View style={styles.errorBadge}>
              <Text style={styles.errorBadgeText}>!</Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Review')}
          style={({ pressed }) => [
            styles.reviewButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.reviewButtonText}>Revisar cambios</Text>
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
    flex: 1.15,
  },
  colCurrent: {
    flex: 0.7,
    textAlign: 'center',
  },
  colTargetHeader: {
    width: 132,
    textAlign: 'center',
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
  currentText: {
    color: '#E8E8F0',
    fontSize: 15,
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  stepper: {
    width: 132,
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
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '400',
    lineHeight: 22,
  },
  stepperValue: {
    color: '#FFFFFF',
    fontSize: 15,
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
  reviewButtonText: {
    color: '#B5B2E6',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
