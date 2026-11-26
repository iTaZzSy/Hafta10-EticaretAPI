import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function UrunKarti({ urun, onPress }) {
  return (
    <Pressable
      style={styles.kart}
      onPress={onPress}
    >
      <Image
        source={{ uri: urun.thumbnail }}
        style={styles.resim}
        resizeMode="contain"
      />

      <View style={styles.bilgiler}>
        <Text style={styles.baslik} numberOfLines={2}>
          {urun.title}
        </Text>

        {/* Görev 1: Ürün kartına puan bilgisi eklendi */}
        <View style={styles.puanAlani}>
          <Text style={styles.puanMetni}>
            ⭐ {urun.rating ? urun.rating.toFixed(2) : '4.50'}
          </Text>
          <Text style={styles.kategoriMetni}>
            {urun.category}
          </Text>
        </View>

        <Text style={styles.fiyat}>
          ${urun.price.toFixed(2)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  resim: {
    width: 90,
    height: 90,
    marginRight: 12,
    borderRadius: 8,
    backgroundColor: '#f9fafb',
  },
  bilgiler: {
    flex: 1,
  },
  baslik: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  puanAlani: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  puanMetni: {
    fontSize: 12,
    fontWeight: '700',
    color: '#d97706',
  },
  kategoriMetni: {
    fontSize: 11,
    color: '#6b7280',
    textTransform: 'capitalize',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  fiyat: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2563eb',
  },
});
