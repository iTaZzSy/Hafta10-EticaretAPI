import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Pressable,
  TextInput,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import UrunKarti from '../components/UrunKarti';
import { useSepet } from '../context/SepetContext';

export default function AnaSayfa() {
  const router = useRouter();
  // Görev 2: Sepetteki toplam ürün adedine erişim için useSepet kullanıldı
  const { toplamAdet } = useSepet();

  const [urunler, setUrunler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [aramaMetni, setAramaMetni] = useState('');

  async function urunleriGetir(arama = '') {
    try {
      setYukleniyor(true);
      setHata('');

      const url = arama.trim().length > 0
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(arama)}`
        : 'https://dummyjson.com/products?limit=20';

      const cevap = await fetch(url);

      if (!cevap.ok) {
        throw new Error('Ürünler alınamadı.');
      }

      const veri = await cevap.json();
      setUrunler(veri.products || []);
    } catch (error) {
      setHata(error.message);
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    urunleriGetir();
  }, []);

  function handleArama(metin) {
    setAramaMetni(metin);
    if (metin.trim() === '') {
      urunleriGetir('');
    }
  }

  function handleAramaSubmit() {
    urunleriGetir(aramaMetni);
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom', 'left', 'right']}
    >
      {/* Üst Alan & Sepet Butonu */}
      <View style={styles.ustAlan}>
        <View style={styles.baslikAlani}>
          <Text style={styles.baslik}>
            E-Ticaret Mağazam
          </Text>
          <Text style={styles.altBaslik}>
            Kaliteli Ürünler & Hızlı Teslimat
          </Text>
        </View>

        {/* Görev 2: Sepet butonunda toplam ürün adedi gösterimi */}
        <Pressable
          style={styles.sepetButon}
          onPress={() => router.push('/sepet')}
        >
          <Text style={styles.butonYazi}>
            Sepetim ({toplamAdet})
          </Text>
        </Pressable>
      </View>

      {/* Görev 4 (Ek Çalışma): Ürün Arama Çubuğu */}
      <View style={styles.aramaAlani}>
        <TextInput
          style={styles.aramaGirdisi}
          placeholder="Ürün ara... (ör. phone, mascara, perfume)"
          placeholderTextColor="#9ca3af"
          value={aramaMetni}
          onChangeText={handleArama}
          onSubmitEditing={handleAramaSubmit}
          returnKeyType="search"
        />
        {aramaMetni.length > 0 && (
          <Pressable
            style={styles.temizleButon}
            onPress={() => {
              setAramaMetni('');
              urunleriGetir('');
            }}
          >
            <Text style={styles.temizleYazi}>✕</Text>
          </Pressable>
        )}
      </View>

      {/* İçerik / Yükleme / Hata / Liste */}
      {yukleniyor ? (
        <View style={styles.yukleme}>
          <ActivityIndicator
            size="large"
            color="#2563eb"
          />
          <Text style={styles.yuklemeYazi}>Ürünler yükleniyor...</Text>
        </View>
      ) : hata ? (
        <View style={styles.mesajAlani}>
          <Text style={styles.hata}>{hata}</Text>

          <Pressable
            style={styles.tekrarButon}
            onPress={() => urunleriGetir(aramaMetni)}
          >
            <Text style={styles.butonYazi}>
              Tekrar Dene
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={urunler}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.liste}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.bosListe}>
              <Text style={styles.bosYazi}>Gösterilecek ürün bulunamadı.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <UrunKarti
              urun={item}
              onPress={() =>
                router.push(`/urun/${item.id}`)
              }
            />
          )}
        />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  baslikAlani: {
    flex: 1,
  },
  baslik: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  altBaslik: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  sepetButon: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  butonYazi: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  aramaAlani: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 12,
  },
  aramaGirdisi: {
    flex: 1,
    height: 42,
    fontSize: 14,
    color: '#111827',
  },
  temizleButon: {
    padding: 6,
  },
  temizleYazi: {
    fontSize: 14,
    color: '#9ca3af',
  },
  liste: {
    paddingHorizontal: 16,
    paddingBottom: 24,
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
    alignItems: 'center',
    marginTop: 60,
    padding: 16,
  },
  hata: {
    color: '#dc2626',
    marginBottom: 16,
    textAlign: 'center',
    fontSize: 15,
  },
  tekrarButon: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  bosListe: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  bosYazi: {
    fontSize: 15,
    color: '#6b7280',
  },
});
