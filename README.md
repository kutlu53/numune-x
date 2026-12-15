# Numune X – Yerli Malı Dedektifleri (tek tablet)

Tek bir Android tablette çalışan, internetsiz de açılan web uygulaması (PWA). Arka ekran ve ikinci tablet yok, sunucu da gerekmiyor. Skorlar tabletin içinde saklanıyor.

## Tabletteki akış
1. **Bekleme ekranı:** Başlık, "Bir vaka kartı çek, ekrana dokun" çağrısı ve ilk 5 dedektif
2. **Birim seçimi:** Ziyaretçi karttaki simgeye dokunur (⛏️ Yer Altı · 🌱 Toprak · 🌊 Deniz)
3. **Dedektif adı:** Takma ad yazılır ya da 🎲 "Bana ad ver" düğmesine basılır. Daha önce gelmiş biri aynı adı yazınca rütbesi ve kalan birimleri görünür
4. **Hikâye:** 10 saniye ekranda kalır, geçilebilir
5. **Testler:** Yer Altı (mermer, bor, lületaşı, pomza, kromit): renk/görünüş, ağırlık, yüzey, batar mı tahmini, su (toz numunede öbür testler, hafif ve düzgün taşta (lületaşı) su testi atlanır; kısa modda batar tahmini atlanır) · Toprak: mikroskop, koku, dokunma · Deniz (Karadeniz, Marmara, Ege, Akdeniz): tuzluluk tahmini, ölçüm
6. **Vaka filmi:** Numune bulununca seslendirmeli, animasyonlu bir anlatım oynar (tanışma, Türkiye haritası, dünyadaki yeri, hamdan ürüne, ihracat, hayatımızda). Ardından sorgu odası açılır. Film verisi `film.js` içindeki `FILM_VERI`'dedir.
7. **Tahmin:** Yer Altı ve Toprak'ta testlerden sonra yapılır, doğrusu +50 puan. Yer Altı'nda "batar mı" tahmini doğruysa +20. Deniz'de tuzluluk tahmini ölçümden önce yapılır, doğrusu +30 puan
7. **Analiz:** Kimlik tespit edilir ya da "Gözlemi tekrarla" ekranı açılır
8. **Vaka dosyası:** Ürün sesli konuşur, üretim merkezi ve ihracat animasyonu oynar (Deniz'de Mavi Vatan dosyası açılır). Sorgu odasında bir soru seçilir
9. **Gizli dosya:** Sadece Komiser olunca açılır (Oruç Reis)
10. **Puan:** Puan dökümü, skor tablosundaki sıra ve görevlinin vereceği kart gösterilir (Dedektif ya da Komiser). Komiserliğe kalan birimler de yazar
11. Ekran bekleme ekranına döner. Testler sırasında 3 dakika, dosya ve puan ekranında 90 saniye dokunulmazsa kendiliğinden döner

## Bilgisayarda deneme
```
cd numune-x
npx serve .        # ya da: python -m http.server 8000
```

## Nereyi düzenlemek gerekiyor?
`index.html` içindeki **2) VERİ** bölümü:
- `BIRIMLER`: birim adları ve hikâye metinleri
- `TESTLER`: adımlar ve seçenekler (rehberdeki tablolar)
- `NUMUNELER`: referans değerler (`beklenen`), üretim merkezi, ihracat, ürünün konuşması, sorgu odası soruları
- `ÖRNEK` yazan metinler yer tutucudur. Öğrenciler kaynaktan doğrulayıp kendi cümleleriyle yazacak.
- Öğrenci ses kaydı hazır olunca numuneye ya da soruya `ses: 'sesler/mermer.mp3'` ekleyin. Kayıt yokken tarayıcının Türkçe sesi konuşur.

## Görevli menüsü
Üst şeride 2 saniye basılı tutun: kısa mod, ses aç/kapat, tam ekran, vakayı iptal etme, skor tablosunu sıfırlama.

## Android tablet kurulumu
1. Dosyaları bir adrese koyun (GitHub Pages ya da Firebase Hosting, ikisi de ücretsiz) ve adresi tabletteki Chrome'da açın.
2. Menü → **Ana ekrana ekle**. Uygulama tam ekran açılır, bir kez açıldıktan sonra internetsiz de çalışır.
3. Ayarlar → Güvenlik → **Uygulama sabitleme** açılır, uygulama sabitlenir. Böylece ziyaretçi uygulamadan çıkamaz.
4. İsteğe bağlı: Bir TV ya da dizüstü bulunursa Android'in ekran yansıtma özelliğiyle tablet görüntüsü bekleyenlere gösterilebilir.


## Vaka numarası (kartsız)

Ziyaretçi adını yazınca tablet birimdeki numunelerden birini rastgele seçer ve yalnız numarasını gösterir (Deniz'de şişe harfini). Görevli `VAKA_NO` tablosuna bakıp numuneyi hazırlar: 1 pomza, 2 mermer, 3 kromit, 4 bor, 5 lületaşı · 6 çay, 7 fındık, 8 gül, 9 pamuk, 10 incir · Şişe A Ege, B Karadeniz, C Akdeniz, D Marmara. Aynı birimde bir önceki vakayla aynı numune gelmez.


## Yer Altı: şüpheli → kanıt → hüküm

Yer Altı numuneleri görülerek tanınabildiği için bu birimde tahmin testlerden önce sorulur ("İlk şüphelin kim?", `BIRIMLER.yeralti.onceSupheli`). Testler "Kanıt 1, 2…" diye gelir; sonunda hüküm ekranı şüpheyi doğrular ya da sürpriz yapar. Doğru ilk şüphe +50 puan ("Keskin göz"). Toprak ve Deniz'de akış değişmedi.
