import { createContext, useContext, useEffect, useState } from 'react'

const dict = {
  en: {
    nav: { how: 'How it works', pricing: 'Pricing', contact: 'Contact', login: 'Login', cta: 'Get free setup' },
    hero: {
      h1: 'Stop printing menus. Put a QR on the table.',
      lead: 'Customers scan, see your restaurant’s menu and place an order. Everything carries your name and logo. We come to your place and set it up for free.',
      cta1: 'Request free setup', cta2: 'How it works',
      fine: 'No commission on orders. Just a fixed monthly fee.',
      scan: 'Scan to order', table: 'Table',
    },
    how: {
      title: 'Your restaurant online in four steps',
      steps: [
        ['Send a request', 'Give us your name and phone number. We will call you.'],
        ['Our person visits', 'One visit covers menu, logo, QR stickers and training. No charge.'],
        ['Customers scan', 'The menu opens under your restaurant’s name, not ours.'],
        ['Orders on your phone', 'An alert with sound. Accept or mark ready in one tap.'],
      ],
    },
    sec: { title: 'Protection from fake orders', text: 'The waiter gives the seated customer a PIN. Even if someone has a photo of the QR, an order without the PIN never reaches the kitchen. Unpaid orders are confirmed by the waiter.' },
    lang: { title: 'In your language', text: 'The dashboard works in Hindi and English. A voice announces new orders, like “Table 3, new order.” Photograph your paper menu and the items can be uploaded from it.' },
    pricing: {
      title: 'Pricing', fine: 'First 30 days free. No lock-in, cancel any time.', per: '/month',
      plans: [['Menu', '₹499', 'Digital menu and QR only'], ['Orders', '₹999', 'Menu, live orders, dashboard, reports'], ['Orders + Payment', '₹1,999', 'UPI payments, custom domain, multiple outlets']],
    },
    contact: {
      title: 'Tell us about your restaurant', text: 'We will call within 24 hours. Currently only in Lucknow.',
      rname: 'Restaurant name', oname: 'Your name', phone: 'Phone', area: 'Area', areaPh: 'e.g. Hazratganj',
      send: 'Send request', sending: 'Sending…', done: 'Request received. We will contact you soon.',
    },
    auth: {
      loginTitle: 'Welcome back', loginSub: 'Restaurant owner login', id: 'Phone or email', pass: 'Password',
      loginBtn: 'Log in', submitting: 'Please wait…', newAcc: 'Create a new account', forgot: 'Forgot password?',
      regTitle: 'Register your restaurant', regSub: 'After you sign up, our team will contact you for setup.',
      email: 'Email', city: 'City', createBtn: 'Create account', have: 'Already have an account?',
    },
    footer: { copy: '© 2026 MenuQR, Lucknow', privacy: 'Privacy', terms: 'Terms', refund: 'Refund' },
    dash: {
      links: ['Today', 'Live orders', 'Menu', 'Tables and QR', 'Reports', 'Settings'],
      logout: 'Log out', stats: ['Orders today', 'Sales today', 'Items on menu'],
      current: 'Current orders', head: ['Order', 'Table', 'Items', 'Amount', 'Status'],
      table: 'Table', loading: 'Loading dashboard…', emptyOrders: 'No orders today yet.',
      note: 'Showing today’s orders and sales from your restaurant.',
      soon: 'This page is coming in the next phase.',
    },
    liveOrders: {
      description: 'Orders update live. Change an order status to notify the customer.',
      connected: 'Live connected', reconnecting: 'Connecting…',
      actionsHeading: 'Update status', updating: 'Updating…', noOrders: 'No orders found.',
      fullScreen: 'Enter fullscreen', exitFullScreen: 'Exit fullscreen',
      fullscreenUnsupported: 'Fullscreen is not supported by this browser.',
      fullscreenFailed: 'Could not change fullscreen mode. Check your browser permissions.',
      status: {
        pending: 'Awaiting confirmation', new: 'Received', preparing: 'Preparing',
        ready: 'Ready', completed: 'Completed', cancelled: 'Cancelled',
      },
      actions: {
        new: 'Accept order', preparing: 'Start preparing', ready: 'Mark ready',
        completed: 'Complete', cancelled: 'Cancel',
      },
    },
    menu: {
      title: 'Menu items', subtitle: 'Create and manage the dishes shown on your restaurant menu.',
      addItem: 'Add item', createTitle: 'Add a menu item', editTitle: 'Edit menu item',
      category: 'Category', name: 'Item name', price: 'Price (₹)', sort: 'Display order',
      description: 'Description', imageUrl: 'Image URL', vegetarian: 'Vegetarian',
      nonVegetarian: 'Non-vegetarian', available: 'Available', unavailable: 'Unavailable',
      create: 'Create item', saveChanges: 'Save changes', saving: 'Saving…', cancel: 'Cancel',
      edit: 'Edit', delete: 'Delete', deleting: 'Deleting…', loading: 'Loading menu items…',
      empty: 'No menu items yet. Add your first item to get started.',
      created: 'Menu item created.', updated: 'Menu item updated.', deleted: 'Menu item deleted.',
      deleteConfirm: 'Delete this menu item',
      search: 'Search menu', searchPlaceholder: 'Search by item, category, or description',
      allCategories: 'All categories', filterAvailability: 'Availability', allAvailability: 'All items',
      noResults: 'No menu items match these filters.', clearFilters: 'Clear filters',
    },
    tables: {
      title: 'Tables & QR codes', subtitle: 'Create tables and show or download each table’s unique QR code.',
      count: 'Number of tables to add (1–50)', create: 'Create tables', creating: 'Creating…',
      created: 'new tables added.', loading: 'Loading tables…',
      empty: 'No tables yet. Choose a number and create your first tables.',
      table: 'Table', available: 'Available', occupied: 'Occupied',
      showQr: 'Show QR', hideQr: 'Hide QR', qrLoading: 'Generating…',
      download: 'Download QR', openMenu: 'Open menu',
    },
    publicMenu: {
      loading: 'Loading restaurant menu…', empty: 'No menu items are available yet.',
      fullScreen: 'View fullscreen', exitFullScreen: 'Exit fullscreen',
      fullscreenUnsupported: 'Fullscreen is not supported by this browser.',
      fullscreenFailed: 'Could not change fullscreen mode. Check your browser permissions.',
      table: 'Menu for table', vegetarian: 'Vegetarian', nonVegetarian: 'Non-vegetarian',
      unavailable: 'Unavailable', menu: 'Restaurant menu', categories: 'Menu categories',
      search: 'Search dishes', noResults: 'No dishes match your search.',
      add: 'Add', addOne: 'Add one', removeOne: 'Remove one',
      cart: 'Your order', emptyCart: 'Add dishes to start your order.', total: 'Total',
      maxItems: 'You can add up to 30 different dishes to one order.',
      maxQty: 'Maximum quantity per dish reached.',
      tableInactive: 'Ask the staff to activate this table and provide its 4-digit PIN before ordering.',
      pin: 'Table PIN', pinHelp: 'Ask the restaurant staff for the current table PIN.',
      customerName: 'Name (optional)', customerPhone: 'Phone (optional)',
      orderNote: 'Order note (optional)', paymentMethod: 'Payment method',
      payAtCounter: 'Pay at counter', payWithUpi: 'Pay by UPI / QR',
      upiNotConfigured: 'UPI payment is not set up by this restaurant.',
      placingOrder: 'Placing order…', placeOrder: 'Place order',
      orderPlaced: 'Order placed', orderNumber: 'Order number',
      currentStatus: 'Order status',
      orderStatus: {
        pending: 'Awaiting confirmation', new: 'Received', preparing: 'Being prepared',
        ready: 'Ready for pickup', completed: 'Completed', cancelled: 'Cancelled',
      },
      upiInstructions: 'Scan this QR code or open your UPI app to pay.',
      paymentQrAlt: 'UPI payment QR code', openUpiApp: 'Open UPI app',
      manualVerification: 'Payment is not verified automatically. Please show the successful payment to restaurant staff.',
      counterInstructions: 'Please pay at the restaurant counter. Payment is pending until staff confirms it.',
      newOrder: 'Start another order',
    },
    settings: {
      title: 'Restaurant settings', subtitle: 'Configure UPI payments and table PIN protection for customer orders.',
      upiId: 'UPI ID', upiHelp: 'Customers can choose UPI / QR after you save a valid UPI ID. Payments stay unverified until staff checks them.',
      requirePin: 'Require a table PIN to place orders',
      pinHelp: 'When on, customers need the current 4-digit PIN and staff must activate the table. When off, customers can order without a PIN.',
      loading: 'Loading settings…', save: 'Save settings', saving: 'Saving…', saved: 'Settings saved.',
    },
    nf: 'Page not found',
  },
  hi: {
    nav: { how: 'कैसे काम करता है', pricing: 'प्राइसिंग', contact: 'संपर्क', login: 'लॉगिन', cta: 'फ्री सेटअप लें' },
    hero: {
      h1: 'मेन्यू छपवाना बंद करें। टेबल पर QR लगाएँ।',
      lead: 'ग्राहक स्कैन करता है, आपके रेस्टोरेंट का मेन्यू देखता है और ऑर्डर देता है। सब कुछ आपके नाम और लोगो के साथ। सेटअप हम आकर मुफ़्त में कर देते हैं।',
      cta1: 'फ्री सेटअप की रिक्वेस्ट करें', cta2: 'कैसे काम करता है',
      fine: 'ऑर्डर पर कोई कमीशन नहीं। सिर्फ़ महीने की तय फ़ीस।',
      scan: 'स्कैन करें, ऑर्डर दें', table: 'टेबल',
    },
    how: {
      title: 'चार कदम में आपका रेस्टोरेंट ऑनलाइन',
      steps: [
        ['रिक्वेस्ट भेजें', 'अपना नाम और फ़ोन नंबर दें। हम आपको कॉल करेंगे।'],
        ['हमारा व्यक्ति आएगा', 'एक विज़िट में मेन्यू, लोगो, QR स्टिकर और ट्रेनिंग। कोई शुल्क नहीं।'],
        ['ग्राहक स्कैन करता है', 'मेन्यू आपके रेस्टोरेंट के नाम से खुलता है, हमारे नाम से नहीं।'],
        ['ऑर्डर आपके फ़ोन पर', 'आवाज़ के साथ अलर्ट। एक टैप में स्वीकार करें या तैयार चिह्नित करें।'],
      ],
    },
    sec: { title: 'फ़र्ज़ी ऑर्डर से बचाव', text: 'टेबल पर बैठे ग्राहक को वेटर एक PIN देता है। किसी के पास QR की फ़ोटो हो, तब भी बिना PIN का ऑर्डर किचन तक नहीं पहुँचता। बिना भुगतान वाले ऑर्डर को वेटर कन्फ़र्म करता है।' },
    lang: { title: 'आपकी भाषा में', text: 'डैशबोर्ड हिंदी और अंग्रेज़ी दोनों में चलता है। नया ऑर्डर आने पर आवाज़ बोलती है, “टेबल 3, नया ऑर्डर।” कागज़ के मेन्यू की फ़ोटो खींचिए, आइटम उसी से अपलोड हो सकते हैं।' },
    pricing: {
      title: 'प्राइसिंग', fine: 'पहले 30 दिन मुफ़्त। कोई बंधन नहीं, जब चाहें बंद करें।', per: '/माह',
      plans: [['मेन्यू', '₹499', 'सिर्फ़ डिजिटल मेन्यू और QR'], ['ऑर्डर', '₹999', 'मेन्यू, लाइव ऑर्डर, डैशबोर्ड, रिपोर्ट'], ['ऑर्डर + पेमेंट', '₹1,999', 'UPI पेमेंट, कस्टम डोमेन, कई आउटलेट']],
    },
    contact: {
      title: 'अपने रेस्टोरेंट के बारे में बताइए', text: 'हम 24 घंटे के अंदर फ़ोन करेंगे। अभी सिर्फ़ लखनऊ में।',
      rname: 'रेस्टोरेंट का नाम', oname: 'आपका नाम', phone: 'फ़ोन', area: 'इलाका', areaPh: 'जैसे हज़रतगंज',
      send: 'रिक्वेस्ट भेजें', sending: 'भेज रहे हैं…', done: 'रिक्वेस्ट मिल गई। हम जल्द आपसे संपर्क करेंगे।',
    },
    auth: {
      loginTitle: 'वापस आइए', loginSub: 'रेस्टोरेंट ओनर लॉगिन', id: 'फ़ोन या ईमेल', pass: 'पासवर्ड',
      loginBtn: 'लॉगिन करें', submitting: 'कृपया प्रतीक्षा करें…', newAcc: 'नया अकाउंट बनाएँ', forgot: 'पासवर्ड भूल गए?',
      regTitle: 'अपना रेस्टोरेंट रजिस्टर करें', regSub: 'अकाउंट बनाने के बाद हमारी टीम सेटअप के लिए संपर्क करेगी।',
      email: 'ईमेल', city: 'शहर', createBtn: 'अकाउंट बनाएँ', have: 'पहले से अकाउंट है?',
    },
    footer: { copy: '© 2026 MenuQR, लखनऊ', privacy: 'प्राइवेसी', terms: 'शर्तें', refund: 'रिफ़ंड' },
    dash: {
      links: ['आज का हाल', 'लाइव ऑर्डर', 'मेन्यू', 'टेबल और QR', 'रिपोर्ट', 'सेटिंग्स'],
      logout: 'लॉगआउट', stats: ['आज के ऑर्डर', 'आज की बिक्री', 'मेन्यू में आइटम'],
      current: 'अभी के ऑर्डर', head: ['ऑर्डर', 'टेबल', 'आइटम', 'रकम', 'स्थिति'],
      table: 'टेबल', loading: 'डैशबोर्ड लोड हो रहा है…', emptyOrders: 'आज अभी तक कोई ऑर्डर नहीं है।',
      note: 'यहाँ आपके रेस्टोरेंट के आज के ऑर्डर और बिक्री दिखते हैं।',
      soon: 'यह पेज अगले चरण में बनेगा।',
    },
    liveOrders: {
      description: 'ऑर्डर लाइव अपडेट होते हैं। स्थिति बदलने पर ग्राहक को सूचना मिलेगी।',
      connected: 'लाइव कनेक्टेड', reconnecting: 'कनेक्ट हो रहा है…',
      actionsHeading: 'स्थिति बदलें', updating: 'अपडेट हो रहा है…', noOrders: 'कोई ऑर्डर नहीं मिला।',
      fullScreen: 'फुल स्क्रीन करें', exitFullScreen: 'फुल स्क्रीन से बाहर आएँ',
      fullscreenUnsupported: 'इस ब्राउज़र में फुल स्क्रीन सुविधा उपलब्ध नहीं है।',
      fullscreenFailed: 'फुल स्क्रीन मोड बदल नहीं सका। ब्राउज़र अनुमति जाँचें।',
      status: {
        pending: 'पुष्टि की प्रतीक्षा में', new: 'मिल गया', preparing: 'तैयार हो रहा है',
        ready: 'तैयार', completed: 'पूरा हुआ', cancelled: 'रद्द',
      },
      actions: {
        new: 'ऑर्डर स्वीकारें', preparing: 'बनाना शुरू करें', ready: 'तैयार चिह्नित करें',
        completed: 'पूरा करें', cancelled: 'रद्द करें',
      },
    },
    menu: {
      title: 'मेन्यू आइटम', subtitle: 'अपने रेस्टोरेंट के मेन्यू में दिखने वाले व्यंजन बनाएँ और प्रबंधित करें।',
      addItem: 'आइटम जोड़ें', createTitle: 'मेन्यू आइटम जोड़ें', editTitle: 'मेन्यू आइटम संपादित करें',
      category: 'श्रेणी', name: 'आइटम का नाम', price: 'कीमत (₹)', sort: 'दिखाने का क्रम',
      description: 'विवरण', imageUrl: 'इमेज URL', vegetarian: 'शाकाहारी',
      nonVegetarian: 'मांसाहारी', available: 'उपलब्ध', unavailable: 'अनुपलब्ध',
      create: 'आइटम बनाएँ', saveChanges: 'बदलाव सेव करें', saving: 'सेव हो रहा है…', cancel: 'रद्द करें',
      edit: 'संपादित करें', delete: 'हटाएँ', deleting: 'हटा रहे हैं…', loading: 'मेन्यू आइटम लोड हो रहे हैं…',
      empty: 'अभी कोई मेन्यू आइटम नहीं है। शुरू करने के लिए पहला आइटम जोड़ें।',
      created: 'मेन्यू आइटम बन गया।', updated: 'मेन्यू आइटम अपडेट हो गया।', deleted: 'मेन्यू आइटम हट गया।',
      deleteConfirm: 'यह मेन्यू आइटम हटाएँ',
      search: 'मेन्यू खोजें', searchPlaceholder: 'आइटम, श्रेणी या विवरण से खोजें',
      allCategories: 'सभी श्रेणियाँ', filterAvailability: 'उपलब्धता', allAvailability: 'सभी आइटम',
      noResults: 'इन फ़िल्टर से कोई मेन्यू आइटम नहीं मिला।', clearFilters: 'फ़िल्टर हटाएँ',
    },
    tables: {
      title: 'टेबल और QR कोड', subtitle: 'टेबल बनाएँ और हर टेबल का अलग QR कोड देखें या डाउनलोड करें।',
      count: 'कितनी टेबल जोड़नी हैं (1–50)', create: 'टेबल बनाएँ', creating: 'बना रहे हैं…',
      created: 'नई टेबल जोड़ दी गईं।', loading: 'टेबल लोड हो रही हैं…',
      empty: 'अभी कोई टेबल नहीं है। पहली टेबल बनाने के लिए संख्या चुनें।',
      table: 'टेबल', available: 'खाली', occupied: 'भरी हुई',
      showQr: 'QR दिखाएँ', hideQr: 'QR छिपाएँ', qrLoading: 'बना रहे हैं…',
      download: 'QR डाउनलोड करें', openMenu: 'मेन्यू खोलें',
    },
    publicMenu: {
      loading: 'रेस्टोरेंट का मेन्यू लोड हो रहा है…', empty: 'अभी कोई मेन्यू आइटम उपलब्ध नहीं है।',
      fullScreen: 'फुल स्क्रीन में देखें', exitFullScreen: 'फुल स्क्रीन से बाहर आएँ',
      fullscreenUnsupported: 'इस ब्राउज़र में फुल स्क्रीन सुविधा उपलब्ध नहीं है।',
      fullscreenFailed: 'फुल स्क्रीन मोड बदल नहीं सका। ब्राउज़र अनुमति जाँचें।',
      table: 'टेबल का मेन्यू', vegetarian: 'शाकाहारी', nonVegetarian: 'मांसाहारी',
      unavailable: 'अनुपलब्ध', menu: 'रेस्टोरेंट का मेन्यू', categories: 'मेन्यू श्रेणियाँ',
      search: 'व्यंजन खोजें', noResults: 'आपकी खोज से कोई व्यंजन नहीं मिला।',
      add: 'जोड़ें', addOne: 'एक और जोड़ें', removeOne: 'एक हटाएँ',
      cart: 'आपका ऑर्डर', emptyCart: 'ऑर्डर शुरू करने के लिए व्यंजन जोड़ें।', total: 'कुल',
      maxItems: 'एक ऑर्डर में अधिकतम 30 अलग-अलग व्यंजन जोड़े जा सकते हैं।',
      maxQty: 'एक व्यंजन की अधिकतम मात्रा पहुँच गई है।',
      tableInactive: 'ऑर्डर से पहले स्टाफ से इस टेबल को चालू करने और 4 अंकों का PIN लेने को कहें।',
      pin: 'टेबल PIN', pinHelp: 'वर्तमान टेबल PIN के लिए रेस्टोरेंट स्टाफ से पूछें।',
      customerName: 'नाम (ज़रूरी नहीं)', customerPhone: 'फ़ोन (ज़रूरी नहीं)',
      orderNote: 'ऑर्डर नोट (ज़रूरी नहीं)', paymentMethod: 'पेमेंट का तरीका',
      payAtCounter: 'काउंटर पर पेमेंट करें', payWithUpi: 'UPI / QR से पेमेंट करें',
      upiNotConfigured: 'इस रेस्टोरेंट ने UPI पेमेंट सेट नहीं किया है।',
      placingOrder: 'ऑर्डर भेजा जा रहा है…', placeOrder: 'ऑर्डर करें',
      orderPlaced: 'ऑर्डर हो गया', orderNumber: 'ऑर्डर नंबर',
      currentStatus: 'ऑर्डर की स्थिति',
      orderStatus: {
        pending: 'पुष्टि की प्रतीक्षा में', new: 'मिल गया', preparing: 'तैयार हो रहा है',
        ready: 'लेने के लिए तैयार', completed: 'पूरा हुआ', cancelled: 'रद्द',
      },
      upiInstructions: 'पेमेंट के लिए यह QR स्कैन करें या UPI ऐप खोलें।',
      paymentQrAlt: 'UPI पेमेंट QR कोड', openUpiApp: 'UPI ऐप खोलें',
      manualVerification: 'पेमेंट अपने आप verify नहीं होगा। सफल पेमेंट स्टाफ को दिखाएँ।',
      counterInstructions: 'कृपया रेस्टोरेंट काउंटर पर पेमेंट करें। स्टाफ की पुष्टि तक पेमेंट लंबित रहेगा।',
      newOrder: 'एक और ऑर्डर करें',
    },
    settings: {
      title: 'रेस्टोरेंट सेटिंग्स', subtitle: 'ग्राहक ऑर्डर के लिए UPI पेमेंट और टेबल PIN सुरक्षा सेट करें।',
      upiId: 'UPI ID', upiHelp: 'सही UPI ID सेव करने पर ग्राहक UPI / QR चुन पाएँगे। स्टाफ की जाँच तक पेमेंट अपुष्ट रहेगा।',
      requirePin: 'ऑर्डर के लिए टेबल PIN ज़रूरी करें',
      pinHelp: 'चालू होने पर ग्राहक को वर्तमान 4 अंकों का PIN देना होगा और स्टाफ को टेबल चालू करनी होगी। बंद होने पर ग्राहक बिना PIN ऑर्डर कर सकते हैं।',
      loading: 'सेटिंग्स लोड हो रही हैं…', save: 'सेटिंग्स सेव करें', saving: 'सेव हो रहा है…', saved: 'सेटिंग्स सेव हो गईं।',
    },
    nf: 'पेज नहीं मिला',
  },
}

const Ctx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'en' } catch { return 'en' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* ignore */ }
  }, [lang])
  const t = (key) => key.split('.').reduce((o, k) => (o ? o[k] : undefined), dict[lang])
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

export function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang" role="group" aria-label="Language">
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
      <button type="button" aria-pressed={lang === 'hi'} onClick={() => setLang('hi')}>हिन्दी</button>
    </div>
  )
}
