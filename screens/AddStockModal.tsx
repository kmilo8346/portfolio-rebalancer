import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Circle, Path, SvgXml } from 'react-native-svg';
import type { RootStackParamList } from '../App';
import { formatCurrency } from '../lib/formatters';
import { usePortfolio } from '../portfolio/context';

type Props = NativeStackScreenProps<RootStackParamList, 'AddStock'>;

export default function AddStockModal({ navigation }: Props) {
  const { searchAvailableStocks, addRebalanceStock } = usePortfolio();
  const [query, setQuery] = useState('');
  const visibleStocks = searchAvailableStocks(query);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0B10" />
      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
            <Circle
              cx={11}
              cy={11}
              r={7}
              stroke="#8E8EA6"
              strokeWidth={1.8}
            />
            <Path
              d="M20 20L16.2 16.2"
              stroke="#8E8EA6"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </Svg>
          <TextInput
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
            placeholder="Buscar activo..."
            placeholderTextColor="#7E7E96"
            autoFocus={false}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.listCard}>
          {visibleStocks.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No se encontraron activos</Text>
            </View>
          ) : (
            visibleStocks.map((stock, index) => (
              <View
                key={stock.symbol}
                style={[
                  styles.row,
                  index === visibleStocks.length - 1 && styles.rowLast,
                ]}
              >
                <View style={styles.assetCell}>
                  <View style={styles.iconCircle}>
                    <SvgXml xml={stock.iconSvg} width={34} height={34} />
                  </View>
                  <Text style={styles.symbol}>{stock.symbol}</Text>
                </View>
                <View style={styles.rightCell}>
                  <Text style={styles.price}>
                    {formatCurrency(stock.price)}
                  </Text>
                  <Pressable
                    onPress={() => {
                      addRebalanceStock(stock.symbol);
                      navigation.goBack();
                    }}
                    disabled={stock.isAdded}
                    style={({ pressed }) => [
                      styles.addButton,
                      stock.isAdded && styles.addButtonDisabled,
                      pressed && !stock.isAdded && styles.addButtonPressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.addButtonText,
                        stock.isAdded && styles.addButtonTextDisabled,
                      ]}
                    >
                      {stock.isAdded ? 'Agregado' : 'Agregar'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B10',
  },
  searchWrap: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  searchBox: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#151520',
    borderWidth: 1.2,
    borderColor: '#6C6694',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 0,
    outlineStyle: 'solid',
    outlineWidth: 0,
    outlineColor: 'transparent',
  },
  scroll: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  listCard: {
    backgroundColor: '#13131A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#232330',
    overflow: 'hidden',
  },
  emptyState: {
    paddingVertical: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: '#8E8EA6',
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#20202C',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  assetCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  rightCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  price: {
    color: '#B9B9CA',
    fontSize: 15,
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  addButton: {
    minWidth: 84,
    alignItems: 'center',
    backgroundColor: '#1D1D2B',
    borderWidth: 1,
    borderColor: '#3A3854',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addButtonDisabled: {
    backgroundColor: '#15151E',
    borderColor: '#252534',
  },
  addButtonPressed: {
    backgroundColor: '#2A2840',
  },
  addButtonText: {
    color: '#E8E6FF',
    fontSize: 13,
    fontWeight: '600',
  },
  addButtonTextDisabled: {
    color: '#6E6E85',
  },
});
