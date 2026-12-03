// ========================================================
// SCHEME SPOT - MULTILINGUAL MASTER SCHEMES REPOSITORY
// Languages: English (en), Tamil (ta), Hindi (hi), Malayalam (ml)
// ========================================================

export const MasterSchemesDB = (() => {
  // All 36 Jurisdictions
  const statesList = {
    en: [
      "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
      "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
      "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
      "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
      "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
      "Uttar Pradesh", "Uttarakhand", "West Bengal",
      "Andaman and Nicobar", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu",
      "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
    ],
    ta: [
      "ஆந்திரப் பிரதேசம்", "அருணாச்சலப் பிரதேசம்", "அசாம்", "பீகார்", "சத்தீஸ்கர்",
      "கோவா", "குஜராத்", "ஹரியானா", "இமாச்சலப் பிரதேசம்", "ஜார்கண்ட்",
      "கர்நாடகா", "கேரளா", "மத்தியப் பிரதேசம்", "மகாராஷ்டிரா", "மணிப்பூர்",
      "மேகாலயா", "மிசோரம்", "நாகாலாந்து", "ஒடிசா", "பஞ்சாப்",
      "ராஜஸ்தான்", "சிக்கிம்", "தமிழ்நாடு", "தெலுங்கானா", "திரிபுரா",
      "உத்தரப் பிரதேசம்", "உத்தரகாண்ட்", "மேற்கு வங்காளம்",
      "அந்தமான் நிக்கோபார்", "சண்டிகர்", "தாத்ரா நகர் ஹவேலி & டாமன் டையூ",
      "டெல்லி", "ஜம்மு காஷ்மீர்", "லடாக்", "லட்சத்தீவு", "புதுச்சேரி"
    ],
    hi: [
      "आंध्र प्रदेश", "अरुणाचल प्रदेश", "असम", "बिहार", "छत्तीसगढ़",
      "गोवा", "गुजरात", "हरियाणा", "हिमाचल प्रदेश", "झारखंड",
      "कर्नाटक", "केरल", "मध्य प्रदेश", "महाराष्ट्र", "मणिपुर",
      "मेघालय", "मिजोरम", "नागालैंड", "ओडिशा", "पंजाब",
      "राजस्थान", "सिक्किम", "तमिलनाडु", "तेलंगाना", "त्रिपुरा",
      "उत्तर प्रदेश", "उत्तराखंड", "पश्चिम बंगाल",
      "अंडमान और निकोबार", "चंडीगढ़", "दादरा और नगर हवेली एवं दमन और दीव",
      "दिल्ली", "जम्मू और कश्मीर", "लद्दाख", "लक्षद्वीप", "पुडुचेरी"
    ],
    ml: [
      "ആന്ധ്രാപ്രദേശ്", "അരുണാചൽ പ്രദേശ്", "അസം", "ബിഹാർ", "ഛത്തീസ്ഗഡ്",
      "ഗോവ", "ഗുജറാത്ത്", "ഹരിയാന", "ഹിമാചൽ പ്രദേശ്", "ജാർഖണ്ഡ്",
      "കർണാടക", "കേരളം", "മധ്യപ്രദേശ്", "മഹാരാഷ്ട്ര", "മണിപ്പൂർ",
      "മേഘാലയ", "മിസോറാം", "നാഗാലാൻഡ്", "ഒഡീഷ", "പഞ്ചാബ്",
      "രാജസ്ഥാൻ", "സിക്കിം", "തമിഴ്നാട്", "തെലങ്കാന", "ത്രിപുര",
      "ഉത്തർപ്രദേശ്", "ഉത്തരാഖണ്ഡ്", "പശ്ചിമ ബംഗാൾ",
      "ആൻഡമാൻ നിക്കോബാർ", "ചണ്ഡീഗഡ്", "ദാദ്ര നഗർ ഹവേലി & ദാമൻ ദിയു",
      "ഡൽഹി", "ജമ്മു കശ്മീർ", "ലഡാക്ക്", "ലക്ഷദ്വീപ്", "പുതുച്ചേരി"
    ]
  };

  // Central Flagship Schemes (Multilingual)
  const centralSchemesData = {
    en: [
      {
        id: "pmis-2024",
        title: "Prime Minister's Internship Scheme (PMIS)",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "All",
        maxIncome: 800000,
        ministry: "Ministry of Corporate Affairs",
        summary: "1-year corporate internship across top 500 companies with real corporate experience and mentorship.",
        benefits: "₹5,000/month allowance + ₹6,000 one-time incidentals grant credited via DBT.",
        officialUrl: "https://pminternship.mca.gov.in"
      },
      {
        id: "pm-suryaghar",
        title: "PM Surya Ghar: Muft Bijli Yojana",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "Ministry of New and Renewable Energy",
        summary: "Rooftop solar installation subsidy delivering up to 300 units of free clean power monthly.",
        benefits: "Direct government capital subsidy up to ₹78,000 + grid feed-in revenue.",
        officialUrl: "https://pmsuryaghar.gov.in"
      },
      {
        id: "ab-pmjay",
        title: "Ayushman Bharat - PM Jan Arogya Yojana (AB-PMJAY)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 500000,
        ministry: "National Health Authority",
        summary: "World's largest public health insurance shield providing cashless tertiary treatment in empanelled hospitals.",
        benefits: "Cashless secondary and tertiary hospitalization cover up to ₹5,00,000 per family per year.",
        officialUrl: "https://pmjay.gov.in"
      },
      {
        id: "pm-kisan",
        title: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
        level: "Central",
        state: "All India",
        category: "Farmers",
        caste: "All",
        maxIncome: 9999999,
        ministry: "Ministry of Agriculture & Farmers Welfare",
        summary: "Direct income security assistance for landholding agricultural families across all states.",
        benefits: "₹6,000 per year delivered in 3 equal installments of ₹2,000 via DBT.",
        officialUrl: "https://pmkisan.gov.in"
      },
      {
        id: "pmay-urban",
        title: "Pradhan Mantri Awas Yojana (PMAY-Urban 2.0)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 900000,
        ministry: "Ministry of Housing and Urban Affairs",
        summary: "Interest subsidy and direct financial assistance for constructing affordable pucca houses.",
        benefits: "Subsidy grant up to ₹2.5 Lakhs on home construction or loan interest.",
        officialUrl: "https://pmay-urban.gov.in"
      },
      {
        id: "pm-mudra",
        title: "Pradhan Mantri MUDRA Yojana (PMMY)",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "Ministry of Finance",
        summary: "Collateral-free institutional micro-credit for non-corporate micro/small enterprises.",
        benefits: "Collateral-free business loans up to ₹20 Lakhs across Shishu, Kishore, and Tarun tiers.",
        officialUrl: "https://www.mudra.org.in"
      },
      {
        id: "pm-vishwakarma",
        title: "PM Vishwakarma Kaushal Samman",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "Ministry of MSME",
        summary: "Skill upgradation, digital incentives, and loan support for 18 traditional artisan and craft trades.",
        benefits: "₹15,000 toolkit grant + ₹500/day training stipend + loans up to ₹3 Lakhs at 5% interest.",
        officialUrl: "https://pmvishwakarma.gov.in"
      },
      {
        id: "nsp-post-matric",
        title: "Post-Matric Scholarship for SC/ST/OBC Students",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "SC/ST/OBC",
        maxIncome: 250000,
        ministry: "Ministry of Social Justice & Empowerment",
        summary: "Financial assistance for marginalized youth pursuing higher degree and professional education.",
        benefits: "100% compulsory tuition fee waiver + monthly living maintenance allowances.",
        officialUrl: "https://scholarships.gov.in"
      }
    ],
    ta: [
      {
        id: "pmis-2024",
        title: "பிரதம மந்திரி இன்டர்ன்ஷிப் திட்டம் (PMIS)",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "All",
        maxIncome: 800000,
        ministry: "கார்ப்பரேட் விவகார அமைச்சகம்",
        summary: "இந்தியாவின் முன்னணி 500 நிறுவனங்களில் 1 வருட கார்ப்பரேட் பயிற்சி மற்றும் நேரடி அனுபவம்.",
        benefits: "மாதம் ₹5,000 உதவித்தொகை + ஒரு முறை ₹6,000 நேரடி வங்கிப் பரிமாற்றம் (DBT).",
        officialUrl: "https://pminternship.mca.gov.in"
      },
      {
        id: "pm-suryaghar",
        title: "பிஎம் சூர்யா கர்: இலவச மின்சார திட்டம்",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "புதிய மற்றும் புதுப்பிக்கத்தக்க எரிசக்தி அமைச்சகம்",
        summary: "மாதம் 300 யூனிட் வரை இலவச மின்சாரம் வழங்கும் கூரை சூரிய ஒளி மின்சார மானியம்.",
        benefits: "ரூ. 78,000 வரை நேரடி அரசு மானியம் + கூடுதல் மின்சார விற்பனை வருவாய்.",
        officialUrl: "https://pmsuryaghar.gov.in"
      },
      {
        id: "ab-pmjay",
        title: "ஆயுஷ்மான் பாரத் - பிரதம மந்திரி ஜன் ஆரோக்கிய திட்டம் (AB-PMJAY)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 500000,
        ministry: "தேசிய சுகாதார ஆணையம்",
        summary: "அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் ரொக்கமில்லா சிகிச்சை வழங்கும் உலகின் மிகப்பெரிய சுகாதார காப்பீடு.",
        benefits: "குடும்பத்திற்கு ஆண்டுக்கு ₹5,00,000 வரை இலவச மருத்துவ சிகிச்சை காப்பீடு.",
        officialUrl: "https://pmjay.gov.in"
      },
      {
        id: "pm-kisan",
        title: "பிரதம மந்திரி கிசான் சம்மான் நிதி (PM-KISAN)",
        level: "Central",
        state: "All India",
        category: "Farmers",
        caste: "All",
        maxIncome: 9999999,
        ministry: "விவசாயம் மற்றும் உழவர் நலத்துறை அமைச்சகம்",
        summary: "விவசாய நிலம் வைத்துள்ள விவசாய குடும்பங்களுக்கான நேரடி வருமான ஆதரவு உதவித்தொகை.",
        benefits: "ஆண்டுக்கு ₹6,000 (3 தவணைகளில் தலா ₹2,000 வீதம் DBT மூலம் வழங்கப்படுகிறது).",
        officialUrl: "https://pmkisan.gov.in"
      },
      {
        id: "pmay-urban",
        title: "பிரதம மந்திரி ஆவாஸ் திட்டம் (PMAY-நகர்ப்புறம் 2.0)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 900000,
        ministry: "வீட்டுவசதி மற்றும் நகர்ப்புற விவகாரங்கள் அமைச்சகம்",
        summary: "மலிவு விலையில் கான்கிரீட் வீடுகள் கட்ட வட்டி மானியம் மற்றும் நேரடி நிதி உதவி.",
        benefits: "வீடு கட்டுதல் அல்லது வீட்டுக் கடன் வட்டியில் ₹2.5 லட்சம் வரை அரசு மானியம்.",
        officialUrl: "https://pmay-urban.gov.in"
      },
      {
        id: "pm-mudra",
        title: "பிரதம மந்திரி முத்ரா யோஜனா (PMMY)",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "நிதி அமைச்சகம்",
        summary: "சிறு மற்றும் குறு தொழில் முனைவோருக்கு பிணையில்லா வங்கி தொழில் கடன் உதவி.",
        benefits: "சிஷு, கிஷோர் மற்றும் தருண் பிரிவுகளில் பிணையமில்லாமல் ₹20 லட்சம் வரை தொழில் கடன்.",
        officialUrl: "https://www.mudra.org.in"
      },
      {
        id: "pm-vishwakarma",
        title: "பிஎம் விஸ்வகர்மா திட்டம்",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "MSME அமைச்சகம்",
        summary: "18 பாரம்பரிய கைவினை கலைஞர்களுக்கான திறன் மேம்பாடு, நவீன உபகரணங்கள் மற்றும் கடன் உதவி.",
        benefits: "₹15,000 கருவி மானியம் + நாளொன்றுக்கு ₹500 உதவித்தொகை + 5% வட்டியில் ₹3 லட்சம் வரை கடன்.",
        officialUrl: "https://pmvishwakarma.gov.in"
      },
      {
        id: "nsp-post-matric",
        title: "SC/ST/OBC மாணவர்களுக்கான போஸ்ட்-மெட்ரிக் கல்வி உதவித்தொகை",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "SC/ST/OBC",
        maxIncome: 250000,
        ministry: "சமூக நீதி மற்றும் அதிகாரமளித்தல் அமைச்சகம்",
        summary: "கல்லூரி மற்றும் உயர்கல்வி பயிலும் நலிவடைந்த பிரிவு மாணவர்களுக்கான கல்விக் கட்டண நிதி உதவி.",
        benefits: "முழு கல்விக் கட்டண விலக்கு + மாதாந்திர பராமரிப்பு படித்தொகை.",
        officialUrl: "https://scholarships.gov.in"
      }
    ],
    hi: [
      {
        id: "pmis-2024",
        title: "प्रधानमंत्री इंटर्नशिप योजना (PMIS)",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "All",
        maxIncome: 800000,
        ministry: "कॉर्पोरेट कार्य मंत्रालय",
        summary: "शीर्ष 500 कंपनियों में 1 वर्ष की कॉर्पोरेट इंटर्नशिप और वास्तविक कार्य अनुभव।",
        benefits: "₹5,000 प्रति माह वजीफा + ₹6,000 एकमुश्त आकस्मिक सहायता सीधे बैंक खाते में।",
        officialUrl: "https://pminternship.mca.gov.in"
      },
      {
        id: "pm-suryaghar",
        title: "पीएम सूर्य घर: मुफ्त बिजली योजना",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "नवीन और नवीकरणीय ऊर्जा मंत्रालय",
        summary: "प्रति माह 300 यूनिट तक मुफ्त बिजली प्रदान करने वाली रूफटॉप सोलर सब्सिडी योजना।",
        benefits: "₹78,000 तक की सीधी सरकारी सब्सिडी + अतिरिक्त सौर ऊर्जा की ग्रिड बिक्री।",
        officialUrl: "https://pmsuryaghar.gov.in"
      },
      {
        id: "ab-pmjay",
        title: "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (AB-PMJAY)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 500000,
        ministry: "राष्ट्रीय स्वास्थ्य प्राधिकरण",
        summary: "सूचीबद्ध अस्पतालों में कैशलेस इलाज प्रदान करने वाला विश्व का सबसे बड़ा स्वास्थ्य बीमा कवच।",
        benefits: "प्रति वर्ष प्रति परिवार ₹5,00,000 तक का मुफ्त कैशलेस स्वास्थ्य उपचार।",
        officialUrl: "https://pmjay.gov.in"
      },
      {
        id: "pm-kisan",
        title: "प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)",
        level: "Central",
        state: "All India",
        category: "Farmers",
        caste: "All",
        maxIncome: 9999999,
        ministry: "कृषि एवं किसान कल्याण मंत्रालय",
        summary: "सभी राज्यों के भूमिधारक कृषक परिवारों के लिए प्रत्यक्ष आय सुरक्षा सहायता।",
        benefits: "₹6,000 प्रति वर्ष (₹2,000 की 3 समान किस्तों में डीबीटी द्वारा अंतरित)।",
        officialUrl: "https://pmkisan.gov.in"
      },
      {
        id: "pmay-urban",
        title: "प्रधानमंत्री आवास योजना (PMAY-शहरी 2.0)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 900000,
        ministry: "आवासन और शहरी कार्य मंत्रालय",
        summary: "किफायती पक्के मकानों के निर्माण हेतु ब्याज सब्सिडी और सीधी आर्थिक सहायता।",
        benefits: "मकान निर्माण या गृह ऋण ब्याज पर ₹2.5 लाख तक की सीधी सरकारी सब्सिडी।",
        officialUrl: "https://pmay-urban.gov.in"
      },
      {
        id: "pm-mudra",
        title: "प्रधानमंत्री मुद्रा योजना (PMMY)",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "वित्त मंत्रालय",
        summary: "सूक्ष्म एवं लघु उद्यमों के विस्तार हेतु संपार्श्विक-मुक्त (बिना गारंटी) ऋण सहायता।",
        benefits: "शिशु, किशोर और तरुण श्रेणियों में बिना किसी गारंटी के ₹20 लाख तक का व्यापारिक ऋण।",
        officialUrl: "https://www.mudra.org.in"
      },
      {
        id: "pm-vishwakarma",
        title: "पीएम विश्वकर्मा कौशल सम्मान योजना",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय",
        summary: "18 पारंपरिक कारीगरों एवं शिल्पकारों के लिए कौशल उन्नयन और रियायती ऋण सहायता।",
        benefits: "₹15,000 टूलकिट अनुदान + ₹500 प्रतिदिन प्रशिक्षण वजीफा + 5% ब्याज पर ₹3 लाख तक का ऋण।",
        officialUrl: "https://pmvishwakarma.gov.in"
      },
      {
        id: "nsp-post-matric",
        title: "अनुसूचित जाति/जनजाति/ओबीसी छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "SC/ST/OBC",
        maxIncome: 250000,
        ministry: "सामाजिक न्याय और अधिकारिता मंत्रालय",
        summary: "कॉलेज एवं उच्च डिग्री शिक्षा प्राप्त करने वाले छात्रों के लिए अनिवार्य शिक्षण शुल्क सहायता।",
        benefits: "100% अनिवार्य कॉलेज ट्यूशन फीस प्रतिपूर्ति + मासिक रखरखाव भत्ता।",
        officialUrl: "https://scholarships.gov.in"
      }
    ],
    ml: [
      {
        id: "pmis-2024",
        title: "പ്രധാനമന്ത്രി ഇന്റേൺഷിപ്പ് പദ്ധതി (PMIS)",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "All",
        maxIncome: 800000,
        ministry: "കോർപ്പറേറ്റ് കാര്യ മന്ത്രാലയം",
        summary: "രാജ്യത്തെ മികച്ച 500 കമ്പനികളിൽ 1 വർഷത്തെ പരിശീലനവും തത്സമയ പ്രവൃത്തിപരിചയവും.",
        benefits: "പ്രതിമാസം ₹5,000 സ്റ്റൈപ്പൻഡ് + ₹6,000 ഒറ്റത്തവണ ഗ്രാന്റ് ബാങ്കിലേക്ക് നേരിട്ട്.",
        officialUrl: "https://pminternship.mca.gov.in"
      },
      {
        id: "pm-suryaghar",
        title: "പിഎം സൂര്യ ഘർ: സൗജന്യ സൗരോർജ്ജ പദ്ധതി",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "പുതിയതും പുനരുപയോഗിക്കാവുന്നതുമായ ഊർജ്ജ മന്ത്രാലയം",
        summary: "പ്രതിമാസം 300 യൂണിറ്റ് വരെ സൗജന്യ വൈദ്യുതി നൽകുന്ന റൂഫ്‌ടോപ്പ് സോളാർ സബ്‌സിഡി.",
        benefits: "₹78,000 വരെ സർക്കാർ സബ്‌സിഡി + അധിക വൈദ്യുതി വിറ്റഴിച്ചുള്ള വരുമാനം.",
        officialUrl: "https://pmsuryaghar.gov.in"
      },
      {
        id: "ab-pmjay",
        title: "ആയുഷ്മാൻ ഭാരത് - പിഎം ജൻ ആരോഗ്യ യോജന (AB-PMJAY)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 500000,
        ministry: "ദേശീയ ആരോഗ്യ അതോറിറ്റി",
        summary: "അംഗീകൃത ആശുപത്രികളിൽ സൗജന്യ കിടത്തിച്ചികിത്സ നൽകുന്ന സമഗ്ര ആരോഗ്യ ഇൻഷുറൻസ് പരിരക്ഷ.",
        benefits: "പ്രതിവർഷം കുടുംബത്തിന് 5 ലക്ഷം രൂപ വരെ സൗജന്യ ചികിത്സാ പരിരക്ഷ.",
        officialUrl: "https://pmjay.gov.in"
      },
      {
        id: "pm-kisan",
        title: "പ്രധാനമന്ത്രി കിസാൻ സമ്മാൻ നിധി (PM-KISAN)",
        level: "Central",
        state: "All India",
        category: "Farmers",
        caste: "All",
        maxIncome: 9999999,
        ministry: "കാർഷിക-കർഷക ക്ഷേമ മന്ത്രാലയം",
        summary: "ഭൂവുടമകളായ കർഷക കുടുംബങ്ങൾക്ക് വർഷം തോറും നേരിട്ടുള്ള സാമ്പത്തിക സുരക്ഷാ സഹായം.",
        benefits: "വർഷത്തിൽ ₹6,000 (3 ഗഡുക്കളായി ₹2,000 വീതം ബാങ്ക് അക്കൗണ്ടിലേക്ക്).",
        officialUrl: "https://pmkisan.gov.in"
      },
      {
        id: "pmay-urban",
        title: "പ്രധാനമന്ത്രി ആവാസ് യോജന (PMAY-നഗരം 2.0)",
        level: "Central",
        state: "All India",
        category: "Women",
        caste: "All",
        maxIncome: 900000,
        ministry: "ഭവന-നഗരകാര്യ മന്ത്രാലയം",
        summary: "സാധാരണക്കാർക്ക് സുരക്ഷിതമായ കോൺക്രീറ്റ് വീട് നിർമ്മിക്കുന്നതിന് പലിശ സബ്‌സിഡി.",
        benefits: "വീട് നിർമ്മാണത്തിനോ ഭവനവായ്പക്കോ ₹2.5 ലക്ഷം രൂപ വരെ സർക്കാർ സബ്‌സിഡി.",
        officialUrl: "https://pmay-urban.gov.in"
      },
      {
        id: "pm-mudra",
        title: "പ്രധാനമന്ത്രി മുദ്ര യോജന (PMMY)",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "ധനകാര്യ മന്ത്രാലയം",
        summary: "ചെറുകിട വ്യവസായ സംരംഭകർക്ക് ഈടില്ലാതെ ലഭിക്കുന്ന ബാങ്ക് ബിസിനസ് വായ്പ.",
        benefits: "ഷിഷു, കിഷോർ, തരുൺ വിഭാഗങ്ങളിലായി ₹20 ലക്ഷം രൂപ വരെ ഈടില്ലാത്ത വായ്പ.",
        officialUrl: "https://www.mudra.org.in"
      },
      {
        id: "pm-vishwakarma",
        title: "പിഎം വിശ്വകർമ കൗശൽ സമ്മാൻ",
        level: "Central",
        state: "All India",
        category: "Entrepreneurs",
        caste: "All",
        maxIncome: 9999999,
        ministry: "എംഎസ്എംഇ മന്ത്രാലയം",
        summary: "18 പരമ്പരാഗത കരകൗശല വിദഗ്ധർക്കും തൊഴിലാളികൾക്കും നൈപുണ്യ പരിശീലനവും വായ്പയും.",
        benefits: "₹15,000 ടൂൾകിറ്റ് സഹായം + ₹500 പ്രതിദിന അലവൻസ് + 5% പലിശയിൽ ₹3 ലക്ഷം വായ്പ.",
        officialUrl: "https://pmvishwakarma.gov.in"
      },
      {
        id: "nsp-post-matric",
        title: "പോസ്റ്റ്-മെട്രിക് സ്കോളർഷിപ്പ് (SC/ST/OBC)",
        level: "Central",
        state: "All India",
        category: "Students",
        caste: "SC/ST/OBC",
        maxIncome: 250000,
        ministry: "സാമൂഹിക നീതി മന്ത്രാലയം",
        summary: "ഉന്നത വിദ്യാഭ്യാസത്തിനും ഡിഗ്രി പഠനത്തിനും നിർബന്ധിത ട്യൂഷൻ ഫീസ് റീഇംബേഴ്സ്മെന്റ്.",
        benefits: "100% ട്യൂഷൻ ഫീസ് ഇളവ് + പ്രതിമാസ ജീവിതച്ചെലവ് അലവൻസ്.",
        officialUrl: "https://scholarships.gov.in"
      }
    ]
  };

  // 15 Sectoral Templates Translated Across 4 Languages
  const regionalTemplates = {
    en: [
      { category: "Students", caste: "All", maxIncome: 400000, suffix: "Chief Minister Higher Education Fellowship", dept: "Dept of Higher Education", summary: "State scholarship granting tuition fee waivers, research stipends, and laptop assistance.", benefits: "₹25,000 annual scholarship grant + free civil service coaching." },
      { category: "Students", caste: "SC/ST/OBC", maxIncome: 250000, suffix: "Merit-cum-Means Post-Matric Degree Grant", dept: "Backward Classes Welfare Dept", summary: "Undergraduate tuition reimbursement and monthly study allowances for marginalized students.", benefits: "Full tuition reimbursement + ₹1,500 monthly living allowance." },
      { category: "Students", caste: "All", maxIncome: 800000, suffix: "Digital Student Free Laptop & Tablet Initiative", dept: "IT & Higher Education Dept", summary: "Equips final-year students with high-speed digital tablets and educational courseware.", benefits: "100% free digital computing tablet + 2 years high-speed data vouchers." },
      { category: "Students", caste: "All", maxIncome: 600000, suffix: "Youth Overseas Higher Studies Scholarship", dept: "Minority & Social Justice Directorate", summary: "Financial assistance for meritorious state scholars pursuing Master's and PhD programs abroad.", benefits: "Up to ₹20 Lakhs grant towards foreign university tuition and airfare." },

      { category: "Women", caste: "All", maxIncome: 250000, suffix: "Mahila Urimai Basic Livelihood Income Scheme", dept: "Women & Child Development", summary: "Direct monthly financial support deposited into bank accounts of female heads of households.", benefits: "₹1,200 to ₹1,500 monthly recurring DBT transfer." },
      { category: "Women", caste: "All", maxIncome: 500000, suffix: "Kanya Degree Graduation & Higher Study Incentive", dept: "Social Welfare Department", summary: "Cash award granted upon successful undergraduate graduation to encourage higher education.", benefits: "₹20,000 one-time graduation award + free state bus transport pass." },
      { category: "Women", caste: "SC/ST/OBC", maxIncome: 200000, suffix: "Women Self Help Group (SHG) Revolving Credit Fund", dept: "State Rural Livelihood Mission", summary: "Interest-free working credit lines and modern processing equipment grants for female cooperatives.", benefits: "₹50,000 revolving grant per SHG cooperative group." },
      { category: "Women", caste: "All", maxIncome: 800000, suffix: "Working Women Hostel & Safe Transit Subsidy", dept: "Urban Development & Women Welfare", summary: "Subsidized secure residential hostel stays and daily transit support for employed urban women.", benefits: "75% subsidized accommodation fees + safe shuttle access." },

      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "Solar Agri Pump & Micro-Drip Irrigation Subsidy", dept: "Dept of Agriculture & Water Resources", summary: "Equips agricultural land with automated solar submersible pumps and water-saving drip setups.", benefits: "70% capital equipment subsidy + free soil health testing." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "Farmer Crop Protection & Input Incentive Scheme", dept: "Agriculture Directorate", summary: "Direct input financial aid for acquiring high-yield certified seeds and organic bio-fertilizers.", benefits: "₹5,000 per acre direct agricultural input assistance." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "Dairy & High-Yield Livestock Cattle Subsidy", dept: "Animal Husbandry & Dairy Development", summary: "Direct subsidy grant to small farmers acquiring milch cows, buffaloes, or setting up dairy sheds.", benefits: "50% purchase grant on livestock + free veterinary care." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "Horticulture & Cold Chain Storage Subsidy", dept: "State Horticulture Mission", summary: "Assistance to fruit and vegetable growers to set up on-farm polyhouses and solar cold rooms.", benefits: "Up to 55% capital subsidy for greenhouses and pack houses." },

      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "Youth & First-Gen Entrepreneur Capital Subsidy", dept: "Dept of MSME & Industries", summary: "Capital margin money grant and interest rebate for young founders launching manufacturing units.", benefits: "25% capital margin subsidy up to ₹25 Lakhs + 3% interest relief." },
      { category: "Entrepreneurs", caste: "All", maxIncome: 300000, suffix: "Artisan & Traditional Crafts Livelihood Grant", dept: "Handloom, Handicrafts & Khadi Dept", summary: "Modern tooling kits, working raw materials, and exhibition access for registered craftsmen.", benefits: "₹10,000 raw material grant + subsidized credit up to ₹2 Lakhs." },
      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "Innovation Startup Seed Prototyping Fund", dept: "Dept of Information Technology & Science", summary: "Equity-free seed capital for college tech innovations and local startup prototypes.", benefits: "Up to ₹5,00,000 non-dilutive seed grant + free incubator space." }
    ],
    ta: [
      { category: "Students", caste: "All", maxIncome: 400000, suffix: "முதலமைச்சர் உயர்கல்வி உதவித்தொகை திட்டம்", dept: "உயர்கல்வித் துறை", summary: "மாணவர்களுக்கான கல்விக் கட்டண விலக்கு, ஆராய்ச்சி உதவித்தொகை மற்றும் மடிக்கணினி திட்டம்.", benefits: "ஆண்டுக்கு ₹25,000 கல்வி உதவித்தொகை + இலவச அரசு தேர்வு பயிற்சி." },
      { category: "Students", caste: "SC/ST/OBC", maxIncome: 250000, suffix: "பிற்படுத்தப்பட்டோர் பட்டப்படிப்பு உதவித்தொகை", dept: "பிற்படுத்தப்பட்டோர் நலத்துறை", summary: "இளங்கலை பயிலும் மாணவர்களுக்கு முழுக் கட்டணத் திருப்பிச் செலுத்துகை மற்றும் படித்தொகை.", benefits: "முழு கல்விக் கட்டண விலக்கு + மாதம் ₹1,500 மாதாந்திர உதவித்தொகை." },
      { category: "Students", caste: "All", maxIncome: 800000, suffix: "இலவச மடிக்கணினி & டேப்லெட் திட்டம்", dept: "தகவல் தொழில்நுட்பத் துறை", summary: "இறுதியாண்டு பயிலும் மாணவர்களுக்கு உயர்வேக நவீன கணினி டேப்லெட் மற்றும் பாடக்குறிப்புகள்.", benefits: "100% இலவச கணினி டேப்லெட் + 2 வருட இலவச அதிவேக இணைய வவுச்சர்." },
      { category: "Students", caste: "All", maxIncome: 600000, suffix: "வெளிநாட்டு உயர்கல்வி உதவித்தொகை திட்டம்", dept: "சமூக நீதி இயக்ககம்", summary: "வெளிநாடுகளில் முதுகலை மற்றும் முனைவர் பட்டப்படிப்பு பயில தேர்வு செய்யப்படும் மாணவர்களுக்கு நிதி உதவி.", benefits: "வெளிநாட்டு கல்வி கட்டணம் மற்றும் விமான பயணத்திற்கு ₹20 லட்சம் வரை மானியம்." },

      { category: "Women", caste: "All", maxIncome: 250000, suffix: "மகளிர் உரிமை மாதாந்திர வாழ்வாதார திட்டம்", dept: "சமூக நலம் & மகளிர் உரிமைத் துறை", summary: "குடும்பத் தலைவிகளுக்கு வழங்கப்படும் மாதாந்திர நேரடி வங்கி உதவித்தொகை (DBT).", benefits: "மாதம் ₹1,200 முதல் ₹1,500 வரை வங்கி கணக்கில் நேரடி வரவு." },
      { category: "Women", caste: "All", maxIncome: 500000, suffix: "மாணவிகள் பட்டப்படிப்பு ஊக்குவிப்பு தொகை திட்டம்", dept: "சமூக நலத்துறை", summary: "கல்லூரி பட்டப்படிப்பை வெற்றிகரமாக முடிக்கும் மாணவிகளுக்கு சிறப்பு ஊக்கத்தொகை.", benefits: "ரூ. 20,000 ரொக்க ஊக்கத்தொகை + இலவச அரசு பேருந்து பயண அட்டை." },
      { category: "Women", caste: "SC/ST/OBC", maxIncome: 200000, suffix: "மகளிர் சுயஉதவிக் குழு சுழல்நிதி கடன் திட்டம்", dept: "மாநில ஊரக வாழ்வாதார இயக்கம்", summary: "பெண்கள் சுயஉதவிக் குழுக்களுக்கு வட்டியில்லா சுழல்நிதி மற்றும் தொழிற்கருவி மானியம்.", benefits: "குழுவிற்கு ₹50,000 சுழல்நிதி மானியம் + உபகரண உதவி." },
      { category: "Women", caste: "All", maxIncome: 800000, suffix: "பணிபுரியும் பெண்கள் தங்கும் விடுதி & பயண மானியம்", dept: "நகர்ப்புற வளர்ச்சி & மகளிர் நலத்துறை", summary: "நகர்ப்புறங்களில் பணிபுரியும் பெண்களுக்கு பாதுகாப்பான தங்கும் விடுதி மற்றும் பேருந்து வசதி.", benefits: "75% மானியத்தில் பாதுகாப்பான தங்குமிடம் + இலவச பயண அட்டை." },

      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "சூரிய சக்தி விவசாய பம்ப் & சொட்டுநீர் பாசன மானியம்", dept: "வேளாண்மை மற்றும் நீர்வளத்துறை", summary: "விவசாய நிலங்களுக்கு சோலார் மோட்டார் பம்புகள் மற்றும் தானியங்கி சொட்டுநீர் பாசன வசதி.", benefits: "70% அரசு உபகரண மானியம் + இலவச மண் பரிசோதனை." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "பயிர் பாதுகாப்பு மற்றும் வேளாண் இடுபொருள் உதவி திட்டம்", dept: "வேளாண் துறை இயக்ககம்", summary: "உயர் விளைச்சல் தரும் சான்றளிக்கப்பட்ட விதைகள் மற்றும் இயற்கை உரங்களுக்கான நேரடி உதவித்தொகை.", benefits: "ஏக்கருக்கு ₹5,000 வேளாண் இடுபொருள் நேரடி மானியம்." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "கால்நடை வளர்ப்பு மற்றும் பால்பண்ணை மானிய திட்டம்", dept: "கால்நடை பராமரிப்பு & பால்வளத்துறை", summary: "கறவை மாடுகள், ஆடுகள் வாங்குவதற்கும் நவீன கொட்டகை அமைப்பதற்கும் மானியம்.", benefits: "கால்நடை வாங்குதலில் 50% அரசு மானியம் + இலவச கால்நடை மருத்துவம்." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "தோட்டக்கலை & குளிர்சாதன கிடங்கு மானியத் திட்டம்", dept: "மாநில தோட்டக்கலை இயக்கம்", summary: "காய்கறி, பழ விவசாயிகள் பசுமைக்குடில் மற்றும் சூரியசக்தி குளிர்பதன கிடங்கு அமைக்க உதவி.", benefits: "பசுமைக்குடில்கள் மற்றும் சேமிப்புக் கிடங்குகளுக்கு 55% வரை மூலதன மானியம்." },

      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "இளைஞர் புதிய தொழில் முனைவோர் மூலதன மானியம்", dept: "MSME மற்றும் தொழில்துறை", summary: "புதிய தொழிற்சாலைகள் மற்றும் தொழில் நிறுவனங்கள் தொடங்குவதற்கான முதலீட்டு மானியம்.", benefits: "25% மூலதன மானியம் (₹25 லட்சம் வரை) + 3% வட்டி தள்ளுபடி." },
      { category: "Entrepreneurs", caste: "All", maxIncome: 300000, suffix: "பாரம்பரிய கைவினைஞர்கள் வாழ்வாதார மானிய திட்டம்", dept: "கைத்தறி, கைவினைப்பொருட்கள் துறை", summary: "கைவினைஞர்களுக்கு நவீன கருவிகள், மூலப்பொருட்கள் மற்றும் சந்தை வாய்ப்புகள் வழங்குதல்.", benefits: "₹10,000 மூலப்பொருள் மானியம் + ₹2 லட்சம் வரை குறைந்த வட்டி கடன்." },
      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "தொழில்நுட்ப புத்தாக்க ஸ்டார்ட்அப் ஆரம்ப நிதி", dept: "தகவல் தொழில்நுட்பம் & அறிவியல் துறை", summary: "மாணவர்கள் மற்றும் இளைஞர்களின் புதிய கண்டுபிடிப்புகளை ஸ்டார்ட்அப் நிறுவனமாக மாற்ற விதை நிதி.", benefits: "₹5,00,000 வரை இலவச விதை நிதி உதவி + இலவச அலுவலக இடம்." }
    ],
    hi: [
      { category: "Students", caste: "All", maxIncome: 400000, suffix: "मुख्यमंत्री उच्च शिक्षा एवं मेधावी छात्रवृत्ति", dept: "उच्च शिक्षा विभाग", summary: "कॉलेज छात्रों के लिए शिक्षण शुल्क में पूर्ण छूट, शोध वजीफा एवं लैपटॉप सहायता।", benefits: "₹25,000 वार्षिक छात्रवृत्ति + निःशुल्क सिविल सेवा कोचिंग।" },
      { category: "Students", caste: "SC/ST/OBC", maxIncome: 250000, suffix: "मेधावी डिग्री पोस्ट-मैट्रिक अनुदान योजना", dept: "पिछड़ा वर्ग कल्याण विभाग", summary: "वंचित वर्ग के छात्रों के लिए डिग्री कॉलेज की ट्यूशन फीस प्रतिपूर्ति और मासिक भत्ता।", benefits: "100% कॉलेज फीस प्रतिपूर्ति + ₹1,500 मासिक निर्वाह भत्ता।" },
      { category: "Students", caste: "All", maxIncome: 800000, suffix: "छात्र मुफ्त लैपटॉप एवं स्मार्ट टैबलेट योजना", dept: "सूचना प्रौद्योगिकी एवं शिक्षा विभाग", summary: "अंतिम वर्ष के छात्रों को उच्च गति डिजिटल टैबलेट और अध्ययन सामग्री प्रदान करना।", benefits: "100% निःशुल्क डिजिटल टैबलेट + 2 वर्ष का हाई-स्पीड डेटा वाउचर।" },
      { category: "Students", caste: "All", maxIncome: 600000, suffix: "विदेश उच्च शिक्षा मेधावी छात्रवृत्ति", dept: "सामाजिक न्याय एवं अधिकारिता निदेशालय", summary: "विदेश में स्नातकोत्तर एवं पीएचडी करने वाले मेधावी छात्रों के लिए पूर्ण वित्तीय अनुदान।", benefits: "विदेशी विश्वविद्यालय की फीस एवं हवाई यात्रा हेतु ₹20 लाख तक का अनुदान।" },

      { category: "Women", caste: "All", maxIncome: 250000, suffix: "महिला सशक्तिकरण मासिक आजीविका सुरक्षा योजना", dept: "महिला एवं बाल विकास विभाग", summary: "परिवार की महिला मुखियाओं के पोषण और संबल हेतु प्रत्यक्ष मासिक सहायता (डीबीटी)।", benefits: "₹1,200 से ₹1,500 प्रति माह सीधे बैंक खाते में।" },
      { category: "Women", caste: "All", maxIncome: 500000, suffix: "कन्या स्नातक शिक्षा प्रोत्साहन योजना", dept: "समाज कल्याण विभाग", summary: "सफलतापूर्वक कॉलेज ग्रेजुएशन पूरा करने पर छात्राओं को विशेष वित्तीय प्रोत्साहन।", benefits: "₹20,000 एकमुश्त उपाधि पुरस्कार + निःशुल्क बस पास।" },
      { category: "Women", caste: "SC/ST/OBC", maxIncome: 200000, suffix: "महिला स्वयं सहायता समूह आवर्ती कोष योजना", dept: "राज्य ग्रामीण आजीविका मिशन", summary: "महिला स्वयं सहायता समूहों को ब्याज मुक्त कार्यशील पूंजी एवं उपकरण अनुदान।", benefits: "प्रत्येक महिला समूह को ₹50,000 आवर्ती अनुदान राशि।" },
      { category: "Women", caste: "All", maxIncome: 800000, suffix: "कामकाजी महिला छात्रावास एवं सुरक्षित परिवहन सब्सिडी", dept: "शहरी विकास एवं महिला कल्याण", summary: "शहरी क्षेत्रों में कार्यरत महिलाओं के लिए रियायती सुरक्षित आवास और परिवहन सहायता।", benefits: "75% रियायती आवास शुल्क + सुरक्षित परिवहन सेवा।" },

      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "सौर कृषि पंप एवं ड्रिप सूक्ष्म सिंचाई सब्सिडी", dept: "कृषि एवं जल संसाधन विभाग", summary: "किसानों को उच्च दक्षता वाले सोलर सिंचाई पंप और ड्रिप सिस्टम प्रदान करना।", benefits: "70% उपकरण पूंजी सब्सिडी + मुफ्त मृदा परीक्षण।" },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "कृषक फसल सुरक्षा एवं इनपुट प्रोत्साहन सहायता", dept: "कृषि निदेशालय", summary: "प्रमाणित बीज, जैविक उर्वरक और फसल सुरक्षा हेतु सीधी आर्थिक मदद।", benefits: "₹5,000 प्रति एकड़ कृषि इनपुट सीधी सहायता।" },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "दुग्ध उत्पादन एवं उच्च नस्ल पशुधन सब्सिडी", dept: "पशुपालन एवं डेयरी विकास विभाग", summary: "दुधारू पशुओं की खरीद और आधुनिक डेयरी शेड निर्माण हेतु किसानों को सीधा अनुदान।", benefits: "पशुधन खरीद पर 50% सरकारी सब्सिडी + मुफ्त पशु चिकित्सा सेवा।" },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "उद्यानिकी एवं सौर शीतगृह भंडारण सब्सिडी", dept: "राज्य बागवानी मिशन", summary: "सब्जी और फल उत्पादकों को पॉलीहाउस और सोलर कोल्ड रूम स्थापित करने हेतु सहायता।", benefits: "ग्रीनहाउस और भंडारण हेतु 55% तक पूंजीगत अनुदान।" },

      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "युवा उद्यमी मार्जिन पूंजी सब्सिडी योजना", dept: "एमएसएमई एवं उद्योग विभाग", summary: "प्रथम पीढ़ी के युवा उद्यमियों को नया उद्योग लगाने हेतु पूंजीगत अनुदान।", benefits: "25% पूंजीगत सब्सिडी (अधिकतम ₹25 लाख) + 3% ब्याज छूट।" },
      { category: "Entrepreneurs", caste: "All", maxIncome: 300000, suffix: "पारंपरिक शिल्पकार एवं हस्तशिल्प आजीविका अनुदान", dept: "हथकरघा एवं खादी ग्रामोद्योग विभाग", summary: "कारीगरों को आधुनिक टूलकिट, कच्चा माल और विपणन सहायता उपलब्ध कराना।", benefits: "₹10,000 कच्चा माल अनुदान + ₹2 लाख तक रियायती ऋण।" },
      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "नवाचार स्टार्टअप सीड प्रोटोटाइप फंड", dept: "सूचना प्रौद्योगिकी एवं विज्ञान विभाग", summary: "कॉलेज तकनीकी नवाचारों और स्थानीय स्टार्टअप्स हेतु गैर-इक्विटी शुरुआती फंड।", benefits: "₹5,00,000 तक का गैर-इक्विटी सीड ग्रांट + मुफ्त कार्यालय स्थान।" }
    ],
    ml: [
      { category: "Students", caste: "All", maxIncome: 400000, suffix: "മുഖ്യമന്ത്രിയുടെ ഉന്നത വിദ്യാഭ്യാസ ഫെല്ലോഷിപ്പ്", dept: "ഉന്നത വിദ്യാഭ്യാസ വകുപ്പ്", summary: "കോളേജ് വിദ്യാർത്ഥികൾക്ക് ട്യൂഷൻ ഫീസ് ഇളവും ലാപ്ടോപ്പ് ഗ്രാന്റും.", benefits: "പ്രതിവർഷം ₹25,000 സ്കോളർഷിപ്പ് + സൗജന്യ കോച്ചിംഗ്." },
      { category: "Students", caste: "SC/ST/OBC", maxIncome: 250000, suffix: "മെറിറ്റ്-കം-മീൻസ് ഡിഗ്രി സ്കോളർഷിപ്പ്", dept: "പിന്നാക്ക വിഭാഗ വികസന വകുപ്പ്", summary: "പിന്നാക്ക വിഭാഗങ്ങളിലെ വിദ്യാർത്ഥികൾക്ക് കോളേജ് ഫീസ് തിരികെ നൽകുന്നു.", benefits: "പൂർണ്ണ ട്യൂഷൻ ഫീസ് ഇളവ് + പ്രതിമാസം ₹1,500 അലവൻസ്." },
      { category: "Students", caste: "All", maxIncome: 800000, suffix: "ഡിജിറ്റൽ സ്റ്റുഡന്റ് സൗജന്യ ടാബ്‌ലെറ്റ് പദ്ധതി", dept: "ഐടി-ഉന്നത വിദ്യാഭ്യാസ വകുപ്പ്", summary: "അവസാന വർഷ വിദ്യാർത്ഥികൾക്ക് പഠനാവശ്യങ്ങൾക്കായി ഹൈസ്പീഡ് ടാബ്‌ലെറ്റുകൾ നൽകുന്നു.", benefits: "100% സൗജന്യ ടാബ്‌ലെറ്റ് + 2 വർഷത്തെ ഇന്റർനെറ്റ് വൗച്ചർ." },
      { category: "Students", caste: "All", maxIncome: 600000, suffix: "വിദേശ ഉന്നത പഠന സ്കോളർഷിപ്പ് പദ്ധതി", dept: "സാമൂഹിക നീതി ഡയറക്ടറേറ്റ്", summary: "വിദേശ സർവകലാശാലകളിൽ ബിരുദാനന്തര ബിരുദം നേടുന്ന വിദ്യാർത്ഥികൾക്ക് സാമ്പത്തിക സഹായം.", benefits: "ഫീസിനും യാത്രാച്ചെലവിനുമായി ₹20 ലക്ഷം വരെ ഗ്രാന്റ്." },

      { category: "Women", caste: "All", maxIncome: 250000, suffix: "മഹിളാ പ്രതിമാസ വരുമാന സുരക്ഷാ പദ്ധതി", dept: "വനിതാ ശിശു വികസന വകുപ്പ്", summary: "കുടുംബനാഥകളായ സ്ത്രീകൾക്ക് പ്രതിമാസം നേരിട്ട് നൽകുന്ന സാമ്പത്തിക സഹായം (DBT).", benefits: "പ്രതിമാസം ₹1,200 മുതൽ ₹1,500 വരെ അക്കൗണ്ടിലേക്ക് നേരിട്ട്." },
      { category: "Women", caste: "All", maxIncome: 500000, suffix: "പെൺകുട്ടികളുടെ ബിരുദ വിദ്യാഭ്യാസ ഇൻസെന്റീവ്", dept: "സാമൂഹ്യക്ഷേമ വകുപ്പ്", summary: "കോളേജ് പഠനം വിജയകരമായി പൂർത്തിയാക്കുന്ന പെൺകുട്ടികൾക്ക് സാമ്പത്തിക അവാർഡ്.", benefits: "₹20,000 ക്യാഷ് അവാർഡ് + സൗജന്യ യാത്രാ പാസ്." },
      { category: "Women", caste: "SC/ST/OBC", maxIncome: 200000, suffix: "വനിതാ സ്വയംസഹായ സംഘം റിവോൾവിംഗ് ഫണ്ട്", dept: "സംസ്ഥാന ഗ്രാമീണ ഉപജീവന മിഷൻ", summary: "വനിതാ ഗ്രൂപ്പുകൾക്ക് പലിശയില്ലാത്ത പ്രവർത്തന മൂലധനവും യന്ത്രോപകരണങ്ങളും.", benefits: "ഗ്രൂപ്പുകൾക്ക് ₹50,000 റിവോൾവിംഗ് ഗ്രാന്റ്." },
      { category: "Women", caste: "All", maxIncome: 800000, suffix: "തൊഴിലെടുക്കുന്ന വനിതകൾക്കുള്ള ഹോസ്റ്റൽ സബ്‌സിഡി", dept: "നഗരവികസന-വനിതാക്ഷേമ വകുപ്പ്", summary: "നഗരങ്ങളിൽ ജോലി ചെയ്യുന്ന സ്ത്രീകൾക്ക് സുരക്ഷിതമായ താമസവും യാത്രാസൗകര്യവും.", benefits: "75% സബ്‌സിഡി നിരക്കിൽ താമസം + സുരക്ഷിത യാത്ര." },

      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "സോളാർ കാർഷിക പമ്പ് & ഇറിഗേഷൻ സബ്‌സിഡി", dept: "കൃഷി-ജലവിഭവ വകുപ്പ്", summary: "കർഷകർക്ക് ഉയർന്ന ശേഷിയുള്ള സോളാർ പമ്പുകളും തുള്ളിനന സംവിധാനങ്ങളും.", benefits: "70% വരെ ഉപകരണ സബ്‌സിഡി + സൗജന്യ മണ്ണ് പരിശോധന." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "കർഷക വിള സംരക്ഷണ ഇൻപുട്ട് ഗ്രാന്റ്", dept: "കൃഷി വകുപ്പ്", summary: "ഗുണനിലവാരമുള്ള വിത്തുകൾ, വളങ്ങൾ എന്നിവ വാങ്ങുന്നതിന് കർഷകർക്ക് ധനസഹായം.", benefits: "ഏക്കറിന് ₹5,000 നേരിട്ടുള്ള കാർഷിക ഇൻപുട്ട് ഗ്രാന്റ്." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "ക്ഷീരവികസന-കന്നുകാലി വളർത്തൽ സബ്‌സിഡി", dept: "മൃഗസംരക്ഷണ-ക്ഷീരവികസന വകുപ്പ്", summary: "കറവപ്പശുക്കളെ വാങ്ങുന്നതിനും ആധുനിക ഫാമുകൾ നിർമ്മിക്കുന്നതിനും ധനസഹായം.", benefits: "കന്നുകാലികൾക്ക് 50% സബ്‌സിഡി + സൗജന്യ ചികിത്സ." },
      { category: "Farmers", caste: "All", maxIncome: 9999999, suffix: "ഹോർട്ടികൾച്ചർ & ശീതീകരണ സംഭരണ സബ്‌സിഡി", dept: "സംസ്ഥാന ഹോർട്ടികൾച്ചർ മിഷൻ", summary: "പച്ചക്കറി-പഴവർഗ്ഗ കർഷകർക്ക് പോളിഹൗസുകൾ സ്ഥാപിക്കാൻ മൂലധന സഹായം.", benefits: "പോളിഹൗസുകൾക്ക് 55% വരെ സാമ്പത്തിക സബ്‌സിഡി." },

      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "യുവ സംരംഭക ക്യാപിറ്റൽ മാർജിൻ സബ്‌സിഡി", dept: "വ്യവസായ-എംഎസ്എംഇ വകുപ്പ്", summary: "പുതിയ വ്യവസായ യൂണിറ്റുകൾ ആരംഭിക്കുന്ന യുവാക്കൾക്കുള്ള സബ്‌സിഡി.", benefits: "₹25 ലക്ഷം വരെ 25% മൂലധന സബ്‌സിഡി + 3% പലിശ ഇളവ്." },
      { category: "Entrepreneurs", caste: "All", maxIncome: 300000, suffix: "പരമ്പരാഗത കരകൗശല തൊഴിലാളി ഗ്രാന്റ്", dept: "കൈത്തറി-കരകൗശല വകുപ്പ്", summary: "കരകൗശല തൊഴിലാളികൾക്ക് ആധുനിക ഉപകരണങ്ങളും അസംസ്കൃത വസ്തുക്കളും നൽകുന്നു.", benefits: "₹10,000 അസംസ്കൃത വസ്തു ഗ്രാന്റ് + കുറഞ്ഞ പലിശയിൽ വായ്പ." },
      { category: "Entrepreneurs", caste: "All", maxIncome: 9999999, suffix: "ഇന്നൊവേഷൻ സ്റ്റാർട്ടപ്പ് സീഡ് പ്രോട്ടോടൈപ്പ് ഫണ്ട്", dept: "ഐടി-ശാസ്ത്ര സാങ്കേതിക വകുപ്പ്", summary: "വിദ്യാർത്ഥികളുടെയും യുവാക്കളുടെയും സാങ്കേതിക കണ്ടുപിടുത്തങ്ങൾക്കുള്ള സീഡ് ഫണ്ട്.", benefits: "₹5,00,000 വരെ സാമ്പത്തിക ഗ്രാന്റ് + സൗജന്യ ഇൻകുബേഷൻ." }
    ]
  };

  // Compile database dynamically based on active language
  function buildDatabase(lang = 'en') {
    const validLang = centralSchemesData[lang] ? lang : 'en';
    const central = centralSchemesData[validLang];
    const templates = regionalTemplates[validLang] || regionalTemplates['en'];
    const regionalStates = statesList[validLang] || statesList['en'];

    const list = [...central];

    regionalStates.forEach((stateName, sIdx) => {
      templates.forEach((tpl, tIdx) => {
        list.push({
          id: `sch_${sIdx + 1}_${tIdx + 1}`,
          title: `${stateName} ${tpl.suffix}`,
          level: "State",
          state: statesList['en'][sIdx], // Standardized state key for matching
          displayState: stateName,
          category: tpl.category,
          caste: tpl.caste,
          maxIncome: tpl.maxIncome,
          ministry: `${tpl.dept}, ${stateName}`,
          summary: `${tpl.summary}`,
          benefits: tpl.benefits,
          officialUrl: "https://myscheme.gov.in"
        });
      });
    });

    return list;
  }

  return {
    getStates: (lang = 'en') => statesList[lang] || statesList['en'],
    getAllMasterSchemes: (lang = 'en') => buildDatabase(lang)
  };
})();

window.MasterSchemesDB = MasterSchemesDB;