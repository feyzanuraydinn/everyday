# Everyday

[English](README.md) · **Türkçe**

React Native ile geliştirilmiş, modern ve çevrimdışı çalışan bir alışkanlık takip uygulaması. Günlük alışkanlıklarınızı şık görselleştirmeler, seri takibi, özel hatırlatmalar ve birden fazla görünüm moduyla takip edin.

## Özellikler

- **Birden Fazla Görünüm Modu** — Yıllık ısı haritası (GitHub tarzı), gün sütunları ve aylık kart ızgarası
- **Seri Takibi** — Mevcut ve en uzun seri hesaplaması; isteğe bağlı seri hedefleri
- **Esnek Takip** — Adım adım (dokunarak artırma) veya alışkanlık başına özel değer hedefleri
- **Hedef Üstü Takip** — Günlük hedefi aştıktan sonra da saymaya devam etme seçeneği
- **Özel Kategoriler** — Yerleşik kategoriler (Sağlık, Fitness, Üretkenlik vb.) ve kullanıcı tarafından oluşturulan özel ikonlu kategoriler
- **Bildirimler** — Alışkanlık başına çoklu günlük hatırlatmalar, saat seçimi ile
- **Koyu ve Açık Tema** — Uygulama genelinde tam tema desteği
- **İki Dilli** — İngilizce ve Türkçe dil desteği
- **Veri Dışa/İçe Aktarma** — Tüm alışkanlıklar ve tamamlamaların yedeklenmesi ve geri yüklenmesi
- **Sürükle-Bırak Sıralama** — Alışkanlıkları istediğiniz sıraya getirme
- **Akıcı Animasyonlar** — Aşağı kayan modal geçişleri, arkaplan bulanıklığı, tamamlamalarda zıplama efekti
- **Çevrimdışı Öncelikli** — Tüm veriler MMKV ile yerel olarak saklanır; internet gerekmez

## Ekran Görüntüleri

<!-- Ekran görüntülerini buraya ekleyin -->

## Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Çatı | React Native 0.84 (New Architecture / Fabric) |
| Arayüz | React 19, NativeWind (Tailwind CSS), Reanimated 4 |
| Grafikler | @shopify/react-native-skia (ısı haritaları, arkaplan bulanıklığı) |
| Çizimler | Victory Native |
| Navigasyon | React Navigation (native-stack) |
| Durum Yönetimi | Zustand 5 + MMKV kalıcılığı |
| Formlar | React Hook Form + Zod doğrulama |
| Listeler | @shopify/flash-list, react-native-draggable-flatlist |
| Bildirimler | @notifee/react-native |
| Dokunsal Geri Bildirim | react-native-haptic-feedback |
| i18n | react-i18next |
| Dil | TypeScript (strict mod) |

## Proje Yapısı

```
src/
├── components/       # Yeniden kullanılabilir arayüz bileşenleri
│   ├── habits/       # Alışkanlığa özel (HabitCard, HabitIcon, HeatMap, Calendar)
│   ├── home/         # Ana ekran görünümleri (YearHeatmap, DayColumns, MonthCards)
│   ├── layout/       # ModalScreen, ScreenHeader, ScreenWrapper
│   ├── shared/       # EmptyState, ConfirmModal, HabitActionSheet
│   ├── stats/        # İstatistik grafikleri ve dökümleri
│   ├── forms/        # HabitForm, renk/ikon seçicileri, hatırlatmalar
│   └── ui/           # Badge, Button, Text, IconButton, DropdownMenu, vb.
├── config/           # Tema renkleri ve sabitler
├── hooks/            # Özel hook'lar (useHabitCompletionMap, useNotifications, vb.)
├── i18n/             # Çeviri dosyaları (en.ts, tr.ts)
├── lib/              # Yardımcılar (dateUtils, haptics, storage, colors)
├── navigation/       # RootNavigator, SettingsNavigator, tipli hook'lar
├── screens/          # Ekran bileşenleri (Home, HabitDetail, Stats, Settings, vb.)
├── stores/           # Zustand store'ları (habits, completions, settings, categories, UI)
└── types/            # TypeScript tip tanımları
```

## Başlarken

### Gereksinimler

- Node.js >= 22.11
- JDK 17+
- Android Studio (SDK 35)
- React Native CLI (`@react-native-community/cli`)

### Kurulum

```bash
# Repoyu klonla
git clone https://github.com/feyzanuraydinn/everyday.git
cd everyday

# Bağımlılıkları yükle
npm install
```

### Geliştirme

```bash
# Metro paketleyiciyi başlat
npm start

# Android'de çalıştır (emülatör veya bağlı cihaz)
npm run android

# iOS'ta çalıştır
npm run ios
```

### Release Build

```bash
# Android APK
cd android && ./gradlew assembleRelease

# APK şu konumda olacak:
# android/app/build/outputs/apk/release/app-release.apk
```

## Mimari Öne Çıkanlar

### Durum Yönetimi
Tüm uygulama durumu, MMKV kalıcılığıyla Zustand store'ları üzerinden yönetilir. Veriler, uygulama açılır açılmaz asenkron yükleme olmadan kullanılabilir.

### Modal Sistemi
Özel modal ekranları, `presentation: 'transparentModal'` ile birlikte Reanimated tabanlı yukarı/aşağı kaydırma animasyonları ve Skia arkaplan bulanıklığı kullanır. Bir `ModalCloseContext`, alt bileşenlere animasyonlu kapatma fonksiyonları sağlar.

### Görünüm Modları
Ana ekran üç görünüm modunu (yıllık ısı haritası, gün sütunları, aylık kartlar) aynı anda önceden render eder ve görünürlüğü opacity ile değiştirir. Bu, ilk geçişteki takılmayı ortadan kaldırır ve anında geçişler sağlar.

### Isı Haritası Render
Yıllık ısı haritaları, GPU hızlandırmalı çizim için `@shopify/react-native-skia` kullanılarak render edilir. Bu sayede 365 hücreli ızgaralar, dinamik renk geçişleriyle akıcı şekilde çizilir.

## Lisans

Bu proje özeldir ve dağıtım için lisanslı değildir.
