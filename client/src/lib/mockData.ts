// A utility to generate mock daily data.
// In a real app, this would come from a backend database based on language, level, and day.

export interface ThisThatQuestion {
  id: number;
  english: string;
  optionA: string;
  optionB: string;
  answer: "A" | "B";
}

export interface ChronologyQuestion {
  english: string;
  words: { id: number; text: string }[];
  correctOrder: number[];
}

export interface VocabWord {
  word: string;
  translation: string;
  example: string;
}

const WORDS = {
  Beginner: [
    "Water", "Book", "Sun", "Dog", "House", "Friend", "Milk", "Time", "Money", "Happy", 
    "Sad", "Cat", "Tree", "Car", "Apple", "Boy", "Girl", "Day", "Night", "Good",
    "Bad", "Big", "Small", "Hot", "Cold", "Fast", "Slow", "Clean", "Dirty", "New"
  ],
  Intermediate: [
    "Beautiful", "Journey", "Mountain", "River", "Computer", "Office", "Market", "Library", "Window", "Picture", 
    "Street", "Village", "City", "Music", "Garden", "Family", "School", "Animal", "Bird", "Color",
    "Morning", "Evening", "Summer", "Winter", "Work", "Rest", "Question", "Answer", "Love", "Peace"
  ],
  Advanced: [
    "Environment", "Responsibility", "Philosophy", "Architecture", "Literature", "Government", "Economy", "Technology", "Psychology", "Democracy", 
    "Universe", "Symphony", "Evolution", "Revolution", "Constitution", "Independence", "Equality", "Justice", "Education", "Success",
    "Failure", "Harmony", "Conflict", "Tradition", "Culture", "Imagination", "Reality", "Confidence", "Doubt", "Wisdom"
  ]
};

// Hindi Translations
const HINDI_DICT: Record<string, { t: string, wrong: string }> = {
  // Beginner
  Water: { t: "पानी (Paani)", wrong: "खाना (Khaana)" }, Book: { t: "किताब (Kitaab)", wrong: "कलम (Kalam)" }, Sun: { t: "सूरज (Sooraj)", wrong: "चांद (Chaand)" }, Dog: { t: "कुत्ता (Kutta)", wrong: "बिल्ली (Billi)" }, House: { t: "घर (Ghar)", wrong: "पेड़ (Ped)" }, Friend: { t: "दोस्त (Dost)", wrong: "दुश्मन (Dushman)" }, Milk: { t: "दूध (Doodh)", wrong: "चाय (Chai)" }, Time: { t: "समय (Samay)", wrong: "जगह (Jagah)" }, Money: { t: "पैसा (Paisa)", wrong: "कपड़ा (Kapda)" }, Happy: { t: "खुश (Khush)", wrong: "उदास (Udaas)" }, Sad: { t: "उदास (Udaas)", wrong: "खुश (Khush)" }, Cat: { t: "बिल्ली (Billi)", wrong: "कुत्ता (Kutta)" }, Tree: { t: "पेड़ (Ped)", wrong: "घर (Ghar)" }, Car: { t: "गाड़ी (Gaadi)", wrong: "बस (Bus)" }, Apple: { t: "सेब (Seb)", wrong: "केला (Kela)" },
  Boy: { t: "लड़का (Ladka)", wrong: "लड़की (Ladki)" }, Girl: { t: "लड़की (Ladki)", wrong: "लड़का (Ladka)" }, Day: { t: "दिन (Din)", wrong: "रात (Raat)" }, Night: { t: "रात (Raat)", wrong: "दिन (Din)" }, Good: { t: "अच्छा (Achcha)", wrong: "बुरा (Bura)" }, Bad: { t: "बुरा (Bura)", wrong: "अच्छा (Achcha)" }, Big: { t: "बड़ा (Bada)", wrong: "छोटा (Chhota)" }, Small: { t: "छोटा (Chhota)", wrong: "बड़ा (Bada)" }, Hot: { t: "गरम (Garam)", wrong: "ठंडा (Thanda)" }, Cold: { t: "ठंडा (Thanda)", wrong: "गरम (Garam)" }, Fast: { t: "तेज़ (Tez)", wrong: "धीरे (Dheere)" }, Slow: { t: "धीरे (Dheere)", wrong: "तेज़ (Tez)" }, Clean: { t: "साफ़ (Saaf)", wrong: "गंदा (Ganda)" }, Dirty: { t: "गंदा (Ganda)", wrong: "साफ़ (Saaf)" }, New: { t: "नया (Naya)", wrong: "पुराना (Purana)" },
  // Intermediate
  Beautiful: { t: "सुंदर (Sundar)", wrong: "बदसूरत (Badsurat)" }, Journey: { t: "यात्रा (Yatra)", wrong: "ठहराव (Thehrav)" }, Mountain: { t: "पहाड़ (Pahaad)", wrong: "नदी (Nadi)" }, River: { t: "नदी (Nadi)", wrong: "पहाड़ (Pahaad)" }, Computer: { t: "कंप्यूटर (Computer)", wrong: "किताब (Kitaab)" }, Office: { t: "कार्यालय (Karyalay)", wrong: "घर (Ghar)" }, Market: { t: "बाज़ार (Bazaar)", wrong: "स्कूल (School)" }, Library: { t: "पुस्तकालय (Pustakalay)", wrong: "दुकान (Dukaan)" }, Window: { t: "खिड़की (Khidki)", wrong: "दरवाज़ा (Darvaza)" }, Picture: { t: "तस्वीर (Tasveer)", wrong: "आवाज़ (Awaaz)" }, Street: { t: "सड़क (Sadak)", wrong: "छत (Chhat)" }, Village: { t: "गाँव (Gaon)", wrong: "शहर (Shehar)" }, City: { t: "शहर (Shehar)", wrong: "गाँव (Gaon)" }, Music: { t: "संगीत (Sangeet)", wrong: "शोर (Shor)" }, Garden: { t: "बगीचा (Bageecha)", wrong: "कमरा (Kamra)" },
  Family: { t: "परिवार (Parivar)", wrong: "अकेला (Akela)" }, School: { t: "स्कूल (School)", wrong: "घर (Ghar)" }, Animal: { t: "जानवर (Jaanvar)", wrong: "इंसान (Insaan)" }, Bird: { t: "पक्षी (Pakshi)", wrong: "जानवर (Jaanvar)" }, Color: { t: "रंग (Rang)", wrong: "सादा (Saada)" }, Morning: { t: "सुबह (Subah)", wrong: "शाम (Shaam)" }, Evening: { t: "शाम (Shaam)", wrong: "सुबह (Subah)" }, Summer: { t: "गर्मी (Garmi)", wrong: "सर्दी (Sardi)" }, Winter: { t: "सर्दी (Sardi)", wrong: "गर्मी (Garmi)" }, Work: { t: "काम (Kaam)", wrong: "आराम (Aaram)" }, Rest: { t: "आराम (Aaram)", wrong: "काम (Kaam)" }, Question: { t: "सवाल (Sawaal)", wrong: "जवाब (Jawaab)" }, Answer: { t: "जवाब (Jawaab)", wrong: "सवाल (Sawaal)" }, Love: { t: "प्यार (Pyaar)", wrong: "नफ़रत (Nafrat)" }, Peace: { t: "शांति (Shaanti)", wrong: "युद्ध (Yuddh)" },
  // Advanced
  Environment: { t: "पर्यावरण (Paryavaran)", wrong: "प्रदूषण (Pradushan)" }, Responsibility: { t: "ज़िम्मेदारी (Zimmedaari)", wrong: "आज़ादी (Azaadi)" }, Philosophy: { t: "दर्शन (Darshan)", wrong: "विज्ञान (Vigyan)" }, Architecture: { t: "वास्तुकला (Vastukala)", wrong: "चित्रकला (Chitrakala)" }, Literature: { t: "साहित्य (Sahitya)", wrong: "गणित (Ganit)" }, Government: { t: "सरकार (Sarkaar)", wrong: "जनता (Janta)" }, Economy: { t: "अर्थव्यवस्था (Arthvyavastha)", wrong: "संस्कृति (Sanskriti)" }, Technology: { t: "प्रौद्योगिकी (Proudyogiki)", wrong: "इतिहास (Itihas)" }, Psychology: { t: "मनोविज्ञान (Manovigyan)", wrong: "भूगोल (Bhugol)" }, Democracy: { t: "लोकतंत्र (Loktantra)", wrong: "तानाशाही (Tanashahi)" }, Universe: { t: "ब्रह्मांड (Brahmand)", wrong: "पृथ्वी (Prithvi)" }, Symphony: { t: "सिम्फनी (Symphony)", wrong: "शोर (Shor)" }, Evolution: { t: "विकास (Vikas)", wrong: "पतन (Patan)" }, Revolution: { t: "क्रांति (Kranti)", wrong: "शांति (Shanti)" }, Constitution: { t: "संविधान (Samvidhan)", wrong: "नियम (Niyam)" },
  Independence: { t: "स्वतंत्रता (Swatantrata)", wrong: "गुलामी (Gulami)" }, Equality: { t: "समानता (Samanta)", wrong: "असमानता (Asamanta)" }, Justice: { t: "न्याय (Nyay)", wrong: "अन्याय (Anyay)" }, Education: { t: "शिक्षा (Shiksha)", wrong: "अज्ञान (Agyan)" }, Success: { t: "सफलता (Safalta)", wrong: "विफलता (Vifalta)" }, Failure: { t: "विफलता (Vifalta)", wrong: "सफलता (Safalta)" }, Harmony: { t: "सद्भाव (Sadbhav)", wrong: "विवाद (Vivad)" }, Conflict: { t: "विवाद (Vivad)", wrong: "शांति (Shanti)" }, Tradition: { t: "परंपरा (Parampara)", wrong: "आधुनिकता (Aadhunikta)" }, Culture: { t: "संस्कृति (Sanskriti)", wrong: "अशिष्टता (Ashishtata)" }, Imagination: { t: "कल्पना (Kalpana)", wrong: "वास्तविकता (Vastvikta)" }, Reality: { t: "वास्तविकता (Vastvikta)", wrong: "कल्पना (Kalpana)" }, Confidence: { t: "आत्मविश्वास (Aatmavishwas)", wrong: "संदेह (Sandeh)" }, Doubt: { t: "संदेह (Sandeh)", wrong: "विश्वास (Vishwas)" }, Wisdom: { t: "ज्ञान (Gyan)", wrong: "मूर्खता (Moorkhata)" }
};

// Marathi Translations
const MARATHI_DICT: Record<string, { t: string, wrong: string }> = {
  // Beginner
  Water: { t: "पाणी (Paani)", wrong: "जेवण (Jevan)" }, Book: { t: "पुस्तक (Pustak)", wrong: "पेन (Pen)" }, Sun: { t: "सूर्य (Surya)", wrong: "चंद्र (Chandra)" }, Dog: { t: "कुत्रा (Kutra)", wrong: "मांजर (Manjar)" }, House: { t: "घर (Ghar)", wrong: "झाड (Jhad)" }, Friend: { t: "मित्र (Mitra)", wrong: "शत्रू (Shatru)" }, Milk: { t: "दूध (Dudh)", wrong: "चहा (Chaha)" }, Time: { t: "वेळ (Vel)", wrong: "जागा (Jaga)" }, Money: { t: "पैसा (Paisa)", wrong: "कपडा (Kapda)" }, Happy: { t: "आनंदी (Aanandi)", wrong: "दुःखी (Dukhi)" }, Sad: { t: "दुःखी (Dukhi)", wrong: "आनंदी (Aanandi)" }, Cat: { t: "मांजर (Manjar)", wrong: "कुत्रा (Kutra)" }, Tree: { t: "झाड (Jhad)", wrong: "घर (Ghar)" }, Car: { t: "गाडी (Gaadi)", wrong: "बस (Bus)" }, Apple: { t: "सफरचंद (Safarchand)", wrong: "केळे (Kele)" },
  Boy: { t: "मुलगा (Mulga)", wrong: "मुलगी (Mulgi)" }, Girl: { t: "मुलगी (Mulgi)", wrong: "मुलगा (Mulga)" }, Day: { t: "दिवस (Divas)", wrong: "रात्र (Ratra)" }, Night: { t: "रात्र (Ratra)", wrong: "दिवस (Divas)" }, Good: { t: "चांगला (Changla)", wrong: "वाईट (Vait)" }, Bad: { t: "वाईट (Vait)", wrong: "चांगला (Changla)" }, Big: { t: "मोठा (Motha)", wrong: "लहान (Lahan)" }, Small: { t: "लहान (Lahan)", wrong: "मोठा (Motha)" }, Hot: { t: "गरम (Garam)", wrong: "थंड (Thand)" }, Cold: { t: "थंड (Thand)", wrong: "गरम (Garam)" }, Fast: { t: "वेगवान (Vegvan)", wrong: "हळू (Halu)" }, Slow: { t: "हळू (Halu)", wrong: "वेगवान (Vegvan)" }, Clean: { t: "स्वच्छ (Swachh)", wrong: "घाणेरडा (Ghanerda)" }, Dirty: { t: "घाणेरडा (Ghanerda)", wrong: "स्वच्छ (Swachh)" }, New: { t: "नवीन (Navin)", wrong: "जुना (Juna)" },
  // Intermediate
  Beautiful: { t: "सुंदर (Sundar)", wrong: "कुरुप (Kurup)" }, Journey: { t: "प्रवास (Pravas)", wrong: "थांबा (Thamba)" }, Mountain: { t: "पर्वत (Parvat)", wrong: "नदी (Nadi)" }, River: { t: "नदी (Nadi)", wrong: "पर्वत (Parvat)" }, Computer: { t: "संगणक (Sangnak)", wrong: "पुस्तक (Pustak)" }, Office: { t: "कार्यालय (Karyalay)", wrong: "घर (Ghar)" }, Market: { t: "बाजार (Bazaar)", wrong: "शाळा (Shala)" }, Library: { t: "ग्रंथालय (Granthalay)", wrong: "दुकान (Dukaan)" }, Window: { t: "खिडकी (Khidki)", wrong: "दरवाजा (Darvaza)" }, Picture: { t: "चित्र (Chitra)", wrong: "आवाज (Awaaz)" }, Street: { t: "रस्ता (Rasta)", wrong: "छत (Chhat)" }, Village: { t: "गाव (Gaon)", wrong: "शहर (Shehar)" }, City: { t: "शहर (Shehar)", wrong: "गाव (Gaon)" }, Music: { t: "संगीत (Sangeet)", wrong: "गोंगाट (Gongat)" }, Garden: { t: "बाग (Baag)", wrong: "खोली (Kholi)" },
  Family: { t: "कुटुंब (Kutumb)", wrong: "एकटा (Ekta)" }, School: { t: "शाळा (Shala)", wrong: "घर (Ghar)" }, Animal: { t: "प्राणी (Prani)", wrong: "माणूस (Manus)" }, Bird: { t: "पक्षी (Pakshi)", wrong: "प्राणी (Prani)" }, Color: { t: "रंग (Rang)", wrong: "साधा (Sadha)" }, Morning: { t: "सकाळ (Sakal)", wrong: "संध्याकाळ (Sandhyakal)" }, Evening: { t: "संध्याकाळ (Sandhyakal)", wrong: "सकाळ (Sakal)" }, Summer: { t: "उन्हाळा (Unhala)", wrong: "हिवाळा (Hivala)" }, Winter: { t: "हिवाळा (Hivala)", wrong: "उन्हाळा (Unhala)" }, Work: { t: "काम (Kaam)", wrong: "आराम (Aaram)" }, Rest: { t: "आराम (Aaram)", wrong: "काम (Kaam)" }, Question: { t: "प्रश्न (Prashn)", wrong: "उत्तर (Uttar)" }, Answer: { t: "उत्तर (Uttar)", wrong: "प्रश्न (Prashn)" }, Love: { t: "प्रेम (Prem)", wrong: "द्वेष (Dvesh)" }, Peace: { t: "शांतता (Shantata)", wrong: "युद्ध (Yuddh)" },
  // Advanced
  Environment: { t: "पर्यावरण (Paryavaran)", wrong: "प्रदूषण (Pradushan)" }, Responsibility: { t: "जबाबदारी (Jababdari)", wrong: "स्वातंत्र्य (Swatantrya)" }, Philosophy: { t: "तत्वज्ञान (Tatvagnyan)", wrong: "विज्ञान (Vigyan)" }, Architecture: { t: "वास्तुकला (Vastukala)", wrong: "चित्रकला (Chitrakala)" }, Literature: { t: "साहित्य (Sahitya)", wrong: "गणित (Ganit)" }, Government: { t: "सरकार (Sarkaar)", wrong: "जनता (Janta)" }, Economy: { t: "अर्थव्यवस्था (Arthvyavastha)", wrong: "संस्कृती (Sanskriti)" }, Technology: { t: "तंत्रज्ञान (Tantragnyan)", wrong: "इतिहास (Itihas)" }, Psychology: { t: "मानसशास्त्र (Manoshastra)", wrong: "भूगोल (Bhugol)" }, Democracy: { t: "लोकशाही (Lokshahi)", wrong: "हुकूमशाही (Hukumshahi)" }, Universe: { t: "ब्रह्मांड (Brahmand)", wrong: "पृथ्वी (Prithvi)" }, Symphony: { t: "सिम्फनी (Symphony)", wrong: "गोंगाट (Gongat)" }, Evolution: { t: "उत्क्रांती (Utkranti)", wrong: "ऱ्हास (Rhaas)" }, Revolution: { t: "क्रांती (Kranti)", wrong: "शांतता (Shanti)" }, Constitution: { t: "संविधान (Samvidhan)", wrong: "नियम (Niyam)" },
  Independence: { t: "स्वातंत्र्य (Swatantrya)", wrong: "गुलामगिरी (Gulamgiri)" }, Equality: { t: "समानता (Samanta)", wrong: "विषमता (Vishamata)" }, Justice: { t: "न्याय (Nyay)", wrong: "अन्याय (Anyay)" }, Education: { t: "शिक्षण (Shikshan)", wrong: "अज्ञान (Agyan)" }, Success: { t: "यश (Yash)", wrong: "अपयश (Apayash)" }, Failure: { t: "अपयश (Apayash)", wrong: "यश (Yash)" }, Harmony: { t: "सुसंवाद (Susanvad)", wrong: "वाद (Vaad)" }, Conflict: { t: "संघर्ष (Sangharsh)", wrong: "शांतता (Shantata)" }, Tradition: { t: "परंपरा (Parampara)", wrong: "आधुनिकता (Aadhunikata)" }, Culture: { t: "संस्कृती (Sanskriti)", wrong: "असभ्यता (Asabhyata)" }, Imagination: { t: "कल्पना (Kalpana)", wrong: "वास्तव (Vastav)" }, Reality: { t: "वास्तव (Vastav)", wrong: "कल्पना (Kalpana)" }, Confidence: { t: "आत्मविश्वास (Aatmavishwas)", wrong: "शंका (Shanka)" }, Doubt: { t: "शंका (Shanka)", wrong: "विश्वास (Vishwas)" }, Wisdom: { t: "शहाणपण (Shahanpan)", wrong: "मूर्खपणा (Moorkhapana)" }
};

// Gujarati Translations
const GUJARATI_DICT: Record<string, { t: string, wrong: string }> = {
  // Beginner
  Water: { t: "પાણી (Paani)", wrong: "જમવાનું (Jamanu)" }, Book: { t: "ચોપડી (Chopdi)", wrong: "પેન (Pen)" }, Sun: { t: "સૂર્ય (Surya)", wrong: "ચંદ્ર (Chandra)" }, Dog: { t: "કૂતરો (Kutro)", wrong: "બિલાડી (Biladi)" }, House: { t: "ઘર (Ghar)", wrong: "ઝાડ (Zad)" }, Friend: { t: "મિત્ર (Mitra)", wrong: "દુશ્મન (Dushman)" }, Milk: { t: "દૂધ (Dudh)", wrong: "ચા (Chai)" }, Time: { t: "સમય (Samay)", wrong: "જગ્યા (Jagya)" }, Money: { t: "પૈસા (Paisa)", wrong: "કપડાં (Kapda)" }, Happy: { t: "ખુશ (Khush)", wrong: "ઉદાસ (Udas)" }, Sad: { t: "ઉદાસ (Udas)", wrong: "ખુશ (Khush)" }, Cat: { t: "બિલાડી (Biladi)", wrong: "કૂતરો (Kutro)" }, Tree: { t: "ઝાડ (Zad)", wrong: "ઘર (Ghar)" }, Car: { t: "ગાડી (Gaadi)", wrong: "બસ (Bus)" }, Apple: { t: "સફરજન (Safarjan)", wrong: "કેળું (Kelu)" },
  Boy: { t: "છોકરો (Chhokro)", wrong: "છોકરી (Chhokri)" }, Girl: { t: "છોકરી (Chhokri)", wrong: "છોકરો (Chhokro)" }, Day: { t: "દિવસ (Divas)", wrong: "રાત (Raat)" }, Night: { t: "રાત (Raat)", wrong: "દિવસ (Divas)" }, Good: { t: "સારું (Saru)", wrong: "ખરાબ (Kharab)" }, Bad: { t: "ખરાબ (Kharab)", wrong: "સારું (Saru)" }, Big: { t: "મોટું (Motu)", wrong: "નાનું (Nanu)" }, Small: { t: "નાનું (Nanu)", wrong: "મોટું (Motu)" }, Hot: { t: "ગરમ (Garam)", wrong: "ઠંડુ (Thandu)" }, Cold: { t: "ઠંડુ (Thandu)", wrong: "ગરમ (Garam)" }, Fast: { t: "ઝડપી (Zadpi)", wrong: "ધીમું (Dhimu)" }, Slow: { t: "ધીમું (Dhimu)", wrong: "ઝડપી (Zadpi)" }, Clean: { t: "સ્વચ્છ (Swachh)", wrong: "ગંદું (Gandu)" }, Dirty: { t: "ગંદું (Gandu)", wrong: "સ્વચ્છ (Swachh)" }, New: { t: "નવું (Navu)", wrong: "જૂનું (Junu)" },
  // Intermediate
  Beautiful: { t: "સુંદર (Sundar)", wrong: "કદરૂપું (Kadrupu)" }, Journey: { t: "મુસાફરી (Musafari)", wrong: "રોકાણ (Rokan)" }, Mountain: { t: "પર્વત (Parvat)", wrong: "નદી (Nadi)" }, River: { t: "નદી (Nadi)", wrong: "પર્વત (Parvat)" }, Computer: { t: "કમ્પ્યુટર (Computer)", wrong: "ચોપડી (Chopdi)" }, Office: { t: "ઓફિસ (Office)", wrong: "ઘર (Ghar)" }, Market: { t: "બજાર (Bazaar)", wrong: "શાળા (Shala)" }, Library: { t: "પુસ્તકાલય (Pustakalay)", wrong: "દુકાન (Dukan)" }, Window: { t: "બારી (Bari)", wrong: "દરવાજો (Darvajo)" }, Picture: { t: "ચિત્ર (Chitra)", wrong: "અવાજ (Awaaz)" }, Street: { t: "શેરી (Sheri)", wrong: "છત (Chhat)" }, Village: { t: "ગામ (Gaam)", wrong: "શહેર (Shehar)" }, City: { t: "શહેર (Shehar)", wrong: "ગામ (Gaam)" }, Music: { t: "સંગીત (Sangeet)", wrong: "ઘોંઘાટ (Ghonghat)" }, Garden: { t: "બગીચો (Bagicho)", wrong: "ઓરડો (Ordo)" },
  Family: { t: "કુટુંબ (Kutumb)", wrong: "એકલું (Eklu)" }, School: { t: "શાળા (Shala)", wrong: "ઘર (Ghar)" }, Animal: { t: "પ્રાણી (Prani)", wrong: "માણસ (Manas)" }, Bird: { t: "પક્ષી (Pakshi)", wrong: "પ્રાણી (Prani)" }, Color: { t: "રંગ (Rang)", wrong: "સાદું (Sadu)" }, Morning: { t: "સવાર (Savar)", wrong: "સાંજ (Sanj)" }, Evening: { t: "સાંજ (Sanj)", wrong: "સવાર (Savar)" }, Summer: { t: "ઉનાળો (Unalo)", wrong: "શિયાળો (Shiyalo)" }, Winter: { t: "શિયાળો (Shiyalo)", wrong: "ઉનાળો (Unalo)" }, Work: { t: "કામ (Kaam)", wrong: "આરામ (Aaram)" }, Rest: { t: "આરામ (Aaram)", wrong: "કામ (Kaam)" }, Question: { t: "પ્રશ્ન (Prashn)", wrong: "જવાબ (Jawab)" }, Answer: { t: "જવાબ (Jawab)", wrong: "પ્રશ્ન (Prashn)" }, Love: { t: "પ્રેમ (Prem)", wrong: "નફરત (Nafrat)" }, Peace: { t: "શાંતિ (Shanti)", wrong: "યુદ્ધ (Yuddh)" },
  // Advanced
  Environment: { t: "પર્યાવરણ (Paryavaran)", wrong: "પ્રદૂષણ (Pradushan)" }, Responsibility: { t: "જવાબદારી (Javabdari)", wrong: "સ્વતંત્રતા (Swatantrata)" }, Philosophy: { t: "તત્વજ્ઞાન (Tatvagnan)", wrong: "વિજ્ઞાન (Vignan)" }, Architecture: { t: "વાસ્તુકલા (Vastukala)", wrong: "ચિત્રકલા (Chitrakala)" }, Literature: { t: "સાહિત્ય (Sahitya)", wrong: "ગણિત (Ganit)" }, Government: { t: "સરકાર (Sarkar)", wrong: "જનતા (Janta)" }, Economy: { t: "અર્થતંત્ર (Arthtantra)", wrong: "સંસ્કૃતિ (Sanskriti)" }, Technology: { t: "ટેકનોલોજી (Technology)", wrong: "ઇતિહાસ (Itihas)" }, Psychology: { t: "મનોવિજ્ઞાન (Manovignan)", wrong: "ભૂગોળ (Bhugol)" }, Democracy: { t: "લોકશાહી (Lokshahi)", wrong: "સરમુખત્યારશાહી (Sarmukhtyarshahi)" }, Universe: { t: "બ્રહ્માંડ (Brahmand)", wrong: "પૃથ્વી (Prithvi)" }, Symphony: { t: "સિમ્ફની (Symphony)", wrong: "ઘોંઘાટ (Ghonghat)" }, Evolution: { t: "ઉત્ક્રાંતિ (Utkranti)", wrong: "પતન (Patan)" }, Revolution: { t: "ક્રાંતિ (Kranti)", wrong: "શાંતિ (Shanti)" }, Constitution: { t: "બંધારણ (Bandharan)", wrong: "નિયમ (Niyam)" },
  Independence: { t: "સ્વતંત્રતા (Swatantrata)", wrong: "ગુલામી (Gulami)" }, Equality: { t: "સમાનતા (Samanta)", wrong: "અસમાનતા (Asamanta)" }, Justice: { t: "ન્યાય (Nyay)", wrong: "અન્યાય (Anyay)" }, Education: { t: "શિક્ષણ (Shikshan)", wrong: "અજ્ઞાન (Agyan)" }, Success: { t: "સફળતા (Safalta)", wrong: "નિષ્ફળતા (Nishfalta)" }, Failure: { t: "નિષ્ફળતા (Nishfalta)", wrong: "સફળતા (Safalta)" }, Harmony: { t: "સંવાદિતા (Sanvadita)", wrong: "વિવાદ (Vivad)" }, Conflict: { t: "સંઘર્ષ (Sangharsh)", wrong: "શાંતિ (Shanti)" }, Tradition: { t: "પરંપરા (Parampara)", wrong: "આધુનિકતા (Aadhunikta)" }, Culture: { t: "સંસ્કૃતિ (Sanskriti)", wrong: "અશિષ્ટતા (Ashishtata)" }, Imagination: { t: "કલ્પના (Kalpana)", wrong: "વાસ્તવિકતા (Vastvikta)" }, Reality: { t: "વાસ્તવિકતા (Vastvikta)", wrong: "કલ્પના (Kalpana)" }, Confidence: { t: "આત્મવિશ્વાસ (Aatmavishwas)", wrong: "શંકા (Shanka)" }, Doubt: { t: "શંકા (Shanka)", wrong: "વિશ્વાસ (Vishwas)" }, Wisdom: { t: "ડહાપણ (Dahapan)", wrong: "મૂર્ખતા (Moorkhata)" }
};

const getDict = (lang: string) => {
  if (lang === "Marathi") return MARATHI_DICT;
  if (lang === "Gujarati") return GUJARATI_DICT;
  return HINDI_DICT;
};

export function getThisThatData(lang: string, level: string, seed: number): ThisThatQuestion[] {
  const dict = getDict(lang);
  const words = WORDS[level as keyof typeof WORDS] || WORDS.Beginner;
  
  // Rotation logic: Select exactly 5 items based on the day seed
  const ITEMS_PER_DAY = 5;
  const startIndex = (seed * ITEMS_PER_DAY) % words.length;
  
  const dailyWords = [];
  for (let i = 0; i < ITEMS_PER_DAY; i++) {
    dailyWords.push(words[(startIndex + i) % words.length]);
  }
  
  return dailyWords.map((w, index) => {
    const isA = (seed + index) % 2 === 0;
    return {
      id: index + 1,
      english: w,
      optionA: isA ? dict[w].t : dict[w].wrong,
      optionB: isA ? dict[w].wrong : dict[w].t,
      answer: isA ? "A" : "B"
    };
  });
}

export function getVocabData(lang: string, level: string, seed: number): VocabWord[] {
  const dict = getDict(lang);
  const words = WORDS[level as keyof typeof WORDS] || WORDS.Beginner;
  
  // Rotation logic: Select exactly 5 items based on the day seed
  const ITEMS_PER_DAY = 5;
  const startIndex = (seed * ITEMS_PER_DAY) % words.length;
  
  const dailyWords = [];
  for (let i = 0; i < ITEMS_PER_DAY; i++) {
    dailyWords.push(words[(startIndex + i) % words.length]);
  }
  
  return dailyWords.map(w => ({
    word: w,
    translation: dict[w].t,
    example: `This is an example sentence for ${w} in ${lang}.` // Simplified mock
  }));
}

// 30 Chronology sentences template
const SENTENCE_TEMPLATES = [
  { eng: "I eat an apple", hi: ["मैं", "सेब", "खाता", "हूँ"], mr: ["मी", "सफरचंद", "खातो"], gu: ["હું", "સફરજન", "ખાઉં", "છું"] },
  { eng: "She is reading a book", hi: ["वह", "किताब", "पढ़", "रही", "है"], mr: ["ती", "पुस्तक", "वाचत", "आहे"], gu: ["તેણી", "ચોપડી", "વાંચી", "રહી", "છે"] },
  { eng: "They play football", hi: ["वे", "फुटबॉल", "खेलते", "हैं"], mr: ["ते", "फुटबॉल", "खेळतात"], gu: ["તેઓ", "ફૂટબોલ", "રમે", "છે"] },
  { eng: "He goes to school", hi: ["वह", "स्कूल", "जाता", "है"], mr: ["तो", "शाळेत", "जातो"], gu: ["તે", "શાળાએ", "જાય", "છે"] },
  { eng: "We drink water", hi: ["हम", "पानी", "पीते", "हैं"], mr: ["आम्ही", "पाणी", "पितो"], gu: ["અમે", "પાણી", "પીએ", "છીએ"] },
  { eng: "The sun is shining", hi: ["सूरज", "चमक", "रहा", "है"], mr: ["सूर्य", "प्रकाशत", "आहे"], gu: ["સૂર્ય", "પ્રકાશી", "રહ્યો", "છે"] },
  { eng: "I love music", hi: ["मुझे", "संगीत", "पसंद", "है"], mr: ["मला", "संगीत", "आवडते"], gu: ["મને", "સંગીત", "ગમે", "છે"] },
  { eng: "The bird flies", hi: ["पक्षी", "उड़ता", "है"], mr: ["पक्षी", "उडतो"], gu: ["પક્ષી", "ઉડે", "છે"] },
  { eng: "She writes a letter", hi: ["वह", "पत्र", "लिखती", "है"], mr: ["ती", "पत्र", "लिहिते"], gu: ["તેણી", "પત્ર", "લખે", "છે"] },
  { eng: "He is my friend", hi: ["वह", "मेरा", "दोस्त", "है"], mr: ["तो", "माझा", "मित्र", "आहे"], gu: ["તે", "મારો", "મિત્ર", "છે"] },
  { eng: "We live in a house", hi: ["हम", "घर", "में", "रहते", "हैं"], mr: ["आम्ही", "घरात", "राहतो"], gu: ["અમે", "ઘરમાં", "રહીએ", "છીએ"] },
  { eng: "The car is fast", hi: ["गाड़ी", "तेज़", "है"], mr: ["गाडी", "वेगवान", "आहे"], gu: ["ગાડી", "ઝડપી", "છે"] },
  { eng: "I have a cat", hi: ["मेरे", "पास", "एक", "बिल्ली", "है"], mr: ["माझ्याकडे", "एक", "मांजर", "आहे"], gu: ["મારી", "પાસે", "એક", "બિલાડી", "છે"] },
  { eng: "You are happy", hi: ["तुम", "खुश", "हो"], mr: ["तू", "आनंदी", "आहेस"], gu: ["તું", "ખુશ", "છે"] },
  { eng: "They cook food", hi: ["वे", "खाना", "पकाते", "हैं"], mr: ["ते", "जेवण", "बनवतात"], gu: ["તેઓ", "જમવાનું", "બનાવે", "છે"] },
  { eng: "I want to sleep", hi: ["मैं", "सोना", "चाहता", "हूँ"], mr: ["मला", "झोपायचे", "आहे"], gu: ["મારે", "સૂવું", "છે"] },
  { eng: "This is a beautiful flower", hi: ["यह", "एक", "सुंदर", "फूल", "है"], mr: ["हे", "एक", "सुंदर", "फूल", "आहे"], gu: ["આ", "એક", "સુંદર", "ફૂલ", "છે"] },
  { eng: "He works in an office", hi: ["वह", "एक", "कार्यालय", "में", "काम", "करता", "है"], mr: ["तो", "कार्यालयात", "काम", "करतो"], gu: ["તે", "ઓફિસમાં", "કામ", "કરે", "છે"] },
  { eng: "They are my parents", hi: ["वे", "मेरे", "माता-पिता", "हैं"], mr: ["ते", "माझे", "पालक", "आहेत"], gu: ["તેઓ", "મારા", "માતાપિતા", "છે"] },
  { eng: "We will go tomorrow", hi: ["हम", "कल", "जाएंगे"], mr: ["आम्ही", "उद्या", "जाऊ"], gu: ["અમે", "કાલે", "જઈશું"] },
  { eng: "Where is the station?", hi: ["स्टेशन", "कहाँ", "है?"], mr: ["स्टेशन", "कुठे", "आहे?"], gu: ["સ્ટેશન", "ક્યાં", "છે?"] },
  { eng: "It is raining outside", hi: ["बाहर", "बारिश", "हो", "रही", "है"], mr: ["बाहेर", "पाऊस", "पडत", "आहे"], gu: ["બહાર", "વરસાદ", "પડી", "રહ્યો", "છે"] },
  { eng: "I am very hungry", hi: ["मुझे", "बहुत", "भूख", "लगी", "है"], mr: ["मला", "खूप", "भूक", "लागली", "आहे"], gu: ["મને", "ખૂબ", "ભૂખ", "લાગી", "છે"] },
  { eng: "Please give me water", hi: ["कृपया", "मुझे", "पानी", "दें"], mr: ["कृपया", "मला", "पाणी", "द्या"], gu: ["કૃપા", "કરીને", "મને", "પાણી", "આપો"] },
  { eng: "What is your name?", hi: ["तुम्हारा", "नाम", "क्या", "है?"], mr: ["तुझे", "नाव", "काय", "आहे?"], gu: ["તમારું", "નામ", "શું", "છે?"] },
  { eng: "She is my sister", hi: ["वह", "मेरी", "बहन", "है"], mr: ["ती", "माझी", "बहीण", "आहे"], gu: ["તેણી", "મારી", "બહેન", "છે"] },
  { eng: "The food is delicious", hi: ["खाना", "स्वादिष्ट", "है"], mr: ["जेवण", "चविष्ट", "आहे"], gu: ["જમવાનું", "સ્વાદિષ્ટ", "છે"] },
  { eng: "I like to read", hi: ["मुझे", "पढ़ना", "पसंद", "है"], mr: ["मला", "वाचायला", "आवडते"], gu: ["મને", "વાંચવું", "ગમે", "છે"] },
  { eng: "He is running fast", hi: ["वह", "तेज़", "दौड़", "रहा", "है"], mr: ["तो", "वेगात", "धावत", "आहे"], gu: ["તે", "ઝડપથી", "દોડી", "રહ્યો", "છે"] },
  { eng: "They bought a new car", hi: ["उन्होंने", "एक", "नई", "गाड़ी", "खरीदी"], mr: ["त्यांनी", "एक", "नवीन", "गाडी", "खरेदी", "केली"], gu: ["તેમણે", "એક", "નવી", "ગાડી", "ખરીદી"] }
];

export function getChronologyData(lang: string, level: string, seed: number): ChronologyQuestion[] {
  // Rotation logic: Select exactly 5 items based on the day seed
  const ITEMS_PER_DAY = 5;
  const startIndex = (seed * ITEMS_PER_DAY) % SENTENCE_TEMPLATES.length;
  
  const dailyTemplates = [];
  for (let i = 0; i < ITEMS_PER_DAY; i++) {
    dailyTemplates.push(SENTENCE_TEMPLATES[(startIndex + i) % SENTENCE_TEMPLATES.length]);
  }

  return dailyTemplates.map((t, idx) => {
    let rawWords: string[] = [];
    if (lang === "Marathi") rawWords = t.mr;
    else if (lang === "Gujarati") rawWords = t.gu;
    else rawWords = t.hi;

    const words = rawWords.map((w, i) => ({ id: i + 1, text: w }));
    const correctOrder = words.map(w => w.id);
    
    // In actual game, the available words are displayed, 
    // the user clicks them to build the sentence in `correctOrder`
    return {
      english: t.eng,
      words: words,
      correctOrder: correctOrder
    };
  });
}
