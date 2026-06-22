import React, {useMemo, useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppScreen} from '../components/AppScreen';
import {BackLink, ChipButton, PrimaryButton} from '../components/Buttons';
import {useCart} from '../components/CartContext';
import {PageTitle} from '../components/SectionHeader';
import {menuCategories, menuItems} from '../data/resortData';
import type {MenuStackParamList} from '../navigation/types';
import type {MenuCategoryId, MenuItem} from '../types';
import {colors, radius} from '../theme';

type MenuProps = NativeStackScreenProps<MenuStackParamList, 'MenuHome'>;
type CartProps = NativeStackScreenProps<MenuStackParamList, 'Cart'>;
type OrderPlacedProps = NativeStackScreenProps<
  MenuStackParamList,
  'OrderPlaced'
>;

export function MenuScreen({navigation}: MenuProps) {
  const [category, setCategory] = useState<MenuCategoryId>('starters');
  const {addItem, count} = useCart();
  const visibleItems = useMemo(
    () => menuItems.filter(item => item.categoryId === category),
    [category],
  );

  return (
    <AppScreen>
      <View style={styles.headerRow}>
        <PageTitle>Menu</PageTitle>
        <Pressable onPress={() => navigation.navigate('Cart')} style={styles.cartPill}>
          <Text style={styles.cartText}>Cart</Text>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{count}</Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.categories}>
        {menuCategories.map(item => (
          <ChipButton
            key={item.id}
            title={item.title}
            active={category === item.id}
            onPress={() => setCategory(item.id)}
            style={styles.categoryChip}
          />
        ))}
      </View>

      <View style={styles.list}>
        {visibleItems.map(item => (
          <MenuItemRow key={item.id} item={item} onAdd={() => addItem(item)} />
        ))}
      </View>
    </AppScreen>
  );
}

function MenuItemRow({item, onAdd}: {item: MenuItem; onAdd: () => void}) {
  return (
    <View style={styles.menuRow}>
      <Image source={item.image} style={styles.menuImage} />
      <View style={styles.menuText}>
        <Text style={styles.itemTitle}>{item.name}</Text>
        <Text style={styles.bodyText} numberOfLines={1}>
          {item.ingredients}
        </Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
      <PrimaryButton title="Add" onPress={onAdd} style={styles.addButton} />
    </View>
  );
}

export function CartScreen({navigation}: CartProps) {
  const {lines, subtotal, increment, decrement, clear} = useCart();

  const submitOrder = () => {
    clear();
    navigation.navigate('OrderPlaced');
  };

  return (
    <AppScreen>
      <View style={styles.detailHeader}>
        <BackLink onPress={navigation.goBack} />
        <Text style={styles.cartTitle}>Your Cart</Text>
      </View>

      {lines.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.successIcon}>🍽️</Text>
          <Text style={styles.emptyTitle}>Cart is empty</Text>
          <Text style={styles.bodyText}>Add menu items to place an order.</Text>
        </View>
      ) : (
        <View style={styles.cartList}>
          {lines.map(line => (
            <View key={line.item.id} style={styles.cartLine}>
              <Image source={line.item.image} style={styles.cartImage} />
              <View style={styles.cartLineText}>
                <Text style={styles.itemTitle}>{line.item.name}</Text>
                <Text style={styles.price}>${line.item.price}</Text>
              </View>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => decrement(line.item.id)}
                  style={styles.stepButton}>
                  <Text style={styles.stepText}>−</Text>
                </Pressable>
                <Text style={styles.qty}>{line.quantity}</Text>
                <Pressable
                  onPress={() => increment(line.item.id)}
                  style={styles.stepButton}>
                  <Text style={styles.stepText}>+</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.cartFooter}>
        <View style={styles.subtotal}>
          <Text style={styles.subtotalText}>Subtotal</Text>
          <Text style={styles.subtotalAmount}>${subtotal}</Text>
        </View>
        <PrimaryButton
          title="Submit Order"
          onPress={submitOrder}
          disabled={lines.length === 0}
        />
      </View>
    </AppScreen>
  );
}

export function OrderPlacedScreen({navigation}: OrderPlacedProps) {
  return (
    <AppScreen scroll={false}>
      <View style={styles.successWrap}>
        <View style={styles.successCard}>
          <View style={styles.successCircle}>
            <Text style={styles.successCheck}>✓</Text>
          </View>
          <Text style={styles.successTitle}>Order Placed</Text>
          <Text style={styles.successText}>
            Your order has been sent to the kitchen. Expected delivery in 25-35
            minutes.
          </Text>
        </View>
        <PrimaryButton
          title="Done"
          onPress={() => navigation.navigate('MenuHome')}
          style={styles.doneButton}
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  cartPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 18,
    backgroundColor: colors.panel,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  cartText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  cartBadge: {
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: colors.gold,
    paddingHorizontal: 5,
  },
  cartBadgeText: {
    color: '#090b10',
    fontSize: 11,
    fontWeight: '900',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  categoryChip: {
    minWidth: 76,
  },
  list: {
    gap: 10,
  },
  menuRow: {
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 12,
    gap: 12,
  },
  menuImage: {
    width: 58,
    height: 58,
    borderRadius: radius.sm,
  },
  menuText: {
    flex: 1,
  },
  itemTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
  },
  bodyText: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  price: {
    marginTop: 6,
    color: colors.gold,
    fontSize: 13,
    fontWeight: '900',
  },
  addButton: {
    minHeight: 38,
    minWidth: 54,
    paddingHorizontal: 12,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  cartTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
  },
  cartList: {
    gap: 10,
  },
  cartLine: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    padding: 10,
    gap: 12,
  },
  cartImage: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
  },
  cartLineText: {
    flex: 1,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.panelMuted,
  },
  stepText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  qty: {
    minWidth: 18,
    color: colors.text,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '900',
  },
  cartFooter: {
    marginTop: 'auto',
    gap: 16,
    paddingTop: 24,
  },
  subtotal: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    paddingHorizontal: 18,
  },
  subtotalText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  subtotalAmount: {
    color: colors.gold,
    fontSize: 16,
    fontWeight: '900',
  },
  emptyCard: {
    alignItems: 'center',
    borderRadius: radius.lg,
    backgroundColor: colors.panel,
    padding: 26,
  },
  emptyTitle: {
    marginTop: 12,
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
  },
  successWrap: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  successCard: {
    alignItems: 'center',
    borderRadius: radius.lg,
    backgroundColor: colors.panel,
    padding: 32,
  },
  successCircle: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 29,
    backgroundColor: colors.gold,
  },
  successIcon: {
    fontSize: 30,
  },
  successCheck: {
    color: '#090b10',
    fontSize: 28,
    fontWeight: '900',
  },
  successTitle: {
    marginTop: 18,
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
  },
  successText: {
    marginTop: 18,
    color: colors.muted,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22,
  },
  doneButton: {
    marginTop: 0,
  },
});
