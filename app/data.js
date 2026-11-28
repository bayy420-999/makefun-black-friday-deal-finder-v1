// The deals. Every one was read live on its store's own product page on 2026-11-28
// (checked_at_utc per deal). sale = the price the store showed; usual = the store's
// own comparable / was / list price on the same page; pct is computed from those two.
// verdict: NEW LOW = the evidence says lowest price ever; STRONG PRICE = a genuine
// cut of 30%+ off the store's own usual price; ROUTINE SALE = a real cut under 30%.
// evidence is the store-page fact behind the verdict; note carries cautions.

export const deals = [
  {
    id: "lg-b6-65-oled",
    title: "LG 65\" B6 OLED AI 4K Smart webOS TV (2026)",
    brand: "LG", category: "TVs", store: "Best Buy",
    price: 1199.99, was: 1999.99, pct: 40.0,
    url: "https://www.bestbuy.com/product/lg-65-class-b6-oled-ai-4k-smart-webos-tv-with-perfect-black-vivid-color-and-magic-remote-2026/JJ8VPZKFZ7/sku/6673135",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,999.99 on the product page; Save $800 shown.",
    note: "Black Friday Doorbuster; Best Buy sale ends Nov 28."
  },
  {
    id: "lg-b6e-65-oled",
    title: "LG 65\" B6E OLED AI 4K Smart webOS TV (2026)",
    brand: "LG", category: "TVs", store: "Best Buy",
    price: 999.99, was: 1899.99, pct: 47.4,
    url: "https://www.bestbuy.com/product/lg-65-class-b6e-oled-ai-4k-smart-webos-tv-with-perfect-black-and-vivid-color-2026/JJ8VPZZJGY/sku/6680627",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,899.99 on the product page; Save $900 shown.",
    note: "Black Friday Doorbuster; Best Buy sale ends Nov 28."
  },
  {
    id: "galaxy-s26-ultra",
    title: "Samsung Galaxy S26 Ultra 256GB (Unlocked)",
    brand: "Samsung", category: "Phones", store: "Best Buy",
    price: 949.99, was: 1399.99, pct: 32.1,
    url: "https://www.bestbuy.com/product/samsung-galaxy-s26-ultra-256gb-unlocked-black/JJGRF36YGZ",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,399.99 on the product page; Save $450 shown.",
    note: "Black Friday Deal; unlocked, 12GB RAM, Snapdragon 8 Elite Gen 5."
  },
  {
    id: "lg-b6e-55-oled",
    title: "LG 55\" B6E OLED AI 4K Smart webOS TV (2026)",
    brand: "LG", category: "TVs", store: "Best Buy",
    price: 699.99, was: 1399.99, pct: 50.0,
    url: "https://www.bestbuy.com/product/lg-55-class-b6e-oled-ai-4k-smart-webos-tv-with-perfect-black-and-vivid-color-2026/JJ8VPZZ7PZ/sku/6680628",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,399.99 on the product page; Save $700 shown.",
    note: "Trending Deal; Black Friday sale ends Nov 28."
  },
  {
    id: "hp-omnibook-5-14",
    title: "HP OmniBook 5 14\" 2K OLED Touchscreen Laptop (Intel Core 5, 8GB, 256GB)",
    brand: "HP", category: "Laptops", store: "Best Buy",
    price: 449.99, was: 799.99, pct: 43.8,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $799.99 on the product page; Save $350 shown.",
    note: "Doorbuster; page showed deal ending in ~20h at time of check."
  },
  {
    id: "lenovo-yoga-7a-16",
    title: "Lenovo Yoga 7a 2-in-1 16\" Laptop (Ryzen AI 5 430, 16GB, 512GB)",
    brand: "Lenovo", category: "Laptops", store: "Best Buy",
    price: 699.99, was: 1249.99, pct: 44.0,
    url: "https://www.bestbuy.com/product/lenovo-yoga-7a-2-in-1-16-2k-lcd-touchscreen-laptop-amd-ryzen-ai-5-430-2026-16gb-memory-512gb-storage-copilot-pc-seashell/JJGH36LG7K/sku/6672162",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,249.99 on the product page; Save $550 shown.",
    note: "Black Friday Deal; page showed deal ending in ~20h at time of check."
  },
  {
    id: "tcl-qm6k-55",
    title: "TCL 55\" QM6K QD Mini-LED 4K Google TV (2025)",
    brand: "TCL", category: "TVs", store: "Best Buy",
    price: 449.99, was: 799.99, pct: 43.8,
    url: "https://www.bestbuy.com/product/tcl-55-qm6k-series-4k-uhd-hdr-qd-mini-led-smart-tv-with-google-tv-2025/J36QYTQW5C",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $799.99 on the product page; Save $350 shown.",
    note: "Live page price was $449.99, lower than the $479.99 in search snippets — used the live page price."
  },
  {
    id: "lenovo-loq-15",
    title: "Lenovo LOQ 15.6\" Gaming Laptop (Ryzen 7 170, RTX 5050, 16GB, 512GB)",
    brand: "Lenovo", category: "Laptops", store: "Best Buy",
    price: 1049.99, was: 1499.99, pct: 30.0,
    url: "https://www.bestbuy.com/product/lenovo-loq-15-6-2k-gaming-laptop-amd-ryzen-7-170-2025-16gb-memory-nvidia-geforce-rtx-5050-512gb-storage-eclipse-black/JJGH3K2C7T/sku/6673556",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,499.99 on the product page; Save $450 shown.",
    note: "Doorbuster; page showed deal ending in ~20h at time of check."
  },
  {
    id: "samsung-frame-65",
    title: "Samsung 65\" The Frame LS03H 4K QLED Smart TV (2026)",
    brand: "Samsung", category: "TVs", store: "Best Buy",
    price: 999.99, was: 1499.99, pct: 33.3,
    url: "https://www.bestbuy.com/product/samsung-65-class-ls03h-series-the-frame-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF3HJXQ/sku/6671650",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,499.99 on the product page; Save $500 shown.",
    note: "Black Friday Deal; free gift with purchase shown on page."
  },
  {
    id: "pixel-11-pro",
    title: "Google Pixel 11 Pro 256GB (Unlocked)",
    brand: "Google", category: "Phones", store: "Best Buy",
    price: 749.0, was: 1099.0, pct: 31.8,
    url: "https://www.bestbuy.com/product/google-pixel-11-pro-256gb-unlocked-obsidian/J39TC8239J/sku/6684520",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $1,099.00 on the product page; Save $350 shown.",
    note: "Black Friday Deal; unlocked, Obsidian, 12GB RAM."
  },
  {
    id: "galaxy-tab-a11-plus",
    title: "Samsung Galaxy Tab A11+ 11\" 128GB Wi-Fi",
    brand: "Samsung", category: "Tablets", store: "Best Buy",
    price: 199.99, was: 299.99, pct: 33.3,
    url: "https://www.bestbuy.com/product/samsung-galaxy-tab-a11-11-128gb-wi-fi-gray/JJGRF3QGQQ/sku/6665037",
    checked: "2026-11-28T09:56:28Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $299.99 on the product page; Save $100 shown.",
    note: "Trending Deal; Black Friday sale ends Nov 28."
  },
  {
    id: "sony-xm6",
    title: "Sony WH-1000XM6 Wireless Noise Cancelling Headphones - Black",
    brand: "Sony", category: "Audio", store: "Best Buy",
    price: 348.0, was: 458.0, pct: 24.0,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm6-best-wireless-noise-cancelling-headphones-black/J7XSRH5RCF",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "ROUTINE SALE",
    evidence: "Best Buy's own page shows Black Friday Deal $348, Save $110, Comp. Value $458.00; multiple outlets call it the XM6's all-time low.",
    note: "Best Buy Black Friday sale ends Nov 28; also $348 at Amazon and Sony per CNN Nov 27."
  },
  {
    id: "sony-xm5",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Over-the-Ear Headphones - Black",
    brand: "Sony", category: "Audio", store: "Best Buy",
    price: 169.99, was: 398.0, pct: 57.3,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "NEW LOW",
    evidence: "Best Buy's own page shows Doorbuster $169.99, Save $228.01, Comp. Value $398.00; The Verge called it the lowest price ever for the XM5.",
    note: "Doorbuster with live countdown on the page (deal ends today, Nov 28)."
  },
  {
    id: "bose-qc2",
    title: "Bose QuietComfort Headphones (2nd Gen) - Hazelnut Taupe",
    brand: "Bose", category: "Audio", store: "Best Buy",
    price: 199.0, was: 359.0, pct: 44.6,
    url: "https://www.bestbuy.com/product/bose-quietcomfort-headphones-2nd-gen-wireless-over-ear-active-noise-cancelling-immersive-audio-usb-c-charging-hazelnut-taupe/J7C5V6W9X4",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own page shows Black Friday Deal $199, Save $160, Comp. Value $359.00; model launched Aug 2026, so this is a genuine cut on a current model, not clearance.",
    note: "Also $199 at Amazon and Bose.com; Best Buy Black Friday sale ends Nov 28."
  },
  {
    id: "bose-qc1",
    title: "Bose QuietComfort Wireless Noise Cancelling Over-the-Ear Bluetooth Headphones (1st Gen) - Cypress Green",
    brand: "Bose", category: "Audio", store: "Best Buy",
    price: 169.0, was: 359.0, pct: 52.9,
    url: "https://www.bestbuy.com/product/bose-quietcomfort-wireless-noise-cancelling-over-the-ear-bluetooth-headphones-cypress-green/J7C5V6TLY2",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "NEW LOW",
    evidence: "Best Buy's own page shows Black Friday Deal $169, Save $190, Comp. Value $359.00; matches the model's lowest price ever per The Verge/DealNews.",
    note: "Previous-gen model being cleared, but the $359 list was its real long-standing price."
  },
  {
    id: "beats-studio-pro",
    title: "Beats Studio Pro Wireless Noise Cancelling Over-the-Ear Headphones - Duotone Gray",
    brand: "Beats", category: "Audio", store: "Best Buy",
    price: 139.99, was: 299.99, pct: 53.3,
    url: "https://www.bestbuy.com/product/beats-studio-pro-wireless-noise-cancelling-over-the-ear-headphones-duotone-gray/JJGCQP9KV8",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own page shows Black Friday Deal $139.99, Save $160, Comp. Value $299.99; $139.95 also at Amazon per MacRumors/Popsci.",
    note: "Select colors at this price; Black also $139.99 on the same page family."
  },
  {
    id: "sonos-beam-2",
    title: "Sonos Beam (Gen 2) 5.0 Channel Smart Soundbar with Dolby Atmos - Black",
    brand: "Sonos", category: "Audio", store: "Best Buy",
    price: 339.0, was: 499.0, pct: 32.1,
    url: "https://www.bestbuy.com/product/sonos-beam-gen-2-5-0-channel-smart-soundbar-with-dolby-atmos-black/J39H373LWC",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own page shows Black Friday Deal $339, Save $160, Comp. Value $499.00; same $339 at Amazon per Gizmodo/Kotaku Nov 25-27.",
    note: "Best Buy Black Friday sale ends Nov 28."
  },
  {
    id: "jbl-charge-6",
    title: "JBL Charge 6 Portable Wireless Speaker (2025) - Blue",
    brand: "JBL", category: "Audio", store: "Best Buy",
    price: 139.95, was: 199.95, pct: 30.0,
    url: "https://www.bestbuy.com/product/jbl-charge-6-portable-wireless-speaker-2025-blue/J7LXFW3JFQ",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own page shows Black Friday Deal $139.95, Save $60, Comp. Value $199.95; JBL's own store lists the same $139.95 from $199.95.",
    note: "2025 model, in stock at Best Buy; also $139.95 at Amazon."
  },
  {
    id: "switch-2-mario-kart",
    title: "Nintendo Switch 2 + Mario Kart World Bundle",
    brand: "Nintendo", category: "Gaming", store: "Best Buy",
    price: 499.99, was: 549.99, pct: 9.1,
    url: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "ROUTINE SALE",
    evidence: "Best Buy's own page shows Doorbuster $499.99, Save $50, Comp. Value $549.99, with 'Black Friday Deal! Save $50 from 11/22 - 12/5'; Nintendo's official $50 cut, live at Amazon/Walmart/Target too.",
    note: "Only 9.1% off, BUT it is the only official console price cut of Black Friday 2026 and effectively gets Mario Kart World free (console alone is $499.99). Doorbuster, ends today at Best Buy; sale runs to Dec 5."
  },
  {
    id: "dualsense-midnight",
    title: "Sony DualSense Wireless Controller for PS5 - Midnight Black",
    brand: "Sony", category: "Gaming", store: "Best Buy",
    price: 54.99, was: 74.99, pct: 26.7,
    url: "https://www.bestbuy.com/product/sony-interactive-entertainment-dualsense-wireless-controller-for-ps5-pc-mac-mobile-midnight-black/JXHQ37T9XC",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "ROUTINE SALE",
    evidence: "Best Buy's own page shows Black Friday Deal $54.99, Save $20, Comp. Value $74.99; the standard $20-off DualSense Black Friday cut, also at Amazon/GameStop/PlayStation Direct.",
    note: "Best Buy Black Friday sale ends Nov 28; most colors at $54.99."
  },
  {
    id: "xbox-controller-usbc",
    title: "Microsoft Xbox Wireless Controller + USB-C Cable - Carbon Black",
    brand: "Microsoft", category: "Gaming", store: "Best Buy",
    price: 44.99, was: 59.99, pct: 25.0,
    url: "https://www.bestbuy.com/product/microsoft-xbox-wireless-controller-usb-c-cable-for-xbox-series-x-xbox-series-s-xbox-one-pcs-and-cloud-enabled-devices-carbon-black-usb-c/6436824",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "ROUTINE SALE",
    evidence: "Best Buy's own page shows $44.99, Save $15, Comp. Value $59.99 for this controller + USB-C cable bundle; Slickdeals lists it as $45 vs $60.",
    note: "Standalone controller (no cable) is $49.99 vs $64.99 on Best Buy."
  },
  {
    id: "arctis-nova-5x",
    title: "SteelSeries Arctis Nova 5X Wireless Gaming Headset - Black",
    brand: "SteelSeries", category: "Gaming", store: "Best Buy",
    price: 99.99, was: 149.99, pct: 33.3,
    url: "https://www.bestbuy.com/product/steelseries-arctis-nova-5x-2-4ghz-wireless-over-the-ear-gaming-headset-for-xbox-xs-xbox-one-ps5-ps4-pc-and-switch-switch-2-black/J3GTVPH74C",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own page shows $99.99, Save $50, Comp. Value $149.99; cross-platform (Xbox/PS5/PC/Switch/Switch 2) headset, also $99.99 at Amazon per Tom's Guide.",
    note: "Trending Deal badge on Best Buy; White also $99.99."
  },
  {
    id: "pulse-elite",
    title: "Sony PULSE Elite Wireless Headset - Midnight Black",
    brand: "Sony", category: "Gaming", store: "Best Buy",
    price: 109.99, was: 149.99, pct: 26.7,
    url: "https://www.bestbuy.com/product/sony-pulse-elite-wireless-headset-midnight-black/JXHQ3C2QZY",
    checked: "2026-11-28T09:56:18Z", source: "Best Buy product page",
    verdict: "ROUTINE SALE",
    evidence: "Best Buy's own page shows Black Friday Deal $109.99, Save $40, Comp. Value $149.99; official PS5 headset with planar magnetic drivers, also $109.99 at Amazon/Walmart.",
    note: "In stock at Best Buy; White version also $109.99."
  },
  {
    id: "dyson-v9",
    title: "Dyson V9 Motorbar Cordless Vacuum",
    brand: "Dyson", category: "Vacuums", store: "Dyson",
    price: 269.99, was: 599.99, pct: 55.0,
    url: "https://www.dyson.com/vacuum-cleaners/cordless/v9/motorbar",
    checked: "2026-11-28T09:56:00Z", source: "Dyson product page",
    verdict: "STRONG PRICE",
    evidence: "Dyson's own was-price $599.99 on its product page, save $330; also $269.95 on Amazon per multiple deal trackers.",
    note: "In stock. Dyson's lightest stick, 100 AW, 40 min runtime."
  },
  {
    id: "dyson-v12",
    title: "Dyson V12 Detect Slim Cordless Vacuum",
    brand: "Dyson", category: "Vacuums", store: "Dyson",
    price: 399.99, was: 729.99, pct: 45.2,
    url: "https://www.dyson.com/vacuum-cleaners/cordless/v12/detect-slim-yellow",
    checked: "2026-11-28T09:57:00Z", source: "Dyson product page",
    verdict: "STRONG PRICE",
    evidence: "Dyson's own Black Friday featured offer: was $729.99, save $330.",
    note: "Black Friday featured offer on dyson.com."
  },
  {
    id: "dyson-v8",
    title: "Dyson V8 Cyclone + Car Cleaning Kit Cordless Vacuum",
    brand: "Dyson", category: "Vacuums", store: "Dyson",
    price: 299.99, was: 449.99, pct: 33.3,
    url: "https://www.dyson.com/vacuum-cleaners/cordless/v8-cyclone/car-cleaning-kit",
    checked: "2026-11-28T09:57:00Z", source: "Dyson product page",
    verdict: "STRONG PRICE",
    evidence: "Dyson's own Black Friday offer: was $449.99, save $150.",
    note: "Includes car cleaning kit."
  },
  {
    id: "dyson-v15",
    title: "Dyson V15 Detect + Dok Cordless Vacuum (Yellow/Nickel)",
    brand: "Dyson", category: "Vacuums", store: "Best Buy",
    price: 599.99, was: 899.99, pct: 33.3,
    url: "https://www.bestbuy.com/product/dyson-v15-detect-dok-newest-model-cordless-vacuum-yellow-nickel/6675887",
    checked: "2026-11-28T09:56:00Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $899.99, save $300, labelled Black Friday Deal.",
    note: "Black Friday Deal, deal timer showed ~20h left at check — ends Nov 28. Sold by Best Buy, in stock."
  },
  {
    id: "shark-navigator-nv360",
    title: "Shark Navigator Lift-Away Deluxe Upright Vacuum NV360 (Blue)",
    brand: "Shark", category: "Vacuums", store: "Best Buy",
    price: 124.99, was: 199.99, pct: 37.5,
    url: "https://www.bestbuy.com/product/shark-navigator-lift-away-deluxe-upright-vacuum-cleaner-pet-friendly-large-dust-cup-nv360-blue/JXJVXGW2X7",
    checked: "2026-11-28T09:56:00Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own comparable value $199.99, save $75, labelled Black Friday Deal.",
    note: "4.6 stars, 8,258 reviews. Pet-friendly, HEPA, lift-away."
  },
  {
    id: "roomba-105",
    title: "iRobot Roomba 105 Cordless Robot Vacuum Q312020",
    brand: "iRobot", category: "Vacuums", store: "Target",
    price: 149.99, was: 299.99, pct: 50.0,
    url: "https://www.target.com/p/irobot-roomba-105-vac-robot-vacuum/-/A-94371681",
    checked: "2026-11-28T09:56:00Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own reg price $299.99 shown on its Black Friday Roomba page; product page JSON-LD confirms $149.99.",
    note: "Caution: Target reviews are poor (many 1-star: battery, connectivity, remapping issues). Price is genuine; product quality is contested."
  },
  {
    id: "roomba-205",
    title: "iRobot Roomba 205 DustCompactor Robot Vacuum U112020",
    brand: "iRobot", category: "Vacuums", store: "Target",
    price: 149.99, was: 449.99, pct: 66.7,
    url: "https://www.target.com/p/irobot-roomba-205-dustcompactor-robot-vacuum/-/A-94371653",
    checked: "2026-11-28T09:56:00Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own reg price $449.99 shown on its Black Friday Roomba page; product page JSON-LD confirms $149.99.",
    note: "Deepest % cut in this set. Caution: reviews also weak (battery life, noise, navigation complaints)."
  },
  {
    id: "shark-matrix-rv2610",
    title: "Shark Matrix Plus 2-in-1 Robot Vacuum & Mop RV2610WA",
    brand: "Shark", category: "Vacuums", store: "Target",
    price: 299.99, was: 699.99, pct: 57.1,
    url: "https://www.target.com/p/shark-matrix-plus-2in1-robot-vacuum-38-mop-with-sonic-mopping-matrix-clean-hepa-bagless-self-empty-rv2610wa/-/A-86794821",
    checked: "2026-11-28T09:56:00Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own reg price $699.99 shown on its Black Friday Roomba/vacuum page; product page JSON-LD confirms $299.99.",
    note: "Self-empty base, sonic mopping. Caution: several recent reviews report water-reservoir leaking and durability issues."
  },
  {
    id: "kitchenaid-artisan-5qt",
    title: "KitchenAid Artisan Series 5-Quart Tilt-Head Stand Mixer KSM150PS",
    brand: "KitchenAid", category: "Home & Kitchen", store: "KitchenAid",
    price: 349.99, was: 499.99, pct: 30.0,
    url: "https://www.kitchenaid.com/countertop-appliances/stand-mixers/tilt-head-stand-mixers/p.artisan-series-5-quart-tilt-head-stand-mixer.KSM150PSWH.html",
    checked: "2026-11-28T09:57:00Z", source: "KitchenAid product page",
    verdict: "STRONG PRICE",
    evidence: "KitchenAid's own Black Friday Event price: $349.99 vs $499.99 MSRP in its compare table; Keepa history per DudProof: ~30% under its usual selling price, matching last Black Friday.",
    note: "Black Friday Event, ends Dec 26 on kitchenaid.com."
  },
  {
    id: "ninja-af181",
    title: "Ninja Air Fryer Pro XL 6-in-1 AF181 (6.5 Qt)",
    brand: "Ninja", category: "Home & Kitchen", store: "SharkNinja",
    price: 99.99, was: 179.99, pct: 44.4,
    url: "https://www.sharkninja.com/ninja-air-fryer-pro-xl-6-in-1/AF181.html",
    checked: "2026-11-28T09:56:00Z", source: "SharkNinja product page",
    verdict: "STRONG PRICE",
    evidence: "SharkNinja's own struck-through price $179.99 on its product page.",
    note: "MaxCrisp 450F, 6.5-qt basket fits 9 lbs wings."
  },
  {
    id: "ninja-dz550",
    title: "Ninja Foodi 6-in-1 10-Qt XL 2-Basket Air Fryer with DualZone DZ550",
    brand: "Ninja", category: "Home & Kitchen", store: "SharkNinja",
    price: 149.99, was: 249.99, pct: 40.0,
    url: "https://www.sharkninja.com/ninja-foodi-6-in-1-smart-10-qt.-2-basket-air-fryer/DZ550.html",
    checked: "2026-11-28T09:56:00Z", source: "SharkNinja product page",
    verdict: "STRONG PRICE",
    evidence: "SharkNinja's own struck-through price $249.99 on its product page.",
    note: "DualZone, Smart Cook thermometer, 2x 5-qt baskets. Matches the $128-150 range reported by deal sites; $149.99 is the SharkNinja direct price."
  },
  {
    id: "apple-watch-ultra-3",
    title: "Apple Watch Ultra 3 (GPS + Cellular) 49mm Titanium Case with Black Alpine Loop",
    brand: "Apple", category: "Wearables", store: "Best Buy",
    price: 549.0, was: 799.0, pct: 31.3,
    url: "https://www.bestbuy.com/product/apple-watch-ultra-3-gps-cellular-49mm-titanium-case-with-black-alpine-loop-medium-black-2025/JJGCQL87VH/sku/6572974",
    checked: "2026-11-28T09:57:16Z", source: "Best Buy product page",
    verdict: "NEW LOW",
    evidence: "Best Buy's own page shows Save $250 off comp. value $799.00; MacRumors confirms all-time low.",
    note: "Black Friday Deal; Best Buy Black Friday sale ends Nov 28."
  },
  {
    id: "garmin-forerunner-265",
    title: "Garmin Forerunner 265 (46mm, AMOLED GPS Running Watch)",
    brand: "Garmin", category: "Fitness", store: "Garmin",
    price: 299.99, was: 449.99, pct: 33.3,
    url: "https://www.garmin.com/en-US/p/886725/pn/010-02810-00/",
    checked: "2026-11-28T09:57:16Z", source: "Garmin product page",
    verdict: "STRONG PRICE",
    evidence: "Garmin's own page shows Sale $449.99, Save $150, $299.99; matches last year's lowest price per multiple trackers.",
    note: "Garmin Holiday/Black Friday sale; also $299.99 at Best Buy."
  },
  {
    id: "garmin-instinct-3",
    title: "Garmin Instinct 3 AMOLED 45mm Rugged GPS Smartwatch",
    brand: "Garmin", category: "Fitness", store: "Garmin",
    price: 249.99, was: 349.99, pct: 28.6,
    url: "https://www.garmin.com/en-US/p/1316397/",
    checked: "2026-11-28T09:57:16Z", source: "Garmin product page",
    verdict: "ROUTINE SALE",
    evidence: "Garmin's own store was-price $349.99; note Amazon shows $449.99 crossed out but that is inflated vs Garmin's $349.99 regular, so using Garmin's own $349.99.",
    note: "Below the 30% target on Garmin's own pricing (28.6%) but genuine; Amazon's 44% claim uses an inflated list price."
  },
  {
    id: "garmin-fenix-8-pro",
    title: "Garmin fenix 8 Pro 51mm MicroLED Sapphire Smartwatch",
    brand: "Garmin", category: "Fitness", store: "Garmin",
    price: 1099.99, was: 1599.99, pct: 31.3,
    url: "https://www.garmin.com/en-US/p/1723221/pn/010-03380-00/",
    checked: "2026-11-28T09:57:16Z", source: "Garmin product page",
    verdict: "STRONG PRICE",
    evidence: "Garmin's own page shows $1,099.99 under the Black Friday sale banner; $1,599.99 list confirmed by SunnySports/Gadgets & Wearables Garmin listings, save $500.",
    note: "Highest-ticket deal in the set; $500 off."
  },
  {
    id: "fitbit-inspire-3",
    title: "Google Fitbit Inspire 3 Health & Fitness Tracker (Midnight Zen)",
    brand: "Fitbit", category: "Fitness", store: "Best Buy",
    price: 69.95, was: 99.95, pct: 30.0,
    url: "https://www.bestbuy.com/product/google-fitbit-inspire-3-health-fitness-tracker-works-with-android-and-ios-midnight-zen-2022/J3GWJ6S29F/sku/6514030",
    checked: "2026-11-28T09:57:16Z", source: "Best Buy product page",
    verdict: "STRONG PRICE",
    evidence: "Best Buy's own page: Black Friday Deal, Save $30, comp. value $99.95; Google Store shows the same $69.95.",
    note: "Black Friday Deal, ends Nov 28; Google Store sale runs to Dec 2."
  },
  {
    id: "lego-mos-eisley-75425",
    title: "LEGO Star Wars SMART Play: Mos Eisley Cantina Set 75425 (666 pcs)",
    brand: "LEGO", category: "Toys", store: "Best Buy",
    price: 38.99, was: 79.99, pct: 51.3,
    url: "https://www.bestbuy.com/product/lego-star-wars-smart-play-mos-eisley-cantina-set-75425/JXPLL2HV5T/sku/6647125",
    checked: "2026-11-28T09:57:16Z", source: "Best Buy product page",
    verdict: "NEW LOW",
    evidence: "Best Buy's own page: Save $41 off comp. value $79.99; bricksales price history says all-time low, LEGO.com still $79.99.",
    note: "Best Buy countdown showed ~20h left at time of check (Nov 28); SMART Brick NOT included; also $38.99 at Target (reg $64.99 there)."
  },
  {
    id: "lego-mooshroom-21270",
    title: "LEGO Minecraft The Mooshroom House 21270 (500 pcs)",
    brand: "LEGO", category: "Toys", store: "Target",
    price: 24.99, was: 46.49, pct: 46.2,
    url: "https://www.target.com/p/lego-minecraft-the-mooshroom-house-toy-figures-and-building-playset-21270/-/A-92538355",
    checked: "2026-11-28T09:57:16Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own listing shows reg $46.49, sale $24.99; product page confirms $24.99 in stock.",
    note: "Target Black Friday sale runs Nov 22-29."
  },
  {
    id: "lego-mando-helmet-75328",
    title: "LEGO Star Wars The Mandalorian Helmet Model 75328",
    brand: "LEGO", category: "Toys", store: "Target",
    price: 34.99, was: 69.99, pct: 50.0,
    url: "https://www.target.com/p/lego-star-wars-the-mandalorian-helmet-model-75328/-/A-83783459",
    checked: "2026-11-28T09:57:16Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own listing shows reg $69.99, sale $34.99 (= LEGO MSRP $69.99); product page confirms $34.99 in stock.",
    note: "Target Black Friday sale runs Nov 22-29; adult display helmet."
  },
  {
    id: "lego-olaf-bruni-43287",
    title: "LEGO Disney Frozen Olaf and Bruni's Picnic Fun 43287",
    brand: "LEGO", category: "Toys", store: "Target",
    price: 23.99, was: 39.99, pct: 40.0,
    url: "https://www.target.com/p/lego-disney-frozen-olaf-and-bruni-8217-s-picnic-fun-43287/-/A-94756851",
    checked: "2026-11-28T09:57:16Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own listing shows reg $39.99, sale $23.99; product page confirms $23.99 in stock.",
    note: "Target Black Friday sale runs Nov 22-29; ages 7+."
  },
  {
    id: "lego-throne-room-75427",
    title: "LEGO Star Wars SMART Play: Throne Room Duel & A-Wing 75427 (962 pcs)",
    brand: "LEGO", category: "Toys", store: "Target",
    price: 111.99, was: 159.99, pct: 30.0,
    url: "https://www.target.com/p/lego-star-wars-smart-play-throne-room-duel-38-a-wing-75427/-/A-94756908",
    checked: "2026-11-28T09:57:16Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own listing shows reg $159.99, sale $111.99; product page confirms $111.99 in stock.",
    note: "All-in-one SMART Play set: includes 2 SMART Bricks + charger (unlike the compatible-only sets)."
  },
  {
    id: "lego-at-st-75424",
    title: "LEGO Star Wars SMART Play: AT-ST Attack on Endor 75424",
    brand: "LEGO", category: "Toys", store: "Target",
    price: 27.99, was: 39.99, pct: 30.0,
    url: "https://www.target.com/p/lego-star-wars-smart-play-at-st-attack-on-endor-75424/-/A-1003785221",
    checked: "2026-11-28T09:57:16Z", source: "Target product page",
    verdict: "STRONG PRICE",
    evidence: "Target's own listing shows reg $39.99, sale $27.99; product page confirms $27.99 in stock.",
    note: "Target Black Friday sale runs Nov 22-29; SMART Brick NOT included."
  },
];

export const CHECKED_DAY = "Nov 28, 2026";
export const TOTAL_SAVINGS = 10311.51;
