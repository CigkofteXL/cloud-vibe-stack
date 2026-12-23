# 📱 Sıfır Kod ile Mobil Vibe Coding Rehberi (AI + GitHub MCP)

> **Hiç kod yazmadan, hatta bilgisayar başına geçmeye bile gerek kalmadan**, sadece yapay zeka (AI) ve **GitHub MCP** kullanarak kendi mobil uygulamanızı geliştirip telefonunuza kurabileceğinizi biliyor muydunuz?

Bu rehber; bir nevi **online Claude Code** ve **mobil vibe coding** mantığıyla, 0 satır kod yazarak gerçek bir mobil uygulama geliştirme, GitHub'da yönetme ve bulutta derleyip (APK) test etme sürecini adım adım anlatmak için hazırlandı.

---

## 🎯 Neden Bu Rehberi Yaptım?

Eskiden bir mobil uygulama fikriniz olduğunda; güçlü bir bilgisayar, gigabaytlarca Android Studio kurulumu, aylarca süren kodlama dersleri ve bitmeyen derleme hatalarıyla uğraşmanız gerekiyordu. Bugün ise doğru iş akışıyla, telefonunuzdan veya tarayıcınızdan yapay zekaya ne istediğinizi tarif ederek projeyi baştan sona inşa ettirebilirsiniz.

Bu teknoloji 3-4 sene önce elimizde olsaydı, boş vakitlerde neler yapabileceğimizi bir düşünün. Belki aklında bir uygulama fikri olan ama nereden başlayacağını bilmeyen, Türkçe ve net bir rehber arayan birileri vardır diye bu süreci herkesin uygulayabileceği sade bir rehbere dönüştürdüm.

---

## 🧩 Sistem Nasıl Çalışıyor? (Görsel Akış)

Geleneksel kodlamada siz kodu yazar, kendi bilgisayarınızda derler ve telefona atarsınız. **MCP + GitHub Actions** modelinde ise işin ağır kısmını yapay zeka ve GitHub sunucuları üstlenir:

```mermaid
flowchart LR
    A[👤 Sen / Fikir ve Prompt] -->|Ne istediğini tarif et| B[🤖 Yapay Zeka + GitHub MCP]
    B -->|Branch, Dosya, PR Oluştur| C[🐙 GitHub Repository]
    C -->|Tetiklenir| D[⚙️ GitHub Actions]
    D -->|Bulutta Derler| E[📦 Hazır APK Dosyası]
    E -->|İndir & Kur| F[📱 Telefonunda Çalışan Uygulama]
    F -->|Test Et & Hata/İstek Bildir| A
```

### Bu Sistemde Kim Ne Yapıyor?
* **Sen (Yönetmen / Ürün Sahibi):** Uygulamanın ne yapacağını, tasarımını, özelliklerini ve test sonuçlarını söylersin.
* **Yapay Zeka (Geliştirici):** Dosyaları okur, kodu yazar, hataları düzeltir ve yeni özellikler ekler.
* **GitHub MCP (Köprü):** Yapay zekanın senin GitHub hesabına doğrudan bağlanıp dosya oluşturmasını, güncellemesini, branch ve Pull Request açmasını sağlar.
* **GitHub Actions (Bulut Bilgisayar):** Bilgisayarın olmasa bile kodu GitHub sunucularında derler ve sana doğrudan kurulabilir `.apk` dosyası üretir.

---

## ✅ Neler Gerekiyor?

* Bir **GitHub** hesabı (Ücretsiz)
* MCP destekleyen bir **Yapay Zeka istemcisi / sunucusu** (veya GitHub MCP entegrasyonu)
* Kendi GitHub hesabın için oluşturulmuş bir **Personal Access Token (PAT)**
* Test etmek için bir **Android telefon**

---

## 🚀 Adım Adım Kurulum ve Uygulama Yapma

### Adım 1: GitHub Hesabı ve Proje Reposu Oluşturma
1. [GitHub](https://github.com) üzerinde ücretsiz bir hesap aç.
2. İstersen doğrudan yeni bir repository oluştur (örneğin `benim-ilk-uygulamam`) ve **Private** (Gizli) veya **Public** (Açık) olarak ayarla.
3. `Add a README file` seçeneğini işaretleyip repoyu başlat. *(MCP bağladıktan sonra yeni repoları doğrudan AI'a da açtırabilirsin!)*

### Adım 2: GitHub Personal Access Token (PAT) Alma
Yapay zekanın senin yerine GitHub'da işlem yapabilmesi için güvenli bir anahtara (token) ihtiyacı vardır.

1. GitHub'da sağ üstteki profil fotoğrafına tıkla → **Settings**.
2. Sol menünün en altına in → **Developer settings**.
3. **Personal access tokens** → **Tokens (classic)** veya **Fine-grained tokens** seç.
4. Yeni token oluştururken şu izinleri ver:
   * `repo` (Tam repository erişimi — dosya okuma, yazma, branch açma için)
   * `workflow` (GitHub Actions dosyalarını ekleyip güncelleyebilmek için)
5. Oluşturulan token'ı **hemen kopyala** ve güvenli bir yerde sakla (sayfayı kapatınca bir daha gösterilmez).

> **⚠️ Güvenlik Uyarısı:** Token'ını asla bir repo içine yazma, ekran görüntüsü paylaşma veya herkese açık yerlerde yayınlama.

### Adım 3: AI Aracına GitHub MCP Bağlama
Kullandığın MCP destekli araca GitHub MCP sunucusunu ekle ve environment (ortam) değişkeni olarak kopyaladığın token'ı tanımla.

Bağlantı başarılı olduğunda yapay zekan artık şunları yapabilir:
* `list_repos`: Repolarını listeler.
* `list_dir` / `read_file`: Proje dosyalarını okur ve inceler.
* `create_repository`: Yeni proje açar.
* `create_branch`: Güvenli geliştirme için ayrı dal (branch) açar.
* `create_or_update_file`: Kod dosyalarını oluşturur veya günceller.
* `create_pull_request`: Yaptığı değişiklikleri `main` branch'e birleştirmek için PR açar.

### Adım 4: Yapay Zekaya Uygulamayı Tarif Etme (İlk Prompt)
Burada önemli olan tek seferde "bana Instagram yap" demek değil, **net, küçük ve parçalara bölünmüş** talimatlar vermektir.

**Örnek Başlangıç Promptu:**
```text
GitHub MCP kullanarak "gunluk-takip-app" adında yeni bir private repo oluştur.
Flutter kullanarak sıfırdan sade bir günlük alışkanlık takip uygulaması yapacağız.
Önce klasör yapısını ve mimariyi planla, sonra bana onaylat ve adım adım dosyaları oluştur.
Tasarım koyu tema, modern ve sade olsun.
```

### Adım 5: Bilgisayar Olmadan Bulutta Derleme (GitHub Actions ile APK Alma)
Kendi bilgisayarında Android Studio veya Flutter kurulu olmasına gerek yok! Yapay zekadan repo içine şu dosyayı eklemesini iste:
`.github/workflows/build-apk.yml`

Bu dosya sayesinde her `main` branch'e kod gönderdiğinde GitHub'ın sunucuları otomatik olarak uygulamanı derler ve sana **Artifacts** kısmında indirilebilir `.apk` dosyasını verir.

**Örnek `build-apk.yml`:**
```yaml
name: Build Flutter APK

on:
  push:
    branches: [ main ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Repo Kodlarını Çek
        uses: actions/checkout@v4

      - name: Java Kur
        uses: actions/setup-java@v4
        with:
          distribution: 'zulu'
          java-version: '17'

      - name: Flutter Kur
        uses: subosito/flutter-action@v2
        with:
          channel: 'stable'

      - name: Paketleri Yükle
        run: flutter pub get

      - name: APK Derle
        run: flutter build apk --release

      - name: APK'yı Yükle (İndirilebilir Yap)
        uses: actions/upload-artifact@v4
        with:
          name: app-release-apk
          path: build/app/outputs/flutter-apk/app-release.apk
```

#### APK'yı Telefonuna Nasıl İndirirsin?
1. GitHub'da repona gir → **Actions** sekmesine tıkla.
2. En üstteki yeşil tikli (başarılı) işleme tıkla.
3. Sayfanın en altındaki **Artifacts** bölümünden `app-release-apk` dosyasına tıkla ve indir.
4. ZIP içinden çıkan `.apk` dosyasını Android telefonuna kur ve test et!

---

## 🔄 Adım 6: Test ve Hata Çözme Döngüsü (Vibe Coding)

Uygulamayı telefonuna kurduktan sonra süreç tam bir döngüye girer:

```mermaid
sequenceDiagram
    participant Sen
    participant AI as Yapay Zeka (MCP)
    participant GH as GitHub Actions
    participant Tel as Telefonun

    Sen->>AI: "Butonlar çok küçük, rengini değiştir ve yeni ekran ekle"
    AI->>GH: Dosyaları günceller (Commit / PR)
    GH->>GH: Otomatik APK derler (~3-5 dk)
    GH-->>Tel: Yeni APK indirilir ve kurulur
    Tel-->>Sen: Uygulama test edilir
    Sen->>AI: "Şu ekranda hata verdi / şunu da ekleyelim"
```

---

## 💡 Altın İpuçları (Bunu Bilmeyen Yarı Yolda Kalır)

1. **Tek Sohbette Sonsuza Kadar Devam Etme:** Sohbet uzadıkça yapay zekanın bağlamı (context) dolar ve unutkanlaşmaya/döngüye (loop) girmeye başlar. Büyük bir özellik bittiğinde yeni bir sohbet açıp "GitHub'daki şu repoyu incele, kaldığımız yerden devam edelim" demek çok daha temiz sonuç verir.
2. **Önce Branch, Sonra Main:** Yapay zekanın çalışan uygulamayı bozmaması için değişiklikleri ayrı bir branch'te (örneğin `gemini` veya `feat-yeni-ekran`) yaptırıp kontrol ettikten sonra `main`'e almasını iste.
3. **Küçük Adımlarla İlerle:** Aynı anda 10 özellik istemek yerine, 1 özellik iste → derle → test et → onay ver → sıradakine geç.
4. **Hata Mesajını Olduğu Gibi At:** GitHub Actions derleme sırasında kırmızı çarpı (hata) verirse panik yapma; hata logunun ilgili kısmını kopyalayıp yapay zekaya yapıştır, çoğu zaman saniyeler içinde düzeltir.
5. **Bilgisayar Şart Değil:** İstersen tüm bu süreci sadece telefonundaki tarayıcıdan ve AI uygulamasından yürütebilirsin.

---

## 🤝 Katkıda Bulunma

Bu rehberi geliştirmek, kendi kullandığın örnek promptları eklemek veya farklı MCP kurulumlarını paylaşmak istersen **Pull Request** veya **Issue** açabilirsin.

**İyi üretimler! Sıfır kodla kendi uygulamanı yapmaya hazırsın.** 🚀
