(function (global) {
  'use strict';

  const KNOWLEDGE_RULES = [
    {
      id: 'locker',
      keywords: ['locker', 'tijori', 'safe', 'vault', 'jewellery', 'jewelry', 'cash', 'gold', 'digital', 'keypad', 'secret', 'valuables'],
      highlightPartId: 'locker',
      relatedParts: ['lock_mechanism', 'drawer'],
      action: 'openLocker',
      buildReply: (cfg, sceneCfg) => {
        const lockType = sceneCfg.digitalLocker
          ? 'upgraded **Digital Keypad Lock** (PIN-based access)'
          : 'heavy-duty **T-handle mechanical lock with dedicated key**';
        return `Here is the **Built-In Security Safe Locker** — I have opened the left door and unlocked the inner vault in 3D so you can inspect it closely:\n\n• **Protection:** Double-walled CRCA steel chamber with an ${lockType}.\n• **Best For:** Jewellery, cash, passports, and confidential documents.\n• **Upgrade Option:** Switch to a **Digital Keypad Safe** anytime inside the *Customize* tab.`;
      }
    },
    {
      id: 'lock_mechanism',
      keywords: ['lock', '3-way', 'three way', 'handle', 'key', 'shoot', 'bolt', 'rod', 'lever', 'latch', 'secure', 'safety'],
      highlightPartId: 'lock_mechanism',
      relatedParts: ['right_door', 'locker'],
      action: 'cycleLock',
      buildReply: () => {
        return `I have zoomed in on the **3-Way Heavy-Duty Locking Mechanism** inside the right door:\n\n• **3-Point Engagement:** Turning the key activates the central deadbolt along with **top and bottom vertical steel shoot-bolt rods** that anchor into the frame.\n• **Chrome Lever Handle:** Ergonomic curved lever designed for smooth, rattle-free daily operation.\n• **Anti-Pry Frame:** Both vertical rods lock behind the rolled steel perimeter flange.`;
      }
    },
    {
      id: 'drawer',
      keywords: ['drawer', 'drawers', 'slide', 'channel', 'pull', 'watch', 'wallet', 'accessories'],
      highlightPartId: 'drawer',
      relatedParts: ['hanging_bay', 'locker'],
      action: 'openDrawer',
      buildReply: () => {
        return `I have slid out and highlighted the **Lockable Pull-Out Utility Drawer** in 3D:\n\n• **Smooth Slide Channels:** Telescopic steel runners support up to **15 kg** smoothly without jamming.\n• **Dedicated Cylinder Lock:** Features a recessed chrome pull grip and independent key lock—ideal for watches, wallets, and everyday valuables.`;
      }
    },
    {
      id: 'mirror',
      keywords: ['mirror', 'glass', 'wavy', 'dressing', 'stud', 'beveled', 'reflection'],
      highlightPartId: 'mirror',
      relatedParts: ['left_door', 'right_door'],
      action: 'closeDoors',
      buildReply: (cfg, sceneCfg) => {
        if (sceneCfg.mirror === 'none') {
          return `Your current configuration uses a **Solid Steel Door (No Mirror)**. You can select **Wavy Designer** or **Classic Rectangle** mirror in the *Customize* tab to add a full-length dressing mirror directly onto the 3D model.`;
        }
        return `I have highlighted the **Full-Length ${cfg.mirrorName} Dressing Mirror** mounted on the left door:\n\n• **Build:** 4mm distortion-free silvered glass secured by 4 chrome/white corner mounting studs.\n• **Design:** Signature scalloped right border adds modern elegance while preserving full-height visibility.\n• **Options:** Switch between Wavy Designer, Classic Rectangle, or Solid Steel in *Customize*.`;
      }
    },
    {
      id: 'lower_shelves',
      keywords: ['shelf', 'shelves', 'adjust', 'adjustable', 'storage', 'tier', 'rack', 'rail', 'extra', 'capacity', 'load'],
      highlightPartId: 'lower_shelves',
      relatedParts: ['upper_shelves', 'hanging_bay'],
      action: 'demoShelf',
      buildReply: (cfg, sceneCfg) => {
        const count = sceneCfg.extraShelf ? '3 movable shelves + 1 floor deck (4 wide tiers)' : '2 movable shelves + 1 floor deck (3 wide tiers)';
        return `Watch the **Adjustable Full-Width Steel Shelves** animate and highlight in 3D:\n\n• **Current Layout:** ${count}, each rated up to **40 kg** load capacity.\n• **Tool-Free Perforated Rails:** Vertical slotted side rails let you reposition shelf heights in seconds for tall boxes or folded stacks.`;
      }
    },
    {
      id: 'hanging_bay',
      keywords: ['hang', 'hanger', 'hanging', 'rod', 'coat', 'shirt', 'suit', 'wardrobe', 'pipe', 'clothes', 'garment'],
      highlightPartId: 'hanging_bay',
      relatedParts: ['drawer', 'upper_shelves'],
      action: 'openDoors',
      buildReply: () => {
        return `I have focused on the **Stainless Steel Hanging Wardrobe Bay** in the upper-right section:\n\n• **Heavy-Duty Chrome Rod:** SS-202 chromed rail supports up to **25 kg** (approx. 16–18 full garment hangers).\n• **Generous Clearance:** Designed for crisp wrinkle-free storage of shirts, blazers, coats, and dresses.`;
      }
    },
    {
      id: 'left_door',
      keywords: ['pocket', 'pockets', 'hook', 'hooks', 'cosmetic', 'comb', 'left door', 'rack', 'utility'],
      highlightPartId: 'left_door',
      relatedParts: ['mirror', 'upper_shelves'],
      action: 'openDoors',
      buildReply: () => {
        return `I have highlighted the **Left Door Interior Utility Racks & Hooks**:\n\n• **2 Welded Steel Pockets:** Keep grooming kits, bottles, accessories, and small essentials neatly organized.\n• **Top Twin Hooks:** Built-in chrome hooks hold belts, ties, scarves, or handbags within instant reach.`;
      }
    },
    {
      id: 'upper_shelves',
      keywords: ['top', 'upper', 'linen', 'bedsheet', 'towel', 'cubby'],
      highlightPartId: 'upper_shelves',
      relatedParts: ['locker', 'lower_shelves'],
      action: 'openDoors',
      buildReply: () => {
        return `I have highlighted the **Upper Compact Linen Shelves** directly above the safe locker:\n\n• **Dual Cubbies:** Ideal for folded bedsheets, bath towels, knitwear, and seasonal garments with **25 kg** capacity per shelf.`;
      }
    },
    {
      id: 'legs',
      keywords: ['leg', 'legs', 'base', 'floor', 'rust', 'moisture', 'clean', 'sweep', 'height', 'level', 'plinth', 'skid'],
      highlightPartId: 'legs',
      relatedParts: ['cabinet_body'],
      action: 'closeDoors',
      buildReply: () => {
        return `I have zoomed down to the **Elevated Skid Plinth Legs**:\n\n• **5.5" Floor Clearance:** Elevates the steel cabinet away from floor moisture and allows effortless sweeping or mopping underneath.\n• **Fluted Channel Rigidity:** Triple-ribbed steel skids with nylon leveling pads protect room flooring from scratches.`;
      }
    },
    {
      id: 'cabinet_body',
      keywords: ['steel', 'gauge', 'crca', 'quality', 'material', 'finish', 'color', 'colour', 'paint', 'powder', 'dimension', 'size', 'inch', 'weight', 'strong', 'durable', 'sound'],
      highlightPartId: 'cabinet_body',
      relatedParts: ['legs', 'right_door'],
      action: 'closeDoors',
      buildReply: (cfg) => {
        return `I have highlighted the **CRCA Cold-Rolled Steel Cabinet Body**:\n\n• **Dimensions & Weight:** **${cfg.dimsText}** (Approx. **${cfg.weightKg} kg**).\n• **Build Quality:** 20/22 Gauge Cold-Rolled Steel finished in anti-corrosion **${cfg.materialName}** (${cfg.doorFinishName} doors with ${cfg.bodyColorName} frame).\n• **Soundless Operation:** Precision hinge alignment delivers smooth, silent door movement.`;
      }
    },
    {
      id: 'install',
      keywords: ['install', 'installation', 'assemble', 'assembly', 'fitting', 'setup', 'deliver', 'ready', 'wall', 'anchor', 'tilt'],
      highlightPartId: 'legs',
      relatedParts: ['lower_shelves', 'lock_mechanism'],
      action: 'showInstall',
      buildReply: () => {
        return `**Ready-to-Use Delivery:** This almirah ships as a factory-welded unibody—no complex carpentry assembly required!\n\n1. **Position:** Place with 1" side clearance and 22" front door-swing clearance.\n2. **Level Plinth Legs:** Confirm even floor contact so doors close flush.\n3. **Set Shelves:** Snap shelf clips into the perforated rails at your preferred height.\n4. **Test Lock:** Verify the 3-way shoot-bolt rods and safe locker.\n\nI have switched to the *Install* tab and highlighted the plinth base for Step 1.`;
      }
    },
    {
      id: 'quote',
      keywords: ['price', 'cost', 'rate', 'quote', 'quotation', 'buy', 'order', 'discount', 'gst', 'estimate'],
      highlightPartId: 'cabinet_body',
      relatedParts: ['locker', 'mirror'],
      action: 'none',
      buildReply: (cfg) => {
        const formatted = cfg.price.toLocaleString('en-IN');
        return `Your current 3D configuration (**${cfg.sizeName}**, **${cfg.doorFinishName}**, **${cfg.materialName}**, **${cfg.mirrorName}**) has an estimated ex-factory price of **₹${formatted}** (excl. GST).\n\n• Click **"Request Quotation"** in the top bar or Customize panel to generate an itemized quote with GST and delivery options.`;
      }
    }
  ];

  async function askAlmirahAI(queryText, sceneCfg, cfgSummary, apiKey) {
    const q = (queryText || '').trim();
    if (!q) return null;

    if (apiKey && apiKey.trim().length > 10) {
      try {
        const live = await callGeminiDirect(q, sceneCfg, cfgSummary, apiKey.trim());
        if (live) return live;
      } catch (err) {
        console.warn('Gemini BYOK fallback to built-in engine:', err);
      }
    }

    const lower = q.toLowerCase();
    let bestRule = null;
    let bestScore = 0;

    for (const rule of KNOWLEDGE_RULES) {
      let score = 0;
      for (const kw of rule.keywords) {
        if (lower.includes(kw)) score += kw.length > 4 ? 3 : 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestRule = rule;
      }
    }

    if (!bestRule) {
      return {
        answer: `Your configured **${cfgSummary.sizeName} (${cfgSummary.dimsText})** steel almirah includes 11 precision components—including the **Wavy Dressing Mirror**, **3-Way Shoot-Bolt Lock**, **Built-In Safe Locker**, **Lockable Drawer**, **Chrome Hanging Rod**, and **Adjustable Shelves**.\n\nAsk about any feature (for example *"How secure is the safe locker?"*, *"Show the 3-way lock"*, or *"Are the shelves adjustable?"*) and I will highlight and animate that 3D component visually.`,
        highlightPartId: 'cabinet_body',
        relatedParts: ['locker', 'lock_mechanism', 'drawer', 'mirror'],
        action: 'openDoors',
        source: 'Built-in Visual AI'
      };
    }

    return {
      answer: bestRule.buildReply(cfgSummary, sceneCfg),
      highlightPartId: bestRule.highlightPartId,
      relatedParts: bestRule.relatedParts,
      action: bestRule.action,
      source: 'Built-in Visual AI'
    };
  }

  async function callGeminiDirect(question, sceneCfg, cfgSummary, apiKey) {
    const validParts = [
      'cabinet_body', 'left_door', 'mirror', 'right_door', 'lock_mechanism',
      'locker', 'drawer', 'hanging_bay', 'upper_shelves', 'lower_shelves', 'legs'
    ];
    const sysPrompt = `You are the 3D Product Visual Assistant for a premium CRCA Cold-Rolled Steel Almirah.
Current configuration: Size=${cfgSummary.sizeName} (${cfgSummary.dimsText}), Door=${cfgSummary.doorFinishName}, Body=${cfgSummary.bodyColorName}, Material=${cfgSummary.materialName}, Mirror=${cfgSummary.mirrorName}, Addons=${cfgSummary.addons.join(', ') || 'None'}, Price=INR ${cfgSummary.price}.
Valid highlightPartId values: ${validParts.join(', ')}.
Valid action values: "openDoors", "closeDoors", "openLocker", "openDrawer", "cycleLock", "demoShelf", "showInstall", "none".
Respond in clear, professional English (3-5 concise bullet points/sentences) and ALWAYS choose the single most relevant highlightPartId so the 3D viewer highlights and focuses on it.
Return strict JSON: {"answer":"...", "highlightPartId":"...", "relatedParts":["..."], "action":"..."}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: sysPrompt }] },
        contents: [{ role: 'user', parts: [{ text: question }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.4
        }
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;
    const parsed = JSON.parse(rawText);
    if (!validParts.includes(parsed.highlightPartId)) {
      parsed.highlightPartId = 'cabinet_body';
    }
    parsed.source = 'Gemini Live AI';
    return parsed;
  }

  global.AlmirahAIEngine = { askAlmirahAI };
})(window);
