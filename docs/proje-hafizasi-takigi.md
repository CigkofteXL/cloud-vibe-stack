# 🧠 Proje Hafızası (`MIMARI.md`) Taktiği — AI Asla Unutmasın ve Döngüye Girmesin!

Sıfır kodla büyük bir uygulama veya web sitesi geliştirirken karşılaşacağın en büyük sorun kodlama değil, **sohbet bağlamının (context) dolmasıdır**.

Aynı sohbette 40-50 mesaj ilerledikten sonra:
* Yapay zeka en başta belirlediğin tasarım kararlarını unutmaya başlar,
* Bir yeri düzeltirken başka bir yeri bozar,
* Aynı hatada kendi etrafında dönmeye (**loop**) başlar.

Bunun en profesyonel çözümü, her projenin kök dizininde **yapay zeka için bir hafıza dosyası** (`MIMARI.md` veya `DURUM.md`) tutmaktır.

---

## 📋 `MIMARI.md` Dosyası Nedir?

Projenin "tek bakışta röntgeni" olan kısa bir Markdown dosyasıdır. Yeni bir sohbet açtığında yapay zekaya 30 dosyayı tek tek okutmak yerine **önce sadece `MIMARI.md` dosyasını okutursun**; 5 saniyede tüm projeye hakim olur.

### Örnek `MIMARI.md` Şablonu

```markdown
# Proje Özeti ve Mimari Hafıza

## Amaç
Koyu temalı, çevrimdışı çalışan günlük alışkanlık takip Android uygulaması (Flutter).

## Klasör Yapısı
- `lib/main.dart` — Uygulama giriş noktası ve tema ayarları
- `lib/models/habit.dart` — Alışkanlık veri modeli
- `lib/services/storage_service.dart` — Yerel JSON/SharedPreferences kayıt servisi
- `lib/screens/home_screen.dart` — Ana ekran ve günlük liste
- `lib/screens/stats_screen.dart` — Haftalık istatistikler

## Değiştirilmemesi Gereken Kurallar
- Paket adı (`com.ornek.uygulama`) ASLA değişmeyecek.
- Harici sunucu veya giriş ekranı yok; her şey cihazda yerel saklanır.
- Ana vurgu rengi: `#10B981` (Emerald), arka plan: `#030806`.

## Son Durum (v1.2)
- [x] Alışkanlık ekleme, silme ve tamamlama
- [x] Yerel hafızada veri saklama
- [x] GitHub Actions ile otomatik Release APK
- [ ] Bildirim hatırlatıcısı (Sıradaki hedef)
- [ ] JSON yedek alma ve geri yükleme
```

---

## 🔄 Bu Taktik Nasıl Uygulanır?

### 1. Her Büyük Özellik Bitiminde Güncellet
Bir özellik tamamlanıp testten geçtiğinde yapay zekaya son mesaj olarak şunu yaz:
```text
Harika, bu özellik sorunsuz çalışıyor. Şimdi repodaki MIMARI.md dosyasını
son eklediğimiz dosyalar ve güncel durumla senkronize et.
```

### 2. Yeni Sohbete Geçerken Tek Komutla Devraldır
Eski sohbet şişmeye başladığında hiç zorlama, **yepyeni bir sohbet aç** ve şunu yaz:
```text
GitHub MCP ile "[kullanici-adin]/[repo-adi]" reposundaki MIMARI.md dosyasını oku.
Mevcut durumu anla. Sıradaki hedefimiz: "Bildirim hatırlatıcısı eklemek".
Önce sadece ilgili dosyaları oku ve kısa bir plan çıkar.
```

### 3. Neden Bu Kadar Etkili?
* **Hız:** AI gereksiz dosyaları okuyup vakit kaybetmez.
* **Sıfır Unutkanlık:** Yeni sohbet bile olsa paket adını, renk paletini ve kuralları bozmaz.
* **Sıfır Döngü:** Temiz bir bağlamla başlayan AI, eski sohbetteki hatalı denemelerden etkilenmeden çok daha keskin kod yazar.

---

[← Ana Rehbere Dön](../README.md) | [Prompt Kütüphanesi →](./prompt-kutuphanesi.md)
