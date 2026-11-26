import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Stack,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import { useSepet } from '../../context/SepetContext';

export default function UrunDetay() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Context API'den sepete ürün ekleme fonksiyonu alındı
  const { sepeteEkle } = useSepet();

  const [urun, setUrun] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  useEffect(() => {
    let aktif = true;

    async function urunGetir() {
      try {
        setYukleniyor(true);
        setHata('');
        setUrun(null);

        const cevap = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!cevap.ok) {
          throw new Error('Ürün bulunamadı.');
        }

        const veri = await cevap.json();

        if (aktif) {
          setUrun(veri);
        }
      } catch (error) {
        if (aktif) {
          setHata(error.message);
        }
      } finally {
        if (aktif) {
          setYukleniyor(false);
        }
      }
    }

    if (id) {
      urunGetir();
    }

    return () => {
      aktif = false;
    };
  }, [id]);

  // Görev 3: İndirimli fiyatı hesaplayın
  // Formül: İndirimliFiyat = Fiyat * (1 - İndirimOranı / 100)
  const indirimOrani = urun?.discountPercentage || 0;
  const normalFiyat = urun?.price || 0;
  const indirimliFiyat = normalFiyat * (1 - indirimOrani / 100);

  return (
    <>
      {/* Fragment kullanılarak Stack.Screen ve SafeAreaView gereksiz View eklenmeden gruplandı */}
      <Stack.Screen
        options={{
          title: urun ? urun.title : 'Ürün Detayı',
        }}
      />

      <SafeAreaView
        style={styles.container}
        edges={['bottom', 'left', 'right']}
      >
        {yukleniyor ? (
          <View style={styles.yukleme}>
            <ActivityIndicator
              size="large"
              color="#2563eb"
            />
            <Text style={styles.yuklemeYazi}>Ürün detayı yükleniyor...</Text>
          </View>
        ) : hata ? (
          <View style={styles.mesajAlani}>
            <Text style={styles.hata}>{hata}</Text>
            <Pressable
              style={styles.geriButon}
              onPress={() => router.back()}
            >
              <Text style={styles.butonYazi}>Geri Dön</Text>
            </Pressable>
          </View>
        ) : urun ? (
          <ScrollView
            contentContainerStyle={styles.icerik}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.resimKapsayici}>
              <Image
                source={{ uri: urun.thumbnail }}
                style={styles.resim}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.baslik}>
              {urun.title}
            </Text>

            {/* Görev 3: Fiyat & İndirim Alanı */}
            <View style={styles.fiyatKutusu}>
              <View style={styles.fiyatSatiri}>
                <Text style={styles.indirimliFiyat}>
                  ${indirimliFiyat.toFixed(2)}
                </Text>
                <Text style={styles.eskiFiyat}>
                  ${normalFiyat.toFixed(2)}
                </Text>
                <View style={styles.indirimRozeti}>
                  <Text style={styles.indirimRozetMetni}>
                    %{indirimOrani.toFixed(0)} İNDİRİM
                  </Text>
                </View>
              </View>
              <Text style={styles.indirimBilgi}>
                Tasarrufunuz: ${(normalFiyat - indirimliFiyat).toFixed(2)}
              </Text>
            </View>

            {/* Bilgi Etiketleri */}
            <View style={styles.etiketSatiri}>
              <View style={styles.etiket}>
                <Text style={styles.etiketBaslik}>Kategori</Text>
                <Text style={styles.etiketDeger}>{urun.category}</Text>
              </View>
              <View style={styles.etiket}>
                <Text style={styles.etiketBaslik}>Puan</Text>
                <Text style={styles.etiketDeger}>⭐ {urun.rating}</Text>
              </View>
              <View style={styles.etiket}>
                <Text style={styles.etiketBaslik}>Stok</Text>
                <Text style={styles.etiketDeger}>{urun.stock || 'Mevcut'}</Text>
              </View>
            </View>

            <Text style={styles.aciklamaBaslik}>
              Ürün Açıklaması
            </Text>

            <Text style={styles.aciklama}>
              {urun.description}
            </Text>

            {/* Sepete Ekle Butonu */}
            <Pressable
              style={styles.buton}
              onPress={() => {
                sepeteEkle(urun);
                router.push('/sepet');
              }}
            >
              <Text style={styles.butonYazi}>
                🛒 Sepete Ekle
              </Text>
            </Pressable>
          </ScrollView>
        ) : (
          <View style={styles.mesajAlani}>
            <Text style={styles.hata}>
              Ürün bilgisi bulunamadı.
            </Text>
          </View>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  yukleme: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  yuklemeYazi: {
    fontSize: 14,
    color: '#6b7280',
  },
  mesajAlani: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icerik: {
    padding: 20,
    paddingBottom: 35,
  },
  resimKapsayici: {
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    alignItems: 'center',
  },
  resim: {
    width: '100%',
    height: 240,
  },
  baslik: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 14,
  },
  fiyatKutusu: {
    backgroundColor: '#eff6ff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  fiyatSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  indirimliFiyat: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  eskiFiyat: {
    fontSize: 17,
    color: '#9ca3af',
    textDecorationLine: 'line-through',
  },
  indirimRozeti: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  indirimRozetMetni: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  indirimBilgi: {
    fontSize: 12,
    color: '#1e40af',
    marginTop: 4,
    fontWeight: '500',
  },
  etiketSatiri: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  etiket: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  etiketBaslik: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 2,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  etiketDeger: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    textTransform: 'capitalize',
  },
  aciklamaBaslik: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111827',
  },
  aciklama: {
    fontSize: 15,
    lineHeight: 24,
    color: '#374151',
    marginBottom: 25,
  },
  buton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  geriButon: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  butonYazi: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hata: {
    fontSize: 16,
    color: '#dc2626',
    textAlign: 'center',
  },
});
