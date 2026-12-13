/*
 * ============================================================
 *  CAFÉ CONTENT — EVERYTHING IS EDITABLE HERE
 * ============================================================
 *  This single file controls the whole website. Change any
 *  text, price, image or phone number below and the site
 *  updates automatically. No coding knowledge needed —
 *  just edit the values between the quotes.
 * ============================================================
 */

export type Lang = 'en' | 'mr' | 'hi';

export interface Bilingual {
  en: string;
  mr?: string;
  hi?: string;
}

export const content = {
  /* ---------- Café identity ---------- */
  cafeName: 'Café Katta',
  tagline: {
    en: 'A Little Coffee, A Lot of Happiness',
    mr: 'थोडी कॉफी, खूप आनंद',
    hi: 'थोड़ी कॉफी, बहुत खुशियाँ',
  },

  /* ---------- Contact & location ---------- */
  address: {
    line1: 'Shop No. 4, Shivaji Chowk',
    line2: 'Near Station Road, Nashik, Maharashtra 422001',
  },
  mapQuery: 'Shivaji Chowk, Nashik, Maharashtra',
  phone: '+91 98765 43210',
  /* WhatsApp number in international format without + or spaces */
  whatsappNumber: '919876543210',
  email: 'hello@cafekatta.in',
  hours: {
    weekday: { en: 'Mon – Fri: 8:00 AM – 10:30 PM', mr: 'सोम – शुक्र: सकाळी ८:०० – रात्री १०:३०', hi: 'सोम – शुक्र: सुबह 8:00 – रात 10:30' },
    weekend: { en: 'Sat – Sun: 9:00 AM – 11:30 PM', mr: 'शनि – रवि: सकाळी ९:०० – रात्री ११:३०', hi: 'शनि – रवि: सुबह 9:00 – रात 11:30' },
    holiday: { en: 'Open all days of the week', mr: 'आठवड्याच्या सर्व दिवस उघड', hi: 'सप्ताह के सभी दिन खुला' },
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },

  /* ---------- WhatsApp messages (pre-filled in the chat) ---------- */
  whatsappGreeting:
    'Hello! I visited your website and would like to know more about your menu and services.',
  reservationMessage:
    'Hello! I would like to book a table at the café. Please share availability.',
  menuEnquiryMessage:
    'Hello! I visited your website and would like to enquire about your menu.',
};

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${content.whatsappNumber}?text=${encodeURIComponent(
    message ?? content.whatsappGreeting
  )}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  content.mapQuery
)}&output=embed`;

export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  content.mapQuery
)}`;

/* ============================================================
 *  MENU — categories and items. Prices are SAMPLE prices in ₹.
 *  Add / remove / edit items freely.
 * ============================================================ */

export interface MenuItem {
  id: string;
  name: Bilingual;
  description: Bilingual;
  price: number;
  image: string;
  veg: boolean;
  badge?: 'bestseller' | 'chef_special';
}

export interface MenuCategory {
  id: string;
  name: Bilingual;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    id: 'coffee',
    name: { en: 'Coffee', mr: 'कॉफी', hi: 'कॉफ़ी' },
    items: [
      {
        id: 'espresso',
        name: { en: 'Espresso', mr: 'एस्प्रेसो', hi: 'एस्प्रेसो' },
        description: { en: 'A bold double shot of our house blend — intense, aromatic, and honest.', mr: 'आमच्या हाऊस ब्लेंडचा दमदार डबल शॉट — तेज, सुगंधी आणि प्रामाणिक.', hi: 'हाउस ब्लेंड का दमदार डबल शॉट — तेज़, सुगंधित और ईमानदार।' },
        price: 80,
        image: 'https://images.pexels.com/photos/302898/pexels-photo-302898.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'bestseller',
      },
      {
        id: 'cappuccino',
        name: { en: 'Cappuccino', mr: 'कॅप्युचिनो', hi: 'कैपुचीनो' },
        description: { en: 'Velvety steamed milk over a rich espresso shot, dusted with cocoa.', mr: 'ऋच एस्प्रेसोवर खुसखुसीत फेम्ड दूध, कोकोने सजवलेले.', hi: 'समृद्ध एस्प्रेसो पर मुलायम स्टीम्ड दूध, कोको छिड़का हुआ।' },
        price: 120,
        image: 'https://images.pexels.com/photos/11385490/pexels-photo-11385490.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'bestseller',
      },
      {
        id: 'latte',
        name: { en: 'Café Latte', mr: 'कॅफे लाटे', hi: 'कैफे लाते' },
        description: { en: 'Smooth and mellow — espresso crowned with silky micro-foam milk.', mr: 'गोठवणारे आणि मृदू — रेशमी दुधाच्या फेम्सही एस्प्रेसो.', hi: 'मुलायम और हल्का — रेशमी दूध के साथ एस्प्रेसो।' },
        price: 130,
        image: 'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'americano',
        name: { en: 'Americano', mr: 'अमेरिकानो', hi: 'अमेरिकानो' },
        description: { en: 'Espresso lengthened with hot water for a clean, full-bodied cup.', mr: 'गरम पाण्यासह पातळ केलेला एस्प्रेसो — स्वच्छ आणि जोमदार.', hi: 'गरम पानी के साथ एस्प्रेसो — साफ़ और जोमदार।' },
        price: 100,
        image: 'https://images.pexels.com/photos/111159/pexels-photo-111159.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'cold-coffee',
        name: { en: 'Cold Coffee', mr: 'कोल्ड कॉफी', hi: 'कोल्ड कॉफी' },
        description: { en: 'Our cult favourite — blended cold coffee with ice cream, thick and frothy.', mr: 'आमचा सर्वात लोकप्रिय — आइस क्रीमसह ब्लेंड केलेली थंड कॉफी.', hi: 'हमारी सबसे लोकप्रिय — आइस क्रीम के साथ ब्लेंडेड कोल्ड कॉफी।' },
        price: 150,
        image: 'https://images.pexels.com/photos/2559025/pexels-photo-2559025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'chef_special',
      },
      {
        id: 'mocha',
        name: { en: 'Mocha', mr: 'मोका', hi: 'मोका' },
        description: { en: 'Espresso and Belgian chocolate, folded into steamed milk. Pure comfort.', mr: 'एस्प्रेसो आणि बेल्जियन चॉकलेट, दुधात मिळवलेले. अस्सल आनंद.', hi: 'एस्प्रेसो और बेल्जियन चॉकलेट, दूध में मिलाकर। असली आराम।' },
        price: 140,
        image: 'https://images.pexels.com/photos/2112749/pexels-photo-2112749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
    ],
  },
  {
    id: 'tea-beverages',
    name: { en: 'Tea & Beverages', mr: 'चहा आणि पेय', hi: 'चाय और पेय' },
    items: [
      {
        id: 'masala-chai',
        name: { en: 'Masala Chai', mr: 'मसाला चहा', hi: 'मसाला चाय' },
        description: { en: 'The classic cutting chai — brewed with fresh ginger, cardamom, and love.', mr: 'अभिजात कटिंग चहा — ताजे आले, वेलदोडा आणि प्रेमाने बनवलेला.', hi: 'क्लासिक कटिंग चाय — ताज़े अदरक, इलायची और प्यार से बनी।' },
        price: 40,
        image: 'https://images.pexels.com/photos/36662612/pexels-photo-36662612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'bestseller',
      },
      {
        id: 'adrak-chai',
        name: { en: 'Adrak Chai', mr: 'अद्रक चहा', hi: 'अदरक चाय' },
        description: { en: 'Strong tea with a generous punch of fresh ginger. A monsoon must.', mr: 'ताज्या आल्याची जोमदार चव असलेला सॅकडलेला चहा. पावसाळ्यात असावाच.', hi: 'ताज़े अदरक की तेज़ चखनी वाली कड़ी चाय। बरसात में ज़रूरी।' },
        price: 45,
        image: 'https://images.pexels.com/photos/12865880/pexels-photo-12865880.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'green-tea',
        name: { en: 'Green Tea', mr: 'ग्रीन टी', hi: 'ग्रीन टी' },
        description: { en: 'Light and calming whole-leaf green tea, served with honey and lemon.', mr: 'हलकी आणि शांत देणारी ग्रीन टी, मध आणि लिंबासह.', hi: 'हल्की और शांत देने वाली ग्रीन टी, शहद और नींबू के साथ।' },
        price: 60,
        image: 'https://images.pexels.com/photos/15211517/pexels-photo-15211517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'lemon-tea',
        name: { en: 'Lemon Tea', mr: 'लिंबू चहा', hi: 'नींबू चाय' },
        description: { en: 'Refreshing black tea with a bright splash of lemon.', mr: 'लिंबाच्या ताज्या स्पर्शासह ताजगी देणारा काळा चहा.', hi: 'नींबू के ताज़े रस के साथ तरोताज़ा काली चाय।' },
        price: 40,
        image: 'https://images.pexels.com/photos/10998329/pexels-photo-10998329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'iced-tea',
        name: { en: 'Iced Tea', mr: 'आइस्ड टी', hi: 'आइस्ड टी' },
        description: { en: 'Chilled lemon iced tea with mint — perfect for a Nashik summer.', mr: 'पुदिन्यासह थंडगार लिंबू आइस्ड टी — नाशिकच्या उन्हाळ्यासाठी उत्तम.', hi: 'पुदीने के साथ ठंडी नींबू आइस्ड टी — नासिक की गर्मियों के लिए बढ़िया।' },
        price: 90,
        image: 'https://images.pexels.com/photos/8250376/pexels-photo-8250376.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
    ],
  },
  {
    id: 'snacks',
    name: { en: 'Snacks', mr: 'स्नॅक्स', hi: 'स्नैक्स' },
    items: [
      {
        id: 'french-fries',
        name: { en: 'French Fries', mr: 'फ्रेंच फ्राइज़', hi: 'फ्रेंच फ्राइज़' },
        description: { en: 'Golden, crispy, and lightly salted — served with our house dip.', mr: 'सोनेरी, कुरकुरीत आणि हलके खारट — आमच्या डिपसह.', hi: 'सुनहरी, कुरकुरी और हल्की नमकीन — हमारी डिप के साथ।' },
        price: 90,
        image: 'https://images.pexels.com/photos/8272619/pexels-photo-8272619.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'peri-peri-fries',
        name: { en: 'Peri Peri Fries', mr: 'पेरी पेरी फ्राइज़', hi: 'पेरी पेरी फ्राइज़' },
        description: { en: 'Crispy fries tossed in fiery peri peri masala. Warning: addictive.', mr: 'तेजस्वी पेरी पेरी मसाल्यात मिक्स केलेल्या कुरकुरीत फ्राइज़. जाणीवपूर्वक: व्यसनकारक.', hi: 'तीखे पेरी पेरी मसाले में मिलाई गई कुरकुरी फ्राइज़। चेतावनी: लत लग जाती है।' },
        price: 120,
        image: 'https://images.pexels.com/photos/5695624/pexels-photo-5695624.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'bestseller',
      },
      {
        id: 'garlic-bread',
        name: { en: 'Garlic Bread', mr: 'गार्लिक ब्रेड', hi: 'गार्लिक ब्रेड' },
        description: { en: 'Toasted baguette with garlic butter and a molten cheese pull.', mr: 'लसूण लोणी आणि वितळलेल्या चीजसह ताजी बेक केलेली बॅगुएट.', hi: 'लहसुन मक्खन और पिघले चीज़ के साथ टोस्टेड बैगुएट।' },
        price: 110,
        image: 'https://images.pexels.com/photos/1600743/pexels-photo-1600743.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'veg-sandwich',
        name: { en: 'Veg Grilled Sandwich', mr: 'व्हेज ग्रिल्ड सँडविच', hi: 'वेज ग्रिल्ड सैंडविच' },
        description: { en: 'Mumbai-style triple-layer grilled sandwich with chutney and cheese.', mr: 'मुंबई स्टाईल ट्रिपल-लेयर ग्रिल्ड सँडविच, चटणी आणि चीजसह.', hi: 'मुंबई स्टाइल ट्रिपल-लेयर ग्रिल्ड सैंडविच, चटनी और चीज़ के साथ।' },
        price: 130,
        image: 'https://images.pexels.com/photos/10675801/pexels-photo-10675801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'veg-burger',
        name: { en: 'Classic Veg Burger', mr: 'व्हेज बर्गर', hi: 'वेज बर्गर' },
        description: { en: 'Crunchy veg patty, fresh lettuce, and house sauce in a toasted bun.', mr: 'कुरकुरीत व्हेज पॅटी, ताजी लेट्युस आणि हाऊस सॉससह टोस्टेड बन.', hi: 'कुरकुरी वेज पैटी, ताज़ी लेट्यूस और हाउस सॉस के साथ टोस्टेड बन।' },
        price: 140,
        image: 'https://images.pexels.com/photos/8305726/pexels-photo-8305726.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'farmhouse-pizza',
        name: { en: 'Farmhouse Pizza', mr: 'फार्महाउस पिझ्झा', hi: 'फार्महाउस पिज़्ज़ा' },
        description: { en: 'Wood-fired base loaded with garden veggies and mozzarella.', mr: 'बागेतली भाजी आणि मोझरेलाने भरलेला वुड-फायर्ड पिझ्झा.', hi: 'बग़ीचे की सब्ज़ियों और मोज़ेरेला से भरा वुड-फायर्ड पिज़्ज़ा।' },
        price: 220,
        image: 'https://images.pexels.com/photos/28760156/pexels-photo-28760156.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'chef_special',
      },
    ],
  },
  {
    id: 'indian-specialities',
    name: { en: 'Indian Specialities', mr: 'भारतीय खास', hi: 'भारतीय विशेष' },
    items: [
      {
        id: 'vada-pav',
        name: { en: 'Vada Pav', mr: 'वडा पाव', hi: 'वड़ा पाव' },
        description: { en: 'Mumbai\u2019s beloved — crisp batata vada in soft pav with dry garlic chutney.', mr: 'मुंबईचा लाडका — मऊ पावमध्ये कुरकुरीत बटाटा वडा आणि लसूण चटणी.', hi: 'मुंबई का लाडला — नरम पाव में कुरकुरा बटाटा वड़ा और लहसुन चटनी।' },
        price: 40,
        image: 'https://images.pexels.com/photos/17433337/pexels-photo-17433337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'bestseller',
      },
      {
        id: 'misal-pav',
        name: { en: 'Misal Pav', mr: 'मिसळ पाव', hi: 'मिसल पाव' },
        description: { en: 'Nashik\u2019s pride — spicy sprout curry with farsan, served with buttered pav.', mr: 'नाशिकचा अभिमान — तिखट उसळ आणि फरसाणसह लोणी पाव.', hi: 'नासिक का गौरव — तीखी उसल और फरसान के साथ मक्खन पाव।' },
        price: 90,
        image: 'https://images.pexels.com/photos/166654/pexels-photo-166654.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'chef_special',
      },
      {
        id: 'kanda-poha',
        name: { en: 'Kanda Poha', mr: 'कांदा पोहे', hi: 'पोहा' },
        description: { en: 'Flattened rice tossed with onion, curry leaves, and peanuts — Aaji\u2019s recipe.', mr: 'कांदा, कढीपत्ता आणि शेंगांसह पोहे — आजींची रेसिपी.', hi: 'प्याज़, करी पत्ते और मूंगफली के साथ पोहा — आजी की रेसिपी।' },
        price: 60,
        image: 'https://images.pexels.com/photos/20408460/pexels-photo-20408460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'masala-maggi',
        name: { en: 'Masala Maggi', mr: 'मसाला मॅजी', hi: 'मसाला मैगी' },
        description: { en: 'The hostel favourite, upgraded — veggies, butter, and our masala sprinkle.', mr: 'हॉस्टेलचा आवडता, अपग्रेड केलेला — भाजी, लोणी आणि आमचा मसाला.', hi: 'हॉस्टल का पसंदीदा, अपग्रेडेड — सब्ज़ियाँ, मक्खन और हमारा मसाला।' },
        price: 70,
        image: 'https://images.pexels.com/photos/34682732/pexels-photo-34682732.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'masala-dosa',
        name: { en: 'Masala Dosa', mr: 'मसाला डोसा', hi: 'मसाला डोसा' },
        description: { en: 'Crisp dosa with potato bhaji, coconut chutney, and sambar.', mr: 'कुरकुरीत डोसा, बटाटा भाजी, खोबरें चटणी आणि सांबारसह.', hi: 'कुरकुरा डोसा, आलू भाजी, नारियल चटनी और सांबार के साथ।' },
        price: 110,
        image: 'https://images.pexels.com/photos/20422138/pexels-photo-20422138.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
    ],
  },
  {
    id: 'desserts',
    name: { en: 'Desserts', mr: 'मिठाई', hi: 'मिठाई' },
    items: [
      {
        id: 'chocolate-brownie',
        name: { en: 'Chocolate Brownie', mr: 'चॉकलेट ब्राउनी', hi: 'चॉकलेट ब्राउनी' },
        description: { en: 'Warm, fudgy brownie with a molten chocolate heart.', mr: 'उबदार, फ्यूजी ब्राउनी, वितळलेल्या चॉकलेटच्या केंद्रासह.', hi: 'गर्म, फजी ब्राउनी, पिघले चॉकलेट के दिल के साथ।' },
        price: 130,
        image: 'https://images.pexels.com/photos/33312981/pexels-photo-33312981.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'bestseller',
      },
      {
        id: 'truffle-pastry',
        name: { en: 'Chocolate Truffle Pastry', mr: 'चॉकलेट ट्रफल पेस्ट्री', hi: 'चॉकलेट ट्रफल पेस्ट्री' },
        description: { en: 'Layers of soft chocolate sponge and rich truffle cream.', mr: 'मऊ चॉकलेट स्पॉन्ज आणि समृद्ध ट्रफल क्रीमचे थर.', hi: 'नरम चॉकलेट स्पंज और समृद्ध ट्रफल क्रीम की परतें।' },
        price: 110,
        image: 'https://images.pexels.com/photos/12364904/pexels-photo-12364904.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
      {
        id: 'belgian-waffle',
        name: { en: 'Belgian Waffle', mr: 'बेल्जियन वॅफल', hi: 'बेल्जियन वैफल' },
        description: { en: 'Crisp-outside, fluffy-inside waffle with chocolate drizzle and berries.', mr: 'बाहेर कुरकुरीत, आत गोड वॅफल, चॉकलेट आणि बेरीसह.', hi: 'बाहर कुरकुरी, अंदर रूई जैसी वैफल, चॉकलेट और बेरीज़ के साथ।' },
        price: 160,
        image: 'https://images.pexels.com/photos/35054713/pexels-photo-35054713.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
        badge: 'chef_special',
      },
      {
        id: 'ice-cream',
        name: { en: 'Ice Cream Scoops', mr: 'आइस क्रीम स्कूप', hi: 'आइस क्रीम स्कूप' },
        description: { en: 'Three scoops of the day\u2019s flavours — ask our team for today\u2019s pick.', mr: 'आजच्या चवींचे तीन स्कूप — आजचे निवड आमच्या टीमला विचारा.', hi: 'आज के स्वादों के तीन स्कूप — आज का चुनाव हमारी टीम से पूछें।' },
        price: 100,
        image: 'https://images.pexels.com/photos/6412948/pexels-photo-6412948.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        veg: true,
      },
    ],
  },
];

/* ============================================================
 *  GALLERY — replace or reorder freely
 * ============================================================ */

export interface GalleryImage {
  url: string;
  caption: Bilingual;
  category: 'cafe' | 'exterior' | 'coffee' | 'food' | 'desserts' | 'customers';
}

export const gallery: GalleryImage[] = [
  { url: 'https://images.pexels.com/photos/39047893/pexels-photo-39047893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Warm evenings under our pendant lights', mr: 'आमच्या झुंबरांखाली उबदार संध्याकाळ', hi: 'हमारी लटकन लाइटों के नीचे गर्म शामें' }, category: 'cafe' },
  { url: 'https://images.pexels.com/photos/36484101/pexels-photo-36484101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'The main seating lounge', mr: 'मुख्य बसण्याची जागा', hi: 'मुख्य बैठक क्षेत्र' }, category: 'cafe' },
  { url: 'https://images.pexels.com/photos/18721993/pexels-photo-18721993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Greenery and golden light', mr: 'हिरवळ आणि सोनेरी प्रकाश', hi: 'हरियाली और सुनहरी रोशनी' }, category: 'cafe' },
  { url: 'https://images.pexels.com/photos/3964502/pexels-photo-3964502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Our entrance on Station Road', mr: 'स्टेशन रोडवरील आमचे प्रवेशद्वार', hi: 'स्टेशन रोड पर हमारा प्रवेश द्वार' }, category: 'exterior' },
  { url: 'https://images.pexels.com/photos/12568127/pexels-photo-12568127.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'The door is always open for you', mr: 'दार नेहमी तुमच्यासाठी उघडे', hi: 'दरवाज़ा हमेशा आपके लिए खुला' }, category: 'exterior' },
  { url: 'https://images.pexels.com/photos/11385490/pexels-photo-11385490.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Fresh cappuccino, every single time', mr: 'प्रत्येक वेळेस ताजे कॅप्युचिनो', hi: 'हर बार ताज़ा कैपुचीनो' }, category: 'coffee' },
  { url: 'https://images.pexels.com/photos/4349811/pexels-photo-4349811.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Our barista at work', mr: 'कामावर असलेले आमचे बारिस्टा', hi: 'काम पर हमारा बैरिस्टा' }, category: 'coffee' },
  { url: 'https://images.pexels.com/photos/6612669/pexels-photo-6612669.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'The perfect pour takes patience', mr: 'योग्य पोर करण्यास संयम लागतो', hi: 'सही पोर के लिए धैर्य चाहिए' }, category: 'coffee' },
  { url: 'https://images.pexels.com/photos/36662612/pexels-photo-36662612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Cutting chai, the Indian way', mr: 'भारतीय पद्धतीने कटिंग चहा', hi: 'भारतीय अंदाज़ में कटिंग चाय' }, category: 'food' },
  { url: 'https://images.pexels.com/photos/17433337/pexels-photo-17433337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Vada Pav — a Maharashtra classic', mr: 'वडा पाव — महाराष्ट्राचा अभिजात', hi: 'वड़ा पाव — महाराष्ट्र की क्लासिक' }, category: 'food' },
  { url: 'https://images.pexels.com/photos/8272619/pexels-photo-8272619.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Golden crispy fries', mr: 'सोनेरी कुरकुरीत फ्राइज़', hi: 'सुनहरी कुरकुरी फ्राइज़' }, category: 'food' },
  { url: 'https://images.pexels.com/photos/33312981/pexels-photo-33312981.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Warm chocolate brownie', mr: 'उबदार चॉकलेट ब्राउनी', hi: 'गर्म चॉकलेट ब्राउनी' }, category: 'desserts' },
  { url: 'https://images.pexels.com/photos/35054713/pexels-photo-35054713.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Belgian waffle with chocolate', mr: 'चॉकलेटसह बेल्जियन वॅफल', hi: 'चॉकलेट के साथ बेल्जियन वैफल' }, category: 'desserts' },
  { url: 'https://images.pexels.com/photos/6327160/pexels-photo-6327160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Evenings are better shared', mr: 'संध्याकाळ शेअर केल्यावर अधिक सुंदर', hi: 'शामें साझा करने से बेहतर' }, category: 'customers' },
  { url: 'https://images.pexels.com/photos/36729772/pexels-photo-36729772.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Friends, food and laughter', mr: 'मित्र, खाणे आणि हसणे', hi: 'दोस्त, खाना और हँसी' }, category: 'customers' },
  { url: 'https://images.pexels.com/photos/36729519/pexels-photo-36729519.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', caption: { en: 'Celebrations, big and small', mr: 'सण, मोठे आणि लहान', hi: 'जश्न, बड़े और छोटे' }, category: 'customers' },
];

/* ============================================================
 *  FACILITIES — only list what the café actually offers
 * ============================================================ */

export interface Facility {
  icon:
    | 'Armchair' | 'Snowflake' | 'Wifi' | 'Baby' | 'Users' | 'Car' | 'Cake'
    | 'Plug' | 'ShoppingBag' | 'Sparkles';
  title: Bilingual;
  description: Bilingual;
}

export const facilities: Facility[] = [
  { icon: 'Armchair', title: { en: 'Comfortable Seating', mr: 'आरामशीर बैठक', hi: 'आरामदायक बैठक' }, description: { en: 'Cosy chairs and roomy tables designed for long conversations and lazy afternoons.', mr: 'उशीरवाड चहाच्या गप्पांसाठी आरामशीर खुर्च्या आणि रुंद टेबल.', hi: 'लंबी बातचीत और आलसी दोपहर के लिए आरामदायक कुर्सियाँ और बड़ी मेज़ें।' } },
  { icon: 'Snowflake', title: { en: 'Air-Conditioned', mr: 'एसी', hi: 'एसी' }, description: { en: 'A cool, comfortable space — perfect escape from the Maharashtra sun.', mr: 'थंडगार आणि आरामशीर जागा — महाराष्ट्राच्या उन्हापासून दिलासा.', hi: 'ठंडी और आरामदायक जगह — महाराष्ट्र की धूप से राहत।' } },
  { icon: 'Wifi', title: { en: 'Free Wi-Fi', mr: 'मोफत वाय-फाय', hi: 'मुफ़्त वाई-फाई' }, description: { en: 'Fast, complimentary internet for students and remote workers.', mr: 'विद्यार्थी आणि रिमोट नोकरीसाठी वेगवान मोफत इंटरनेट.', hi: 'छात्रों और रिमोट काम करने वालों के लिए तेज़, मुफ़्त इंटरनेट।' } },
  { icon: 'Baby', title: { en: 'Family-Friendly', mr: 'कुटुंबासाठी अनुकूल', hi: 'परिवार के अनुकूल' }, description: { en: 'A welcoming space for families with kids of every age.', mr: 'प्रत्येक वयाच्या मुलांसह कुटुंबांसाठी स्वागताची जागा.', hi: 'हर उम्र के बच्चों वाले परिवारों के लिए स्वागत की जगह।' } },
  { icon: 'Users', title: { en: 'Group Seating', mr: 'ग्रुप सीटिंग', hi: 'ग्रुप सीटिंग' }, description: { en: 'Large tables for friends, study groups, and team meetups.', mr: 'मित्र, अभ्यास गट आणि टीमसाठी मोठे टेबल.', hi: 'दोस्तों, स्टडी ग्रुप और टीम के लिए बड़ी मेज़ें।' } },
  { icon: 'Car', title: { en: 'Parking Facility', mr: 'पार्किंग सुविधा', hi: 'पार्किंग सुविधा' }, description: { en: 'Convenient two-wheeler and car parking close to the entrance.', mr: 'प्रवेशद्वाराजवळ दुचाकी आणि कार पार्किंगची सोय.', hi: 'प्रवेश द्वार के पास दोपहिया और कार पार्किंग की सुविधा।' } },
  { icon: 'Cake', title: { en: 'Birthday Celebrations', mr: 'वाढदिवस साजरे', hi: 'जन्मदिन उत्सव' }, description: { en: 'Reserve our celebration corner with decorations for your special day.', mr: 'तुमच्या खास दिवसासाठी सजावटीसह आमचे सेलिब्रेशन कॉर्नर राखून ठेवा.', hi: 'अपने खास दिन के लिए सजावट के साथ हमारा सेलिब्रेशन कॉर्नर बुक करें।' } },
  { icon: 'Plug', title: { en: 'Charging Points', mr: 'चार्जिंग पॉइंट', hi: 'चार्जिंग पॉइंट' }, description: { en: 'Power sockets at most tables — never run out of battery again.', mr: 'बहुतेक टेबलवर चार्जिंग पॉइंट — बॅटरी कधीच संपणार नाही.', hi: 'ज़्यादातर मेज़ों पर चार्जिंग पॉइंट — बैटरी कभी नहीं खत्म होगी।' } },
  { icon: 'ShoppingBag', title: { en: 'Takeaway Service', mr: 'टेकअवे सेवा', hi: 'टेकअवे सेवा' }, description: { en: 'Everything on the menu, packed neatly to enjoy anywhere.', mr: 'मेनूवरील प्रत्येक पदार्थ, कुठेही आनंद घेण्यासाठी स्वच्छ पॅक केलेले.', hi: 'मेनू की हर चीज़, कहीं भी आनंद लेने के लिए साफ़ पैक।' } },
  { icon: 'Sparkles', title: { en: 'Clean & Hygienic', mr: 'स्वच्छ आणि निर्दोष', hi: 'स्वच्छ और स्वस्थ' }, description: { en: 'Daily sanitisation and strict kitchen hygiene, without compromise.', mr: 'रोजची स्वच्छता आणि किचनमध्ये कठोर नियम, तडजोड नाही.', hi: 'रोज़ की सफाई और रसोई में सख्त नियम, कोई समझौता नहीं।' } },
];

/* ============================================================
 *  TESTIMONIALS — replace with your real customer reviews
 * ============================================================ */

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  quote: Bilingual;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Priya Deshmukh',
    location: 'Nashik',
    rating: 5,
    quote: {
      en: 'The Misal Pav here tastes exactly like home, and the cappuccino is the best I\u2019ve had in Nashik. The team remembers my order every single time.',
      mr: 'इथला मिसळ पाव घरच्या चवीचा असतो, आणि कॅप्युचिनो नाशिकमध्ये सर्वात उत्तम. टीम प्रत्येक वेळेस माझा ऑर्डर लक्षात ठेवते.',
      hi: 'यहाँ का मिसल पाव घर जैसा स्वाद देता है, और कैपुचीनो नासिक में सबसे बेहतर है। टीम हर बार मेरा ऑर्डर याद रखती है।',
    },
  },
  {
    name: 'Rahul Patil',
    location: 'Pune',
    rating: 5,
    quote: {
      en: 'Came for the coffee, stayed for the vibe. Cosy corners, fast Wi-Fi, and the cold coffee is dangerously good. My weekend spot now.',
      mr: 'कॉफीसाठी आलो, वातावरणासाठी थांबलो. आरामशीर कोपरे, वेगवान वाय-फाय, आणि कोल्ड कॉफी खूपच छान. आता हे माझे वीकएंड स्पॉट.',
      hi: 'कॉफी के लिए आए, माहौल के लिए रुके। आरामदायक कोने, तेज़ वाई-फाई, और कोल्ड कॉफी बहुत शानदार। अब यह मेरी वीकेंड जगह है।',
    },
  },
  {
    name: 'Sneha Kulkarni',
    location: 'Mumbai',
    rating: 5,
    quote: {
      en: 'We celebrated my daughter\u2019s birthday in their party corner — decoration, cake, and service were all perfect. Highly recommended for families.',
      mr: 'आम्ही माझ्या लेकीचा वाढदिवस त्यांच्या पार्टी कॉर्नरमध्ये साजरा केला — सजावट, केक आणि सेवा सर्व उत्तम. कुटुंबांसाठी अचूक शिफारस.',
      hi: 'हमने अपनी बेटी का जन्मदिन उनके पार्टी कॉर्नर में मनाया — सजावट, केक और सेवा सब बेहतरीन। परिवारों के लिए अत्यंत अनुशंसित।',
    },
  },
  {
    name: 'Amit Shah',
    location: 'Nashik',
    rating: 4,
    quote: {
      en: 'Great food at honest prices. The vada pav and adrak chai combo takes me back to my college days. Clean place, friendly people.',
      mr: 'प्रामाणिक किमतीत उत्तम जेवण. वडा पाव आणि अद्रक चहाची जोडी मला माझ्या महाविद्यालयीन दिवसांकडे नेते. स्वच्छ जागा, मैत्रीण लोक.',
      hi: 'ईमानदार कीमतों पर शानदार खाना। वड़ा पाव और अदरक चाय का कॉम्बो मुझे कॉलेज के दिनों में ले जाता है। साफ़ जगह, दोस्ताना लोग।',
    },
  },
];

/* ---------- Imagery used on the Home / About pages ---------- */

export const imagery = {
  hero: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=75',
  aboutPreview: 'https://images.pexels.com/photos/4349811/pexels-photo-4349811.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  aboutStory: 'https://images.pexels.com/photos/6612669/pexels-photo-6612669.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  aboutFounders: 'https://images.pexels.com/photos/5709521/pexels-photo-5709521.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ambience1: 'https://images.pexels.com/photos/11696469/pexels-photo-11696469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ambience2: 'https://images.pexels.com/photos/36484101/pexels-photo-36484101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ambience3: 'https://images.pexels.com/photos/6327160/pexels-photo-6327160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  facilitiesHero: 'https://images.pexels.com/photos/39047893/pexels-photo-39047893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  contactHero: 'https://images.pexels.com/photos/4551158/pexels-photo-4551158.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

/* ---------- Small copy blocks reused across pages ---------- */

export const copy = {
  heroSub: {
    en: 'Welcome to Café Katta — a warm corner in the heart of Nashik where freshly brewed coffee meets the honest flavours of home. Come for the aroma, stay for the smiles.',
    mr: 'कॅफे कट्ट्यात स्वागत आहे — नाशिकच्या कळळातील एक उबदार कोपरा, जिथे ताजी कॉफी आणि घरच्या चवी भेटतात. सुगंधासाठी या, हसरे चेहरे पाहण्यासाठी थांबा.',
    hi: 'कैफे कट्टा में आपका स्वागत है — नासिक के दिल में एक गर्म कोना, जहाँ ताज़ी कॉफी घर के स्वाद से मिलती है। महक के लिए आइए, मुस्कान के लिए रुकिए।',
  },
  aboutPreview: {
    en: 'Café Katta began with a simple idea: that a café should feel like a friend\u2019s home. Every cup we brew and every snack we plate carries the warmth of Maharashtrian hospitality — patient, generous, and made with love.',
    mr: 'कॅफे कट्ट्याची सुरुवात एका साध्या कल्पनेने झाली: कॅफे म्हणजे मित्राचे घर असावे. आम्ही बनवलेला प्रत्येक कप आणि प्रत्येक पदार्थ यात महाराष्ट्रीय आतिथ्याची उब असते — संयमी, उदार आणि प्रेमाने बनवलेले.',
    hi: 'कैफे कट्टा की शुरुआत एक सीमित विचार से हुई: कैफे एक दोस्त के घर जैसा महसूस होना चाहिए। हमारा हर कप और हर पकवान महाराष्ट्रीय आतिथ्य की गर्मजोशी रखता है — धैर्यवान, उदार और प्यार से बना।',
  },
  aboutStory: {
    en: 'Café Katta was born on a rainy afternoon in Maharashtra, over a shared cup of cutting chai and a dream. Our founders — old college friends — wanted a place where a college student, a family celebrating a birthday, and a grandmother could all feel equally welcome. We roast our coffee in small batches, grind our spices fresh every morning, and knead our dough in-house. Nothing on our menu is rushed, and nothing is prepared with shortcuts. What makes us special is not just what we serve, but how we serve it — with a namaste, a smile, and a genuine ask: how was your day?',
    mr: 'महाराष्ट्रातील एका पावसाळ्याच्या दुपारी, कटिंग चहाच्या कप आणि एका स्वप्नाच्या वेढ्यात कॅफे कट्ट्याचा जन्म झाला. आमचे संस्थापक — जुने महाविद्यालयीन मित्र — अशी जागा हवी होती जिथे महाविद्यालयीन विद्यार्थी, वाढदिवस साजरा करणारे कुटुंब आणि आजी सर्वांना समान स्वागत मिळावा. आम्ही आमची कॉफी लहान ताशांमध्ये रोस्ट करतो, दर सकाळी ताजे मसाले दळतो आणि आमचे पीठ घरातच घुटतो. आमच्या मेनूमध्ये काहीही घाई करून केले जात नाही, आणि कोणताही शॉर्टकट वापरला जात नाही. आम्हाला विशेष करणारे फक्त आम्ही काय सर्व्ह करतो हे नाही, तर आम्ही कसे सर्व्ह करतो हे — नमस्कारासह, हस्ताने आणि एक खरा प्रश्न: तुमचा दिवस कसा होता?',
    hi: 'महाराष्ट्र में एक बरसाती दोपहर, कटिंग चाय के कप और एक सपने के साथ कैफे कट्टा का जन्म हुआ। हमारे संस्थापक — पुराने कॉलेज दोस्त — एक ऐसी जगह चाहते थे जहाँ कॉलेज का छात्र, जन्मदिन मनाने वाला परिवार और एक दादी सबको समान स्वागत मिले। हम अपनी कॉफी छोटे बैचों में भुनते हैं, हर सुबह ताज़े मसाले पीसते हैं, और अपना आटा घर में गूंधते हैं। हमारे मेनू में कुछ भी जल्दबाज़ी से नहीं बनता, और कोई शॉर्टकट नहीं अपनाया जाता। हमें खास बनाने वाला सिर्फ यह नहीं कि हम क्या परोसते हैं, बल्कि यह कि हम कैसे परोसते हैं — नमस्ते के साथ, मुस्कान के साथ, और एक सच्चे सवाल के साथ: आपका दिन कैसा था?',
  },
  visionMission: {
    en: 'Our vision is simple — to be the neighbourhood café every Maharashtrian is proud to call their own. Our mission is to serve honest food made from fresh, quality ingredients at prices every family can afford, in a space that is clean, comfortable, and full of warmth.',
    mr: 'आमचे ध्येय सोपे आहे — प्रत्येक महाराष्ट्रीय असे म्हणावे की हे आमचे कॅफे आहे असे पडोसातील कॅफे बनणे. आमचे धोरण आहे ताज्या, गुणवत्तापूर्ण साहित्यापासून बनवलेले प्रामाणिक अन्न प्रत्येक कुटुंबाच्या पोहोचणीत किमतीत देणे, स्वच्छ, आरामशीर आणि उबदार जागेत.',
    hi: 'हमारा दृष्टिकोण सरल है — ऐसा मोहल्ले का कैफे बनना जिसे हर महाराष्ट्रीय अपना कहने के लिए गर्व करे। हमारा मिशन है ताज़ी, गुणवत्तापूर्ण सामग्री से बना ईमानदार खाना हर परिवार की पहुंच की कीमत पर परोसना, एक स्वच्छ, आरामदायक और गर्मजोशी से भरी जगह में।',
  },
  qualityHygiene: {
    en: 'Quality is a promise we keep daily. Our kitchen follows strict hygiene standards — gloves, daily sanitisation, filtered water, and FSSAI-certified ingredients. Fresh produce arrives each morning; leftovers never carry over to the next day. Every plate that leaves our kitchen is one we would happily serve our own family.',
    mr: 'गुणवत्ता हे आम्ही दररोज पाळणारे वचन आहे. आमचे किचन कठोर स्वच्छता मानकांचे पालन करते — ग्लोव्ज, रोज सॅनिटायझेशन, फिल्टर केलेले पाणी आणि एफएसएसएआय-प्रमाणित साहित्य. ताजे भाजी-माल दर सकाळी येतो; उशीरवाड पदार्थ पुढच्या दिवशी नेहमी न राहता बाहेर टाकला जातो. आमच्या किचनमधून बाहेर पडणारी प्रत्येक थाळी आम्ही आमच्या कुटुंबास देऊ शकतो.',
    hi: 'गुणवत्ता एक वादा है जिसे हम रोज़ निभाते हैं। हमारी रसोई सख्त स्वच्छता मानकों का पालन करती है — दस्ताने, रोज़ सैनिटाइज़ेशन, फ़िल्टर्ड पानी और एफएसएसएआई-प्रमाणित सामग्री। ताज़ी सब्ज़ी हर सुबह आती है; बचा हुआ खाना अगले दिन कभी नहीं रखा जाता। हमारी रसोई से निकलने वाली हर थाली वह है जिसे हम अपने परिवार को खुशी से परोसें।',
  },
  hospitality: {
    en: 'In Maharashtra we say, \u201cAtithi Devo Bhava\u201d — the guest is family. Our team is trained to remember your name, your usual order, and how you like your chai. Whether you are here to work quietly, celebrate loudly, or simply rest a while, you will always have a corner that feels like yours.',
    mr: 'महाराष्ट्रात आम्ही म्हणतो, \u201cअतिथी देवो भव\u201d — पाहुणा कुटुंबाचा आहे. आमची टीम तुमचे नाव, तुमचा नेहमीचा ऑर्डर आणि तुम्हाला कसा चहा हवा याची आठवण ठेवण्यासाठी सज्ज आहे. तुम्ही शांतपणे काम करण्यासाठी, जोरात साजरा करण्यासाठी किंवा फक्त थोडा विश्रांतीसाठी आले असाल, तुमचा एक कोपरा नेहमी तुमचा असेल.',
    hi: 'महाराष्ट्र में हम कहते हैं, \u201cअतिथि देवो भव\u201d — मेहमान परिवार है। हमारी टीम आपका नाम, आपका सामान्य ऑर्डर और आपकी चाय कैसी हो, याद रखने के लिए तैयार है। चाहे आप चुपचाप काम करने, ज़ोर से जश्न मनाने या बस थोड़ा आराम करने आए हों, आपका एक कोना हमेशा आपका होगा।',
  },
  founderNote: {
    en: 'Meet Aarav and Meera — college friends from Pune who turned their love of coffee and their Aaji\u2019s recipes into Café Katta. Aarav trained as a barista in Bengaluru; Meera learnt Misal Pav and Poha at her grandmother\u2019s kitchen counter. Together they have built a café where tradition and trend sit at the same table.',
    mr: 'आरव आणि मीराला भेटा — पुण्याचे महाविद्यालयीन मित्र ज्यांनी त्यांचा कॉफी प्रेम आणि त्यांच्या आजींच्या रेसिपी कॅफे कट्ट्यात बदलल्या. आरवने बंगळुरूमध्ये बारिस्टा म्हणून प्रशिक्षण घेतले; मीराने आजींच्या किचनमध्ये मिसळ पाव आणि पोहे शिकले. एकत्र त्यांनी असे कॅफे बनवले जिथे परंपरा आणि ट्रेंड एकाच टेबलवर बसतात.',
    hi: 'आरव और मीरा से मिलिए — पुणे के कॉलेज दोस्त जिन्होंने अपना कॉफी प्रेम और अपनी आजी की रेसिपियाँ कैफे कट्टा में बदलीं। आरव ने बेंगलुरु में बैरिस्टा के रूप में प्रशिक्षण लिया; मीरा ने अपनी दादी की रसोई में मिसल पाव और पोहा सीखा। साथ मिलकर उन्होंने एक ऐसा कैफे बनाया जहाँ परंपरा और ट्रेंड एक ही मेज़ पर बैठते हैं।',
  },
};
