// Custom vector illustrations: Human Buyer/Traveller, Shop-Owner Seller, and 4 Tour Mascot Poses
function mascotBuyerHumanSvg(size = 90) {
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-label="Buyer traveller cartoon">
    <ellipse cx="60" cy="111" rx="32" ry="6" fill="rgba(15,42,68,.12)"/>
    <!-- Backpack -->
    <rect x="24" y="54" width="16" height="34" rx="7" fill="#0F2A44"/>
    <rect x="80" y="54" width="16" height="34" rx="7" fill="#0F2A44"/>
    <!-- Body / Hoodie -->
    <path d="M34 62 Q60 54 86 62 L90 102 Q60 108 30 102 Z" fill="#1FA67A"/>
    <rect x="46" y="74" width="28" height="18" rx="6" fill="#E6F7F1"/>
    <circle cx="60" cy="83" r="4.5" fill="#0F2A44"/>
    <!-- Head & Hair -->
    <circle cx="60" cy="40" r="20" fill="#FFD6B0"/>
    <path d="M40 37 Q44 18 60 18 Q77 18 80 37 Q70 28 60 30 Q49 28 40 37 Z" fill="#0F2A44"/>
    <circle cx="53" cy="41" r="3" fill="#0F2A44"/>
    <circle cx="67" cy="41" r="3" fill="#0F2A44"/>
    <path d="M54 48 Q60 53 66 48" fill="none" stroke="#0F2A44" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Map / Phone in hand -->
    <rect x="82" y="70" width="22" height="26" rx="4" fill="#fff" stroke="#0F2A44" stroke-width="2"/>
    <circle cx="93" cy="81" r="4" fill="#E8A33D"/>
    <path d="M87 90 L99 90" stroke="#1FA67A" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

function mascotBuyerPose(step = 0) {
  const props = [
    // 0: Browse area (pin badge)
    `<circle cx="95" cy="30" r="14" fill="#1FA67A"/><path d="M95 22c-4 0-7 3-7 7 0 5 7 12 7 12s7-7 7-12c0-4-3-7-7-7zm0 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#fff"/>`,
    // 1: Compare prices (magnifier)
    `<circle cx="96" cy="82" r="11" fill="#E6F7F1" stroke="#0F2A44" stroke-width="3"/><line x1="104" y1="90" x2="113" y2="99" stroke="#0F2A44" stroke-width="4" stroke-linecap="round"/>`,
    // 2: Contribute price (rupee coin)
    `<circle cx="97" cy="76" r="13" fill="#E8A33D" stroke="#0F2A44" stroke-width="2.5"/><text x="97" y="81" text-anchor="middle" font-size="13" font-weight="800" fill="#0F2A44">₹</text>`,
    // 3: Track expenses (wallet)
    `<rect x="82" y="70" width="28" height="20" rx="5" fill="#0F2A44"/><rect x="96" y="76" width="14" height="8" rx="3" fill="#1FA67A"/>`
  ];
  return `<svg viewBox="0 0 120 120" width="110" height="110" aria-label="LocaFair mascot pose">
    <ellipse cx="60" cy="110" rx="32" ry="6" fill="rgba(15,42,68,.12)"/>
    <rect x="28" y="34" width="64" height="68" rx="30" fill="#1FA67A"/>
    <rect x="22" y="54" width="12" height="30" rx="6" fill="#2BB88B"/>
    <rect x="86" y="54" width="12" height="30" rx="6" fill="#2BB88B"/>
    <rect x="42" y="16" width="36" height="14" rx="7" fill="#0F2A44"/>
    <circle cx="60" cy="14" r="6" fill="#4AE3B5"/>
    <rect x="38" y="42" width="44" height="30" rx="15" fill="#FFE0C2"/>
    <circle cx="51" cy="55" r="3.5" fill="#0F2A44"/>
    <circle cx="69" cy="55" r="3.5" fill="#0F2A44"/>
    <path d="M53 63c3 4 11 4 14 0" fill="none" stroke="#0F2A44" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="40" y="76" width="40" height="20" rx="10" fill="#E6F7F1"/>
    <circle cx="52" cy="86" r="5" fill="#2563EB"/>
    <circle cx="68" cy="86" r="5" fill="#1FA67A"/>
    ${props[step % props.length]}
  </svg>`;
}

function mascotSellerSvg(size = 90) {
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-label="LocaFair seller cartoon">
    <ellipse cx="60" cy="111" rx="34" ry="6" fill="rgba(15,42,68,.12)"/>
    <!-- Shop awning hat -->
    <path d="M26 32 L34 16 L86 16 L94 32 Z" fill="#0F2A44"/>
    <path d="M26 32 Q34 40 43 32 Q51 40 60 32 Q69 40 77 32 Q86 40 94 32 Z" fill="#E8A33D"/>
    <rect x="38" y="18" width="10" height="14" fill="#fff" opacity=".25"/>
    <rect x="58" y="18" width="10" height="14" fill="#fff" opacity=".25"/>
    <rect x="78" y="18" width="8" height="14" fill="#fff" opacity=".25"/>
    <!-- Body & apron -->
    <rect x="28" y="36" width="64" height="68" rx="28" fill="#0F2A44"/>
    <path d="M38 72 L82 72 L86 102 Q60 108 34 102 Z" fill="#E6F7F1"/>
    <rect x="48" y="80" width="24" height="14" rx="4" fill="#1FA67A"/>
    <text x="60" y="90" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">SHOP</text>
    <!-- Face -->
    <rect x="38" y="42" width="44" height="28" rx="14" fill="#FFE0C2"/>
    <circle cx="51" cy="54" r="3.5" fill="#0F2A44"/>
    <circle cx="69" cy="54" r="3.5" fill="#0F2A44"/>
    <path d="M53 62c3 3.5 11 3.5 14 0" fill="none" stroke="#0F2A44" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Price tag in hand -->
    <polygon points="88,68 106,68 112,78 106,88 88,88" fill="#E8A33D" stroke="#0F2A44" stroke-width="2"/>
    <text x="99" y="81" text-anchor="middle" font-size="10" font-weight="800" fill="#0F2A44">₹</text>
  </svg>`;
}
