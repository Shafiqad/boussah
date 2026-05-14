/* ===========================================================
   BOUSSAH — shared app logic: i18n + cart + UI behaviors
   =========================================================== */

const I18N = {
  nl: {
    'promo': 'Gratis verzending vanaf €45 — Handmatig gegoten in kleine batches',
    'nav.collection': 'Collectie', 'nav.ingredients': 'Ingrediënten', 'nav.story': 'Het Verhaal',
    'nav.ritual': 'Ritueel', 'nav.contact': 'Contact', 'nav.lang': 'Taal',

    'hero.title': 'The Art of <em>a Kiss</em>.',
    'hero.tag': 'Pure · Plant-based · Poëtisch',
    'hero.desc': 'Een natuurlijke lipgloss geïnspireerd door tijdloze schoonheidsrituelen uit het Midden-Oosten. Gevuld met Damasceense rozenolie, arganolie, dadelextract en honing — voor lippen die niet alleen glanzen, maar voeden.',
    'hero.cta1': 'Shop de Collectie', 'hero.cta2': 'Ontdek het verhaal',
    'hero.float1': '100% Natuurlijk', 'hero.float2': 'Handgemaakt',

    'm.1': 'Damasceense Roos', 'm.2': 'Argan Olie', 'm.3': 'Dadel Extract', 'm.4': 'Honing', 'm.5': 'Vegan-Vriendelijk', 'm.6': 'Cruelty-Free',

    'story.badge': 'بوسة',
    'story.eyebrow': 'Het verhaal',
    'story.title': 'Geboren uit liefde, gegoten in glans.',
    'story.lead': 'BOUSSAH — Arabisch voor <em>"een kus"</em> — is een eerbetoon aan de schoonheidsrituelen van mijn grootmoeder. Zachte huid van arganolie. Lippen gevoed met honing en dadels.',
    'story.p1': 'In een wereld vol synthetische lipglosses wilde ik iets terugbrengen wat bijna verdwenen is: oprechte verzorging. Iedere fles is handmatig gevuld in kleine batches, met ingrediënten die je oma zou herkennen — geen verborgen chemie, geen glitter zonder doel.',
    'story.p2': 'Wat BOUSSAH anders maakt? Het is een lipgloss die je <em>kunt eten als hij valt</em>. Glans met betekenis. Kleur met cultuur. Een dagelijks ritueel dat jou met je wortels verbindt — wherever you are.',
    'story.sig': '— Met liefde', 'story.sig.sub': 'The Founder · BOUSSAH',

    'coll.eyebrow': 'Desert Kiss Collection',
    'coll.title': 'Vier kleuren, één ritueel.',
    'coll.desc': 'Een gecureerde collectie van vier signature shades — geïnspireerd op woestijnzonsondergangen, rozentuinen en zijden draperieën.',

    'shade.habibi': 'Soft Nude Shine', 'shade.rose': 'Rosy Shimmer', 'shade.golden': 'Golden Glow', 'shade.midnight': 'Deep Glow',
    'badge.best': 'Bestseller', 'badge.limited': 'Limited', 'badge.new': 'Nieuw',

    'ing.eyebrow': 'Inspired by ancient beauty rituals',
    'ing.title': 'De natuur, in vier ingrediënten.',
    'ing.desc': 'Eeuwenoude schoonheidsgeheimen uit het Midden-Oosten — verfijnd voor de moderne lip.',
    'ing.rose.name': 'Rozenolie', 'ing.rose.sub': 'Rosa Damascena',
    'ing.rose.desc': 'Geoogst in Tarab — kalmeert, hydrateert en geeft een zachte natuurlijke glans.',
    'ing.argan.name': 'Argan Olie', 'ing.argan.sub': 'Marokkaans Goud',
    'ing.argan.desc': 'Rijk aan vitamine E — voedt diep en herstelt droge, gebarsten lippen overnacht.',
    'ing.date.name': 'Dadel Extract', 'ing.date.sub': 'Phoenix Dactylifera',
    'ing.date.desc': 'Antioxidanten van de Medjool-dadel — beschermen tegen veroudering en geven veerkracht.',
    'ing.honey.name': 'Honing Extract', 'ing.honey.sub': 'Pure Sidr Honing',
    'ing.honey.desc': 'Natuurlijke humectant — trekt vocht naar de lip en houdt het daar de hele dag.',

    'tag.nour': 'Nourishing', 'tag.lux': 'Luxurious', 'tag.time': 'Timeless', 'tag.vegan': 'Vegan-friendly', 'tag.cruel': 'Cruelty-free',

    'rit.quote': '"A kiss is a secret <em>spoken by the heart</em>."',
    'rit.sub': 'Meer dan een gloss, het is een gevoel. Een herinnering. Een Boussah.',
    'rit.cite': '— Een dagelijks ritueel',

    'steps.eyebrow': 'Het Ritueel', 'steps.title': 'Drie stappen, één moment.',
    'step.1.h': 'Adem', 'step.1.p': 'Sluit een moment je ogen. Een diepe ademhaling. Dit is geen haastige beauty-routine — dit is een pauze.',
    'step.2.h': 'Aanbreng', 'step.2.p': 'Glij de applicator langs je lippen. Een dunne laag is genoeg — de olie doet de rest.',
    'step.3.h': 'Voel', 'step.3.p': 'Druk je lippen zacht samen. Voel de honing, ruik de roos. Welkom thuis.',

    'cta.eyebrow': 'Word een Boussah Insider',
    'cta.title': 'Eerste in lijn voor nieuwe shades.',
    'cta.desc': 'Geen spam — alleen rituelen, droplets en early access tot beperkte batches.',
    'cta.button': 'Aanmelden', 'cta.ph': 'jouw@email.com',
    'cta.small': 'Door je aan te melden ga je akkoord met onze privacy policy.',

    'foot.brand': 'Natuurlijke lipgloss geïnspireerd door tijdloze schoonheidsrituelen uit het Midden-Oosten. Handgegoten in Nederland.',
    'foot.shop': 'Shop', 'foot.house': 'Het Huis', 'foot.cs': 'Klantenservice',
    'foot.all': 'Alle producten', 'foot.ship': 'Verzending', 'foot.ret': 'Retourneren', 'foot.faq': 'FAQ', 'foot.priv': 'Privacy', 'foot.tos': 'Algemene voorwaarden',
    'foot.copy': '© 2026 BOUSSAH. Alle rechten voorbehouden.',

    'cart.title': 'Jouw Boussah', 'cart.empty': 'Je mandje is nog leeg.', 'cart.viewcol': 'Bekijk de collectie',
    'cart.sub': 'Subtotaal', 'cart.ship': 'Verzending', 'cart.tot': 'Totaal', 'cart.free': 'Gratis',
    'cart.checkout': 'Naar de checkout', 'cart.note': 'Veilig betalen · Gratis verzending vanaf €45',
    'cart.remove': 'Verwijder', 'toast.add': 'toegevoegd',
    'email.err': 'Vul een geldig e-mailadres in', 'email.ok': 'Welkom in het ritueel — check je inbox.',

    /* Pages */
    'page.story.title': 'Het Verhaal', 'page.story.sub': 'Een Arabische kus, gegoten in glans.',
    'page.coll.title': 'De Collectie', 'page.coll.sub': 'Vier handgegoten shades. Eén dagelijks ritueel.',
    'page.ing.title': 'Ingrediënten', 'page.ing.sub': 'Vier natuurlijke schatten uit het Midden-Oosten.',
    'crumb.home': 'Home', 'crumb.coll': 'Collectie',

    /* Values */
    'val.1.h': 'Natuurlijk', 'val.1.p': 'Alleen ingrediënten die je kunt uitspreken.',
    'val.2.h': 'Handgegoten', 'val.2.p': 'Iedere fles persoonlijk gevuld in kleine batches.',
    'val.3.h': 'Cultureel', 'val.3.p': 'Een eerbetoon aan Arabische schoonheidsrituelen.',
    'val.4.h': 'Verzorgend', 'val.4.p': 'Meer dan glans — voeding voor je lippen.',

    /* Story page extras */
    'story.q1.title': 'Een grootmoeder, een kus, een idee.',
    'story.q1.p1': 'Het idee voor BOUSSAH ontstond in een keuken die rook naar roos en kardemom. Mijn grootmoeder maakte zelf haar verzorging — argan op het haar, dadelpasta op de huid, en altijd een vleugje honing op de lippen.',
    'story.q1.p2': 'Ik miste dat. De zorg, de tijd, het ritueel. Dus begon ik te formuleren. Geen synthetische glitter. Geen lijst ingrediënten die je niet kunt uitspreken. Alleen wat de natuur me heeft gegeven.',
    'story.q2.title': 'Waarom BOUSSAH?',
    'story.q2.p1': 'In het Arabisch betekent بوسة (boussah) "een kus" — een woord vol intimiteit. Het is het eerste dat een moeder geeft, het laatste dat een geliefde achterlaat. Het is een taal van zachtheid in een wereld die hard kan zijn.',
    'story.q2.p2': 'Voor de Arabische diaspora is het ook iets meer: een herinnering aan de stem van oma, aan zomers bij familie, aan de geur van rozenwater in zilveren karaffen.',
    'story.q3.title': 'Hoe het gemaakt wordt.',
    'story.q3.p1': 'Onze formule is gebaseerd op een traditionele recept van rozenolie, arganolie, dadelextract en honing — verfijnd in een laboratorium met cosmetische standaarden. Iedere batch wordt met de hand gegoten in onze studio.',
    'story.q3.p2': 'Wij testen niet op dieren. Wij gebruiken geen palmolie. Wij doen niet aan greenwashing. Wat erin zit, staat op het etiket — geen verstoppertje.',

    /* Collection page extras */
    'coll.shop': 'Shop', 'coll.filter.all': 'Alles', 'coll.filter.nude': 'Nude', 'coll.filter.rose': 'Rose', 'coll.filter.gold': 'Gold', 'coll.filter.deep': 'Deep',
    'coll.view': 'Bekijk',

    /* Ingredient deep page */
    'ing.rose.long': 'De Damascener roos wordt al duizenden jaren gebruikt in de schoonheidsrituelen van het Midden-Oosten. Het kost duizenden bloemen om één klein flesje pure olie te destilleren — en die concentratie merk je. Eén druppel is genoeg om de lippen kalm en gehydrateerd te houden, met een ongelofelijk subtiele geur die nooit overweldigt.',
    'ing.rose.b1': 'Diep hydraterend', 'ing.rose.b2': 'Anti-inflammatoir', 'ing.rose.b3': 'Subtiele natuurlijke geur',
    'ing.argan.long': 'Argan-olie — bijgenaamd "het Marokkaanse goud" — wordt geperst uit de pitten van de arganboom, die alleen groeit in het zuidwesten van Marokko. Rijk aan vitamine E en omega-vetzuren, herstelt het droge, gebarsten lippen overnacht en geeft een zachte, niet-vette glans.',
    'ing.argan.b1': 'Rijk aan vitamine E', 'ing.argan.b2': 'Diepe voeding', 'ing.argan.b3': 'Geeft natuurlijke glans',
    'ing.date.long': 'De dadel staat symbool voor gastvrijheid en zoetheid in de Arabische cultuur. De extract van de Medjool-dadel is rijk aan antioxidanten, natuurlijke suikers en mineralen — een bron van veerkracht voor lippen die blootgesteld zijn aan zon, wind en tijd.',
    'ing.date.b1': 'Rijk aan antioxidanten', 'ing.date.b2': 'Beschermt tegen veroudering', 'ing.date.b3': 'Geeft veerkracht',
    'ing.honey.long': 'Sidr honing wordt geoogst in Jemen, van de bijen die de Sidr-boom bestuiven. Het is een van de zeldzaamste honingsoorten ter wereld, en een natuurlijke humectant — wat betekent dat het vocht uit de lucht naar je lippen trekt en het daar de hele dag vast houdt.',
    'ing.honey.b1': 'Natuurlijke humectant', 'ing.honey.b2': 'Antibacteriële werking', 'ing.honey.b3': 'Houdt vocht vast',

    /* PDP */
    'pdp.add': 'Voeg toe aan mandje', 'pdp.added': 'In mandje',
    'pdp.shade.pick': 'Kies een shade',
    'pdp.qty': 'Aantal',
    'pdp.trust.1': 'Gratis verzending vanaf €45',
    'pdp.trust.2': 'Handgegoten in kleine batches',
    'pdp.trust.3': '100% natuurlijke ingrediënten · Vegan · Cruelty-free',
    'pdp.trust.4': '30 dagen retourrecht',
    'pdp.acc.desc': 'Beschrijving', 'pdp.acc.ing': 'Ingrediënten', 'pdp.acc.use': 'Gebruik', 'pdp.acc.ship': 'Verzending & Retour',
    'pdp.ing.list': 'Caprylic/Capric Triglyceride (kokos), Argania Spinosa Kernel Oil (argan), Ricinus Communis Seed Oil (castor), Rosa Damascena Flower Oil, Phoenix Dactylifera (dadel) Extract, Honing Extract, Tocopherol (vitamine E), Mica (natuurlijke schimmer).',
    'pdp.use.1': 'Draai de dop open en trek de zachte applicator eruit.',
    'pdp.use.2': 'Breng een dunne laag aan op schone, droge lippen.',
    'pdp.use.3': 'Druk lippen zacht samen en geniet — kan de hele dag bijwerken.',
    'pdp.related': 'Andere shades die je misschien leuk vindt',

    'pdp.habibi.desc': 'Een zachte, transparant-nude tint met een soft pearl shimmer. Perfect voor dagelijks dragen — als een kus die je net hebt gegeven.',
    'pdp.rose.desc': 'Een dromerige roze met warme ondertonen en een vleugje shimmer. Voor wie alles geeft, op de zachte manier.',
    'pdp.golden.desc': 'Een zonsondergang in een flesje. Echte gouden schittering met warme amber-ondertonen. Voor avonden die je niet vergeet.',
    'pdp.midnight.desc': 'Een rijke deep berry met diepe shimmer. Mysterieus, intiem, en heerlijk verzorgend. Voor de Boussah die je tot 0:00 doorvoelt.',
  },

  ar: {
    'promo': 'شحن مجاني للطلبات فوق €45 — مصنوع يدويًا بكميات صغيرة',
    'nav.collection': 'المجموعة', 'nav.ingredients': 'المكونات', 'nav.story': 'القصة',
    'nav.ritual': 'الطقس', 'nav.contact': 'تواصل', 'nav.lang': 'اللغة',

    'hero.title': 'فنُّ <em>القُبلة</em>.',
    'hero.tag': 'نقي · نباتي · شاعري',
    'hero.desc': 'لمعةُ شفاهٍ طبيعية مستوحاة من طقوس الجمال الخالدة في الشرق الأوسط. مُحَضَّرة بزيت الورد الدمشقي، وزيت الأرغان، وخلاصة التمر، والعسل — لشفاهٍ لا تلمع فحسب، بل تتغذّى.',
    'hero.cta1': 'تسوّقي المجموعة', 'hero.cta2': 'اكتشفي القصة',
    'hero.float1': 'طبيعي ١٠٠٪', 'hero.float2': 'صناعة يدوية',

    'm.1': 'الورد الدمشقي', 'm.2': 'زيت الأرغان', 'm.3': 'خلاصة التمر', 'm.4': 'العسل', 'm.5': 'صديق للنباتيين', 'm.6': 'خالٍ من القسوة',

    'story.badge': 'بوسة',
    'story.eyebrow': 'القصة',
    'story.title': 'وُلِدَت من الحب، وصُبّت في اللمعان.',
    'story.lead': 'بُوسَة — تعني <em>"قُبلة"</em> — هي تكريمٌ لطقوس الجمال التي ورثناها عن جداتنا. بشرةٌ ناعمة من زيت الأرغان، وشفاهٌ مُغذّاة بالعسل والتمر.',
    'story.p1': 'في عالمٍ مليء بلمعات الشفاه الصناعية، أردتُ أن أُعيد ما كاد أن يختفي: العنايةَ الصادقة. كل قارورة تُملأ يدويًا بكميات صغيرة، بمكوّناتٍ تعرفها جدتك — لا كيمياء خفيّة، ولا بريقًا بلا معنى.',
    'story.p2': 'ما الذي يُميّز بُوسة؟ إنّها لمعة شفاه يمكنكِ <em>أن تأكليها لو سقطت</em>. لمعانٌ بمعنى. لونٌ بثقافة. طقسٌ يومي يربطكِ بجذورك — أينما كنتِ.',
    'story.sig': '— بِحُب', 'story.sig.sub': 'المؤسِّسة · بُوسَة',

    'coll.eyebrow': 'مجموعة قُبلة الصحراء',
    'coll.title': 'أربعة ألوان، طقسٌ واحد.',
    'coll.desc': 'مجموعةٌ مختارة من أربع لمسات مميّزة — مستوحاة من غروب الصحراء، وحدائق الورد، وأقمشة الحرير.',

    'shade.habibi': 'لمعةٌ عاريّة ناعمة', 'shade.rose': 'بريقٌ وردي', 'shade.golden': 'توهّج ذهبي', 'shade.midnight': 'توهّج عميق',
    'badge.best': 'الأكثر مبيعًا', 'badge.limited': 'إصدار محدود', 'badge.new': 'جديد',

    'ing.eyebrow': 'مستوحى من طقوس الجمال القديمة',
    'ing.title': 'الطبيعة، في أربعةِ مكوّنات.',
    'ing.desc': 'أسرار جمالٍ عمرها قرون من الشرق الأوسط — مُنقّاة للشفاه العصرية.',
    'ing.rose.name': 'زيت الورد', 'ing.rose.sub': 'ورد دمشقي',
    'ing.rose.desc': 'مقطوف من الطائف — يُهدّئ، ويُرطّب، ويمنحُ لمعةً طبيعية ناعمة.',
    'ing.argan.name': 'زيت الأرغان', 'ing.argan.sub': 'الذهب المغربي',
    'ing.argan.desc': 'غنيّ بفيتامين E — يُغذّي بعمقٍ ويُصلح الشفاه الجافة المتشقّقة طوال الليل.',
    'ing.date.name': 'خلاصة التمر', 'ing.date.sub': 'تمر المجدول',
    'ing.date.desc': 'مضادّات أكسدةٍ من تمر المجدول — تحمي من علامات التقدّم في السن وتمنح المرونة.',
    'ing.honey.name': 'خلاصة العسل', 'ing.honey.sub': 'عسل السدر النقي',
    'ing.honey.desc': 'مرطّبٌ طبيعي — يسحب الرطوبة إلى الشفاه ويحفظها طوال اليوم.',

    'tag.nour': 'مُغذّية', 'tag.lux': 'فاخرة', 'tag.time': 'خالدة', 'tag.vegan': 'صديقة للنباتيين', 'tag.cruel': 'خالية من القسوة',

    'rit.quote': '«القُبلةُ سرٌّ <em>ينطقُ به القلب</em>.»',
    'rit.sub': 'أكثر من مجرّد لمعة، إنّها شعور. ذكرى. بُوسَة.',
    'rit.cite': '— طقسٌ يومي',

    'steps.eyebrow': 'الطقس', 'steps.title': 'ثلاث خطوات، لحظةٌ واحدة.',
    'step.1.h': 'تنفّسي', 'step.1.p': 'أغمضي عينيكِ لحظة. خذي نفسًا عميقًا. هذا ليس روتينَ جمالٍ متسرّعًا — إنّها استراحة.',
    'step.2.h': 'ضعي', 'step.2.p': 'مرّري الفرشاة على شفتيكِ. طبقةٌ رقيقة تكفي — الزيت يفعل الباقي.',
    'step.3.h': 'اشعري', 'step.3.p': 'اضغطي شفتيكِ برفق. اشعري بالعسل، اشتمّي الورد. أهلًا بكِ في البيت.',

    'cta.eyebrow': 'كوني من المقرّبات',
    'cta.title': 'كوني الأولى في معرفة اللمسات الجديدة.',
    'cta.desc': 'لا رسائل مزعجة — فقط طقوسٌ، وقطراتٌ، ووصولٌ مبكّر إلى الإصدارات المحدودة.',
    'cta.button': 'اشتركي', 'cta.ph': 'بريدكِ الإلكتروني',
    'cta.small': 'بالاشتراك، توافقين على سياسة الخصوصية.',

    'foot.brand': 'لمعةُ شفاهٍ طبيعية مستوحاة من طقوس الجمال الخالدة في الشرق الأوسط. مصنوعة يدويًا في هولندا.',
    'foot.shop': 'المتجر', 'foot.house': 'الدار', 'foot.cs': 'خدمة العملاء',
    'foot.all': 'كل المنتجات', 'foot.ship': 'الشحن', 'foot.ret': 'الإرجاع', 'foot.faq': 'الأسئلة الشائعة', 'foot.priv': 'الخصوصية', 'foot.tos': 'الشروط والأحكام',
    'foot.copy': '© ٢٠٢٦ بُوسَة. جميع الحقوق محفوظة.',

    'cart.title': 'سلّتك', 'cart.empty': 'سلّتكِ فارغة.', 'cart.viewcol': 'تصفّحي المجموعة',
    'cart.sub': 'المجموع الفرعي', 'cart.ship': 'الشحن', 'cart.tot': 'الإجمالي', 'cart.free': 'مجاني',
    'cart.checkout': 'إتمام الشراء', 'cart.note': 'دفعٌ آمن · شحن مجاني فوق €45',
    'cart.remove': 'إزالة', 'toast.add': 'أُضيفت',
    'email.err': 'الرجاء إدخال بريد إلكتروني صحيح', 'email.ok': 'أهلًا بكِ في الطقس — تحقّقي من بريدك.',

    'page.story.title': 'القصة', 'page.story.sub': 'قُبلةٌ عربية، مصبوبةٌ في اللمعان.',
    'page.coll.title': 'المجموعة', 'page.coll.sub': 'أربع لمساتٍ مصنوعة يدويًا. طقسٌ يومي واحد.',
    'page.ing.title': 'المكوّنات', 'page.ing.sub': 'أربعةُ كنوزٍ طبيعية من الشرق الأوسط.',
    'crumb.home': 'الرئيسية', 'crumb.coll': 'المجموعة',

    'val.1.h': 'طبيعي', 'val.1.p': 'فقط مكوّناتٌ تعرفينها وتنطقينها.',
    'val.2.h': 'صناعة يدوية', 'val.2.p': 'كل قارورة تُملأ يدويًا بكميات صغيرة.',
    'val.3.h': 'ثقافي', 'val.3.p': 'تكريمٌ لطقوس الجمال العربية.',
    'val.4.h': 'مُغذّي', 'val.4.p': 'أكثر من لمعة — غذاءٌ لشفتيكِ.',

    'story.q1.title': 'جدّة، قُبلة، فكرة.',
    'story.q1.p1': 'وُلِدَت فكرة بُوسَة في مطبخٍ يفوحُ منه عبير الورد والهيل. كانت جدتي تُحضّر مستحضرات العناية بنفسها — زيت الأرغان للشعر، عجينة التمر للبشرة، ولمسةٌ من العسل على الشفاه.',
    'story.q1.p2': 'افتقدتُ ذلك. العناية، الوقت، الطقس. فبدأتُ أُركّب بنفسي. لا بريقَ صناعي. لا قائمة مكوّنات لا تستطيعين نطقها. فقط ما أعطتنا إيّاه الطبيعة.',
    'story.q2.title': 'لماذا بُوسَة؟',
    'story.q2.p1': 'في العربية، تعني "بُوسَة" قُبلة — كلمةٌ مليئة بالحميمية. هي أوّل ما تمنحه الأم، وآخر ما يتركه الحبيب. لغةُ نعومةٍ في عالمٍ يمكن أن يكون قاسيًا.',
    'story.q2.p2': 'للشتات العربي، تعني أكثر من ذلك: ذكرى صوت الجدّة، صيف العائلة، عبير ماء الورد في القوارير الفضية.',
    'story.q3.title': 'كيف تُصنع.',
    'story.q3.p1': 'تركيبتنا مبنيّةٌ على وصفةٍ تقليدية من زيت الورد، وزيت الأرغان، وخلاصة التمر، والعسل — مُنقّاة في مختبرٍ بمعايير تجميلية. كل دفعة تُصبُّ يدويًا في استوديونا.',
    'story.q3.p2': 'لا نختبر على الحيوانات. لا نستخدم زيت النخيل. لا نمارس الغسيل الأخضر. ما بداخل القارورة، مكتوبٌ على البطاقة — لا أسرار.',

    'coll.shop': 'تسوّقي', 'coll.filter.all': 'الكل', 'coll.filter.nude': 'عاري', 'coll.filter.rose': 'وردي', 'coll.filter.gold': 'ذهبي', 'coll.filter.deep': 'عميق',
    'coll.view': 'عرض',

    'ing.rose.long': 'الوردُ الدمشقي يُستخدم منذ آلاف السنين في طقوس الجمال الشرقية. يلزم آلاف الورود لتقطير قارورة صغيرة من الزيت النقي — وذلك التركيز يظهر أثره. قطرة واحدة تكفي لإبقاء الشفاه هادئة ومُرطّبة، بعبيرٍ خفيٍّ لا يطغى.',
    'ing.rose.b1': 'ترطيبٌ عميق', 'ing.rose.b2': 'مضادّ للالتهاب', 'ing.rose.b3': 'عبيرٌ طبيعيّ خفيف',
    'ing.argan.long': 'زيت الأرغان — المُلقّب بـ"الذهب المغربي" — يُعصر من نوى شجرة الأرغان، التي تنمو فقط في جنوب غرب المغرب. غنيٌّ بفيتامين E وأحماض أوميغا الدهنية، يُصلح الشفاه الجافة المتشقّقة طوال الليل ويمنحها لمعةً ناعمة غير دهنية.',
    'ing.argan.b1': 'غنيٌّ بفيتامين E', 'ing.argan.b2': 'تغذيةٌ عميقة', 'ing.argan.b3': 'لمعةٌ طبيعية',
    'ing.date.long': 'التمرُ رمزٌ للضيافة والحلاوة في الثقافة العربية. خلاصة تمر المجدول غنية بمضادّات الأكسدة، والسكريات الطبيعية، والمعادن — مصدر مرونة لشفاهٍ تعرّضت للشمس والرياح والزمن.',
    'ing.date.b1': 'غنيّ بمضادّات الأكسدة', 'ing.date.b2': 'يحمي من علامات التقدّم', 'ing.date.b3': 'يمنح المرونة',
    'ing.honey.long': 'يُجمَع عسل السدر في اليمن، من نحلٍ يُلقّح شجرة السدر. هو من أندر أنواع العسل في العالم، ومرطّبٌ طبيعي — يسحب الرطوبة من الهواء إلى شفتيكِ ويحفظها طوال اليوم.',
    'ing.honey.b1': 'مرطّبٌ طبيعي', 'ing.honey.b2': 'مضادّ للبكتيريا', 'ing.honey.b3': 'يحفظ الرطوبة',

    'pdp.add': 'أضيفي إلى السلّة', 'pdp.added': 'في السلّة',
    'pdp.shade.pick': 'اختاري لمسة',
    'pdp.qty': 'الكميّة',
    'pdp.trust.1': 'شحن مجاني فوق €45',
    'pdp.trust.2': 'مصنوعة يدويًا بكميات صغيرة',
    'pdp.trust.3': 'مكوّنات طبيعية ١٠٠٪ · نباتية · خالية من القسوة',
    'pdp.trust.4': '30 يومًا للإرجاع',
    'pdp.acc.desc': 'الوصف', 'pdp.acc.ing': 'المكوّنات', 'pdp.acc.use': 'طريقة الاستخدام', 'pdp.acc.ship': 'الشحن والإرجاع',
    'pdp.ing.list': 'كابريليك/كابريك تريغليسريد (جوز هند)، زيت بذور الأرغان، زيت بذور الخروع، زيت زهرة الورد الدمشقي، خلاصة التمر، خلاصة العسل، توكوفيرول (فيتامين E)، الميكا (لمعة طبيعية).',
    'pdp.use.1': 'افتحي الغطاء واسحبي الفرشاة الناعمة.',
    'pdp.use.2': 'ضعي طبقةً رقيقة على شفاهٍ نظيفة وجافة.',
    'pdp.use.3': 'اضغطي الشفاه برفق واستمتعي — يمكن إعادة التطبيق طوال اليوم.',
    'pdp.related': 'لمسات أخرى قد تعجبكِ',

    'pdp.habibi.desc': 'لمسةٌ ناعمة، شفّافة وعاريّة، بلمسة لؤلؤية خفيفة. مثالية للاستخدام اليومي — كقُبلةٍ تركتِها للتوّ.',
    'pdp.rose.desc': 'وردي حالم بدفء وردي، ولمسةٌ من البريق. لمن تُعطي كلّ شيء، بالطريقة الناعمة.',
    'pdp.golden.desc': 'غروبٌ في قارورة. توهّجٌ ذهبيٌّ حقيقي بنفحاتٍ كهرمانية دافئة. لأمساءٍ لا تُنسى.',
    'pdp.midnight.desc': 'لون توت غامق غنيٌّ ببريقٍ عميق. غامضة، حميمة، ومُغذّيةٌ بشكلٍ ساحر. للبُوسة التي تشعرين بها حتى منتصف الليل.',
  }
};

/* ---------- Product catalog (shared) ---------- */
const SHADES = [
  { id: 'habibi-glow', name: 'Habibi Glow', arabic: 'حبيبي', shadeKey: 'shade.habibi', descKey: 'pdp.habibi.desc', price: 24.00, img: 'assets/habibi-glow.png', liquid: ['#F2D5BC', '#C99B7C'], badge: 'badge.best', category: 'nude', url: 'producten/habibi-glow.html' },
  { id: 'rose-mirage', name: 'Rose Mirage', arabic: 'سراب', shadeKey: 'shade.rose', descKey: 'pdp.rose.desc', price: 24.00, img: 'assets/rose-mirage.png', liquid: ['#D49384', '#9C5849'], category: 'rose', url: 'producten/rose-mirage.html' },
  { id: 'golden-dusk', name: 'Golden Dusk', arabic: 'الغروب', shadeKey: 'shade.golden', descKey: 'pdp.golden.desc', price: 26.00, img: 'assets/golden-dusk.png', liquid: ['#E6BD6F', '#A57921'], badge: 'badge.limited', category: 'gold', url: 'producten/golden-dusk.html' },
  { id: 'midnight-boussah', name: 'Midnight Boussah', arabic: 'الليل', shadeKey: 'shade.midnight', descKey: 'pdp.midnight.desc', price: 26.00, img: 'assets/midnight-boussah.png', liquid: ['#8B5247', '#4A2418'], category: 'deep', url: 'producten/midnight-boussah.html' }
];

/* path prefix detection — if we're inside /producten/ we need "../" before relative paths */
function inProducten() { return window.location.pathname.includes('/producten/'); }
function prefix(path) {
  if (inProducten()) {
    if (path.startsWith('producten/')) return path.slice('producten/'.length);
    return '../' + path;
  }
  return path;
}

/* ---------- Cart ---------- */
const CART_KEY = 'boussah.cart.v1';
function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { return {}; }
}
function saveCart(c) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {}
}

let cart = loadCart();

function cartCountTotal() {
  return Object.values(cart).reduce((s, it) => s + it.qty, 0);
}

function addToCart(id, qty = 1) {
  const p = SHADES.find(s => s.id === id);
  if (!p) return;
  const existing = cart[id];
  cart[id] = { id: p.id, name: p.name, shadeKey: p.shadeKey, price: p.price, img: p.img, qty: (existing?.qty || 0) + qty };
  saveCart(cart);
  renderCart();
  showToast(`${p.name} ${I18N[LANG]['toast.add']}`);
}

function fmt(n) { return '€' + n.toFixed(2).replace('.', ','); }

function renderCart() {
  const cartBody = document.getElementById('cartBody');
  const cartFoot = document.getElementById('cartFoot');
  const cartCount = document.getElementById('cartCount');
  if (!cartBody) return;
  const dict = I18N[LANG];
  const items = Object.values(cart);

  if (items.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linejoin="round" d="M6 7h12l-1.5 12.5A2 2 0 0 1 14.5 21H9.5a2 2 0 0 1-2-1.5L6 7Z"/><path stroke-linecap="round" d="M9 7a3 3 0 1 1 6 0"/></svg>
        <p>${dict['cart.empty']}</p>
        <a href="${prefix('collectie.html')}" class="btn btn-ghost">${dict['cart.viewcol']}</a>
      </div>`;
    cartFoot.hidden = true;
    if (cartCount) cartCount.hidden = true;
    return;
  }

  cartBody.innerHTML = items.map(it => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${prefix(it.img)}" alt="${it.name}" /></div>
      <div>
        <h4>${it.name}</h4>
        <div class="shade">${dict[it.shadeKey]}</div>
        <div class="qty">
          <button data-qty="-1" data-id="${it.id}" aria-label="−">−</button>
          <span>${it.qty}</span>
          <button data-qty="1" data-id="${it.id}" aria-label="+">+</button>
        </div>
        <button class="cart-remove" data-remove="${it.id}">${dict['cart.remove']}</button>
      </div>
      <div class="cart-item-price">${fmt(it.qty * it.price)}</div>
    </div>
  `).join('');

  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const ship = subtotal >= 45 ? 0 : 4.95;
  document.getElementById('subTotal').textContent = fmt(subtotal);
  document.getElementById('ship').textContent = ship === 0 ? dict['cart.free'] : fmt(ship);
  document.getElementById('grandTotal').textContent = fmt(subtotal + ship);
  cartFoot.hidden = false;

  if (cartCount) {
    cartCount.textContent = cartCountTotal();
    cartCount.hidden = false;
  }
}

/* ---------- i18n apply ---------- */
let LANG = 'nl';
function applyLang(lang) {
  LANG = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });

  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  try { localStorage.setItem('boussah.lang', lang); } catch (e) {}

  if (typeof onLangChange === 'function') onLangChange(lang);
  renderCart();
}

/* ---------- Product card renderer (used on home + collection) ---------- */
function productCard(p, dict = I18N[LANG]) {
  return `
    <article class="product reveal in" data-id="${p.id}" data-category="${p.category}">
      ${p.badge ? `<span class="product-badge ${p.badge === 'badge.best' ? 'gold' : ''}">${dict[p.badge]}</span>` : ''}
      <a class="product-link" href="${prefix(p.url)}">
        <div class="product-media">
          <img src="${prefix(p.img)}" alt="${p.name} — ${dict[p.shadeKey]}" loading="lazy" />
          <span class="swatch-blob" style="background: linear-gradient(160deg, ${p.liquid[0]} 0%, ${p.liquid[1]} 100%)"></span>
        </div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-shade">${dict[p.shadeKey]}</div>
        <div class="product-arabic arabic">${p.arabic}</div>
      </a>
      <div class="product-meta">
        <div class="product-price">${fmt(p.price)}</div>
        <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
    </article>
  `;
}

/* called by pages that hook into language change */
let onLangChange = null;

/* ---------- Toast ---------- */
let toastEl, toastTextEl, toastTimer;
function showToast(msg) {
  if (!toastEl) toastEl = document.getElementById('toast');
  if (!toastTextEl) toastTextEl = document.getElementById('toastText');
  if (!toastEl) return;
  toastTextEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* ---------- DOM ready setup ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const cartBtn = document.getElementById('cartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartClose = document.getElementById('cartClose');
  const overlay = document.getElementById('overlay');
  const cartBody = document.getElementById('cartBody');

  function openCart() { cartDrawer.classList.add('open'); overlay.classList.add('open'); cartDrawer.setAttribute('aria-hidden', 'false'); }
  function closeCart() { cartDrawer.classList.remove('open'); overlay.classList.remove('open'); cartDrawer.setAttribute('aria-hidden', 'true'); }

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);

  if (overlay) overlay.addEventListener('click', () => { closeCart(); closeMenu(); });

  /* Add-to-cart delegation */
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (btn) { addToCart(btn.dataset.add); openCart(); }
  });

  /* Cart body delegation */
  if (cartBody) {
    cartBody.addEventListener('click', e => {
      const q = e.target.closest('[data-qty]');
      if (q) {
        const id = q.dataset.id;
        const it = cart[id];
        if (!it) return;
        const delta = parseInt(q.dataset.qty, 10);
        const nq = it.qty + delta;
        if (nq <= 0) delete cart[id]; else cart[id] = { ...it, qty: nq };
        saveCart(cart);
        renderCart();
      }
      const r = e.target.closest('[data-remove]');
      if (r) { delete cart[r.dataset.remove]; saveCart(cart); renderCart(); }
    });
  }

  /* Mobile menu */
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOpen = document.getElementById('menuOpen');
  const menuClose = document.getElementById('menuClose');
  function closeMenu() { if (mobileMenu) { mobileMenu.classList.remove('open'); mobileMenu.setAttribute('aria-hidden', 'true'); } }
  if (menuOpen) menuOpen.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    overlay.classList.add('open');
  });
  if (menuClose) menuClose.addEventListener('click', () => { closeMenu(); overlay.classList.remove('open'); });
  if (mobileMenu) mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { closeMenu(); overlay.classList.remove('open'); }));

  /* Language switcher */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.lang-switch button[data-lang]');
    if (b) { applyLang(b.dataset.lang); }
  });

  /* Newsletter */
  const nl = document.getElementById('newsletter');
  if (nl) nl.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value.trim();
    const dict = I18N[LANG];
    if (!email || !email.includes('@')) { showToast(dict['email.err']); return; }
    e.target.reset();
    showToast(dict['email.ok']);
  });

  /* Reveal on scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Marquee duplication */
  const mq = document.getElementById('marquee');
  if (mq) mq.innerHTML += mq.innerHTML;

  /* Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); closeMenu(); overlay.classList.remove('open'); }
  });

  /* Init lang */
  let savedLang = 'nl';
  try { savedLang = localStorage.getItem('boussah.lang') || 'nl'; } catch (e) {}
  applyLang(savedLang);
});
