# Yapay Zeka Destekli Acil Durum Sesli Yönlendirme Prototipi – A/B Testi Değerlendirme Raporu

---

## 1. Proje Özeti

Bu rapor, **"Acil Durum Tahliye ve Yönlendirme Sistemi"** kapsamında geliştirilen sesli yönlendirme prototipinin iki farklı ses üretim teknolojisini karşılaştırmak amacıyla yürütülen A/B testinin değerlendirme çıktılarını belgelemektedir.

Projenin temel amacı; **yangın, deprem ve genel tahliye** gibi yüksek stresli kriz anlarında, hedef kitlenin (öğrenci, öğretmen ve okul personeli) **bilişsel yükünü minimize etmek** ve talimatların hızlı, hatasız biçimde anlaşılmasını sağlamaktır. Bu amaca ulaşmak için iki farklı ses teknolojisi karşılaştırılmıştır:

| Kısaltma | Ses Türü | Açıklama |
| --- | --- | --- |
| **A** | Standart TTS | Geleneksel yapay zekâ metin-okuma (text-to-speech) sesi |
| **B** | Klonlanmış Ses | Gerçek bir insan sesinden klonlanarak üretilen yapay zekâ sesi |

Bu karşılaştırma, yalnızca teknik ses kalitesinin ötesinde; **anlaşılabilirlik, güven hissi, sakinlik ve döngüsel yayın toleransı** gibi kriz iletişimi açısından belirleyici olan insan-merkezli metrikler üzerinden yapılmıştır.

---

## 2. Test Metodolojisi

### 2.1 Katılımcılar ve Ortam

Kontrollü dinleti testi, **Zeynep Kamil İlkokulu** bünyesinde aşağıdaki katılımcı gruplarıyla gerçekleştirilmiştir:

- **Öğrenciler** — farklı sınıf seviyelerinden bir örneklem grubu
- **Öğretmenler** — sınıf yönetimi ve tahliye prosedürlerine aşina personel
- **Okul Personeli** — idari ve destek hizmetleri çalışanları

Test, gerçek kriz koşullarına yakın bir senaryo kurgusu içinde, okulun kullanım alanlarından birinde gerçekleştirilmiştir. Katılımcılara **Yangın/Tahliye** senaryosuna ait sesli yönlendirme kayıtları dinletilmiştir.

### 2.2 Kör Test (Blind Test) Tasarımı

Testin nesnelliğini garanti altına almak amacıyla **kör test (blind test)** yöntemi uygulanmıştır:

- Katılımcılara dinledikleri sesin **kaynağı (Standart TTS mi, Klonlanmış Ses mi) söylenmemiştir.**
- A ve B sesleri, katılımcılara **sırası değiştirilerek** ve **yalnızca "Ses A" / "Ses B"** etiketiyle sunulmuştur.
- Katılımcılar her iki sesi de dinledikten sonra değerlendirme formunu doldurmuştur.

Bu yaklaşım; ses teknolojisine ilişkin ön yargıların, marka/tanıdıklık etkisinin ve "klonlanmış ses" algısının sonuçlara karışmasını engellemeyi hedefler.

---

## 3. Karşılaştırma Matrisi

Aşağıdaki tablo, her iki ses için toplanan niceliksel ölçümlerin doldurulacağı değerlendirme matrisidir.

| Metrik | Ses A — Standart TTS | Ses B — Klonlanmış Ses | Değerlendirme Notu |
| --- | --- | --- | --- |
| **İlk Komutu İdrak Süresi (Saniye)** | ⬜ | ⬜ | Daha düşük süre daha iyidir |
| **Anlaşılabilirlik Puanı (1-5)** | ⬜ | ⬜ | 5 = en yüksek anlaşılabilirlik |
| **Güven ve Sakinlik Hissi (1-5)** | ⬜ | ⬜ | 5 = en yüksek güven/sakinlik |
| **Döngüsel Yayında Rahatsızlık Seviyesi** | ⬜ (Düşük/Orta/Yüksek) | ⬜ (Düşük/Orta/Yüksek) | Düşük = daha az rahatsız edici |

> **Doldurma Notu:** "İlk Komutu İdrak Süresi" saniye cinsinden sayısal değer; diğer satırlar belirtilen ölçek veya düzey etiketleriyle doldurulacaktır. Matris, test sonrası ortalama değerler veya her katılımcı grubu için ayrı ayrı doldurulabilir.

---

## 4. Niteliksel Geri Bildirimler

Katılımcı gruplarından gelen doğrudan yorumlar aşağıdaki alıntı tutucularına işlenecektir.

### 4.1 Öğrenciler

> **Öğrenci görüşü 1:** (Buraya öğrenci yorumu eklenecek)

> **Öğrenci görüşü 2:** (Buraya öğrenci yorumu eklenecek)

### 4.2 Öğretmenler

> **Öğretmen görüşü 1:** (Buraya öğretmen yorumu eklenecek)

> **Öğretmen görüşü 2:** (Buraya öğretmen yorumu eklenecek)

### 4.3 Okul Personeli

> **Personel görüşü 1:** (Buraya personel yorumu eklenecek)

> **Personel görüşü 2:** (Buraya personel yorumu eklenecek)

---

## 5. Sonuç ve Akademik Değerlendirme

### 5.1 Teknolojinin Kriz İletişimindeki Rolü

Yapay zekâ ses klonlama teknolojisi, kriz iletişiminde iki temel boyutta değerlendirilmelidir:

- **Pedagojik boyut:** Öğrencilerin, özellikle küçük yaş gruplarının, tanıdık ve insana yakın bir ses tonuna karşı daha yüksek dikkat ve itaat eğilimi göstermesi beklenir. Klonlanmış ses, bilinen bir otorite figürünün (örneğin okul müdürü veya öğretmen) sesini koruyarak bu tanıdıklık avantajını sunabilir.
- **Psikolojik boyut:** Kriz anında sakin, doğal ve güven veren bir ses; panik eğilimini azaltır ve talimatlara uyumu artırır. Robotik ya da aşırı yapay bir ses, aksine bilişsel yükü artırabilir ve mesajın reddedilmesine yol açabilir.

### 5.2 Tercih Edilen Ses ve Gerekçesi

> **Sonuç taslağı:** Yapılan A/B testi sonucunda, [**A / B**] sesinin kriz iletişimi bağlamında tercih edildiği belirlenmiştir. Bu tercihin gerekçeleri şunlardır:
>
> 1. **Anlaşılabilirlik:** (Buraya matristen elde edilen bulgu eklenecek)
> 2. **Güven ve sakinlik hissi:** (Buraya matristen elde edilen bulgu eklenecek)
> 3. **Döngüsel yayın toleransı:** (Buraya matristen elde edilen bulgu eklenecek)
> 4. **Katılımcı geri bildirimleri:** (Buraya niteliksel bulgu eklenecek)

### 5.3 Öneriler

1. Seçilen ses teknolojisinin, tüm acil durum senaryolarında (yangın, deprem, genel tahliye vb.) tutarlı biçimde kullanılması önerilir.
2. Onaylı acil durum ses dosyalarının, gerçek hoparlör sistemi üzerinde akustik testten geçirilerek kalibre edilmesi önerilir.
3. Klonlanmış sesin kullanımında etik ve yasal gerekliliklerin (ses sahibinin açık onayı) belgelenmesi gereklidir.
4. Bulguların daha geniş ve çeşitli bir örneklemle tekrarlanarak istatistiksel olarak doğrulanması önerilir.

---

*Bu rapor, proje teslimi kapsamında akademik değerlendirme amacıyla hazırlanmış bir şablondur; boş alanlar test verileriyle doldurulacaktır.*
