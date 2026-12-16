/*!
 * EGEROBOT Ürün Haritası — merkezi gömülebilir bileşen.
 * Kaynak: 000-APPS/00-MERKEZ/urun-haritasi/src/product-map.js
 * Derleme: python3 00-MERKEZ/urun-haritasi/build.py  (veri bu dosyaya gömülür)
 *
 * Kullanım (her yüzeyde aynı):
 *   <div data-ege-product-map data-lang="tr" style="height:80vh"></div>
 *   <script src="https://moberium.com/widget/product-map.js" defer></script>
 *
 * data-lang: tr | en (yoksa <html lang>, o da yoksa en).
 * data-theme: light | dark | auto (işletim sistemi) | inherit (sayfanın <html data-theme> / .dark'ı).
 */
(function () {
  "use strict";
  var DATA = {"title_tr":"EGEROBOT Ürün Haritası","title_en":"EGEROBOT Product Map","measured_at":"2026-12-16","groups":[{"key":"sunuculu-endustriyel","title_tr":"Sunuculu Ürünler — Endüstriyel","title_en":"Server Products — Industrial","side":"right","color":"#2563EB","kind":"product","products":[{"slug":"optifora","bundle":"com.egerobot.appop","name":"Optifora","accent":"#0E2A48","icon":"optifora.svg","slogan":{"tr":"Her sektör için tek uyum portalı","en":"One compliance portal for every sector"},"description":{"tr":"İş sağlığı ve güvenliği, mevzuat zekâsı, çevre, enerji, endüstriyel standartlar, karbon ve ESG, TPM — tek yerde.","en":"Occupational health and safety, regulatory intelligence, environment, energy, industrial standards, carbon and ESG, TPM — in one place."},"links":{"web":"https://www.optifora.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"apartella","bundle":"com.egerobot.appap","name":"Apartella","accent":"#006D6F","icon":"apartella.svg","slogan":{"tr":"Aidat, toplantı ve gider defteri","en":"Dues, meetings and the ledger"},"description":{"tr":"Para nereye gidiyor, kim ödemiş, geçen toplantıda tam olarak neye karar verildi ve açtığım talep ne oldu?","en":"Where is the money going, who has paid, what did the board decide at the last meeting, and what happened to my request?"},"links":{"android":"https://play.google.com/store/apps/details?id=com.egerobot.appap","web":"https://www.apartella.com/"},"status":{"ios":"registered","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"fispera","bundle":"com.egerobot.appfs","name":"Fispera","accent":"#7C1D2E","icon":"fispera.svg","slogan":{"tr":"Fatura, gider ve kalan nakit","en":"Invoices, expenses, what is left"},"description":{"tr":"Bu ay ne kestim, kim hâlâ borçlu ve bu haftanın ödemeleri düştükten sonra kasada gerçekte ne kalıyor?","en":"What did I invoice this month, who still owes me, and after this week's payments how much is actually left in the till?"},"links":{"web":"https://www.fispera.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"turnigate","bundle":"com.egerobot.apptg","name":"TurniGate","accent":"#616F8B","icon":"turnigate.svg","slogan":{"tr":"Okula kim girdi, kim eksik","en":"Who came in and who is missing"},"description":{"tr":"Saat sekizi yirmi geçe kim geldi, kim eksik, alarm çalarsa herkes nerede; üstelik okulunuzda zaten duran turnikenin sinyaliyle?","en":"At twenty past eight, who has arrived, who is missing, and where is everyone if the alarm sounds, using the turnstile you already have?"},"links":{"android":"https://play.google.com/store/apps/details?id=com.egerobot.apptg","web":"https://www.turnigate.com/"},"status":{"ios":"registered","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"proximun","bundle":"com.egerobot.apppr","name":"Proximun","accent":"#0F4C81","icon":"proximun.svg","slogan":{"tr":"Bölge, alarm ve personel devamı","en":"Zones, alerts and attendance"},"description":{"tr":"Kim nerede, ne kadar süredir ve orada bulunmaya yetkisi var mı? Bölge ihlali, oluştuğu anda alarma döner.","en":"Who is where, for how long, and are they allowed to be there? Zone breaches become an alert the moment they happen."},"links":{"web":"https://www.proximun.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"educerra","bundle":"com.egerobot.apped","name":"Educerra","accent":"#0B7285","icon":"educerra.svg","slogan":{"tr":"Zorunlu eğitim ve kanıt kaydı","en":"Staff training you can prove"},"description":{"tr":"Bu kişiye mevzuat hangi eğitimi zorunlu kılıyor, eğitim gerçekten yapıldı mı ve önümüzdeki ay hangisinin süresi doluyor?","en":"Which training does the law require for this person, was it actually done, and what runs out of date next month?"},"links":{"web":"https://www.educerra.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"codelob","bundle":"com.egerobot.appcd","name":"codelob","accent":"#0E9488","icon":"codelob.svg","slogan":{"tr":"Sürümlü standart kod tabloları","en":"Standard code tables, versioned"},"description":{"tr":"Bir sınıflamanın bu ülkede bugün hangi sürümü geçerli ve sistemimin kurulduğu sürümden bu yana neler değişti?","en":"Which version of a classification is in force in this country today, and what changed since the one my system was built on?"},"links":{"web":"https://www.codelob.com/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"agrowen","bundle":"com.egerobot.appag","name":"Agrowen","accent":"#DC5734","icon":"agrowen.svg","slogan":{"tr":"Yem fabrikası yönetimi tek platformda","en":"Feed mill management on one platform"},"description":{"tr":"Hammadde kabulünden sevkiyata kadar hangi parti hangi formüle girdi, hangi siloda duruyor, laboratuvar ne ölçtü; hepsi aynı kayıtta.","en":"From raw material intake to dispatch: which lot went into which formula, which silo it sits in and what the lab measured, all on the same record."},"links":{"web":"https://www.agrowen.com/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"orvisign","bundle":"com.egerobot.appor","name":"Orvisign","accent":"#0083E7","icon":"orvisign.svg","slogan":{"tr":"E-imza kartınızla her siteden imzalayın","en":"Sign with your e-signature card, from any website"},"description":{"tr":"PDF, XML ve her dosyayı nitelikli sertifikanızla ya da mobil imzayla imzalayın, Medula ve site isteklerini yanıtlayın, imzalı belgeyi doğrulayın; anahtar kartınızda kalır.","en":"Sign PDF, XML and any file with your qualified certificate or mobile signature, answer Medula and site requests, and verify signed documents; the key stays on your card."},"links":{"web":"https://orvisign.com/"},"status":{"ios":"registered","android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"keedesk","bundle":"com.egerobot.appkd","name":"KeeDesk","accent":"#844D3E","icon":"keedesk.svg","slogan":{"tr":"Bilgisayarlarınız her yerden, uçtan uca şifreli","en":"Your computers, from anywhere, end-to-end encrypted"},"description":{"tr":"Kendi bilgisayarlarınıza ya da sahibinin izin verdiği bir bilgisayara uzaktan erişim. Mac ve Windows doğrudan bağlanır, aradaki her şey şifrelenir ve oturum yalnız ekranın başındaki kişi evet derse başlar.","en":"Remote access to your own computers, or to one whose owner lets you in. Mac and Windows connect directly, everything between them is encrypted, and a session starts only when the person at the screen says yes."},"links":{"ios":"https://apps.apple.com/us/app/keedesk/id6839388966","android":"https://play.google.com/store/apps/details?id=com.egerobot.appkd","web":"https://keedesk.com/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null}]},{"key":"sunuculu-diger","title_tr":"Sunuculu Ürünler — Diğer","title_en":"Server Products — Other","side":"right","color":"#7C3AED","kind":"product","products":[{"slug":"lingachat","bundle":"com.egerobot.applc","name":"Linga Chat","accent":"#0ea5e9","icon":"lingachat.svg","slogan":{"tr":"41 dilde eşleşin, konuşun, öğrenin.","en":"Match, talk, learn — in 41 languages."},"description":{"tr":"Dil değişimini gerçek sosyal hayata bağlayan premium platform: eşleşin, konuşun, öğrenin.","en":"The premium platform that connects language exchange to real social life: match, talk, learn."},"links":{"ios":"https://apps.apple.com/us/app/linga-chat/id6785977344","android":"https://play.google.com/store/apps/details?id=com.egerobot.applc","web":"https://www.lingachat.com/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"pray-assist","bundle":"com.egerobot.apppa","name":"Pray Assist","accent":"#1E8E92","icon":"pray-assist.svg","slogan":{"tr":"Vaktinde, hiç araya girmeden.","en":"On time, never in the way."},"description":{},"links":{"web":"https://www.prayassist.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"pet-in-chat","bundle":"com.egerobot.apppc","name":"Pet in Chat","accent":"#FF5C39","icon":"pet-in-chat.svg","slogan":{"tr":"Hayvan sahiplerinin sosyal akışı","en":"A social feed for animal people"},"description":{"tr":"Hayvanı olan insanlar için sosyal uygulama: her hayvana kendi profili, açılmaya değer bir akış, türe göre gruplar ve yakınınızdaki sahipler.","en":"A social app for people with animals: a profile for each pet, a feed worth opening, groups by species and owners nearby."},"links":{"web":"https://www.petinchat.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"nikah-talk","bundle":"com.egerobot.appnt","name":"Nikah Talk","accent":"#0FB5A6","icon":"nikah-talk.svg","slogan":{"tr":"Evlilik, helal yoldan.","en":"Marriage, the halal way."},"description":{"tr":"Ciddi ve inanç odaklı bir evlilik yolu arayan Müslümanlar için saygılı bir eşleştirme uygulaması.","en":"A respectful matchmaking app for Muslims seeking a serious, faith-centered path to marriage."},"links":{"web":"https://www.nikahtalk.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"habitpen","bundle":"com.egerobot.apphp","name":"Habit Pen","accent":"#5B2CD9","icon":"habitpen.svg","slogan":{"tr":"Seri, hatırlatma ve rutin","en":"Streaks, reminders and routine"},"description":{"tr":"Günde bir kez işaretleyin, seriyi kırmayın, gerçekten yaptığınız günler için jeton kazanın.","en":"Mark it once a day, keep the streak alive, and earn tokens for the days you actually showed up."},"links":{"web":"https://www.habitpen.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"spiruta","bundle":"com.egerobot.appsp","name":"Spiruta","accent":"#8E2F63","icon":"spiruta.svg","slogan":{"tr":"Doğum haritası, tarot ve fincan","en":"Birth chart, tarot and the cup"},"description":{"tr":"Haritam gerçekte ne söylüyor, bu üç kart birlikte ne anlama geliyor ve dün gece gördüğüm rüya neydi?","en":"What does my chart actually say, what do these three cards mean together, and what was that dream last night about?"},"links":{"web":"https://www.spiruta.com/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"codexfan","bundle":"com.egerobot.appcx","name":"CodexFan","accent":"#0B5C8C","icon":"codexfan.svg","slogan":{"tr":"Yazarın hayran kitlesini kurduğu yer","en":"Where authors build their fan base"},"description":{"tr":"Okurlarımı iki kitap arasında nasıl yanımda tutar, onlara tek dokunuşla ulaşır ve daha fazlasını isteyenlerden nasıl kazanırım?","en":"How do I keep my readers close between books, reach them in one tap and earn from the ones who want more?"},"links":{"web":"https://www.codexfan.com/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"ohsehub","bundle":"com.egerobot.appoh","name":"OhseHub","accent":"#B61D36","icon":"ohsehub.svg","slogan":{"tr":"İş sağlığı ve güvenliğinin profesyonel ağı","en":"The professional network for OHS"},"description":{"tr":"İş güvenliği uzmanları, iş yeri hekimleri ve İSG firmaları bilgi paylaşır, meslektaşına sorar, iş bulur ve doğrulanmış sertifikasını gösterir.","en":"Where occupational safety specialists, workplace physicians and OHS firms share knowledge, ask colleagues, find jobs and show a verified certificate."},"links":{"web":"https://www.ohsehub.com/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"bornsaga","bundle":"com.egerobot.appbs","name":"BornSaga","accent":null,"icon":null,"slogan":{},"description":{},"links":{"web":"https://www.bornsaga.com/"},"status":{"ios":"registered","android":null},"flags":["ios","android","web"],"kind":"product","parent":null}]},{"key":"sirket","title_tr":"Şirket Ürünleri","title_en":"Company Products","side":"right","color":"#0F766E","kind":"product","products":[{"slug":"egerobot","bundle":"com.egerobot.appeg","name":"EGEROBOT","accent":null,"icon":null,"slogan":{},"description":{},"links":{"web":"https://www.egerobot.com/","android":"https://play.google.com/store/apps/details?id=com.egerobot.appeg"},"status":{"ios":"registered","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"moberium","bundle":"com.egerobot.appmb","name":"Moberium","accent":null,"icon":null,"slogan":{},"description":{},"links":{"web":"https://www.moberium.com/","android":"https://play.google.com/store/apps/details?id=com.egerobot.appmb"},"status":{"ios":"registered","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null}]},{"key":"masaustu","title_tr":"Masaüstü Ürünleri","title_en":"Desktop Products","side":"right","color":"#B45309","kind":"product","products":[{"slug":"panel-kapisi","bundle":"com.egerobot.panelkapisi","name":"Panel Kapısı","accent":null,"icon":null,"slogan":{},"description":{},"links":{},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"urmap","bundle":"com.egerobot.urmap","name":"Urmap","accent":null,"icon":null,"slogan":{},"description":{},"links":{},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"appqery","bundle":"com.egerobot.appqery","name":"AppQery","accent":null,"icon":null,"slogan":{},"description":{},"links":{},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"hastane-randevu","bundle":"com.egerobot.hastanerandevu","name":"Hastane Randevu","accent":null,"icon":null,"slogan":{},"description":{},"links":{},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"medya-bayik","bundle":"com.egerobot.medyabayik","name":"Medya Bayık","accent":null,"icon":null,"slogan":{},"description":{},"links":{},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"multifarm","bundle":"com.egerobot.multifarm","name":"MultiFarm","accent":null,"icon":null,"slogan":{},"description":{},"links":{},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null}]},{"key":"tarayici-eklentileri","title_tr":"Tarayıcı Eklentileri","title_en":"Browser Extensions","side":"right","color":"#0891B2","kind":"extension","products":[{"slug":"ext-fispera-gib","bundle":null,"name":"Fispera GİB Portalları","accent":"#7C1D2E","icon":"fispera.svg","slogan":{},"description":{},"links":{"chrome":"https://chromewebstore.google.com/detail/goepnadhaagglmnombfpjimjjpclbmnp","firefox":"https://addons.mozilla.org/firefox/addon/fispera-gib-portals/"},"status":{"chrome":"live","firefox":"live","opera":null},"flags":["chrome","firefox","opera"],"kind":"extension","parent":{"slug":"fispera","name":"Fispera"}},{"slug":"ext-optifora-katip","bundle":null,"name":"Optifora İSG-KATİP Köprüsü","accent":"#0E2A48","icon":"optifora.svg","slogan":{},"description":{},"links":{"chrome":"https://chromewebstore.google.com/detail/oefdnnddiminicpfaomahdengbjmmkia","firefox":"https://addons.mozilla.org/firefox/addon/optifora-isg-katip-bridge/","edge":"https://microsoftedge.microsoft.com/addons/detail/elfpcbapaokeanbbpmomgcelnlombjpm"},"status":{"chrome":"live","firefox":"live","edge":"live","opera":null},"flags":["chrome","firefox","edge","opera"],"kind":"extension","parent":{"slug":"optifora","name":"Optifora"}},{"slug":"ext-optifora-medula","bundle":null,"name":"Optifora MEDULA Köprüsü","accent":"#0E2A48","icon":"optifora.svg","slogan":{},"description":{},"links":{"firefox":"https://addons.mozilla.org/firefox/addon/optifora-medula-bridge/","edge":"https://microsoftedge.microsoft.com/addons/detail/eedihpappgjkeonpambhbjnpnjljodoa"},"status":{"firefox":"live","edge":"live","opera":null},"flags":["firefox","edge","opera"],"kind":"extension","parent":{"slug":"optifora","name":"Optifora"}},{"slug":"ext-orvisign","bundle":null,"name":"Orvisign","accent":"#0083E7","icon":"orvisign.svg","slogan":{},"description":{},"links":{"chrome":"https://chromewebstore.google.com/detail/ddhncflbpobbihnofeclekmdepgleehj","edge":"https://microsoftedge.microsoft.com/addons/detail/dnbimnofkloaafdmmkkkjbmhmcidgokb"},"status":{"chrome":"live","edge":"live","opera":null},"flags":["chrome","edge","opera"],"kind":"extension","parent":{"slug":"orvisign","name":"Orvisign"}}]},{"key":"yardimci-uygulamalar","title_tr":"Yardımcı Uygulamalar","title_en":"Helper Apps","side":"right","color":"#4F46E5","kind":"helper","products":[{"slug":"helper-orvisign","bundle":null,"name":"Orvisign Tarayıcı Yardımcısı","accent":"#0083E7","icon":"orvisign.svg","slogan":{},"description":{},"links":{"mac":"https://orvisign.com/download/Orvisign-13.0.9.pkg","windows":"https://apps.microsoft.com/detail/9P7PP83ZG7DR"},"status":{"mac":"live","windows":"live"},"flags":["mac","windows"],"kind":"helper","parent":{"slug":"orvisign","name":"Orvisign"}},{"slug":"helper-keedesk","bundle":null,"name":"KeeDesk","accent":"#844D3E","icon":"keedesk.svg","slogan":{},"description":{},"links":{"mac":"https://github.com/egerobot/keedesk-releases/releases/latest/download/KeeDesk.dmg","windows":"https://apps.microsoft.com/detail/9P2GW8ZSNHW7","github":"https://github.com/egerobot/keedesk-releases/releases"},"status":{"mac":"live","windows":"live","github":"live"},"flags":["mac","windows","github"],"kind":"helper","parent":{"slug":"keedesk","name":"KeeDesk"}}]},{"key":"sunucusuz-endustriyel","title_tr":"Sunucusuz Ürünler — Endüstriyel","title_en":"Serverless Products — Industrial","side":"left","color":"#DC2626","kind":"product","products":[{"slug":"procshield","bundle":"com.egerobot.procshield","name":"Procshield","accent":"#1B2024","icon":"procshield.svg","slogan":{"tr":"HAZOP, LOPA ve değişiklik yönetimi","en":"HAZOP, LOPA and change control"},"description":{"tr":"Bu prosesin hangi sapması büyük kazaya yol açar, onu hangi koruma katmanı tutuyor ve o katman hâlâ sağlam mı?","en":"Which deviation in this process can cause a major accident, which protection layer holds it, and is that layer still sound?"},"links":{"web":"https://moberium.com/apps/procshield/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"auditective","bundle":"com.egerobot.auditective","name":"Auditective","accent":"#2B3150","icon":"auditective.svg","slogan":{"tr":"Saha denetimi, bulgu ve imzalı rapor","en":"Site audits, findings, signed reports"},"description":{"tr":"Hangi bulgu hâlâ açık, kimin üzerinde ve ne zamana kadar; imzaladığınız raporun değişmediği hâlâ gösterilebilir mi?","en":"Which finding is still open, who owns it and by when, and can the report you signed still be shown to be unaltered?"},"links":{"web":"https://moberium.com/apps/auditective/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"prevenata","bundle":"com.egerobot.prevenata","name":"Prevenata","accent":"#002635","icon":"prevenata.svg","slogan":{"tr":"Görevlendirme, kadro ve sözleşme","en":"Assignments, staff and contracts"},"description":{"tr":"Kadromdan kim bu işletmeye gidebilir, bu ay kaç dakika hizmet borçluyuz ve sıradaki sözleşme ne zaman bitiyor?","en":"Who on my staff may go to this workplace, how many minutes is it owed this month, and whose contract ends next?"},"links":{"web":"https://moberium.com/apps/prevenata/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"occumetry","bundle":"com.egerobot.occumetry","name":"Occumetry","accent":"#409BBE","icon":"occumetry.svg","slogan":{"tr":"İş yerinde sağlık gözetimi","en":"Health surveillance at work"},"description":{"tr":"Bu iş yerinde kimin sağlığı, hangi etkene karşı, ne zamana kadar gözetilecek ve bu gözetim gerçekten yapıldı mı?","en":"Whose health at this workplace is due a check, against which exposure and by when, and was it actually done?"},"links":{"web":"https://moberium.com/apps/occumetry/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"regulide","bundle":"com.egerobot.regulide","name":"Regulide","accent":"#A35F00","icon":"regulide.svg","slogan":{"tr":"KVKK ve GDPR yükümlülükleri takipte","en":"KVKK and GDPR duties, kept on track"},"description":{"tr":"Şirketim VERBİS'e kayıt olmak zorunda mı, hangi aydınlatma metni, başvuru süresi ya da ihlal sayacı hâlâ açık?","en":"Does my company have to register with VERBİS, and which notice, request deadline or breach clock is still open?"},"links":{"web":"https://moberium.com/apps/regulide/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"firstaidgo","bundle":"com.egerobot.firstaidgo","name":"FirstAidGo","accent":"#C62828","icon":"firstaidgo.svg","slogan":{"tr":"Evde ve iş yerinde acil adımlar","en":"Emergency steps, at home and at work"},"description":{"tr":"Biri yere yığıldı ya da eli makineye sıkıştı: önce ne yaparsınız, yardım gelene kadar neyi yapmamanız gerekir?","en":"Someone has collapsed, or a hand is caught in a machine: what do you do first, and what must you not do until help arrives?"},"links":{"web":"https://moberium.com/apps/firstaidgo/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"firemetry","bundle":"com.egerobot.firemetry","name":"Firemetry","accent":"#D71920","icon":"firemetry.svg","slogan":{"tr":"Kurum itfaiyesinin kayıt defteri","en":"In-house fire brigade record book"},"description":{"tr":"Ekip ihbara kaç dakikada vardı, kim hâlâ sayılmadı, hangi söndürücünün ya da solunum setinin test tarihi geçti?","en":"When did the crew reach the alarm, who is still uncounted, and which extinguisher or breathing set is past its test date?"},"links":{"web":"https://moberium.com/apps/firemetry/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"envometric","bundle":"com.egerobot.envometric","name":"Envometric","accent":"#0E3A53","icon":"envometric.svg","slogan":{"tr":"Atık, emisyon ve izin takibi","en":"Waste, emissions and permits"},"description":{"tr":"Hangi atığın depolama süresi doldu, bu baca sonucu referans oksijene göre sınırın altında mı, iznin bitiş tarihi ne zaman?","en":"Which waste has sat past its storage limit, is this stack result within the limit at reference oxygen, and when does the permit expire?"},"links":{"web":"https://moberium.com/apps/envometric/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"laborcope","bundle":"com.egerobot.laborcope","name":"Laborcope","accent":"#5E72AB","icon":"laborcope.svg","slogan":{"tr":"Kontrol listesi, ceza ve mühürlü tutanak","en":"Checklist, fines and a sealed minute"},"description":{"tr":"Bu iş yeri hangi kontrol maddelerini getiriyor, hangi ihtarların süresi doldu, 2026 tablolarına göre ceza ne olabilir?","en":"Which check items does this workplace bring, which warnings are past their deadline, and what could the fine be under the 2026 tables?"},"links":{"web":"https://moberium.com/apps/laborcope/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"nomentra","bundle":"com.egerobot.nomentra","name":"Nomentra","accent":"#8F4D00","icon":"nomentra.svg","slogan":{"tr":"UN numarası, etiket ve muafiyet","en":"UN number, labels and exemption"},"description":{"tr":"Bu bidondaki madde hangi UN numarası, hangi sınıf ve etiketleri taşıyor, yükün tamamı 1.1.3.6 sınırının altında kalıyor mu?","en":"Which UN number is this drum, what class and labels does it carry, and does the whole load stay under the 1.1.3.6 limit?"},"links":{"ios":"https://apps.apple.com/us/app/nomentra-adr-dangerous-goods/id6821730016","android":"https://play.google.com/store/apps/details?id=com.egerobot.nomentra","web":"https://moberium.com/apps/nomentra/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"exposens","bundle":"com.egerobot.exposens","name":"Exposens","accent":"#292B2D","icon":"exposens.svg","slogan":{"tr":"Vardiya boyunca maruz kalma","en":"Exposure across the whole shift"},"description":{"tr":"Bu çalışan sekiz saatte gerçekte ne kadar maruz kaldı ve bu değerin ne kadarının düşmesi gerekiyor?","en":"What was this worker actually exposed to over eight hours, and how much of that value has to come off?"},"links":{"web":"https://moberium.com/apps/exposens/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"meetgenda","bundle":"com.egerobot.meetgenda","name":"Meetgenda","accent":"#2B4468","icon":"meetgenda.svg","slogan":{"tr":"Gerçekten kapanan kararlar","en":"Decisions that actually close"},"description":{"tr":"Bu kurul ne zaman toplandı, kim vardı, ne karar aldı — ve o karar kapandı mı?","en":"When did this board meet, who was there, what did it decide — and did that decision ever close?"},"links":{"ios":"https://apps.apple.com/us/app/meetgenda-meeting-minutes/id6814776814","android":"https://play.google.com/store/apps/details?id=com.egerobot.meetgenda","web":"https://moberium.com/apps/meetgenda/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"ergosight","bundle":"com.egerobot.ergosight","name":"ergosight","accent":"#555458","icon":"ergosight.svg","slogan":{"tr":"Kas-iskelet yükü, puanıyla","en":"Musculoskeletal load, scored"},"description":{"tr":"Bu görev bu duruşta, bu ağırlıkta ve bu tekrarla ne kadar yük demek ve iyileştirmeden sonra gerçekte ne değişti?","en":"How heavy is this task in this posture, at this weight and this repetition — and what actually changed after the fix?"},"links":{"web":"https://moberium.com/apps/ergosight/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"sdsbuddy","bundle":"com.egerobot.sdsbuddy","name":"SDSBuddy","accent":"#2F4858","icon":"sdsbuddy.svg","slogan":{"tr":"On altı bölüm, sırası bozulmadan","en":"Sixteen sections, in order"},"description":{"tr":"Bu karışımın on altı bölümlük güvenlik bilgi formunu kim dolduracak ve bu kimyasallardan hangileri yan yana duramaz?","en":"Who is going to write the sixteen-section safety data sheet for this mixture, and which of these chemicals must not stand side by side?"},"links":{"ios":"https://apps.apple.com/us/app/sdsbuddy-safety-data-sheets/id6821730082","android":"https://play.google.com/store/apps/details?id=com.egerobot.sdsbuddy","web":"https://moberium.com/apps/sdsbuddy/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"examinal","bundle":"com.egerobot.examinal","name":"Examinal","accent":"#10787F","icon":"examinal.svg","slogan":{"tr":"Muayenenin baştan sona kaydı","en":"The full record of every examination"},"description":{"tr":"Bu hastayı en son ne zaman gördüm, o gün ne yazdım ve hangi tetkiğin sonucunu hâlâ bekliyorum?","en":"When did I last see this patient, what did I write that day, and whose test result am I still waiting for?"},"links":{"ios":"https://apps.apple.com/us/app/examinal-clinical-exam-notes/id6813193318","android":"https://play.google.com/store/apps/details?id=com.egerobot.examinal","web":"https://moberium.com/apps/examinal/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"pictomaker","bundle":"com.egerobot.pictomaker","name":"Pictomaker","accent":"#7E93A8","icon":"pictomaker.svg","slogan":{"tr":"Dayanağı yazan güvenlik levhası","en":"Safety signs with their article"},"description":{"tr":"Bu iş için hangi levhayı asmam gerekiyor, o gerekliliğin mevzuattaki maddesi hangisi ve levhayı kim çizecek?","en":"Which sign does this job actually require, where in the regulation does that requirement sit, and who is going to draw the plate?"},"links":{"web":"https://moberium.com/apps/pictomaker/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"evacuo","bundle":"com.egerobot.evacuo","name":"Evacuo","accent":"#12874A","icon":"evacuo.svg","slogan":{"tr":"Standarda oturan kaçış planı","en":"Escape plans drawn to standard"},"description":{"tr":"Bu binanın tahliye krokisini kim çizecek, hangi standarda göre çizecek ve çizilen kroki denetimde ayakta kalacak mı?","en":"Who is going to draw the escape plan for this building, to which standard, and will the sheet hold up in an inspection?"},"links":{"web":"https://moberium.com/apps/evacuo/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"forkmatic","bundle":"com.egerobot.forkmatic","name":"Forkmatic","accent":"#EA580C","icon":"forkmatic.png","slogan":{"tr":"Forklift rehberi ve takip defteri","en":"Forklift guide and fleet log"},"description":{"tr":"Hangi aracın kontrolü gecikti, bugünün vardiya kontrolünü kim yaptı, bu makine bu yükü bu mesafede kaldırır mı?","en":"Which truck's inspection has slipped, who did today's pre-start check, and will this machine lift this load at this reach?"},"links":{"ios":"https://apps.apple.com/us/app/forkmatic-forklift-safety/id6814775497","android":"https://play.google.com/store/apps/details?id=com.egerobot.forkmatic","web":"https://moberium.com/apps/forkmatic/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"riskorium","bundle":"com.egerobot.riskorium","name":"Riskorium","accent":"#40333F","icon":"riskorium.svg","slogan":{"tr":"Savunulabilir bir risk puanı","en":"Risk scores you can defend"},"description":{"tr":"Bu tehlikeye hangi yöntem uyar, önlemler girdikten sonra puandan ne kalır ve o sayının altına kim imza atıyor?","en":"Which method fits this hazard, what is left of the score once the controls are in, and who put their name under the number?"},"links":{"web":"https://moberium.com/apps/riskorium/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"safelector","bundle":"com.egerobot.safelector","name":"Safelector","accent":"#0F1203","icon":"safelector.svg","slogan":{"tr":"Koruyucu donanım ve standart","en":"Safety gear guide and standards"},"description":{"tr":"Her işin başındaki soruya cevap: bu tehlikede hangi koruyucu donanım, hangi standarda göre?","en":"Answer the question that starts every job: which protective equipment, to which standard, for this exact hazard?"},"links":{"web":"https://moberium.com/apps/safelector/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"enginamatic","bundle":"com.egerobot.enginamatic","name":"Enginamatic","accent":"#0A6CFF","icon":"enginamatic.png","slogan":{"tr":"Mühendislik formül ve birimleri","en":"Engineering formulas and units"},"description":{"tr":"Bu konveyörün motoru kaç kW, bu mil kaç mm? Mühendisin gün içinde elle yaptığı 203 hesap, ağsız.","en":"How many kW for this conveyor, how many mm for this shaft? 203 calculations an engineer does by hand, offline."},"links":{"ios":"https://apps.apple.com/us/app/enginamatic-mechanical-calc/id6806188820","android":"https://play.google.com/store/apps/details?id=com.egerobot.enginamatic","web":"https://moberium.com/apps/enginamatic/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"incidentigo","bundle":"com.egerobot.incidentigo","name":"Incidentigo","accent":"#9A6A34","icon":"incidentigo.png","slogan":{"tr":"Olay ve ramak kala defteri","en":"Incident and near miss log"},"description":{"tr":"Bugün sahada ne oldu, kim ne yapacak ve o iş gerçekten kapandı mı? İş güvenliği uzmanının kendi olay defteri.","en":"What happened on site today, who is to do something about it, and has that action really been closed? The safety officer's own book."},"links":{"web":"https://moberium.com/apps/incidentigo/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"emerguard","bundle":"com.egerobot.emerguard","name":"Emerguard","accent":"#45505A","icon":"emerguard.svg","slogan":{"tr":"Güncel kalan acil durum planı","en":"Emergency plan that stays current"},"description":{"tr":"Son tatbikat ne zaman yapıldı, hangi ekip kişi eksiği taşıyor ve kimin ilk yardım belgesinin süresi geçen ay doldu?","en":"When was the last drill, which response team is short of people, and whose first-aid certificate expired last month?"},"links":{"web":"https://moberium.com/apps/emerguard/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"inspectura","bundle":"com.egerobot.inspectura","name":"Inspectura","accent":"#1E3A66","icon":"inspectura.svg","slogan":{"tr":"Periyodik kontrol ve muayene","en":"Periodic inspection and reports"},"description":{"tr":"Bu hafta hangi makinenin kontrolü var, geçen ayın imzalı raporu nerede? Yetkili kontrolörün kendi muayene defteri.","en":"Whose machine is due this week, and where is the signed report for the last one? The authorised inspector's own inspection book."},"links":{"web":"https://moberium.com/apps/inspectura/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"exploscope","bundle":"com.egerobot.exploscope","name":"Exploscope","accent":"#33383D","icon":"exploscope.png","slogan":{"tr":"Patlama dokümanı ve izinler","en":"Explosion doc and work permits"},"description":{"tr":"Patlamadan Korunma Dokümanımda ne eksik, bugün kime ateşli çalışma izni verdim ve o izin kapatıldı mı?","en":"What is still missing from my explosion protection document, and who holds a hot work permit right now?"},"links":{"web":"https://moberium.com/apps/exploscope/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"presurmatic","bundle":"com.egerobot.presurmatic","name":"Presurmatic","accent":"#FCBE00","icon":"presurmatic.svg","slogan":{"tr":"Basınçlı ekipman ve filo defteri","en":"Pressure equipment and fleet log"},"description":{"tr":"Hangi kazanın, hava tankının ya da tüpün periyodik kontrolü yaklaştı, bugünkü kontrolünü kim yaptı?","en":"Which boiler, air receiver or gas cylinder is due for its periodic inspection, and who did today's check on it?"},"links":{"web":"https://moberium.com/apps/presurmatic/"},"status":{"ios":"registered","android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"cranmatic","bundle":"com.egerobot.cranmatic","name":"Cranmatic","accent":"#A60A00","icon":"cranmatic.svg","slogan":{"tr":"Vinç rehberi, kaldırma ve filo defteri","en":"Crane guide, lift card and fleet log"},"description":{"tr":"Bu vinç bu yükü bu yarıçapta, bu sapanla ve bu rüzgârda kaldırır mı, hangi vincin muayenesi gecikti?","en":"Will this crane lift this load at this radius, with these slings and in this wind, and which crane's inspection has slipped?"},"links":{"web":"https://moberium.com/apps/cranmatic/"},"status":{"ios":null,"android":"registered"},"flags":["ios","android","web"],"kind":"product","parent":null}]},{"key":"sunucusuz","title_tr":"Sunucusuz Ürünler","title_en":"Serverless Products","side":"left","color":"#DB2777","kind":"product","products":[{"slug":"watergrind","bundle":"com.egerobot.watergrind","name":"Water Grind","accent":"#0B7FA8","icon":"watergrind.png","slogan":{"tr":"Güne göre değişen su hedefi","en":"A water target that follows your day"},"description":{"tr":"Water Grind bugün ne kadar suya ihtiyacınız olduğunu hesaplar ve hesabını gösterir — günün sıcağı, rakımı ve hareketi ayrı ayrı satırlarda, cihazınızda, hesap açmadan.","en":"Water Grind works out how much water you need today and shows its work — the day's heat, altitude and movement each get their own line, on your device, without an account."},"links":{"android":"https://play.google.com/store/apps/details?id=com.egerobot.watergrind","web":"https://moberium.com/apps/watergrind/"},"status":{"ios":"registered","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"caffeinepulse","bundle":"com.egerobot.caffeinepulse","name":"Caffeine Pulse","accent":"#C2410C","icon":"caffeinepulse.png","slogan":{"tr":"Kahve, uyku ve enerji takibi","en":"Track intake, sleep and energy"},"description":{"tr":"Kaç fincan değil — şu an vücudunuzda ne kadar kafein var ve bu akşamki fincan uykunuza ne yapacak.","en":"Not how many cups — how much caffeine is still in you right now, and what tonight's cup will do to your sleep."},"links":{"ios":"https://apps.apple.com/us/app/caffeine-pulse-coffee-log/id6804996053","android":"https://play.google.com/store/apps/details?id=com.egerobot.caffeinepulse","web":"https://moberium.com/apps/caffeinepulse/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"okeboard","bundle":"com.egerobot.okeboard","name":"Okeboard","accent":"#0F4C5C","icon":"okeboard.svg","slogan":{"tr":"Okey masasının skor kâğıdı","en":"The score sheet for the okey table"},"description":{"tr":"Bu elden sonra kim önde, öndeki bitişe ne kadar uzak, bu masada en çok kim kazanıyor?","en":"Who is ahead after this hand, how far is the leader from the finish, and who has won most often at this table?"},"links":{"ios":"https://apps.apple.com/us/app/okeboard-okey-scorekeeper/id6828017332","android":"https://play.google.com/store/apps/details?id=com.egerobot.okeboard","web":"https://moberium.com/apps/okeboard/"},"status":{"ios":"live","android":"live"},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"pronezza","bundle":"com.egerobot.pronezza","name":"Pronezza","accent":"#B45309","icon":"pronezza.svg","slogan":{"tr":"Öğün öğün sayılan protein","en":"Protein counted meal by meal"},"description":{"tr":"Pronezza yediğiniz proteini sayar ve bunun ne kadarını vücudunuzun gerçekten kullanabildiğini gösterir — öğün öğün, cihazınızda, hesap açmadan.","en":"Pronezza counts the protein you eat and shows how much of it your body can actually use — meal by meal, on your device, without an account."},"links":{"web":"https://moberium.com/apps/pronezza/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"finarit","bundle":"com.egerobot.finarit","name":"Finarit","accent":"#0E7A5F","icon":"finarit.png","slogan":{"tr":"Sigarasız günler, biriken para","en":"Days smoke-free, money saved"},"description":{"tr":"Son sigaranızın saatinden başlayan tek sayaç: günler, içilmeyen sigara, kalan para ve iyileşme çizelgesinde bulunduğunuz nokta.","en":"One counter from the hour of your last cigarette: days, cigarettes not smoked, money kept, and where you stand on the recovery timeline."},"links":{"web":"https://moberium.com/apps/finarit/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"sugoza","bundle":"com.egerobot.sugoza","name":"Sugoza","accent":"#A61E5D","icon":"sugoza.png","slogan":{"tr":"Serbest şekeri doğru sayar","en":"Free sugar, counted properly"},"description":{"tr":"Elmadaki şeker ile bisküvideki şeker aynı değildir. Sugoza ikisini ayrı sayar, size kendi bedeninizden çıkan bir günlük sınır verir ve hesabın her adımını gösterir.","en":"The sugar in an apple is not the sugar in a biscuit. Sugoza counts the two apart, gives you a daily limit built from your own body, and shows every step of the sum."},"links":{"web":"https://moberium.com/apps/sugoza/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null},{"slug":"irisrest","bundle":"com.egerobot.irisrest","name":"IrisRest","accent":"#383AA0","icon":"irisrest.png","slogan":{"tr":"Ekran başında 20-20-20 göz molası","en":"20-20-20 eye breaks at the screen"},"description":{"tr":"Ekrandan en son ne zaman uzağa baktınız? Halka yirmi dakikayı sayar, ardından yirmi saniyelik mola size bir göz hareketi gösterir.","en":"When did you last look away from the screen? A ring counts twenty minutes, then a twenty-second break shows you one eye movement."},"links":{"web":"https://moberium.com/apps/irisrest/"},"status":{"ios":null,"android":null},"flags":["ios","android","web"],"kind":"product","parent":null}]}]};
  if (!DATA) { console.error("[product-map] veri gömülmemiş — build.py ile derleyin"); return; }

  var SCRIPT = document.currentScript;
  var BASE = (function () {
    var src = (SCRIPT && SCRIPT.src) || "";
    return src ? src.replace(/[^\/]*$/, "") : "";
  })();
  var ICON_BASE = (window.EGE_PRODUCT_MAP_ICON_BASE || (BASE + "product-map/icons/"));

  var UI = {
    tr: {
      search: "Ürün ara…", expand: "Tümünü aç", collapse: "Tümünü kapat", fit: "Ekrana sığdır",
      products: "ürün", appstore: "App Store", play: "Google Play", web: "Web sitesi",
      mac: "macOS uygulaması", windows: "Windows uygulaması", github: "GitHub", other: "Bağlantı",
      live: "Yayında", registered: "Kayıtlı · henüz yayında değil", none: "Yok",
      platforms: "Platform durumu", links: "Bağlantılar", noLinks: "Henüz yayınlanmış bağlantı yok.",
      measured: "Ölçüldü", close: "Kapat", zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır",
      onAppStore: "App Store'da", onPlay: "Google Play'de", noMatch: "Eşleşen ürün yok",
      chrome: "Chrome Web Store", firefox: "Firefox Eklentileri", edge: "Edge Eklentileri", opera: "Opera Eklentileri",
      linux: "Linux uygulaması", extensionOf: "{name} tarayıcı eklentisi", helperOf: "{name} yardımcı uygulaması",
      goParent: "Ürünü aç: {name}", stores: "Mağaza durumu"
    },
    en: {
      search: "Search products…", expand: "Expand all", collapse: "Collapse all", fit: "Fit to screen",
      products: "products", appstore: "App Store", play: "Google Play", web: "Website",
      mac: "macOS app", windows: "Windows app", github: "GitHub", other: "Link",
      live: "Live", registered: "Registered · not live yet", none: "None",
      platforms: "Platform status", links: "Links", noLinks: "No published links yet.",
      measured: "Measured", close: "Close", zoomIn: "Zoom in", zoomOut: "Zoom out",
      onAppStore: "on App Store", onPlay: "on Google Play", noMatch: "No matching product",
      chrome: "Chrome Web Store", firefox: "Firefox Add-ons", edge: "Edge Add-ons", opera: "Opera Add-ons",
      linux: "Linux app", extensionOf: "Browser extension of {name}", helperOf: "Helper app of {name}",
      goParent: "Open product: {name}", stores: "Store status"
    }
  };

  var ICONS = {
    apple: '<path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/>',
    play: '<path d="M4 2.8v18.4c0 .6.6 1 1.1.7l10-9.2c.4-.4.4-1 0-1.4L5.1 2.1C4.6 1.8 4 2.2 4 2.8z" opacity=".9"/><path d="M15.1 11.3l3.6-3.3 2.6 1.5c1 .6 1 2 0 2.6l-2.6 1.5-3.6-3.3z" opacity=".6"/>',
    web: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="2"/>',
    mac: '<rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="2"/>',
    windows: '<path d="M3 5.5l7.5-1v7H3zM11.5 4.3L21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.3z"/>',
    github: '<path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z"/>',
    chrome: '<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.6"/><path d="M12 8.4h8.6M8.9 13.8L4.6 6.3M15.1 13.8l-4.3 7.6" stroke="currentColor" stroke-width="2" fill="none"/>',
    firefox: '<path d="M12 2.5a9.5 9.5 0 109.3 7.4c-.6 1-1.6 1.6-2.6 1.6.3-3.3-1.7-6.3-4.6-7.4.6 1 .8 2.2.4 3.3-1.4-2-3.8-2.5-5.6-1.8 1.6.6 2.6 2 2.7 3.6-2.6-.5-4.7 1.4-4.9 3.7.6-.7 1.6-1.1 2.6-1 1.9.2 3 2.1 2.2 3.8 2.6.4 5-1.3 5.6-3.8.3 3.6-2.5 6.7-6.1 6.7A7.7 7.7 0 014.3 12 7.7 7.7 0 0112 4.3z"/>',
    edge: '<path d="M20.5 15.2c-.9 3.6-4.3 6.3-8.3 6.3A9.4 9.4 0 012.8 12c0-4.8 3.7-9 8.9-9.4 5.3-.3 9.4 3.4 9.6 8 .1 2.6-2.1 4.1-4.6 4.1-2.2 0-4-1.2-4-3 0-1 .6-1.6.6-2.2 0-1.2-1.7-1.9-3.2-1.1-2 1.1-2.8 4.1-1.6 6.6 1.6 3.2 6 4.4 10 .2z"/>',
    opera: '<ellipse cx="12" cy="12" rx="8.6" ry="9.4" fill="none" stroke="currentColor" stroke-width="2.4"/><ellipse cx="12" cy="12" rx="3.6" ry="7.2" fill="none" stroke="currentColor" stroke-width="2.4"/>',
    linux: '<path d="M12 2.5c-2.3 0-3.4 2-3.4 4.4 0 1.4.4 2.3-.5 3.7C6.8 12.6 5 15 5.6 17.6c.3 1.4 1.6 1.3 2.5 2 .9.8 1.8 1.9 3.9 1.9s3-1.1 3.9-1.9c.9-.7 2.2-.6 2.5-2 .6-2.6-1.2-5-2.5-7-.9-1.4-.5-2.3-.5-3.7 0-2.4-1.1-4.4-3.4-4.4z"/>',
    other: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    search: '<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    minus: '<path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    expand: '<path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    collapse: '<path d="M7 14l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  var LINK_ORDER = ["ios", "android", "web", "chrome", "firefox", "edge", "opera", "mac", "windows", "linux", "github"];
  var LINK_ICON = { ios: "apple", android: "play", web: "web", chrome: "chrome", firefox: "firefox", edge: "edge",
                    opera: "opera", mac: "mac", windows: "windows", linux: "linux", github: "github" };
  var LINK_LABEL = { ios: "appstore", android: "play", web: "web", chrome: "chrome", firefox: "firefox", edge: "edge",
                     opera: "opera", mac: "mac", windows: "windows", linux: "linux", github: "github" };
  function fmt(s, name) { return String(s).replace("{name}", name); }

  function svgIcon(name, size) {
    return '<svg viewBox="0 0 24 24" width="' + (size || 16) + '" height="' + (size || 16) + '" fill="currentColor" aria-hidden="true">' + ICONS[name] + "</svg>";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fold(s) {
    return String(s || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  }
  function pick(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || obj.tr || "";
  }

  var CSS = [
    ":host{all:initial;display:block;position:relative;width:100%;height:100%;min-height:420px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;",
    "--bg:#F7F8FB;--grid:rgba(15,23,42,.05);--panel:#FFFFFF;--ink:#0F172A;--ink2:#475569;--ink3:#94A3B8;--line:#E2E8F0;--chip:#F1F5F9;--shadow:0 10px 30px rgba(15,23,42,.12),0 2px 6px rgba(15,23,42,.06);--center:#0F172A;--centerInk:#FFFFFF;--ok:#16A34A;--warn:#D97706;--off:#94A3B8;color:var(--ink)}",
    ":host([data-theme=dark]){--bg:#0B1020;--grid:rgba(255,255,255,.04);--panel:#141B2D;--ink:#F1F5F9;--ink2:#CBD5E1;--ink3:#64748B;--line:#26324A;--chip:#1E293B;--shadow:0 10px 30px rgba(0,0,0,.5);--center:#F8FAFC;--centerInk:#0F172A}",
    "*{box-sizing:border-box}",
    ".wrap{position:absolute;inset:0;overflow:hidden;background:var(--bg);background-image:radial-gradient(var(--grid) 1px,transparent 1px);background-size:22px 22px;border-radius:inherit}",
    "svg.map{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}",
    "svg.map.drag{cursor:grabbing}",
    ".n{transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s}",
    ".n.hide{opacity:0;pointer-events:none}",
    ".edge{fill:none;stroke-width:2;transition:d .45s cubic-bezier(.2,.8,.2,1),opacity .3s;opacity:.55}",
    ".edge.hide{opacity:0}",
    ".pill{cursor:pointer}",
    ".pill rect.bg{fill:var(--panel);stroke:var(--line);stroke-width:1;transition:stroke .15s,filter .15s}",
    ".pill:hover rect.bg,.pill:focus rect.bg{stroke:var(--ac);filter:drop-shadow(0 4px 10px rgba(15,23,42,.14))}",
    ".pill:focus{outline:none}",
    ".pill text{font-size:13px;font-weight:600;fill:var(--ink);dominant-baseline:central}",
    ".pill .dot{fill:var(--ink3)}",
    ".pill .dot.on{fill:var(--ac)}",
    ".pill.dim{opacity:.22}",
    ".pill.hit rect.bg{stroke:var(--ac);stroke-width:2.5}",
    ".pill.sel rect.bg{stroke:var(--ac);stroke-width:2.5;filter:drop-shadow(0 6px 16px rgba(15,23,42,.2))}",
    ".grp{cursor:pointer}",
    ".grp rect{fill:var(--ac);transition:filter .15s}",
    ".grp:hover rect{filter:brightness(1.08) drop-shadow(0 6px 14px rgba(15,23,42,.22))}",
    ".grp text{font-size:14px;font-weight:700;fill:#fff;dominant-baseline:central}",
    ".grp .cnt{font-size:12px;font-weight:700;fill:var(--ac)}",
    ".grp circle.cb{fill:#fff}",
    ".grp:focus{outline:none}.grp:focus rect{filter:drop-shadow(0 0 0 3px rgba(255,255,255,.6))}",
    ".ctr rect{fill:var(--center)}",
    ".ctr text{fill:var(--centerInk);font-weight:800;font-size:18px;dominant-baseline:central;letter-spacing:.2px}",
    ".ctr .sub{font-size:12px;font-weight:600;opacity:.7}",
    ".bar{position:absolute;top:14px;left:14px;right:14px;display:flex;gap:10px;align-items:center;pointer-events:none;flex-wrap:wrap}",
    ".bar>*{pointer-events:auto}",
    ".srch{display:flex;align-items:center;gap:8px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:0 12px;height:40px;box-shadow:var(--shadow);min-width:230px;flex:0 1 320px;color:var(--ink3)}",
    ".srch input{all:unset;flex:1;font-size:14px;color:var(--ink);height:100%}",
    ".srch input::placeholder{color:var(--ink3)}",
    ".stats{display:flex;gap:6px;flex-wrap:wrap}",
    ".stat{background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:7px 12px;font-size:12px;font-weight:600;color:var(--ink2);box-shadow:var(--shadow);display:flex;gap:6px;align-items:center;white-space:nowrap}",
    ".stat b{color:var(--ink)}",
    ".tools{position:absolute;right:14px;bottom:14px;display:flex;flex-direction:column;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:var(--shadow)}",
    ".tools button,.x{all:unset;cursor:pointer;width:34px;height:34px;display:grid;place-items:center;border-radius:8px;color:var(--ink2)}",
    ".tools button:hover,.x:hover{background:var(--chip);color:var(--ink)}",
    ".tools button:focus-visible,.x:focus-visible,.lnk:focus-visible{outline:2px solid #2563EB;outline-offset:2px}",
    ".empty{position:absolute;top:66px;left:14px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:13px;color:var(--ink2);box-shadow:var(--shadow);display:none}",
    ".scrim{position:absolute;inset:0;background:rgba(15,23,42,.18);opacity:0;pointer-events:none;transition:opacity .25s}",
    ".scrim.on{opacity:1;pointer-events:auto}",
    ".card{position:absolute;top:14px;right:14px;bottom:14px;width:min(380px,calc(100% - 28px));background:var(--panel);border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);transform:translateX(calc(100% + 30px));transition:transform .35s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;overflow:hidden}",
    ".card.on{transform:none}",
    ".hero{padding:22px 22px 18px;position:relative;background:linear-gradient(160deg,color-mix(in srgb,var(--ac) 16%,transparent),transparent 70%)}",
    ".hero .x{position:absolute;top:12px;right:12px}",
    ".ico{width:64px;height:64px;border-radius:16px;background:var(--panel);box-shadow:0 4px 14px rgba(15,23,42,.14);display:grid;place-items:center;overflow:hidden;border:1px solid var(--line)}",
    ".ico img{width:100%;height:100%;object-fit:contain}",
    ".ico .mono{font-size:26px;font-weight:800;color:#fff;width:100%;height:100%;display:grid;place-items:center;background:var(--ac)}",
    ".nm{font-size:22px;font-weight:800;margin:14px 0 4px;color:var(--ink);letter-spacing:-.2px}",
    ".gchip{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--ac);background:color-mix(in srgb,var(--ac) 12%,transparent);padding:4px 10px;border-radius:999px}",
    ".slg{font-size:15px;font-weight:600;color:var(--ink);margin:14px 0 0;line-height:1.4}",
    ".body{padding:0 22px 22px;overflow:auto;flex:1}",
    ".desc{font-size:14px;line-height:1.55;color:var(--ink2);margin:10px 0 0}",
    "h4{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);margin:22px 0 10px;font-weight:700}",
    ".links{display:grid;gap:8px}",
    ".lnk{all:unset;cursor:pointer;display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:12px;border:1px solid var(--line);color:var(--ink);font-size:14px;font-weight:600;transition:background .15s,border-color .15s}",
    ".lnk:hover{background:var(--chip);border-color:var(--ac)}",
    ".lnk .li{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;background:var(--chip);color:var(--ink)}",
    ".lnk.ios .li,.lnk.github .li{background:#0F172A;color:#fff}",
    ".lnk.android .li{background:#E8F5E9;color:#16A34A}",
    ".lnk.web .li{background:color-mix(in srgb,var(--ac) 14%,transparent);color:var(--ac)}",
    ".lnk .lt{flex:1;display:flex;flex-direction:column;gap:1px;min-width:0}",
    ".lnk .lt small{font-size:12px;font-weight:500;color:var(--ink3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".lnk .go{color:var(--ink3)}",
    ".none{font-size:13px;color:var(--ink3);padding:10px 0}",
    ".plat{display:grid;gap:6px}",
    ".pr{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--ink2);padding:8px 12px;background:var(--chip);border-radius:10px}",
    ".pr span:first-child{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink)}",
    ".st{font-weight:700;font-size:12px}",
    ".st.live{color:var(--ok)}.st.registered{color:var(--warn)}.st.none{color:var(--off)}",
    ".foot{font-size:11px;color:var(--ink3);margin-top:18px}",
    "@media (max-width:640px){.card{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:78%;transform:translateY(calc(100% + 20px))}.stats{display:none}.srch{flex:1 1 auto;min-width:0}}",
    "@media (prefers-reduced-motion:reduce){.n,.edge,.card,.scrim{transition:none}}"
  ].join("\n");

  var measureCtx = null;
  function textW(t, font) {
    if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
    measureCtx.font = font;
    return measureCtx.measureText(t).width;
  }
  var SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function ProductMap(host) {
    this.host = host;
    var lang = (host.getAttribute("data-lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    this.lang = UI[lang] ? lang : "en";
    this.t = UI[this.lang];
    var theme = host.getAttribute("data-theme") || "auto";
    this.root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    this.shadowHost = host;
    if (theme === "auto") {
      // İşletim sisteminin açık/koyu tercihini izler.
      var mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
      var applyOs = function () { host.setAttribute("data-theme", mq && mq.matches ? "dark" : "light"); };
      applyOs();
      if (mq && mq.addEventListener) mq.addEventListener("change", applyOs);
    } else if (theme === "inherit") {
      // Gömüldüğü sitenin tema düğmesini izler (<html data-theme="dark|light"> ya da class="dark").
      var docEl = document.documentElement;
      var applyDoc = function () {
        var t = docEl.getAttribute("data-theme");
        var dark = t ? t === "dark" : docEl.classList.contains("dark");
        host.setAttribute("data-theme", dark ? "dark" : "light");
      };
      applyDoc();
      new MutationObserver(applyDoc).observe(docEl, { attributes: true, attributeFilter: ["data-theme", "class"] });
    }
    this.collapsed = {};
    this.view = { x: 0, y: 0, k: 1 };
    this.build();
  }

  ProductMap.prototype.build = function () {
    var self = this, t = this.t;
    var style = document.createElement("style");
    style.textContent = CSS;
    this.root.appendChild(style);
    var wrap = document.createElement("div");
    wrap.className = "wrap";
    this.root.appendChild(wrap);
    this.wrap = wrap;

    var svg = el("svg", { class: "map", role: "application", "aria-label": pick({ tr: DATA.title_tr, en: DATA.title_en }, this.lang) });
    wrap.appendChild(svg);
    this.svg = svg;
    this.vp = el("g", {}, svg);
    this.edgesG = el("g", {}, this.vp);
    this.nodesG = el("g", {}, this.vp);

    // toolbar
    var all = 0, ios = 0, and = 0;
    DATA.groups.forEach(function (g) { g.products.forEach(function (p) { all++; if (p.status.ios === "live") ios++; if (p.status.android === "live") and++; }); });
    var bar = document.createElement("div");
    bar.className = "bar";
    bar.innerHTML =
      '<label class="srch">' + svgIcon("search", 16) + '<input type="search" aria-label="' + esc(t.search) + '" placeholder="' + esc(t.search) + '"></label>' +
      '<div class="stats"><span class="stat"><b>' + all + "</b> " + esc(t.products) + '</span>' +
      '<span class="stat">' + svgIcon("apple", 13) + "<b>" + ios + "</b> " + esc(t.onAppStore) + '</span>' +
      '<span class="stat">' + svgIcon("play", 13) + "<b>" + and + "</b> " + esc(t.onPlay) + "</span></div>";
    wrap.appendChild(bar);
    this.input = bar.querySelector("input");
    this.input.addEventListener("input", function () { self.search(this.value); });
    this.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && self.hits && self.hits.length) { self.focusProduct(self.hits[0]); }
      if (e.key === "Escape") { this.value = ""; self.search(""); }
    });
    this.emptyEl = document.createElement("div");
    this.emptyEl.className = "empty";
    this.emptyEl.textContent = t.noMatch;
    wrap.appendChild(this.emptyEl);

    var tools = document.createElement("div");
    tools.className = "tools";
    [["plus", t.zoomIn, function () { self.zoomBy(1.25); }],
     ["minus", t.zoomOut, function () { self.zoomBy(0.8); }],
     ["fit", t.fit, function () { self.fit(true); }],
     ["expand", t.expand, function () { self.setAll(false); }],
     ["collapse", t.collapse, function () { self.setAll(true); }]].forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.title = b[1]; btn.setAttribute("aria-label", b[1]);
      btn.innerHTML = svgIcon(b[0], 18);
      btn.addEventListener("click", b[2]);
      tools.appendChild(btn);
    });
    wrap.appendChild(tools);

    this.scrim = document.createElement("div");
    this.scrim.className = "scrim";
    this.scrim.addEventListener("click", function () { self.closeCard(); });
    wrap.appendChild(this.scrim);
    this.card = document.createElement("aside");
    this.card.className = "card";
    this.card.setAttribute("role", "dialog");
    this.card.setAttribute("aria-modal", "false");
    wrap.appendChild(this.card);

    this.makeNodes();
    this.layout();
    this.bindPanZoom();
    var ro = window.ResizeObserver ? new ResizeObserver(function () { if (!self.userMoved) self.fit(false); }) : null;
    if (ro) ro.observe(this.host);
    requestAnimationFrame(function () { self.fit(false); });
    this.root.addEventListener("keydown", function (e) { if (e.key === "Escape") self.closeCard(); });
  };

  ProductMap.prototype.makeNodes = function () {
    var self = this, lang = this.lang;
    this.nodes = [];
    var title = pick({ tr: DATA.title_tr, en: DATA.title_en }, lang);
    var parts = title.split(" ");
    var line1 = parts[0], line2 = parts.slice(1).join(" ");
    var cw = Math.max(textW(line1, "800 18px sans-serif"), textW(line2, "600 12px sans-serif")) + 52;
    var c = el("g", { class: "n ctr" }, this.nodesG);
    el("rect", { x: -cw / 2, y: -34, width: cw, height: 68, rx: 22 }, c);
    var t1 = el("text", { x: 0, y: -8, "text-anchor": "middle" }, c); t1.textContent = line1;
    var t2 = el("text", { x: 0, y: 14, "text-anchor": "middle", class: "sub" }, c); t2.textContent = line2;
    this.center = { g: c, w: cw, h: 68 };

    DATA.groups.forEach(function (g) {
      var gtitle = pick({ tr: g.title_tr, en: g.title_en }, lang);
      var right = g.side !== "left";
      var gw = textW(gtitle, "700 14px sans-serif") + 64;
      var gg = el("g", { class: "n grp", tabindex: 0, role: "button", "aria-expanded": "true", style: "--ac:" + g.color }, self.nodesG);
      el("rect", { x: -gw / 2, y: -21, width: gw, height: 42, rx: 21 }, gg);
      var tx = el("text", { x: -gw / 2 + 18, y: 0 }, gg); tx.textContent = gtitle;
      el("circle", { class: "cb", cx: gw / 2 - 22, cy: 0, r: 12 }, gg);
      var cnt = el("text", { class: "cnt", x: gw / 2 - 22, y: 0, "text-anchor": "middle" }, gg); cnt.textContent = g.products.length;
      var edge = el("path", { class: "edge", stroke: g.color }, self.edgesG);
      var gn = { kind: "group", data: g, g: gg, w: gw, h: 42, right: right, edge: edge, children: [] };
      gg.addEventListener("click", function () { self.toggle(g.key); });
      gg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.toggle(g.key); } });
      g.products.forEach(function (p) {
        var nameW = textW(p.name, "600 13px sans-serif");
        var flags = p.flags || ["ios", "android", "web"];
        var pw = 12 + 24 + 10 + nameW + 14 + flags.length * 9 + 8;
        var pg = el("g", { class: "n pill", tabindex: 0, role: "button", "aria-label": p.name, style: "--ac:" + (p.accent || g.color) }, self.nodesG);
        el("rect", { class: "bg", x: -pw / 2, y: -17, width: pw, height: 34, rx: 17 }, pg);
        var ix = -pw / 2 + 8;
        if (p.icon) {
          var clipId = "c-" + p.slug + "-" + Math.random().toString(36).slice(2, 7);
          var cp = el("clipPath", { id: clipId }, pg);
          el("rect", { x: ix, y: -12, width: 24, height: 24, rx: 7 }, cp);
          el("image", { href: ICON_BASE + p.icon, x: ix, y: -12, width: 24, height: 24, "clip-path": "url(#" + clipId + ")", preserveAspectRatio: "xMidYMid meet" }, pg);
        } else {
          el("rect", { x: ix, y: -12, width: 24, height: 24, rx: 7, fill: p.accent || g.color }, pg);
          var m = el("text", { x: ix + 12, y: 0, "text-anchor": "middle", style: "fill:#fff;font-size:12px;font-weight:800" }, pg);
          m.textContent = p.name.charAt(0).toUpperCase();
        }
        var nt = el("text", { x: ix + 34, y: 0 }, pg); nt.textContent = p.name;
        var dx = pw / 2 - 12 - (flags.length - 1) * 9;
        flags.forEach(function (f, i) {
          var on = !!p.links[f];
          var d = el("circle", { class: "dot" + (on ? " on" : ""), cx: dx + i * 9, cy: 0, r: 3 }, pg);
          var tt = el("title", {}, d); tt.textContent = UI[lang][LINK_LABEL[f]] + ": " + (on ? UI[lang].live : UI[lang].none);
        });
        var pe = el("path", { class: "edge", stroke: p.accent || g.color }, self.edgesG);
        var pn = { kind: "product", data: p, group: g, g: pg, w: pw, h: 34, right: right, edge: pe };
        pg.addEventListener("click", function (e) { e.stopPropagation(); self.openCard(pn); });
        pg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.openCard(pn); } });
        gn.children.push(pn);
        self.nodes.push(pn);
      });
      self.nodes.push(gn);
    });
    this.groupsN = this.nodes.filter(function (n) { return n.kind === "group"; });
  };

  ProductMap.prototype.layout = function () {
    var self = this;
    var GAP_LEAF = 40, GAP_GROUP = 30, COL1 = 100, COL2 = 64;
    var sides = { left: [], right: [] };
    this.groupsN.forEach(function (gn) { sides[gn.right ? "right" : "left"].push(gn); });
    ["left", "right"].forEach(function (side) {
      var list = sides[side];
      var sign = side === "right" ? 1 : -1;
      var heights = list.map(function (gn) {
        return self.collapsed[gn.data.key] ? 56 : Math.max(56, gn.children.length * GAP_LEAF);
      });
      var total = heights.reduce(function (a, b) { return a + b; }, 0) + GAP_GROUP * (list.length - 1);
      var y = -total / 2;
      var maxGW = Math.max.apply(null, list.map(function (gn) { return gn.w; }).concat([0]));
      list.forEach(function (gn, i) {
        var h = heights[i];
        var gx = sign * (self.center.w / 2 + COL1 + maxGW / 2);
        var gy = y + h / 2;
        gn.x = gx; gn.y = gy;
        var col = self.collapsed[gn.data.key];
        var maxPW = Math.max.apply(null, gn.children.map(function (c) { return c.w; }));
        gn.children.forEach(function (pn, j) {
          pn.hidden = !!col;
          pn.x = gx + sign * (maxGW / 2 + COL2 + pn.w / 2);
          pn.y = col ? gy : y + GAP_LEAF / 2 + j * GAP_LEAF + (h - gn.children.length * GAP_LEAF) / 2;
        });
        gn.extentX = gx + sign * (maxGW / 2 + COL2 + maxPW);
        y += h + GAP_GROUP;
      });
    });
    this.render();
  };

  function curve(x1, y1, x2, y2) {
    var mx = (x1 + x2) / 2;
    return "M" + x1 + "," + y1 + " C" + mx + "," + y1 + " " + mx + "," + y2 + " " + x2 + "," + y2;
  }

  ProductMap.prototype.render = function () {
    var self = this;
    this.center.g.style.transform = "translate(0px,0px)";
    this.groupsN.forEach(function (gn) {
      var s = gn.right ? 1 : -1;
      gn.g.style.transform = "translate(" + gn.x + "px," + gn.y + "px)";
      gn.g.setAttribute("aria-expanded", self.collapsed[gn.data.key] ? "false" : "true");
      gn.edge.setAttribute("d", curve(s * self.center.w / 2, 0, gn.x - s * gn.w / 2, gn.y));
      gn.children.forEach(function (pn) {
        pn.g.style.transform = "translate(" + pn.x + "px," + pn.y + "px)";
        pn.g.classList.toggle("hide", pn.hidden);
        pn.g.setAttribute("tabindex", pn.hidden ? -1 : 0);
        pn.edge.setAttribute("d", curve(gn.x + s * gn.w / 2, gn.y, pn.x - s * pn.w / 2, pn.y));
        pn.edge.classList.toggle("hide", pn.hidden);
      });
    });
  };

  ProductMap.prototype.bounds = function () {
    var minX = -this.center.w / 2, maxX = this.center.w / 2, minY = -40, maxY = 40;
    this.nodes.forEach(function (n) {
      if (n.hidden) return;
      minX = Math.min(minX, n.x - n.w / 2); maxX = Math.max(maxX, n.x + n.w / 2);
      minY = Math.min(minY, n.y - n.h / 2); maxY = Math.max(maxY, n.y + n.h / 2);
    });
    return { minX: minX, maxX: maxX, minY: minY, maxY: maxY };
  };

  ProductMap.prototype.apply = function (animate) {
    var v = this.view;
    this.vp.style.transition = animate ? "transform .45s cubic-bezier(.2,.8,.2,1)" : "none";
    this.vp.style.transform = "translate(" + v.x + "px," + v.y + "px) scale(" + v.k + ")";
  };

  ProductMap.prototype.fit = function (animate) {
    var W = this.host.clientWidth, H = this.host.clientHeight;
    if (!W || !H) return;
    var b = this.bounds();
    var top = 70, pad = 24;
    var k = Math.min((W - pad * 2) / (b.maxX - b.minX), (H - top - pad) / (b.maxY - b.minY));
    k = Math.max(0.25, Math.min(1.4, k));
    this.view.k = k;
    this.view.x = W / 2 - ((b.minX + b.maxX) / 2) * k;
    this.view.y = top + (H - top - pad) / 2 - ((b.minY + b.maxY) / 2) * k;
    this.userMoved = false;
    this.apply(animate);
  };

  ProductMap.prototype.zoomBy = function (f, cx, cy) {
    var W = this.host.clientWidth, H = this.host.clientHeight;
    if (cx == null) { cx = W / 2; cy = H / 2; }
    var v = this.view, nk = Math.max(0.2, Math.min(3, v.k * f));
    v.x = cx - (cx - v.x) * (nk / v.k);
    v.y = cy - (cy - v.y) * (nk / v.k);
    v.k = nk;
    this.userMoved = true;
    this.apply(false);
  };

  ProductMap.prototype.bindPanZoom = function () {
    var self = this, svg = this.svg, drag = null, pts = {};
    svg.addEventListener("pointerdown", function (e) {
      if (e.target.closest && (e.target.closest(".pill") || e.target.closest(".grp"))) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      svg.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, vx: self.view.x, vy: self.view.y };
      svg.classList.add("drag");
    });
    svg.addEventListener("pointermove", function (e) {
      if (!drag || !pts[e.pointerId]) return;
      var prev = pts[e.pointerId];
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        var other = ids[0] == e.pointerId ? pts[ids[1]] : pts[ids[0]];
        var d0 = Math.hypot(prev.x - other.x, prev.y - other.y), d1 = Math.hypot(a.x - b.x, a.y - b.y);
        var r = self.host.getBoundingClientRect();
        if (d0 > 0) self.zoomBy(d1 / d0, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        return;
      }
      self.view.x = drag.vx + (e.clientX - drag.x);
      self.view.y = drag.vy + (e.clientY - drag.y);
      self.userMoved = true;
      self.apply(false);
    });
    function end(e) {
      delete pts[e.pointerId];
      if (!Object.keys(pts).length) { drag = null; svg.classList.remove("drag"); }
      else { var id = Object.keys(pts)[0]; drag = { x: pts[id].x, y: pts[id].y, vx: self.view.x, vy: self.view.y }; }
    }
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    svg.addEventListener("wheel", function (e) {
      // Sayfa kaydırılabiliyorsa (harita bir sayfaya gömülü) düz tekerlek sayfayı kaydırır;
      // harita Ctrl/⌘ + tekerlek, sıkıştırma, sürükleme ve +/- ile gezilir.
      // data-wheel="map" her zaman haritayı, "page" her zaman sayfayı kaydırır.
      var mode = self.host.getAttribute("data-wheel") || "auto";
      var se = document.scrollingElement || document.documentElement;
      var pageScrolls = mode === "page" || (mode === "auto" && se.scrollHeight > window.innerHeight + 4);
      if (!(e.ctrlKey || e.metaKey) && pageScrolls) return;
      e.preventDefault();
      var r = self.host.getBoundingClientRect();
      var unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      if (e.ctrlKey || e.metaKey) {
        self.zoomBy(Math.exp(-e.deltaY * unit * 0.01), e.clientX - r.left, e.clientY - r.top);
      } else {
        var dx = e.shiftKey ? e.deltaY : e.deltaX, dy = e.shiftKey ? 0 : e.deltaY;
        self.view.x -= dx * unit; self.view.y -= dy * unit; self.userMoved = true; self.apply(false);
      }
    }, { passive: false });
  };

  ProductMap.prototype.toggle = function (key) {
    this.collapsed[key] = !this.collapsed[key];
    this.layout();
  };
  ProductMap.prototype.setAll = function (c) {
    var self = this;
    DATA.groups.forEach(function (g) { self.collapsed[g.key] = c; });
    this.layout();
    setTimeout(function () { self.fit(true); }, 60);
  };

  ProductMap.prototype.search = function (q) {
    var f = fold(q.trim());
    var self = this;
    this.hits = [];
    var touched = false;
    this.nodes.forEach(function (n) {
      if (n.kind !== "product") return;
      var p = n.data;
      var hay = fold(p.name + " " + pick(p.slogan, self.lang) + " " + n.group.title_tr + " " + n.group.title_en +
                     " " + (p.parent ? p.parent.name : ""));
      var hit = f && hay.indexOf(f) >= 0;
      n.g.classList.toggle("hit", !!hit);
      n.g.classList.toggle("dim", !!f && !hit);
      if (hit) {
        self.hits.push(n);
        if (self.collapsed[n.group.key]) { self.collapsed[n.group.key] = false; touched = true; }
      }
    });
    if (touched) this.layout();
    this.emptyEl.style.display = f && !this.hits.length ? "block" : "none";
  };

  ProductMap.prototype.focusProduct = function (n) {
    var W = this.host.clientWidth, H = this.host.clientHeight;
    var k = Math.max(this.view.k, 1);
    this.view.k = k;
    this.view.x = W / 2 - n.x * k - (W > 640 ? 190 : 0);
    this.view.y = H / 2 - n.y * k;
    this.userMoved = true;
    this.apply(true);
    this.openCard(n);
  };

  ProductMap.prototype.openCard = function (n) {
    var self = this, t = this.t, p = n.data, g = n.group, lang = this.lang;
    if (this.sel) this.sel.g.classList.remove("sel");
    this.sel = n; n.g.classList.add("sel");
    var ac = p.accent || g.color;
    var links = "";
    LINK_ORDER.forEach(function (k) {
      var u = p.links[k];
      if (!u) return;
      var host = "";
      try { host = new URL(u).host.replace(/^www\./, ""); } catch (e) { host = u; }
      links += '<a class="lnk ' + k + '" href="' + esc(u) + '" target="_blank" rel="noopener">' +
        '<span class="li">' + svgIcon(LINK_ICON[k], 18) + '</span><span class="lt">' + esc(t[LINK_LABEL[k]]) +
        "<small>" + esc(host) + '</small></span><span class="go">' + svgIcon("ext", 16) + "</span></a>";
    });
    (p.links.other || []).forEach(function (o) {
      links += '<a class="lnk" href="' + esc(o.url) + '" target="_blank" rel="noopener"><span class="li">' + svgIcon("other", 18) +
        '</span><span class="lt">' + esc(pick(o.label, lang) || t.other) + "<small>" + esc(o.url) + '</small></span><span class="go">' + svgIcon("ext", 16) + "</span></a>";
    });
    function st(s) { return '<span class="st ' + (s || "none") + '">' + esc(t[s || "none"]) + "</span>"; }
    var icon = p.icon ? '<img alt="" src="' + esc(ICON_BASE + p.icon) + '">' : '<span class="mono">' + esc(p.name.charAt(0)) + "</span>";
    var slogan = pick(p.slogan, lang), desc = pick(p.description, lang);
    // Ürünler: App Store + Google Play satırları. Eklenti/yardımcı: ölçülen her mağaza/indirme satırı.
    var rowKeys = p.kind && p.kind !== "product" ? (p.flags || []) : ["ios", "android"];
    var rows = rowKeys.map(function (k) {
      return '<div class="pr"><span>' + svgIcon(LINK_ICON[k], 15) + esc(t[LINK_LABEL[k]]) + "</span>" + st(p.status[k]) + "</div>";
    }).join("");
    var parentNode = p.parent ? self.nodes.filter(function (x) { return x.kind === "product" && x.data.slug === p.parent.slug; })[0] : null;
    var parentLine = p.parent ? '<p class="slg">' + esc(fmt(p.kind === "helper" ? t.helperOf : t.extensionOf, p.parent.name)) + "</p>" : "";
    var parentBtn = parentNode ? '<button class="lnk par" type="button"><span class="li">' + svgIcon("other", 18) +
      '</span><span class="lt">' + esc(fmt(t.goParent, p.parent.name)) + "</span></button>" : "";
    this.card.style.setProperty("--ac", ac);
    this.card.setAttribute("aria-label", p.name);
    this.card.innerHTML =
      '<div class="hero"><button class="x" type="button" aria-label="' + esc(t.close) + '">' + svgIcon("close", 18) + "</button>" +
      '<div class="ico">' + icon + '</div><div class="nm">' + esc(p.name) + '</div><span class="gchip" style="--ac:' + g.color + '">' +
      esc(pick({ tr: g.title_tr, en: g.title_en }, lang)) + "</span>" + parentLine + (slogan ? '<p class="slg">' + esc(slogan) + "</p>" : "") + "</div>" +
      '<div class="body">' + (desc ? '<p class="desc">' + esc(desc) + "</p>" : "") +
      "<h4>" + esc(t.links) + '</h4><div class="links">' + (links || '<div class="none">' + esc(t.noLinks) + "</div>") + parentBtn + "</div>" +
      "<h4>" + esc(p.kind && p.kind !== "product" ? t.stores : t.platforms) + '</h4><div class="plat">' + rows + "</div>" +
      (DATA.measured_at ? '<div class="foot">' + esc(t.measured) + ": " + esc(DATA.measured_at) + "</div>" : "") + "</div>";
    this.card.querySelector(".x").addEventListener("click", function () { self.closeCard(); });
    var pb = this.card.querySelector(".par");
    if (pb && parentNode) pb.addEventListener("click", function () {
      if (self.collapsed[parentNode.group.key]) { self.collapsed[parentNode.group.key] = false; self.layout(); }
      self.focusProduct(parentNode);
    });
    this.card.classList.add("on");
    if (this.host.clientWidth <= 640) this.scrim.classList.add("on");
    setTimeout(function () { var x = self.card.querySelector(".x"); if (x) x.focus({ preventScroll: true }); }, 50);
  };

  ProductMap.prototype.closeCard = function () {
    this.card.classList.remove("on");
    this.scrim.classList.remove("on");
    if (this.sel) { this.sel.g.classList.remove("sel"); this.sel.g.focus({ preventScroll: true }); this.sel = null; }
  };

  // Live store status (göç 157): Moberium's AppQery collector reads App Store Connect and Google
  // Play every 15 minutes; client-api serves the result publicly. The embedded status above is what
  // build.py measured at build time and is only the fallback when that answer does not arrive —
  // an embedded status alone left a released app "not yet live" on every map (Okeboard, 2026-12-02).
  var STATUS_URL = "https://client-api.moberium.com/v1/public/product-status";
  var STATUS_WAIT_MS = 4000;

  function applyLive(body) {
    var byId = {};
    (body.items || []).forEach(function (it) { byId[it.id] = it; });
    var applied = 0;
    DATA.groups.forEach(function (g) {
      g.products.forEach(function (p) {
        var it = p.bundle && byId[p.bundle];
        if (!it || (p.kind && p.kind !== "product")) return;
        [["ios", "ios_url"], ["android", "android_url"]].forEach(function (k) {
          p.status[k[0]] = it[k[0]] || null;
          if (it[k[1]]) p.links[k[0]] = it[k[1]];
          else if (it[k[0]] !== "live") delete p.links[k[0]];
        });
        applied++;
      });
    });
    if (applied && body.updated_at) DATA.measured_at = String(body.updated_at).slice(0, 16).replace("T", " ");
    DATA.live = applied > 0;
  }

  function loadLive(done) {
    var hosts = document.querySelectorAll("[data-ege-product-map]");
    var url = (hosts[0] && hosts[0].getAttribute("data-status-url")) || STATUS_URL;
    var finished = false;
    function finish() { if (!finished) { finished = true; done(); } }
    var timer = setTimeout(finish, STATUS_WAIT_MS);
    if (!window.fetch) { clearTimeout(timer); finish(); return; }
    fetch(url, { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (body) { if (body && !finished) applyLive(body); })
      .catch(function (e) { console.warn("[product-map] live status unavailable, embedded status shown:", e); })
      .then(function () { clearTimeout(timer); finish(); });
  }

  function mountAll() {
    var hosts = document.querySelectorAll("[data-ege-product-map]");
    for (var i = 0; i < hosts.length; i++) {
      if (hosts[i].__egeMap) continue;
      hosts[i].__egeMap = new ProductMap(hosts[i]);
    }
  }
  function start() { loadLive(mountAll); }
  window.EgeProductMap = { mount: mountAll, data: DATA };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
