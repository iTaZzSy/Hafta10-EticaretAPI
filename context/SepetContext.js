import React, { createContext, useContext, useState } from 'react';

// Sepet verilerini tüm sayfalarda paylaşmak için Context oluşturuldu
const SepetContext = createContext(null);

export function SepetProvider({ children }) {
  // Sepet state'i başlangıçta boş dizi olarak tutulur
  const [sepet, setSepet] = useState([]);

  // Sepete ürün ekleme fonksiyonu (mevcutsa adedi artırır, yoksa yeni ekler)
  function sepeteEkle(urun) {
    setSepet((eskiSepet) => {
      const mevcutUrun = eskiSepet.find((item) => item.id === urun.id);

      if (mevcutUrun) {
        return eskiSepet.map((item) =>
          item.id === urun.id
            ? { ...item, adet: item.adet + 1 }
            : item
        );
      }

      return [
        ...eskiSepet,
        { ...urun, adet: 1 },
      ];
    });
  }

  // Sepetten belirli bir ürünü silme
  function urunSil(id) {
    setSepet((eskiSepet) =>
      eskiSepet.filter((item) => item.id !== id)
    );
  }

  // Ürün adedini 1 artırma
  function adetArtir(id) {
    setSepet((eskiSepet) =>
      eskiSepet.map((item) =>
        item.id === id
          ? { ...item, adet: item.adet + 1 }
          : item
      )
    );
  }

  // Ürün adedini 1 azaltma (en az 1 olacak şekilde)
  function adetAzalt(id) {
    setSepet((eskiSepet) =>
      eskiSepet.map((item) =>
        item.id === id
          ? { ...item, adet: Math.max(1, item.adet - 1) }
          : item
      )
    );
  }

  // Toplam tutar hesabı (reduce ile)
  const toplamTutar = sepet.reduce(
    (toplam, item) => toplam + item.price * item.adet,
    0
  );

  // Toplam ürün adedi hesabı
  const toplamAdet = sepet.reduce(
    (toplam, item) => toplam + item.adet,
    0
  );

  return (
    <SepetContext.Provider
      value={{
        sepet,
        sepeteEkle,
        urunSil,
        adetArtir,
        adetAzalt,
        toplamTutar,
        toplamAdet,
      }}
    >
      {children}
    </SepetContext.Provider>
  );
}

// Kolay erişim için Custom Hook
export function useSepet() {
  const context = useContext(SepetContext);

  if (!context) {
    throw new Error(
      'useSepet, SepetProvider içinde kullanılmalıdır.'
    );
  }

  return context;
}
