import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import { WHATSAPP_NUMBER } from '@/lib/whatsapp'
import {
  regionalOfferFaq,
  regionalOfferMonthlyTerms,
  type RegionalOfferRoute,
} from '@/data/regional-offers'

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const copy = {
  en: {
    eyebrow: (country: string) => `AC installation and repair websites · ${country}`,
    heroTitle:
      'We help AC installation and repair businesses get found online and make it easier for customers to request a quote.',
    heroDescription: 'Make it easier for customers to understand your services and request a quote.',
    previewTitle: 'Try your website before paying.',
    previewDescription: 'Review your private website preview before committing to the monthly plan.',
    monthlyDescription:
      'A professional bilingual website that helps air-conditioning businesses get found online, present their services clearly, and make it easier for customers to request a quote.',
    previewCta: 'Request a free website preview on WhatsApp',
    whatTitle: 'What we build',
    whatBody:
      'Present your installation, repair and maintenance services clearly, show the areas you serve, and give prospective customers a simple way to request a quote.',
    exampleLabel: 'EXAMPLE — AC INSTALLER WEBSITE',
    exampleIntro: 'Illustrative layout only. This sample website and its controls are not connected to a real installer.',
    sampleBusiness: (country: string) => `AC installation and repair in ${country}`,
    sampleServices: 'Example service sections',
    categories: ['Split air conditioners', 'Central and ducted systems', 'Window air conditioners', 'Cassette and VRF systems'],
    coverage: 'Example service areas',
    callButton: 'Call installer (example)',
    quoteForm: 'Email a quote request (example)',
    unitType: 'Unit type',
    brand: 'Brand',
    area: 'Service area',
    chooseOne: 'Choose a unit type',
    quoteButton: 'Send email quote (example)',
    monthTitle: (country: string) => `${country} monthly website plan`,
    monthlyItems: [
      'Help potential customers find your AC installation, repair and maintenance services online',
      'Present your services clearly in a professional mobile-friendly website',
      'Make it easier for customers to request a quote directly through WhatsApp',
      'Reach Arabic-speaking and English-speaking customers with Arabic RTL and English LTR pages',
      'Keep your business online with a .com domain, one Spacemail Pro mailbox and Cloudflare hosting',
      'Get website maintenance and ongoing support without managing the technical setup yourself',
    ],
    onceTitle: (country: string) => `Once-off website packages for ${country}`,
    onceLead: 'A one-time build for businesses that prefer a once-off package.',
    custom: 'Custom scope',
    inclusionsTitle: 'Year 1 inclusions',
    onceInclusions: [
      '1 standard .com domain (Year 1 HostAfrica registration)',
      '1 Spacemail Pro mailbox',
      'Cloudflare Pages edge hosting, Cloudflare DNS and GitHub deployment',
      'Bilingual Arabic RTL and English LTR pages',
      'Pay-after-preview onboarding',
    ],
    vatNotice: "PayFast's VAT-inclusive fees are included in the displayed once-off prices.",
    howTitle: 'How it works',
    steps: [
      'Share your business details and services with us on WhatsApp.',
      'Review an unlisted website preview at',
      'After payment clears, we set up your standard .com domain, one Spacemail Pro mailbox with IMAP/POP3/SMTP, SPF, DKIM and DMARC, and Cloudflare edge hosting.',
    ],
    faqTitle: 'Frequently asked questions',
    faqQuestion: regionalOfferFaq.question,
    faqAnswer: regionalOfferFaq.answer,
    monthlyTermsQuestion: regionalOfferMonthlyTerms.question,
    additionalFaqs: [
      {
        question: 'What is included in the monthly plan?',
        answer:
          'The monthly plan costs {monthlyRate} and includes a managed website, a .com domain, one Spacemail Pro mailbox, Cloudflare hosting, maintenance and ongoing support, with Arabic RTL and English LTR pages and WhatsApp quote intake.',
      },
      {
        question: 'How does the free website preview work?',
        answer:
          'Share your business details on WhatsApp. We prepare an unlisted preview at clientname.sihleb.co.za with no upfront payment. After payment clears, we set up your .com domain, mailbox and hosting.',
      },
      {
        question: 'What happens after the first year?',
        answer:
          'The stated Year 1 inclusions are one standard .com domain, one Spacemail Pro mailbox, Cloudflare Pages hosting and DNS, and GitHub deployment. Year 2 renewal pricing and terms are not specified in the current regional offer.',
      },
      {
        question: 'What happens if I cancel the monthly plan?',
        answer:
          "The minimum term is 3 months. After that, you can cancel with 30 days' notice. If you cancel during the first 3 months, the remaining payments for that period are still due. When the plan ends, your mailbox and hosting end with it.",
      },
      {
        question: 'What does ongoing support include?',
        answer:
          'Ongoing support is included. The specific support scope, response times and monthly allowances are not specified in the current regional offer.',
      },
    ],
    contactCta: 'Request a free preview on WhatsApp',
    demoFormLabel: 'Example quote form; it does not send an email.',
  },
  ar: {
    eyebrow: (country: string) => `مواقع تركيب وصيانة المكيفات · ${country}`,
    heroTitle:
      'نساعد شركات تركيب وصيانة المكيفات على الظهور عبر الإنترنت، ونسهّل على العملاء طلب عروض الأسعار.',
    heroDescription: 'سهّل على العملاء فهم خدماتك وطلب عرض سعر.',
    previewTitle: 'جرّب موقعك قبل الدفع.',
    previewDescription: 'راجع معاينة موقعك الخاصة قبل الالتزام بالخطة الشهرية.',
    monthlyDescription:
      'موقع احترافي ثنائي اللغة يساعد شركات التكييف على الظهور عبر الإنترنت، وعرض خدماتها بوضوح، وتسهيل طلب العملاء لعروض الأسعار.',
    previewCta: 'اطلب معاينة مجانية للموقع عبر واتساب',
    whatTitle: 'ما الذي نبنيه',
    whatBody:
      'اعرض خدمات التركيب والصيانة والإصلاح بوضوح، وبيّن مناطق الخدمة، ووفّر للعملاء المحتملين طريقة سهلة لطلب عرض سعر.',
    exampleLabel: 'مثال — موقع شركة تركيب مكيفات',
    exampleIntro: 'تصميم توضيحي فقط. هذا الموقع التجريبي وعناصر التحكم فيه غير متصلين بشركة حقيقية.',
    sampleBusiness: (country: string) => `تركيب وصيانة المكيفات في ${country}`,
    sampleServices: 'أقسام الخدمات في المثال',
    categories: ['مكيفات سبليت', 'أنظمة التكييف المركزي والمجاري', 'مكيفات الشباك', 'أنظمة كاسيت وVRF'],
    coverage: 'مناطق الخدمة في المثال',
    callButton: 'اتصل بالشركة (مثال)',
    quoteForm: 'طلب عرض سعر عبر البريد الإلكتروني (مثال)',
    unitType: 'نوع الوحدة',
    brand: 'العلامة التجارية',
    area: 'منطقة الخدمة',
    chooseOne: 'اختر نوع الوحدة',
    quoteButton: 'إرسال طلب السعر بالبريد (مثال)',
    monthTitle: (country: string) => `الخطة الشهرية للموقع في ${country}`,
    monthlyItems: [
      'ساعد العملاء المحتملين على العثور على خدمات تركيب المكيفات وصيانتها وإصلاحها عبر الإنترنت',
      'اعرض خدماتك بوضوح من خلال موقع احترافي ملائم للهواتف',
      'سهّل على العملاء طلب عرض سعر مباشرة عبر واتساب',
      'تواصل مع العملاء الناطقين بالعربية والإنجليزية عبر صفحات عربية RTL وإنجليزية LTR',
      'حافظ على حضور نشاطك عبر الإنترنت مع نطاق .com وصندوق بريد Spacemail Pro واحد واستضافة Cloudflare',
      'استفد من صيانة الموقع والدعم المستمر دون إدارة الإعدادات التقنية بنفسك',
    ],
    onceTitle: (country: string) => `باقات المواقع لمرة واحدة في ${country}`,
    onceLead: 'تنفيذ لمرة واحدة للشركات التي تفضل شراء باقة مستقلة.',
    custom: 'Custom scope',
    inclusionsTitle: 'المزايا المشمولة للسنة الأولى',
    onceInclusions: [
      'نطاق .com قياسي واحد (تسجيل HostAfrica للسنة الأولى)',
      'صندوق بريد Spacemail Pro واحد',
      'استضافة Cloudflare Pages الطرفية وCloudflare DNS ونشر GitHub',
      'صفحات باللغتين العربية من اليمين إلى اليسار والإنجليزية من اليسار إلى اليمين',
      'بدء العمل بعد معاينة الموقع',
    ],
    vatNotice: "PayFast's VAT-inclusive fees are included in the displayed once-off prices.",
    howTitle: 'كيف نعمل',
    steps: [
      'أرسل تفاصيل شركتك وخدماتها إلينا عبر واتساب.',
      'راجع معاينة موقع غير مدرجة للعامة على',
      'بعد إتمام الدفع، نجهز نطاق .com قياسياً، وصندوق بريد Spacemail Pro واحداً مع IMAP/POP3/SMTP وSPF وDKIM وDMARC، واستضافة Cloudflare الطرفية.',
    ],
    faqTitle: 'الأسئلة الشائعة',
    faqQuestion: regionalOfferFaq.arabicQuestion,
    faqAnswer: regionalOfferFaq.arabicAnswer,
    monthlyTermsQuestion: 'ما شروط الاشتراك الشهري؟',
    additionalFaqs: [
      {
        question: 'ما الذي تتضمنه الخطة الشهرية؟',
        answer:
          'تبلغ تكلفة الخطة الشهرية {monthlyRate}، وتشمل موقعاً مُداراً ونطاق .com وصندوق بريد Spacemail Pro واحداً واستضافة Cloudflare والصيانة والدعم المستمر، إضافة إلى صفحات عربية RTL وإنجليزية LTR واستقبال طلبات الأسعار عبر واتساب.',
      },
      {
        question: 'كيف تعمل معاينة الموقع المجانية؟',
        answer:
          'أرسل تفاصيل نشاطك عبر واتساب. نجهز معاينة غير مدرجة للعامة على clientname.sihleb.co.za دون دفع مقدم. بعد إتمام الدفع، نجهز نطاق .com وصندوق البريد والاستضافة.',
      },
      {
        question: 'ماذا يحدث بعد السنة الأولى؟',
        answer:
          'تشمل المزايا المحددة للسنة الأولى نطاق .com قياسياً واحداً وصندوق بريد Spacemail Pro واحداً واستضافة Cloudflare Pages ونظام DNS ونشر GitHub. لم تُحدد أسعار أو شروط تجديد السنة الثانية في العرض الإقليمي الحالي.',
      },
      {
        question: 'ماذا يحدث عند إلغاء الخطة الشهرية؟',
        answer:
          'الحد الأدنى للاشتراك 3 أشهر. بعد ذلك يمكنك الإلغاء بإشعار مدته 30 يوماً. إذا ألغيت خلال الأشهر الثلاثة الأولى، تبقى دفعات المدة المتبقية مستحقة. عند انتهاء الخطة، يتوقف البريد الإلكتروني والاستضافة معها.',
      },
      {
        question: 'ما الذي يشمله الدعم المستمر؟',
        answer:
          'يشمل العرض دعماً مستمراً. لم يُحدد نطاق الدعم أو أوقات الاستجابة أو المخصصات الشهرية في العرض الإقليمي الحالي.',
      },
    ],
    contactCta: 'اطلب معاينة مجانية عبر واتساب',
    demoFormLabel: 'نموذج عرض توضيحي؛ لا يرسل بريداً إلكترونياً.',
  },
} as const

const englishWhatsAppMessage =
  'Hello, I run an AC installation business and would like a free website preview. Business name: ___ Area: ___'
const arabicWhatsAppMessage =
  'مرحباً، لدي شركة تركيب مكيفات وأرغب في معاينة مجانية لموقع إلكتروني. اسم الشركة: ___ المنطقة: ___'

function renderDirectionalTokens(text: string, tokens: string[]) {
  const sortedTokens = [...new Set(tokens)].sort((a, b) => b.length - a.length)
  const pattern = new RegExp(
    `(${sortedTokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'g',
  )

  return text.split(pattern).map((part, index) =>
    sortedTokens.includes(part)
      ? <bdi dir="ltr" lang="en" key={`${part}-${index}`}>{part}</bdi>
      : part,
  )
}

export function RegionalOfferPage({
  offer,
  locale,
}: {
  offer: RegionalOfferRoute
  locale: 'en' | 'ar'
}) {
  const isArabic = locale === 'ar'
  const text = copy[locale]
  const country = isArabic ? offer.countryArabic : offer.country
  const monthlyRate = `${offer.monthlyRate} ${offer.currency}/month`
  const environmentNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  const whatsappNumber =
    environmentNumber && /^[1-9]\d{7,14}$/.test(environmentNumber)
      ? environmentNumber
      : WHATSAPP_NUMBER
  const whatsappMessage = isArabic ? arabicWhatsAppMessage : englishWhatsAppMessage
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
  const arabicFontClass = isArabic ? arabicFont.className : ''
  const localeAttrs = isArabic
    ? { dir: 'rtl' as const, lang: 'ar' as const }
    : { dir: 'ltr' as const, lang: 'en' as const }
  const directionalTokens = [
    '.co.za',
    '.com',
    monthlyRate,
    'Spacemail Pro',
    'Cloudflare Pages',
    'Cloudflare DNS',
    'Cloudflare',
    'GitHub',
    'WhatsApp',
    'RTL',
    'LTR',
    'HostAfrica',
    'PayFast',
    'IMAP/POP3/SMTP',
    'SPF',
    'DKIM',
    'DMARC',
    'SihleB Digital Studio',
  ]
  const monthlyTerms = isArabic
    ? regionalOfferMonthlyTerms.arabic
    : regionalOfferMonthlyTerms.english
  const faqItems = [
    { question: text.faqQuestion, answers: [text.faqAnswer] },
    { question: text.monthlyTermsQuestion, answers: [...monthlyTerms] },
    ...text.additionalFaqs.map(({ question, answer }) => ({
      question,
      answers: [answer.replaceAll('{monthlyRate}', monthlyRate)],
    })),
  ]

  return (
    <main
      className={`regional-page${isArabic ? ' regional-page-arabic' : ''} ${arabicFontClass}`}
      {...localeAttrs}
    >
      <section className="regional-hero">
        <div className="wrap regional-hero-inner">
          <span className="eyebrow">{text.eyebrow(country)}</span>
          <h1>{text.heroTitle}</h1>
          <p>{text.heroDescription}</p>
          <p>
            <strong>{text.previewTitle}</strong> {text.previewDescription}
          </p>
          <a className="btn regional-preview-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {text.previewCta}
          </a>
        </div>
      </section>
      <section className="section-pad" id="what-we-build">
        <div className="wrap">
          <div className="regional-section-heading">
            <span className="eyebrow">{text.eyebrow(country)}</span>
            <h2 className="section-title">{text.whatTitle}</h2>
            <p className="body-copy">{text.whatBody}</p>
          </div>
          <article className="regional-example">
            <div className="regional-example-heading">
              <span className="eyebrow">{text.exampleLabel}</span>
              <p>{text.exampleIntro}</p>
            </div>
            <div className="regional-demo-browser" {...localeAttrs}>
              <div className="regional-demo-topbar">
                <strong>{text.sampleBusiness(country)}</strong>
                <span>{text.exampleLabel}</span>
              </div>
              <div className="regional-demo-content">
                <div className="regional-demo-services">
                  <h3>{text.sampleServices}</h3>
                  <ul>
                    {text.categories.map((category) => <li key={category}>{category}</li>)}
                  </ul>
                  <h3>{text.coverage}</h3>
                  <ul className="regional-area-list">
                    {offer.areas[locale].map((area) => <li key={area}>{area}</li>)}
                  </ul>
                </div>
                <div className="regional-demo-contact">
                  <button className="btn" type="button" disabled>{text.callButton}</button>
                  <form aria-label={text.demoFormLabel}>
                    <fieldset disabled>
                      <legend>{text.quoteForm}</legend>
                      <label className="field">
                        {text.unitType}
                        <select disabled defaultValue="">
                          <option value="">{text.chooseOne}</option>
                          {text.categories.map((category) => <option key={category}>{category}</option>)}
                        </select>
                      </label>
                      <label className="field">
                        {text.brand}
                        <input disabled type="text" />
                      </label>
                      <label className="field">
                        {text.area}
                        <input disabled type="text" />
                      </label>
                      <button className="btn" type="submit" disabled>{text.quoteButton}</button>
                    </fieldset>
                  </form>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="section-pad section-muted" id="regional-plan">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">{text.eyebrow(country)}</span>
            <h2 className="section-title">
              {text.monthTitle(country)}{' '}
              <bdi className="regional-price-unit" dir="ltr" lang="en">{monthlyRate}</bdi>
            </h2>
          </div>
          <div className="body-copy regional-plan-copy">
            <p>{text.monthlyDescription}</p>
            <ul className="included-list">
              {text.monthlyItems.map((item) => (
                <li key={item}>{renderDirectionalTokens(item, directionalTokens)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section-pad" id="once-off-packages">
        <div className="wrap">
          <div className="regional-section-heading">
            <span className="eyebrow">{text.inclusionsTitle}</span>
            <h2 className="section-title">{text.onceTitle(country)}</h2>
            <p className="body-copy">{text.onceLead}</p>
          </div>
          <div className="pricing-grid regional-once-off-grid">
            {offer.onceOffPlans.map((plan) => (
              <article className="pricing-card" key={plan.name}>
                <div className="pricing-heading">
                  <h3><bdi dir="ltr" lang="en">{plan.name}</bdi></h3>
                </div>
                <p className="pricing-price">
                  {typeof plan.price === 'number'
                    ? <bdi dir="ltr" lang="en">{new Intl.NumberFormat('en-US').format(plan.price)} {offer.currency}</bdi>
                    : <bdi dir="ltr" lang="en">{text.custom}</bdi>}
                </p>
              </article>
            ))}
          </div>
          <div className="about-grid regional-year-one">
            <div>
              <span className="eyebrow">{text.inclusionsTitle}</span>
              <h2 className="section-title">{text.inclusionsTitle}</h2>
            </div>
            <div className="body-copy">
              <ul className="included-list">
                {text.onceInclusions.map((item, index) => (
                  <li key={item}>
                    {index === 0
                      ? <>{isArabic ? 'نطاق ' : '1 standard '}<bdi dir="ltr" lang="en">.com</bdi>{isArabic ? <> قياسي واحد (تسجيل <bdi dir="ltr" lang="en">HostAfrica</bdi> للسنة الأولى)</> : <> domain (Year 1 <bdi dir="ltr" lang="en">HostAfrica</bdi> registration)</>}</>
                      : index === 1
                        ? <>{isArabic ? 'صندوق بريد ' : '1 '}<bdi dir="ltr" lang="en">Spacemail Pro</bdi>{isArabic ? ' واحد' : ' mailbox'}</>
                        : index === 2
                          ? <><bdi dir="ltr" lang="en">Cloudflare Pages</bdi>{isArabic ? ' الطرفية و' : ' edge hosting, '}<bdi dir="ltr" lang="en">Cloudflare DNS</bdi>{isArabic ? ' ونشر ' : ' and '}<bdi dir="ltr" lang="en">GitHub</bdi>{isArabic ? '' : ' deployment'}</>
                          : item}
                  </li>
                ))}
              </ul>
              <p className="fine-print" dir="ltr" lang="en">{text.vatNotice}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad section-muted" id="how-it-works">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">{text.eyebrow(country)}</span>
            <h2 className="section-title">{text.howTitle}</h2>
          </div>
          <ol className="regional-steps">
            <li>{text.steps[0]}</li>
            <li>
              {text.steps[1]}{' '}
              <bdi dir="ltr" lang="en">clientname.sihleb.co.za</bdi>
              {isArabic ? ' دون دفع مقدم.' : ' with no upfront payment.'}
            </li>
            <li>
              {isArabic ? 'بعد إتمام الدفع، نجهز نطاق ' : 'After payment clears, we set up your standard '}
              <bdi dir="ltr" lang="en">.com</bdi>
              {isArabic ? ' قياسياً، وصندوق بريد ' : ' domain, one '}
              <bdi dir="ltr" lang="en">Spacemail Pro</bdi>
              {isArabic ? ' واحداً مع ' : ' mailbox with '}
              <bdi dir="ltr" lang="en">IMAP/POP3/SMTP, SPF, DKIM, DMARC</bdi>
              {isArabic ? '، واستضافة Cloudflare الطرفية.' : ', and Cloudflare edge hosting.'}
            </li>
          </ol>
        </div>
      </section>
      <section className="section-pad" id="faq">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">{text.eyebrow(country)}</span>
            <h2 className="section-title">{text.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {faqItems.map(({ question, answers }) => (
              <details key={question}>
                <summary>{question}</summary>
                {answers.map((answer) => (
                  <p key={answer}>{renderDirectionalTokens(answer, directionalTokens)}</p>
                ))}
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="regional-bottom-cta">
        <div className="wrap">
          <h2>{text.contactCta}</h2>
          <a className="btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {text.previewCta}
          </a>
        </div>
      </section>
    </main>
  )
}
