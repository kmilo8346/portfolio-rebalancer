import { NativeStackScreenProps } from '@react-navigation/native-stack';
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
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'AddStock'>;

export default function AddStockModal({ navigation }: Props) {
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
            style={styles.searchInput}
            placeholder="Buscar activo..."
            placeholderTextColor="#7E7E96"
            autoFocus={false}
            autoCapitalize="characters"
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
          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconCircleDark]}>
                <Svg width={24} height={16} viewBox="0 0 36 24" fill="none">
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
            <View style={styles.rightCell}>
              <Text style={styles.price}>$500.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={styles.iconCircle}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"
                    fill="#FFFFFF"
                  />
                </Svg>
              </View>
              <Text style={styles.symbol}>AAPL</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$225.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={styles.iconCircle}>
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
              <Text style={styles.symbol}>TSLA</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$250.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconNvda]}>
                <Svg width={22} height={16} viewBox="0 0 28 20" fill="none">
                  <Path
                    d="M2 10C6 4 12 2 20 4C15 6 12 8 11 10C13 12 16 13 21 12C17 16 10 17 2 10Z"
                    fill="#0B0B10"
                  />
                  <Circle cx={15} cy={9.5} r={2.2} fill="#76B900" />
                </Svg>
              </View>
              <Text style={styles.symbol}>NVDA</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$135.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconCircleDark]}>
                <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
                  <Rect x={1} y={1} width={8} height={8} fill="#F25022" />
                  <Rect x={11} y={1} width={8} height={8} fill="#7FBA00" />
                  <Rect x={1} y={11} width={8} height={8} fill="#00A4EF" />
                  <Rect x={11} y={11} width={8} height={8} fill="#FFB900" />
                </Svg>
              </View>
              <Text style={styles.symbol}>MSFT</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$420.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconAmzn]}>
                <Text style={styles.iconLetterDark}>a</Text>
              </View>
              <Text style={styles.symbol}>AMZN</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$210.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconGoogl]}>
                <Text style={styles.iconLetterLight}>G</Text>
              </View>
              <Text style={styles.symbol}>GOOGL</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$185.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconNflx]}>
                <Text style={styles.iconLetterLight}>N</Text>
              </View>
              <Text style={styles.symbol}>NFLX</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$890.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconBrk]}>
                <Text style={styles.iconLetterSmall}>BH</Text>
              </View>
              <Text style={styles.symbol}>BRK.B</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$460.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>

          <View style={[styles.row, styles.rowLast]}>
            <View style={styles.assetCell}>
              <View style={[styles.iconCircle, styles.iconVisa]}>
                <Text style={styles.iconLetterLight}>V</Text>
              </View>
              <Text style={styles.symbol}>V</Text>
            </View>
            <View style={styles.rightCell}>
              <Text style={styles.price}>$310.00</Text>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [
                  styles.addButton,
                  pressed && styles.addButtonPressed,
                ]}
              >
                <Text style={styles.addButtonText}>Agregar</Text>
              </Pressable>
            </View>
          </View>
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
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleDark: {
    backgroundColor: '#1A1E2E',
    borderWidth: 1,
    borderColor: '#262B40',
  },
  iconNvda: {
    backgroundColor: '#76B900',
    borderRadius: 8,
  },
  iconAmzn: {
    backgroundColor: '#FF9900',
  },
  iconGoogl: {
    backgroundColor: '#2563EB',
  },
  iconNflx: {
    backgroundColor: '#E50914',
  },
  iconBrk: {
    backgroundColor: '#2D3748',
  },
  iconVisa: {
    backgroundColor: '#1A1F71',
  },
  iconLetterLight: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  iconLetterDark: {
    color: '#0B0B10',
    fontSize: 18,
    fontWeight: '800',
  },
  iconLetterSmall: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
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
    backgroundColor: '#1D1D2B',
    borderWidth: 1,
    borderColor: '#3A3854',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addButtonPressed: {
    backgroundColor: '#2A2840',
  },
  addButtonText: {
    color: '#E8E6FF',
    fontSize: 13,
    fontWeight: '600',
  },
});
