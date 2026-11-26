import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useSepet } from '../context/SepetContext';

export default function SepetSayfasi() {
  const router = useRouter();

  // Context API'den sepet verileri ve aksiyonları alındı
  const {
    sepet,
    urunSil,
    adetArtir,
    adetAzalt,
    toplamTutar,
    toplamAdet,
  } = useSepet();

  function sepetUrunuGoster({ item }) {
    return (
      <View style={styles.kart}>
        <Image
          source={{ uri: item.thumbnail }}
          style={styles.resim}
          resizeMode="contain"
        />

        <View style={styles.bilgiler}>
          <Text style={styles.urunAdi} numberOfLines={2}>
            {item.title}
          </Text>

          <Text style={styles.fiyat}>
            ${item.price.toFixed(2)}
          </Text>

          <View style={styles.adetAlani}>
            <Pressable
              style={styles.adetButon}
              onPress={() => adetAzalt(item.id)}
            >
              <Text style={styles.adetButonYazi}>−</Text>
            </Pressable>

            <Text style={styles.adet}>
              {item.adet}
            </Text>

            <Pressable
              style={styles.adetButon}
              onPress={() => adetArtir(item.id)}
            >
              <Text style={styles.adetButonYazi}>+</Text>
            </Pressable>
          </View>

          <Pressable onPress={() => urunSil(item.id)}>
            <Text style={styles.sil}>
              🗑️ Ürünü Sil
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom', 'left', 'right']}
    >
      {/* Üst Alan */}
      <View style={styles.ustAlan}>
        <Text style={styles.baslik}>Sepetim</Text>
        <Text style={styles.altBaslik}>
          Toplam ürün adedi: {toplamAdet}
        </Text>
      </View>

      {/* Sepet Durumu (Boş veya Dolu) */}
      {sepet.length === 0 ? (
        <View style={styles.bosSepet}>
          <Text style={styles.bosSimge}>🛒</Text>
          <Text style={styles.bosYazi}>
            Sepetiniz henüz boş.
          </Text>
          <Text style={styles.bosAltYazi}>
            Alışverişe başlamak için ürünler listesine göz atabilirsiniz.
          </Text>

          <Pressable
            style={styles.alisverisButon}
            onPress={() => router.navigate('/')}
          >
            <Text style={styles.butonYazi}>
              Alışverişe Dön
            </Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={sepet}
            keyExtractor={(item) => item.id.toString()}
            renderItem={sepetUrunuGoster}
            contentContainerStyle={styles.liste}
            showsVerticalScrollIndicator={false}
          />

          {/* Alt Toplam ve Sipariş Alanı */}
          <View style={styles.altAlan}>
            <View style={styles.toplamKutusu}>
              <Text style={styles.toplamBaslik}>Ödenecek Tutar</Text>
              <Text style={styles.toplam}>
                ${toplamTutar.toFixed(2)}
              </Text>
            </View>

            <Pressable
              style={styles.alisverisButon}
              onPress={() => router.navigate('/')}
            >
              <Text style={styles.butonYazi}>
                Alışverişe Devam Et
              </Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  ustAlan: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  baslik: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  altBaslik: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  liste: {
    padding: 16,
    paddingBottom: 20,
  },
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
    width: 85,
    height: 85,
    marginRight: 14,
    borderRadius: 8,
    backgroundColor: '#f9fafb',
  },
  bilgiler: {
    flex: 1,
  },
  urunAdi: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  fiyat: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  adetAlani: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  adetButon: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
  },
  adetButonYazi: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  adet: {
    fontSize: 15,
    fontWeight: 'bold',
    marginHorizontal: 14,
    color: '#111827',
  },
  sil: {
    color: '#dc2626',
    fontWeight: '600',
    fontSize: 13,
  },
  altAlan: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 4,
  },
  toplamKutusu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  toplamBaslik: {
    fontSize: 16,
    color: '#4b5563',
    fontWeight: '500',
  },
  toplam: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  alisverisButon: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  butonYazi: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  bosSepet: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  bosSimge: {
    fontSize: 54,
    marginBottom: 16,
  },
  bosYazi: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  bosAltYazi: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
    maxWidth: 280,
  },
});
