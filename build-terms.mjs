// Builds the Terms of Use (Android) in the six app languages. Styles come from the <head> of support.html.
// Run: node build-terms.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const EMAIL = 'mycalfitt@gmail.com';
const NAME = { tr: 'Türkçe', en: 'English', de: 'Deutsch', fr: 'Français', ja: '日本語', ko: '한국어' };
const FILE = { tr: 'terms.html', en: 'terms-en.html', de: 'terms-de.html', fr: 'terms-fr.html', ja: 'terms-ja.html', ko: 'terms-ko.html' };
const APPLE = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

// Each section: [heading, paragraph, paragraph, ...]
const T = {
  tr: {
    title: 'MyCal Kullanım Koşulları', eyebrow: 'Android', h1: 'MyCal Kullanım Koşulları', date: 'Yürürlük tarihi: 2 Ocak 2027', privacy: 'Gizlilik Politikası', contact: 'İletişim',
    lede: 'Bu koşullar, MyCal’i Google Play’den indirip kullandığında geçerlidir. MyCal’i kullanarak bu koşulları kabul edersin; kabul etmiyorsan uygulamayı kullanma.',
    sections: [
      ['MyCal’i kim sunuyor?', 'MyCal, Türkiye’de yaşayan bağımsız geliştirici Rutkay Aziz Aksu tarafından sunulur. iPhone sürümünde Apple’ın standart lisans sözleşmesi geçerlidir: {{apple}}.'],
      ['Yaş ve hesap', 'MyCal’i kullanmak için en az 13 yaşında olmalısın. Yaşadığın ülkede reşit sayılmıyorsan uygulamayı ve satın almaları velinin izniyle kullan.', 'Hesap bilgilerini doğru gir, şifreni kimseyle paylaşma. Hesabının izinsiz kullanıldığını düşünürsen bize yaz.'],
      ['Sağlık uyarısı', 'MyCal tıbbi cihaz değildir ve tıbbi tavsiye vermez. Kalori, makro, hedef, spor, döngü ve gebelik bilgileri genel bilgilendirme içindir; teşhis, tedavi ya da doğum kontrolü için kullanılamaz.', 'Hamileysen, kronik bir hastalığın ya da yeme bozukluğu öykün varsa veya ilaç kullanıyorsan beslenmeni değiştirmeden önce doktoruna ya da diyetisyenine danış. Acil durumda bulunduğun ülkenin acil yardım numarasını ara.'],
      ['Yapay zekâ sonuçları', 'Fotoğraf, ses, menü ve etiket analizleri ile asistanın yanıtları yapay zekâyla üretilen tahminlerdir; yanlış olabilir. Özellikle alerjin varsa içeriği bu sonuçlara göre değerlendirme, ambalajı ve yemeği hazırlayanı esas al.'],
      ['Abonelikler', 'Uygulamanın temel özellikleri ücretsizdir. MyCal Plus, aile paketi ve eğitmen paketi ücretli aboneliktir. Fiyatı, süresi ve varsa deneme süresi satın almadan önce ekranda gösterilir; ödemeyi Google Play hesabından Google alır.', 'Abonelik, iptal edene kadar her dönem sonunda kendiliğinden yenilenir. Ücretsiz deneme, bitmeden iptal etmezsen ücretli aboneliğe döner. Google Play > Profil > Ödemeler ve abonelikler > Abonelikler bölümünden istediğin an iptal edebilirsin; ödediğin dönemin sonuna kadar kullanmaya devam edersin.', 'Uygulamayı ya da MyCal hesabını silmek aboneliğini iptal etmez; onu Google Play’den ayrıca iptal et. Fiyat değişirse Google Play’in kurallarına göre önceden haber verilir.'],
      ['İade', 'İade isteklerini Google Play üzerinden yapabilirsin; Google kendi iade kurallarını uygular. Sorun yaşarsan bize de yazabilirsin. Yaşadığın ülkenin tüketici kanunlarından doğan cayma ve iade hakların saklıdır.'],
      ['Uzmanlarla çalışma', 'Uygulamadaki eğitmen ve diyetisyenler bağımsız çalışır, MyCal’in çalışanı değildir. Verdikleri hizmetten kendileri sorumludur. Hizmet ücretini doğrudan uzmana ödersin; MyCal bu ödemeyi almaz, tutmaz ve komisyon kesmez.', 'Ödemeden önce uzmanın profilini incele. Sorun yaşarsan uygulamadaki “Şikayet et” ile bildir; inceleriz ve gerekirse uzmanı uygulamadan çıkarırız.'],
      ['Paylaştıkların ve davranış kuralları', 'Paylaştığın fotoğraf, yazı ve mesajlar sana aittir. Bize yalnızca bunları uygulamayı çalıştırmak için saklama, işleme ve seçtiğin kişilere gösterme izni verirsin. İçeriğini sildiğinde bu izin sona erer.', 'Başkalarını taciz etme, başkasının kimliğine bürünme; yasa dışı, nefret içeren, cinsel ya da başkasının haklarını ihlal eden içerik paylaşma. Uygulamayı kırmaya, başkalarının verisine erişmeye, verileri toplu olarak çekmeye ya da sıralamalarda hile yapmaya çalışma.', 'Uygunsuz içeriği bildirebilir, kullanıcıları engelleyebilirsin. Kuralları çiğneyen içeriği kaldırabiliriz.'],
      ['MyCal Coin ve ödüller', 'MyCal Coin, rozet ve puanlar yalnızca uygulama içinde kullanılır. Para değeri yoktur; paraya çevrilemez, satılamaz ve devredilemez.'],
      ['Hesabın kapatılması', 'Hesabını istediğin an uygulamadaki Ayarlar > Hesabı Sil bölümünden kalıcı olarak silebilirsin. Bu koşulları ciddi ya da tekrarlayan biçimde çiğneyen hesapları askıya alabilir veya kapatabiliriz; mümkün olduğunda önce nedenini bildiririz ve bize yazarak itiraz edebilirsin.'],
      ['Hizmet ve sorumluluk', 'Uygulamayı çalışır ve doğru tutmak için özen gösteririz; kesintisiz ya da hatasız olacağına söz veremeyiz. Özellikler değişebilir veya kaldırılabilir. Ücretini ödediğin bir hizmet önemli ölçüde azalırsa yasal hakların saklıdır.', 'Kanunun izin verdiği ölçüde, öngörülemeyen dolaylı zararlardan sorumlu değiliz. Bu koşullardaki hiçbir hüküm kasıt, ağır kusur, ölüm ya da bedensel zarar için sorumluluğumuzu veya kanunun vazgeçilemez saydığı tüketici haklarını kaldırmaz.'],
      ['Hukuk ve uyuşmazlıklar', 'Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Başka bir ülkede yaşayan bir tüketiciysen, o ülkenin seni koruyan emredici kuralları da geçerlidir ve orada dava açabilirsin. Türkiye’de tüketici hakem heyetlerine ve tüketici mahkemelerine başvurabilirsin.'],
      ['Değişiklikler', 'Bu koşulları güncelleyebiliriz. Önemli bir değişiklik olursa yürürlüğe girmeden önce uygulamada haber veririz. Çevirilerle Türkçe metin arasında fark olursa, kanunun izin verdiği ölçüde Türkçe metin geçerlidir.'],
    ],
  },
  en: {
    title: 'MyCal Terms of Use', eyebrow: 'Android', h1: 'MyCal Terms of Use', date: 'Effective date: January 2, 2027', privacy: 'Privacy Policy', contact: 'Contact',
    lede: 'These terms apply when you download MyCal from Google Play and use it. By using MyCal you accept them; if you do not agree, please do not use the app.',
    sections: [
      ['Who provides MyCal?', 'MyCal is provided by Rutkay Aziz Aksu, an independent developer based in Türkiye. The iPhone version is covered by Apple’s standard licence agreement: {{apple}}.'],
      ['Age and account', 'You must be at least 13 years old to use MyCal. If you are not yet an adult in your country, use the app and make purchases only with a parent’s or guardian’s permission.', 'Enter correct account details and do not share your password. Write to us if you think someone is using your account without permission.'],
      ['Health notice', 'MyCal is not a medical device and does not give medical advice. Calories, macros, targets, and sport, cycle and pregnancy information are for general information only. Do not use them for diagnosis, treatment or contraception.', 'If you are pregnant, have a chronic illness or a history of an eating disorder, or take medication, talk to your doctor or dietitian before changing how you eat. In an emergency, call your local emergency number.'],
      ['AI results', 'Photo, voice, menu and label analysis and the assistant’s answers are estimates made by AI and can be wrong. If you have an allergy, do not rely on them for ingredients: check the packaging and ask whoever prepared the food.'],
      ['Subscriptions', 'The core features are free. MyCal Plus, the family plan and the trainer plan are paid subscriptions. The price, the period and any trial are shown before you buy, and Google charges your Google Play account.', 'A subscription renews automatically at the end of each period until you cancel. A free trial becomes a paid subscription unless you cancel before it ends. You can cancel any time in Google Play > Profile > Payments & subscriptions > Subscriptions, and you keep access until the end of the period you paid for.', 'Deleting the app or your MyCal account does not cancel your subscription; cancel it separately in Google Play. If a price changes, you are told in advance under Google Play’s rules.'],
      ['Refunds', 'You can ask for a refund through Google Play, and Google applies its own refund rules. You can also write to us if something goes wrong. Your withdrawal and refund rights under the consumer law of your country are not affected.'],
      ['Working with experts', 'The trainers and dietitians in the app work independently and are not MyCal employees. They are responsible for the service they give. You pay the expert directly; MyCal does not receive or hold this payment and takes no commission.', 'Look at the expert’s profile before you pay. If there is a problem, use “Report” in the app; we look into it and remove the expert from the app if needed.'],
      ['Your content and conduct', 'The photos, texts and messages you share are yours. You only allow us to store and process them, and to show them to the people you choose, so that the app can work. That permission ends when you delete the content.', 'Do not harass others or pretend to be someone else, and do not share content that is illegal, hateful, sexual or that violates someone’s rights. Do not try to break into the app, reach other people’s data, collect data in bulk or cheat in rankings.', 'You can report content and block users. We may remove content that breaks these rules.'],
      ['MyCal Coins and rewards', 'MyCal Coins, badges and points work only inside the app. They have no cash value and cannot be exchanged for money, sold or transferred.'],
      ['Closing an account', 'You can permanently delete your account at any time in the app under Settings > Delete Account. We may suspend or close accounts that break these terms seriously or repeatedly. Where possible we tell you the reason first, and you can object by writing to us.'],
      ['Service and liability', 'We take care to keep the app working and accurate, but we cannot promise that it will never be interrupted or wrong. Features can change or be removed. If a service you paid for is significantly reduced, your legal rights remain.', 'As far as the law allows, we are not liable for indirect damage that could not be foreseen. Nothing in these terms limits our liability for intent, gross negligence, death or personal injury, or takes away consumer rights that the law does not let you give up.'],
      ['Law and disputes', 'The law of the Republic of Türkiye applies to these terms. If you are a consumer living in another country, the mandatory rules that protect you there also apply, and you can go to court there.'],
      ['Changes', 'We may update these terms. We tell you in the app before an important change takes effect. If a translation differs from the Turkish text, the Turkish text applies as far as the law allows.'],
    ],
  },
  de: {
    title: 'MyCal Nutzungsbedingungen', eyebrow: 'Android', h1: 'MyCal Nutzungsbedingungen', date: 'Gültig ab: 2. Januar 2027', privacy: 'Datenschutzerklärung', contact: 'Kontakt',
    lede: 'Diese Bedingungen gelten, wenn du MyCal bei Google Play herunterlädst und nutzt. Mit der Nutzung nimmst du sie an. Bist du nicht einverstanden, nutze die App bitte nicht.',
    sections: [
      ['Wer bietet MyCal an?', 'MyCal wird von Rutkay Aziz Aksu angeboten, einem unabhängigen Entwickler in der Türkei. Für die iPhone-Version gilt der Standard-Lizenzvertrag von Apple: {{apple}}.'],
      ['Alter und Konto', 'Du musst mindestens 13 Jahre alt sein, um MyCal zu nutzen. Bist du in deinem Land noch nicht volljährig, nutze die App und kaufe nur mit Erlaubnis deiner Eltern oder Erziehungsberechtigten.', 'Gib richtige Kontodaten an und teile dein Passwort nicht. Schreib uns, wenn du glaubst, dass jemand dein Konto unbefugt nutzt.'],
      ['Gesundheitshinweis', 'MyCal ist kein Medizinprodukt und gibt keinen medizinischen Rat. Angaben zu Kalorien, Makros, Zielen, Sport, Zyklus und Schwangerschaft dienen nur der allgemeinen Information. Nutze sie nicht für Diagnose, Behandlung oder Verhütung.', 'Wenn du schwanger bist, eine chronische Krankheit oder eine Essstörung hast oder hattest oder Medikamente nimmst, sprich mit deinem Arzt oder deiner Ernährungsberatung, bevor du deine Ernährung änderst. Ruf im Notfall die Notrufnummer vor Ort an.'],
      ['KI-Ergebnisse', 'Die Analyse von Fotos, Sprache, Speisekarten und Etiketten sowie die Antworten des Assistenten sind Schätzungen einer KI und können falsch sein. Verlass dich bei Allergien nicht darauf: Prüfe die Verpackung und frag die Person, die das Essen zubereitet hat.'],
      ['Abonnements', 'Die Grundfunktionen sind kostenlos. MyCal Plus, das Familienpaket und das Trainerpaket sind kostenpflichtige Abonnements. Preis, Laufzeit und eine mögliche Testphase siehst du vor dem Kauf; Google belastet dein Google-Play-Konto.', 'Ein Abonnement verlängert sich am Ende jedes Zeitraums automatisch, bis du kündigst. Eine kostenlose Testphase wird kostenpflichtig, wenn du nicht vor ihrem Ende kündigst. Du kannst jederzeit unter Google Play > Profil > Zahlungen und Abos > Abos kündigen und behältst den Zugang bis zum Ende des bezahlten Zeitraums.', 'Das Löschen der App oder deines MyCal-Kontos kündigt dein Abonnement nicht; kündige es gesondert bei Google Play. Über Preisänderungen wirst du nach den Regeln von Google Play vorab informiert.'],
      ['Erstattung', 'Eine Erstattung kannst du über Google Play beantragen; Google wendet dabei eigene Regeln an. Bei Problemen kannst du auch uns schreiben. Deine Widerrufs- und Erstattungsrechte nach dem Verbraucherrecht deines Landes bleiben unberührt.'],
      ['Zusammenarbeit mit Fachleuten', 'Die Trainer und Ernährungsfachleute in der App arbeiten selbstständig und sind nicht bei MyCal angestellt. Für ihre Leistung sind sie selbst verantwortlich. Du bezahlst sie direkt; MyCal erhält oder verwahrt diese Zahlung nicht und nimmt keine Provision.', 'Sieh dir das Profil an, bevor du bezahlst. Bei Problemen nutze „Melden“ in der App; wir prüfen den Fall und entfernen die Person bei Bedarf aus der App.'],
      ['Deine Inhalte und dein Verhalten', 'Deine Fotos, Texte und Nachrichten gehören dir. Du erlaubst uns nur, sie zu speichern, zu verarbeiten und den von dir gewählten Personen zu zeigen, damit die App funktioniert. Diese Erlaubnis endet, wenn du den Inhalt löschst.', 'Belästige niemanden, gib dich nicht als jemand anderes aus und teile keine rechtswidrigen, hasserfüllten oder sexuellen Inhalte und keine, die Rechte anderer verletzen. Versuche nicht, in die App einzudringen, auf fremde Daten zuzugreifen, Daten massenhaft abzurufen oder in Ranglisten zu betrügen.', 'Du kannst Inhalte melden und Nutzer blockieren. Inhalte, die gegen diese Regeln verstoßen, können wir entfernen.'],
      ['MyCal Coins und Belohnungen', 'MyCal Coins, Abzeichen und Punkte gelten nur in der App. Sie haben keinen Geldwert und können nicht ausgezahlt, verkauft oder übertragen werden.'],
      ['Konto schließen', 'Du kannst dein Konto jederzeit in der App unter Einstellungen > Konto löschen endgültig löschen. Konten, die schwer oder wiederholt gegen diese Bedingungen verstoßen, können wir sperren oder schließen. Wenn möglich, nennen wir dir vorher den Grund, und du kannst per E-Mail widersprechen.'],
      ['Dienst und Haftung', 'Wir sorgen dafür, dass die App gut und richtig arbeitet, können aber nicht versprechen, dass sie nie ausfällt oder Fehler macht. Funktionen können sich ändern oder wegfallen. Wird eine bezahlte Leistung deutlich eingeschränkt, bleiben deine gesetzlichen Rechte bestehen.', 'Soweit das Gesetz es erlaubt, haften wir nicht für unvorhersehbare indirekte Schäden. Nichts in diesen Bedingungen beschränkt unsere Haftung für Vorsatz, grobe Fahrlässigkeit, Tod oder Körperverletzung oder Verbraucherrechte, auf die du gesetzlich nicht verzichten kannst.'],
      ['Recht und Streitfälle', 'Es gilt das Recht der Republik Türkei. Lebst du als Verbraucher in einem anderen Land, gelten zusätzlich die zwingenden Vorschriften, die dich dort schützen, und du kannst dort klagen.'],
      ['Änderungen', 'Wir können diese Bedingungen aktualisieren. Über wichtige Änderungen informieren wir dich in der App, bevor sie gelten. Weicht eine Übersetzung vom türkischen Text ab, gilt der türkische Text, soweit das Gesetz es erlaubt.'],
    ],
  },
  fr: {
    title: 'Conditions d’utilisation de MyCal', eyebrow: 'Android', h1: 'Conditions d’utilisation de MyCal', date: 'En vigueur depuis le 2 janvier 2027', privacy: 'Politique de confidentialité', contact: 'Contact',
    lede: 'Ces conditions s’appliquent lorsque tu télécharges MyCal sur Google Play et que tu l’utilises. En utilisant MyCal, tu les acceptes ; si tu n’es pas d’accord, n’utilise pas l’application.',
    sections: [
      ['Qui propose MyCal ?', 'MyCal est proposé par Rutkay Aziz Aksu, développeur indépendant établi en Turquie. La version iPhone est soumise au contrat de licence standard d’Apple : {{apple}}.'],
      ['Âge et compte', 'Tu dois avoir au moins 13 ans pour utiliser MyCal. Si tu n’es pas encore majeur dans ton pays, utilise l’application et fais des achats uniquement avec l’accord d’un parent ou tuteur.', 'Donne des informations de compte exactes et ne partage pas ton mot de passe. Écris-nous si tu penses que quelqu’un utilise ton compte sans autorisation.'],
      ['Avertissement santé', 'MyCal n’est pas un dispositif médical et ne donne pas d’avis médical. Les informations sur les calories, les macros, les objectifs, le sport, le cycle et la grossesse sont données à titre général. Ne les utilise pas pour un diagnostic, un traitement ou la contraception.', 'Si tu es enceinte, si tu as une maladie chronique ou des antécédents de trouble alimentaire, ou si tu prends des médicaments, parle à ton médecin ou diététicien avant de changer ton alimentation. En cas d’urgence, appelle le numéro d’urgence local.'],
      ['Résultats de l’IA', 'Les analyses de photos, de voix, de menus et d’étiquettes ainsi que les réponses de l’assistant sont des estimations produites par une IA et peuvent être fausses. En cas d’allergie, ne t’y fie pas pour les ingrédients : vérifie l’emballage et demande à la personne qui a préparé le plat.'],
      ['Abonnements', 'Les fonctions de base sont gratuites. MyCal Plus, le forfait famille et le forfait coach sont des abonnements payants. Le prix, la durée et l’éventuel essai sont affichés avant l’achat ; Google débite ton compte Google Play.', 'Un abonnement se renouvelle automatiquement à la fin de chaque période jusqu’à ce que tu le résilies. Un essai gratuit devient payant si tu ne le résilies pas avant sa fin. Tu peux résilier à tout moment dans Google Play > Profil > Paiements et abonnements > Abonnements, et tu gardes l’accès jusqu’à la fin de la période payée.', 'Supprimer l’application ou ton compte MyCal ne résilie pas ton abonnement ; résilie-le séparément dans Google Play. En cas de changement de prix, tu es prévenu à l’avance selon les règles de Google Play.'],
      ['Remboursements', 'Tu peux demander un remboursement via Google Play, qui applique ses propres règles. Tu peux aussi nous écrire en cas de problème. Tes droits de rétractation et de remboursement prévus par le droit de la consommation de ton pays restent intacts.'],
      ['Travailler avec des experts', 'Les coachs et diététiciens présents dans l’application travaillent de façon indépendante et ne sont pas employés par MyCal. Ils sont responsables du service qu’ils fournissent. Tu paies l’expert directement ; MyCal ne reçoit pas et ne conserve pas ce paiement, et ne prend aucune commission.', 'Consulte le profil de l’expert avant de payer. En cas de problème, utilise « Signaler » dans l’application ; nous examinons le cas et retirons l’expert si nécessaire.'],
      ['Tes contenus et ta conduite', 'Les photos, textes et messages que tu partages t’appartiennent. Tu nous autorises seulement à les stocker, à les traiter et à les montrer aux personnes que tu choisis, pour faire fonctionner l’application. Cette autorisation prend fin quand tu supprimes le contenu.', 'Ne harcèle personne, n’usurpe pas une identité et ne partage pas de contenu illégal, haineux, sexuel ou portant atteinte aux droits d’autrui. N’essaie pas de pirater l’application, d’accéder aux données d’autres personnes, d’extraire des données en masse ou de tricher dans les classements.', 'Tu peux signaler un contenu et bloquer des utilisateurs. Nous pouvons retirer les contenus qui enfreignent ces règles.'],
      ['MyCal Coins et récompenses', 'Les MyCal Coins, badges et points ne servent que dans l’application. Ils n’ont aucune valeur monétaire et ne peuvent être ni échangés contre de l’argent, ni vendus, ni transférés.'],
      ['Fermeture du compte', 'Tu peux supprimer définitivement ton compte à tout moment dans l’application, sous Réglages > Supprimer le compte. Nous pouvons suspendre ou fermer les comptes qui enfreignent ces conditions de façon grave ou répétée. Si possible, nous t’en donnons d’abord la raison et tu peux contester en nous écrivant.'],
      ['Service et responsabilité', 'Nous veillons au bon fonctionnement et à l’exactitude de l’application, mais nous ne pouvons pas promettre qu’elle sera toujours disponible et sans erreur. Des fonctions peuvent changer ou disparaître. Si un service payé est nettement réduit, tes droits légaux sont conservés.', 'Dans la mesure permise par la loi, nous ne répondons pas des dommages indirects imprévisibles. Rien dans ces conditions ne limite notre responsabilité en cas de faute intentionnelle, de faute lourde, de décès ou de dommage corporel, ni les droits des consommateurs auxquels la loi ne permet pas de renoncer.'],
      ['Droit applicable et litiges', 'Ces conditions sont régies par le droit de la République de Turquie. Si tu es un consommateur vivant dans un autre pays, les règles impératives qui t’y protègent s’appliquent aussi et tu peux y saisir la justice.'],
      ['Modifications', 'Nous pouvons mettre à jour ces conditions. Nous te prévenons dans l’application avant l’entrée en vigueur d’un changement important. Si une traduction diffère du texte turc, le texte turc s’applique dans la mesure permise par la loi.'],
    ],
  },
  ja: {
    title: 'MyCal 利用規約', eyebrow: 'Android', h1: 'MyCal 利用規約', date: '発効日：2027年1月2日', privacy: 'プライバシーポリシー', contact: 'お問い合わせ',
    lede: 'この規約は、Google PlayからMyCalをダウンロードして利用する場合に適用されます。MyCalを利用すると、この規約に同意したことになります。同意いただけない場合は、アプリを利用しないでください。',
    sections: [
      ['提供者', 'MyCalは、トルコ在住の個人開発者Rutkay Aziz Aksuが提供しています。iPhone版にはAppleの標準使用許諾契約が適用されます：{{apple}}'],
      ['年齢とアカウント', 'MyCalを利用できるのは13歳以上の方です。お住まいの国で未成年の方は、保護者の許可を得てアプリを利用し、購入してください。', '正しいアカウント情報を入力し、パスワードを他人に教えないでください。不正に使われていると思われる場合はご連絡ください。'],
      ['健康に関する注意', 'MyCalは医療機器ではなく、医学的な助言を行うものでもありません。カロリー、マクロ、目標、スポーツ、生理周期、妊娠に関する情報は一般的な参考情報です。診断、治療、避妊の目的で使わないでください。', '妊娠中の方、持病や摂食障害の経験がある方、薬を服用中の方は、食生活を変える前に医師または管理栄養士に相談してください。緊急時はお住まいの地域の緊急通報番号に電話してください。'],
      ['AIの結果', '写真、音声、メニュー、ラベルの分析とアシスタントの回答は、AIによる推定であり、誤っていることがあります。アレルギーのある方は、原材料の判断に使わず、パッケージを確認し、調理した人に確認してください。'],
      ['定期購入', '基本機能は無料です。MyCal Plus、ファミリープラン、トレーナープランは有料の定期購入です。料金、期間、無料体験の有無は購入前に表示され、料金はGoogleがGoogle Playアカウントに請求します。', '定期購入は、解約するまで各期間の終わりに自動更新されます。無料体験は、終了前に解約しないと有料の定期購入に切り替わります。Google Play > プロフィール > お支払いと定期購入 > 定期購入 からいつでも解約でき、支払い済みの期間が終わるまで利用できます。', 'アプリやMyCalアカウントを削除しても定期購入は解約されません。Google Playで別途解約してください。料金が変わる場合は、Google Playのルールに従って事前にお知らせします。'],
      ['返金', '返金はGoogle Playから申請でき、Googleの返金ルールが適用されます。問題があるときは私たちにもご連絡ください。お住まいの国の消費者法に基づく撤回や返金の権利は影響を受けません。'],
      ['専門家との契約', 'アプリ内のトレーナーや管理栄養士は独立して活動しており、MyCalの従業員ではありません。提供するサービスの責任は本人が負います。料金は専門家に直接支払います。MyCalはこの支払いを受け取ったり預かったりせず、手数料も取りません。', '支払う前に専門家のプロフィールを確認してください。問題があればアプリ内の「報告」からお知らせください。内容を確認し、必要に応じてその専門家をアプリから削除します。'],
      ['投稿と行動のルール', '共有した写真、文章、メッセージはあなたのものです。アプリを動かすために、それらを保存、処理し、あなたが選んだ相手に表示することだけを許可していただきます。コンテンツを削除すると、この許可は終了します。', '嫌がらせやなりすましをしたり、違法なもの、差別的なもの、性的なもの、他人の権利を侵害するものを共有したりしないでください。アプリへの不正侵入、他人のデータへのアクセス、データの大量取得、ランキングでの不正もしないでください。', 'コンテンツの報告や利用者のブロックができます。ルールに違反するコンテンツは削除することがあります。'],
      ['MyCalコインと特典', 'MyCalコイン、バッジ、ポイントはアプリ内でのみ使えます。金銭的価値はなく、換金、販売、譲渡はできません。'],
      ['アカウントの終了', 'アプリの「設定 > アカウントを削除」から、いつでもアカウントを完全に削除できます。この規約に重大または繰り返し違反したアカウントは、停止または終了することがあります。可能な場合は事前に理由をお知らせし、ご連絡いただければ異議を申し立てることができます。'],
      ['サービスと責任', 'アプリが正しく動くよう努めていますが、中断や誤りがまったくないことは約束できません。機能は変更または終了することがあります。お支払い済みのサービスが大きく減った場合、法律上の権利はそのまま残ります。', '法律が認める範囲で、予見できない間接的な損害について責任を負いません。この規約は、故意、重大な過失、死亡、身体の傷害に対する責任や、法律上放棄できない消費者の権利を制限するものではありません。'],
      ['準拠法と紛争', 'この規約にはトルコ共和国の法律が適用されます。他の国にお住まいの消費者には、その国の強行的な消費者保護規定も適用され、その国の裁判所に訴えることができます。'],
      ['変更', 'この規約は更新されることがあります。重要な変更は、発効前にアプリ内でお知らせします。翻訳とトルコ語の本文が異なる場合は、法律が認める範囲でトルコ語の本文が優先します。'],
    ],
  },
  ko: {
    title: 'MyCal 이용약관', eyebrow: 'Android', h1: 'MyCal 이용약관', date: '시행일: 2027년 1월 2일', privacy: '개인정보 처리방침', contact: '문의',
    lede: '이 약관은 Google Play에서 MyCal을 내려받아 사용할 때 적용돼요. MyCal을 사용하면 약관에 동의하는 것이며, 동의하지 않으면 앱을 사용하지 마세요.',
    sections: [
      ['제공자', 'MyCal은 튀르키예에 거주하는 개인 개발자 Rutkay Aziz Aksu가 제공해요. iPhone 버전에는 Apple의 표준 라이선스 계약이 적용돼요: {{apple}}'],
      ['나이와 계정', 'MyCal은 만 13세 이상만 사용할 수 있어요. 거주 국가에서 미성년자라면 보호자의 허락을 받고 앱을 사용하고 구매하세요.', '계정 정보를 정확하게 입력하고 비밀번호를 공유하지 마세요. 누군가 계정을 무단으로 사용한다고 생각되면 알려 주세요.'],
      ['건강 관련 안내', 'MyCal은 의료 기기가 아니며 의학적 조언을 하지 않아요. 칼로리, 매크로, 목표, 운동, 생리 주기, 임신 정보는 일반적인 참고용이에요. 진단, 치료, 피임 목적으로 사용하지 마세요.', '임신 중이거나 만성 질환 또는 섭식 장애 경험이 있거나 약을 복용 중이라면 식단을 바꾸기 전에 의사나 영양사와 상담하세요. 응급 상황에서는 현지 응급 번호로 전화하세요.'],
      ['AI 결과', '사진, 음성, 메뉴, 라벨 분석과 어시스턴트의 답변은 AI가 만든 추정치이며 틀릴 수 있어요. 알레르기가 있다면 재료를 판단할 때 이 결과에 의존하지 말고, 포장을 확인하고 음식을 만든 사람에게 물어보세요.'],
      ['구독', '기본 기능은 무료예요. MyCal Plus, 가족 요금제, 트레이너 요금제는 유료 구독이에요. 가격, 기간, 체험 여부는 구매 전에 표시되며, 결제는 Google이 Google Play 계정으로 청구해요.', '구독은 해지할 때까지 각 기간이 끝날 때 자동으로 갱신돼요. 무료 체험은 끝나기 전에 해지하지 않으면 유료 구독으로 바뀌어요. Google Play > 프로필 > 결제 및 구독 > 정기 결제에서 언제든 해지할 수 있고, 결제한 기간이 끝날 때까지 계속 이용할 수 있어요.', '앱이나 MyCal 계정을 삭제해도 구독은 해지되지 않아요. Google Play에서 따로 해지하세요. 가격이 바뀌면 Google Play 규정에 따라 미리 알려 드려요.'],
      ['환불', '환불은 Google Play에서 요청할 수 있으며 Google의 환불 규정이 적용돼요. 문제가 있으면 저희에게도 알려 주세요. 거주 국가의 소비자법에 따른 청약 철회 및 환불 권리는 그대로 유지돼요.'],
      ['전문가와 함께하기', '앱의 트레이너와 영양사는 독립적으로 일하며 MyCal의 직원이 아니에요. 제공하는 서비스에 대한 책임은 본인에게 있어요. 비용은 전문가에게 직접 지불해요. MyCal은 이 돈을 받거나 보관하지 않으며 수수료도 받지 않아요.', '지불하기 전에 전문가의 프로필을 확인하세요. 문제가 있으면 앱의 신고 기능으로 알려 주세요. 내용을 확인하고 필요하면 해당 전문가를 앱에서 제외해요.'],
      ['콘텐츠와 행동 규칙', '공유한 사진, 글, 메시지는 회원님의 것이에요. 앱을 운영하기 위해 이를 저장하고 처리하며 회원님이 선택한 사람에게 보여 주는 것만 허락해 주시면 돼요. 콘텐츠를 삭제하면 이 허락도 끝나요.', '다른 사람을 괴롭히거나 사칭하지 말고, 불법적이거나 혐오스럽거나 성적이거나 타인의 권리를 침해하는 콘텐츠를 공유하지 마세요. 앱을 해킹하거나 다른 사람의 데이터에 접근하거나 데이터를 대량으로 수집하거나 순위에서 부정행위를 하지 마세요.', '콘텐츠를 신고하고 사용자를 차단할 수 있어요. 규칙을 어긴 콘텐츠는 삭제할 수 있어요.'],
      ['MyCal 코인과 보상', 'MyCal 코인, 배지, 점수는 앱 안에서만 사용돼요. 금전적 가치가 없으며 현금으로 바꾸거나 판매하거나 양도할 수 없어요.'],
      ['계정 종료', '앱의 설정 > 계정 삭제에서 언제든 계정을 영구적으로 삭제할 수 있어요. 이 약관을 심각하게 또는 반복해서 어긴 계정은 정지하거나 종료할 수 있어요. 가능하면 먼저 이유를 알려 드리며, 저희에게 연락해 이의를 제기할 수 있어요.'],
      ['서비스와 책임', '앱이 정확하게 잘 작동하도록 노력하지만, 중단이나 오류가 전혀 없다고 약속할 수는 없어요. 기능은 바뀌거나 없어질 수 있어요. 결제한 서비스가 크게 줄어들면 법적 권리는 그대로 유지돼요.', '법이 허용하는 범위에서 예측할 수 없는 간접 손해에 대해서는 책임지지 않아요. 이 약관의 어떤 내용도 고의, 중과실, 사망이나 신체 상해에 대한 책임 또는 법으로 포기할 수 없는 소비자 권리를 제한하지 않아요.'],
      ['준거법과 분쟁', '이 약관에는 튀르키예 공화국 법이 적용돼요. 다른 나라에 거주하는 소비자라면 그 나라의 강행 소비자 보호 규정도 적용되며, 그곳의 법원에 소송을 제기할 수 있어요.'],
      ['변경', '이 약관은 업데이트될 수 있어요. 중요한 변경은 시행 전에 앱에서 알려 드려요. 번역문과 튀르키예어 원문이 다르면 법이 허용하는 범위에서 튀르키예어 원문이 우선해요.'],
    ],
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const source = readFileSync('support.html', 'utf8');
const head = source.slice(source.indexOf('<head>'), source.indexOf('</head>') + '</head>'.length);
const count = T.tr.sections.map((s) => s.length).join();

for (const [lang, t] of Object.entries(T)) {
  if (t.sections.map((s) => s.length).join() !== count) throw new Error(`${lang}: a section or paragraph is missing`);
  const text = (p) => esc(p).replace('{{apple}}', `<a href="${APPLE}">Apple EULA</a>`);
  const langs = Object.keys(T).map((l) => (l === lang ? `<strong>${NAME[l]}</strong>` : `<a href="${FILE[l]}" hreflang="${l}" style="color:inherit">${NAME[l]}</a>`)).join(' · ');
  writeFileSync(FILE[lang], `<!doctype html>
<html lang="${lang}">
${head.replace(/<title>[^<]*<\/title>/, `<title>${esc(t.title)}</title>`).replace('</head>', '<style>section + section { margin-top: 32px; } section a { color: var(--accent); overflow-wrap: anywhere; } .date { color: var(--text-muted); font-size: 0.95rem; }</style>\n</head>')}
<body>

<div class="wrap">
  <span class="eyebrow" lang="en"><span class="mark"></span>${esc(t.eyebrow)}</span>
  <h1>${esc(t.h1)}</h1>
  <p class="date">${esc(t.date)}</p>
  <p class="lede">${esc(t.lede)}</p>

${t.sections.map(([h, ...ps], i) => `  <section>\n    <h2>${i + 1}. ${esc(h)}</h2>\n${ps.map((p) => `    <p>${text(p)}</p>`).join('\n')}\n  </section>`).join('\n')}

  <footer>
    <span>MyCal · <a href="privacy-policy.html" style="color:inherit">${esc(t.privacy)}</a></span>
    <span>${esc(t.contact)}: <a href="mailto:${EMAIL}" style="color:inherit">${EMAIL}</a></span>
  </footer>
  <footer style="border-top:0;padding-top:8px"><span>${langs}</span></footer>
</div>

</body>
</html>
`);
}
console.log('built', Object.values(FILE).join(', '));
