# 💬 Vibe Coding Prompt Kütüphanesi

Sıfır kodla mobil uygulama geliştirirken yapay zekaya **ne kadar net talimat verirsen**, o kadar az hata alırsın. Aşağıdaki şablonları kendi projenin adına ve fikrine göre düzenleyip doğrudan kullanabilirsin.

---

## 1. Sıfırdan Proje Başlatma Promptu

```text
GitHub MCP kullanarak "[uygulama-adi]" adında yeni bir private repo oluştur.
Flutter ile sıfırdan bir Android uygulaması yapacağız.

Uygulamanın amacı: [Örn: Günlük su içme ve alışkanlık takip uygulaması]
Temel özellikler (v1.0):
1. [Özellik 1 - örn: Günlük hedef belirleme]
2. [Özellik 2 - örn: Tek tıkla tamamlandı işaretleme]
3. [Özellik 3 - örn: Verileri telefonun yerel hafızasında saklama]

Tasarım: Modern, koyu tema, sade ve tek elle kolay kullanılabilir olsun.
Kurallar:
- Önce dosya yapısını ve mimariyi bana özetle, onayımı aldıktan sonra dosyaları oluştur.
- GitHub Actions ile otomatik APK derleyecek `.github/workflows/build-apk.yml` dosyasını da ekle.
- Tüm dosyaları eksiksiz ve derlenebilir şekilde yaz, yarım bırakma.
```

---

## 2. Yeni Özellik Ekleme (Güvenli Branch ile)

```text
GitHub MCP ile "[repo-adi]" reposundaki ilgili dosyaları oku.
main branch'inden "feat-[ozellik-adi]" adında yeni bir branch aç.

Bu branch üzerinde şu özelliği ekle:
- [Özelliği madde madde tarif et]

İşin bittiğinde main branch'ine bir Pull Request aç ve hangi dosyalarda ne değiştirdiğini kısaca özetle.
```

---

## 3. GitHub Actions Derleme Hatasını Çözdürme

Actions sekmesinde kırmızı çarpı gördüğünde hata satırlarını kopyala ve şunu yaz:

```text
"[repo-adi]" reposunda GitHub Actions APK derlerken şu hatayı verdi:

[BURAYA HATA LOGUNU YAPIŞTIR]

GitHub MCP ile hatanın geçtiği dosyaları oku, sorunu tespit et ve doğrudan düzeltip commit at.
Aynı hataya tekrar düşmemek için eksik paket veya import varsa kontrol et.
```

---

## 4. Tasarım / Arayüz (UI) İyileştirme Promptu

Uygulamayı telefonuna kurup baktıktan sonra beğenmediğin yerleri şöyle tarif et:

```text
Uygulamayı telefonumda test ettim, çalışıyor ama arayüzde şu düzenlemeleri istiyorum:
1. Ana ekrandaki kartların kenar boşlukları çok dar, biraz ferahlat.
2. Alt menüdeki ikonlar küçük kalmış, boyutunu büyüt ve aktif sekmeyi belirgin renk yap.
3. Ekleme butonunu sağ alt köşeye sabit FloatingActionButton olarak koy.

İlgili ekran dosyasını GitHub MCP ile oku ve bu değişiklikleri uygula.
```

---

## 5. Yeni Sohbete Geçerken Projeyi Devraldırma (Context Yönetimi)

Sohbet çok uzayıp AI yavaşlamaya veya eski kararları unutmaya başladığında yeni bir sohbet aç ve şunu yaz:

```text
GitHub MCP ile "[kullanici-adin]/[repo-adi]" reposunun klasör yapısını, pubspec.yaml dosyasını ve lib/ altındaki ana dosyaları oku.
Projenin mevcut durumunu ve mimarisini anla.
Hazır olduğunda bana kısa bir özet ver, ardından sıradaki özelliğe geçeceğiz: [Sıradaki hedef].
```

---

## 6. Sürüm Notu ve Temizlik Promptu

```text
"[repo-adi]" reposundaki son değişiklikleri kontrol et.
Kullanılmayan gereksiz dosyaları veya ölü kodları tespit et (önce bana listele, onayımla sil).
Ardından README.md dosyasını uygulamanın son özelliklerine göre güncelle.
```

---

[← Ana Rehbere Dön](../README.md)
