(function (global) {
  'use strict';

  const LANGUAGES = {
    en: { code: 'en', label: 'English', speechLang: 'en-IN', flag: '🇬🇧' },
    hi: { code: 'hi', label: 'हिन्दी (Hindi)', speechLang: 'hi-IN', flag: '🇮🇳' },
    es: { code: 'es', label: 'Español', speechLang: 'es-ES', flag: '🇪🇸' },
    fr: { code: 'fr', label: 'Français', speechLang: 'fr-FR', flag: '🇫🇷' }
  };

  const ASSEMBLY_STEPS = [
    {
      step: 1,
      hardware: '2× Skid Plinths • 4× Nylon Pads • No Drill',
      partId: 'legs',
      title: {
        en: 'Position & Level Skid Plinth Legs',
        hi: 'स्किड प्लिंथ लेग्स को रखें और लेवल करें',
        es: 'Colocar y nivelar las patas del zócalo',
        fr: 'Positionner et niveler les pieds du socle'
      },
      desc: {
        en: 'Place the fluted steel plinth legs on a flat floor surface with 5.5" moisture clearance. Verify all four nylon pads contact the floor evenly.',
        hi: '5.5 इंच नमी-रोधी गैप के साथ स्टील प्लिंथ लेग्स को समतल फर्श पर रखें। सुनिश्चित करें कि चारों नायलॉन पैड फर्श को बराबर छू रहे हैं।',
        es: 'Coloque las patas de acero acanaladas sobre un suelo plano dejando 5.5" de altura. Verifique que las cuatro almohadillas toquen el suelo por igual.',
        fr: 'Placez les pieds en acier nervuré sur un sol plat avec 5,5" de garde. Vérifiez que les quatre patins touchent le sol uniformément.'
      },
      voice: {
        en: 'Step 1. Position the elevated skid plinth legs on a flat floor. Check that all four nylon pads sit evenly so the cabinet doors stay aligned.',
        hi: 'चरण 1। समतल फर्श पर स्किड प्लिंथ लेग्स रखें और जांचें कि चारों नायलॉन पैड बराबर टिके हैं।',
        es: 'Paso 1. Coloque las patas del zócalo sobre un suelo nivelado y compruebe los cuatro apoyos de nailon.',
        fr: 'Étape 1. Positionnez les pieds du socle sur un sol plat et vérifiez le niveau des quatre patins.'
      }
    },
    {
      step: 2,
      hardware: '1× Welded CRCA Shell • 1" Side Clearance',
      partId: 'cabinet_body',
      title: {
        en: 'Seat the CRCA Steel Unibody Shell',
        hi: 'सीआरसीए स्टील कैबिनेट बॉडी को सेट करें',
        es: 'Asentar la carcasa de acero CRCA',
        fr: 'Installer la structure monobloc en acier CRCA'
      },
      desc: {
        en: 'Align the factory-welded cold-rolled steel cabinet body squarely onto the plinth rails. Leave 1" wall clearance and 22" front swing space.',
        hi: 'फैक्ट्री-वेल्डेड स्टील बॉडी को प्लिंथ फ्रेम पर सीधा बैठाएं। दीवार से 1 इंच और सामने दरवाजे खुलने के लिए 22 इंच जगह छोड़ें।',
        es: 'Alinee el cuerpo de acero laminado en frío sobre los rieles del zócalo. Deje 1" de margen lateral y 22" al frente.',
        fr: 'Alignez le caisson en acier soudé sur le socle. Laissez 1" sur le côté et 22" devant pour l’ouverture.'
      },
      voice: {
        en: 'Step 2. Seat the welded CRCA steel cabinet shell squarely over the plinth base, keeping 22 inches clear in front for full door swing.',
        hi: 'चरण 2। वेल्डेड स्टील कैबिनेट बॉडी को बेस पर ठीक से बैठाएं और सामने 22 इंच खाली जगह रखें।',
        es: 'Paso 2. Asiente el cuerpo de acero sobre la base dejando espacio libre frontal para las puertas.',
        fr: 'Étape 2. Placez le caisson en acier sur le socle en gardant 22 pouces libres à l’avant.'
      }
    },
    {
      step: 3,
      hardware: '1× Safe Vault • 1× Drawer • 1× SS Rod',
      partId: 'locker',
      title: {
        en: 'Install Inner Safe Locker, Drawer & Chrome Rod',
        hi: 'इनर सेफ लॉकर, दराज और हैंगिंग रॉड लगाएं',
        es: 'Instalar caja fuerte, cajón y barra cromada',
        fr: 'Installer le coffre intérieur, le tiroir et la tringle'
      },
      desc: {
        en: 'Slide the telescopic utility drawer onto the right-bay rails, verify the inner safe locker hinge swings freely, and snap the SS hanging rod into its flanges.',
        hi: 'दाईं ओर स्लाइड रेल पर दराज लगाएं, सेफ लॉकर का कब्जा जांचें और ऊपर स्टेनलेस स्टील हैंगिंग रॉड फिट करें।',
        es: 'Deslice el cajón telescópico en sus guías, revise la bisagra de la caja fuerte y encaje la barra cromada superior.',
        fr: 'Glissez le tiroir sur ses rails, vérifiez la charnière du coffre et fixez la tringle chromée.'
      },
      voice: {
        en: 'Step 3. Slide the lockable drawer onto its telescopic rails, check the built-in safe locker door, and snap the chrome hanging rod into place.',
        hi: 'चरण 3। टेलिस्कोपिक रेल पर दराज स्लाइड करें, सेफ लॉकर जांचें और क्रोम हैंगिंग रॉड लगाएं।',
        es: 'Paso 3. Inserte el cajón con cerradura en sus guías, verifique la caja fuerte y coloque la barra cromada.',
        fr: 'Étape 3. Glissez le tiroir sur ses coulisses, contrôlez le coffre et clipsez la tringle.'
      }
    },
    {
      step: 4,
      hardware: '8× Shelf Support Clips • Tool-Free Rails',
      partId: 'lower_shelves',
      title: {
        en: 'Snap Adjustable Steel Shelves onto Pin Rails',
        hi: 'एडजस्टेबल स्टील शेल्फ को पिन रेल्स पर सेट करें',
        es: 'Fijar los estantes ajustables en los rieles',
        fr: 'Clipser les étagères réglables sur les crémaillères'
      },
      desc: {
        en: 'Insert four steel support clips at equal slot heights along the perforated vertical rails, then rest each lower shelf flat onto the clips.',
        hi: 'वर्टिकल पर्फोरेटेड रेल्स में बराबर ऊंचाई पर 4 स्टील क्लिप लगाएं और उन पर निचली शेल्फ आराम से टिकाएं।',
        es: 'Inserte cuatro clips a la misma altura en los rieles perforados y apoye cada estante de acero.',
        fr: 'Insérez quatre taquets à hauteur égale dans les crémaillères perforées puis posez chaque étagère.'
      },
      voice: {
        en: 'Step 4. Snap the shelf clips into matching slots on the four perforated vertical rails, then seat each adjustable steel shelf firmly.',
        hi: 'चरण 4। चारों वर्टिकल रेल्स के बराबर खांचों में क्लिप लगाएं और एडजस्टेबल स्टील शेल्फ को मजबूती से बैठाएं।',
        es: 'Paso 4. Coloque los soportes en las ranuras perforadas y asiente los estantes de acero.',
        fr: 'Étape 4. Fixez les taquets dans les crémaillères perforées et posez les étagères en acier.'
      }
    },
    {
      step: 5,
      hardware: '6× Silent Hinges • 4× Mirror Studs',
      partId: 'mirror',
      title: {
        en: 'Mount Twin Steel Doors & Wavy Mirror Check',
        hi: 'दोनों स्टील दरवाजे और वेवी मिरर फिटिंग जांचें',
        es: 'Montar puertas de acero y revisar espejo',
        fr: 'Monter les portes en acier et vérifier le miroir'
      },
      desc: {
        en: 'Seat left and right doors on their three silent hinge pins. Confirm the four white/chrome corner studs hold the wavy dressing mirror snugly.',
        hi: 'बाएं और दाएं दरवाजों को उनके तीन-तीन साइलेंट हिंज पिन पर बैठाएं और मिरर के चारों क्रोम स्टड की पकड़ जांचें।',
        es: 'Encaje ambas puertas en sus tres bisagras silenciosas y compruebe los cuatro pernos del espejo.',
        fr: 'Montez les deux portes sur leurs trois charnières silencieuses et vérifiez les quatre fixations du miroir.'
      },
      voice: {
        en: 'Step 5. Mount both powder-coated doors onto their three silent hinges and inspect the four corner studs on the wavy dressing mirror.',
        hi: 'चरण 5। दोनों दरवाजों को साइलेंट हिंज पर लगाएं और ड्रेसिंग मिरर के चारों स्टड की जांच करें।',
        es: 'Paso 5. Monte las dos puertas sobre sus bisagras silenciosas y verifique los cuatro soportes del espejo.',
        fr: 'Étape 5. Montez les deux portes sur leurs charnières silencieuses et vérifiez les fixations du miroir.'
      }
    },
    {
      step: 6,
      hardware: '3-Way Shoot-Bolt Test • Optional Wall Anchor',
      partId: 'lock_mechanism',
      title: {
        en: 'Test 3-Way Locking Rods & Final Alignment',
        hi: '3-वे लॉकिंग रॉड्स और फाइनल अलाइनमेंट टेस्ट करें',
        es: 'Probar cierre de 3 puntos y alineación final',
        fr: 'Tester la serrure 3 points et l’alignement final'
      },
      desc: {
        en: 'Close both doors and turn the main key: verify top and bottom vertical shoot-bolt rods engage cleanly behind the steel flange with zero rattle.',
        hi: 'दोनों दरवाजे बंद करके मुख्य चाबी घुमाएं: जांचें कि ऊपर और नीचे की लॉकिंग रॉड्स बिना आवाज के फ्रेम में लॉक होती हैं।',
        es: 'Cierre ambas puertas y gire la llave principal para verificar que las varillas superior e inferior enganchen sin holgura.',
        fr: 'Fermez les portes et tournez la clé pour vérifier que les tringles haute et basse s’engagent sans jeu.'
      },
      voice: {
        en: 'Step 6. Close both doors and test the main key. Confirm the top and bottom vertical shoot-bolt rods lock smoothly into the cabinet frame.',
        hi: 'चरण 6। दोनों दरवाजे बंद करें और चाबी से टेस्ट करें कि ऊपर और नीचे की रॉड्स फ्रेम में ठीक से लॉक होती हैं।',
        es: 'Paso 6. Cierre las puertas y pruebe la llave para asegurar el bloqueo de tres puntos.',
        fr: 'Étape 6. Fermez les portes et testez le verrouillage trois points.'
      }
    }
  ];

  const TROUBLESHOOT_CASES = [
    {
      id: 'door_rub',
      keywords: ['door', 'rub', 'misalign', 'gap', 'uneven', 'slant', 'tilt', 'close'],
      partId: 'legs',
      action: 'closeDoors',
      title: {
        en: 'Doors look uneven or rub slightly when closing',
        hi: 'दरवाजे टेढ़े दिखते हैं या बंद होते समय रगड़ खाते हैं',
        es: 'Las puertas rozan o parecen desalineadas',
        fr: 'Les portes frottent ou semblent désalignées'
      },
      fix: {
        en: 'This is almost always caused by an uneven floor rather than the hinges. Place a 1–2 mm rubber shim under the lower front nylon leg pad until the center door gap becomes parallel.',
        hi: 'यह समस्या लगभग हमेशा असमान फर्श की वजह से होती है। जिस तरफ दरवाजा नीचे झुका है, उस साइड के प्लिंथ लेग पैड के नीचे 1–2 mm रबर पैड लगाएं।',
        es: 'Suele deberse a un suelo irregular. Coloque una calza de goma de 1–2 mm bajo la pata más baja hasta alinear la junta central.',
        fr: 'Cela vient généralement d’un sol irrégulier. Glissez une cale de 1 à 2 mm sous le patin le plus bas pour réaligner les portes.'
      }
    },
    {
      id: 'lock_stiff',
      keywords: ['lock', 'stiff', 'key', 'jam', 'rod', 'bolt', 'handle', 'turn'],
      partId: 'lock_mechanism',
      action: 'cycleLock',
      title: {
        en: '3-Way lock key feels stiff or rods bind',
        hi: '3-वे लॉक की चाबी सख्त चलती है या रॉड अटकती है',
        es: 'La llave de 3 puntos está dura o trabada',
        fr: 'La serrure 3 points force ou accroche'
      },
      fix: {
        en: 'Do not force the key. Open the right door and spray a tiny burst of dry PTFE or silicone lubricant at the top and bottom shoot-bolt guides—avoid thick oil or grease which traps dust.',
        hi: 'चाबी पर जोर न डालें। दायां दरवाजा खोलकर ऊपर और नीचे के रॉड गाइड्स पर सूखा सिलिकॉन या PTFE स्प्रे लगाएं—गाढ़ा ग्रीस न लगाएं।',
        es: 'No fuerce la llave. Abra la puerta derecha y aplique lubricante seco de silicona o PTFE en las guías superior e inferior.',
        fr: 'Ne forcez pas la clé. Appliquez un lubrifiant sec au silicone ou PTFE sur les guides des tringles haute et basse.'
      }
    },
    {
      id: 'drawer_stick',
      keywords: ['drawer', 'stick', 'slide', 'jam', 'channel', 'pull'],
      partId: 'drawer',
      action: 'openDrawer',
      title: {
        en: 'Pull-out drawer sticks halfway on its rails',
        hi: 'दराज बीच में अटकता है या स्मूद नहीं खुलता',
        es: 'El cajón se atasca a mitad del recorrido',
        fr: 'Le tiroir bloque à mi-course sur ses rails'
      },
      fix: {
        en: 'Slide the drawer all the way out, wipe dust off both side channels with a dry cloth, check for overloaded items exceeding 15 kg, and apply dry silicone spray to the slide tracks.',
        hi: 'दराज को पूरा बाहर खींचें, दोनों साइड चैनलों की धूल सूखे कपड़े से साफ करें, 15 kg से कम वजन रखें और हल्का सिलिकॉन स्प्रे करें।',
        es: 'Extraiga el cajón, limpie el polvo de las guías laterales, asegure que la carga sea menor a 15 kg y lubrique con spray seco.',
        fr: 'Tirez le tiroir, nettoyez la poussière sur les glissières, vérifiez la charge (< 15 kg) et lubrifiez à sec.'
      }
    },
    {
      id: 'shelf_wobble',
      keywords: ['shelf', 'wobble', 'rattle', 'clip', 'pin', 'height', 'adjust'],
      partId: 'lower_shelves',
      action: 'demoShelf',
      title: {
        en: 'Adjustable shelf wobbles or rattles',
        hi: 'एडजस्टेबल शेल्फ हिलती है या आवाज करती है',
        es: 'El estante ajustable se mueve o vibra',
        fr: 'L’étagère réglable tremble ou vibre'
      },
      fix: {
        en: 'Verify all four corner support clips are seated in the exact same slot count from the bottom on all four vertical rails. Press down lightly at each corner until the clip locks flush.',
        hi: 'जांचें कि चारों कोनों की क्लिप वर्टिकल रेल्स के बिल्कुल बराबर खांचे में लगी हैं और शेल्फ को हर कोने से हल्का दबाकर लॉक करें।',
        es: 'Confirme que los cuatro clips estén en la misma ranura en cada riel vertical y presione las esquinas hasta que encajen.',
        fr: 'Vérifiez que les quatre taquets sont à la même encoche sur chaque crémaillère et appuyez sur les coins.'
      }
    },
    {
      id: 'locker_safe',
      keywords: ['locker', 'safe', 'tijori', 'pin', 'battery', 'keypad'],
      partId: 'locker',
      action: 'openLocker',
      title: {
        en: 'Safe locker key / digital keypad maintenance',
        hi: 'सेफ लॉकर चाबी या डिजिटल कीपैड की देखभाल',
        es: 'Mantenimiento de la caja fuerte o teclado',
        fr: 'Entretien du coffre ou du clavier numérique'
      },
      fix: {
        en: 'Keep the mechanical spare key outside the almirah. If upgraded to the Digital Keypad Safe, replace the 4× AA alkaline batteries every 12 months when the low-battery amber LED flashes.',
        hi: 'स्पेयर चाबी हमेशा अलमारी के बाहर सुरक्षित रखें। डिजिटल कीपैड मॉडल में एम्बर LED ब्लिंक होने पर हर 12 महीने में 4 AA बैटरी बदलें।',
        es: 'Guarde la llave de respaldo fuera del armario. En modelos con teclado digital, cambie las 4 pilas AA cada 12 meses.',
        fr: 'Conservez la clé de secours hors de l’armoire. Sur modèle numérique, remplacez les 4 piles AA tous les 12 mois.'
      }
    },
    {
      id: 'surface_care',
      keywords: ['rust', 'clean', 'paint', 'scratch', 'mirror', 'stain', 'polish'],
      partId: 'mirror',
      action: 'closeDoors',
      title: {
        en: 'Powder-coat finish & wavy mirror cleaning care',
        hi: 'पाउडर-कोट पेंट और वेवी मिरर की सफाई',
        es: 'Limpieza de pintura electrostática y espejo',
        fr: 'Entretien du thermolaquage et du miroir'
      },
      fix: {
        en: 'Wipe powder-coated steel with a slightly damp microfiber cloth and dry immediately—never use acid or abrasive pads. Clean the 4mm wavy mirror using ammonia-free glass cleaner.',
        hi: 'स्टील बॉडी को हल्के गीले माइक्रोफाइबर कपड़े से पोंछकर तुरंत सुखाएं—एसिड या खुरदुरे स्क्रब का उपयोग न करें। मिरर के लिए अमोनिया-फ्री क्लीनर उपयोग करें।',
        es: 'Limpie el acero con paño de microfibra húmedo y seque al instante. Use limpiacristales sin amoníaco en el espejo.',
        fr: 'Essuyez l’acier avec un chiffon microfibre humide puis séchez. Utilisez un nettoyant sans ammoniaque sur le miroir.'
      }
    }
  ];

  class VoiceGuide {
    constructor(onStateChange) {
      this.onStateChange = onStateChange || (() => {});
      this.supported = 'speechSynthesis' in window;
      this.speaking = false;
    }

    stop() {
      if (!this.supported) return;
      window.speechSynthesis.cancel();
      this.speaking = false;
      this.onStateChange(false);
    }

    speak(text, langCode) {
      if (!this.supported || !text) return false;
      this.stop();
      const langMeta = LANGUAGES[langCode] || LANGUAGES.en;
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = langMeta.speechLang;
      utt.rate = 0.98;
      utt.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((v) => v.lang.toLowerCase().startsWith(langCode)) ||
                    voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (match) utt.voice = match;

      utt.onstart = () => { this.speaking = true; this.onStateChange(true); };
      utt.onend = () => { this.speaking = false; this.onStateChange(false); };
      utt.onerror = () => { this.speaking = false; this.onStateChange(false); };

      window.speechSynthesis.speak(utt);
      return true;
    }
  }

  function diagnoseSymptom(queryText) {
    const q = (queryText || '').toLowerCase();
    let best = null;
    let bestScore = 0;
    for (const c of TROUBLESHOOT_CASES) {
      let score = 0;
      for (const kw of c.keywords) {
        if (q.includes(kw)) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best || TROUBLESHOOT_CASES[0];
  }

  function buildQrSvg(urlText) {
    if (typeof window.qrcode !== 'function') {
      return '<div style="padding:1rem;color:#768399;">QR generator unavailable offline.</div>';
    }
    const qr = window.qrcode(0, 'M');
    qr.addData(urlText);
    qr.make();
    return qr.createSvgTag({ cellSize: 5, margin: 3, scalable: true });
  }

  global.AlmirahManualEngine = {
    LANGUAGES,
    ASSEMBLY_STEPS,
    TROUBLESHOOT_CASES,
    VoiceGuide,
    diagnoseSymptom,
    buildQrSvg
  };
})(window);
