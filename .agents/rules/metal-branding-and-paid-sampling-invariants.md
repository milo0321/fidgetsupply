# Metal Surface Logo Branding & Paid Sampling Realism Invariants

To maintain 100% engineering authenticity and protect wholesale buyers from defective surface printing on smooth metal EDC hardware, all product pages, collection hubs, insights, FAQs, i18n dictionaries (18 languages), and `/llms.txt` MUST strictly enforce the following factory branding and sampling rules.

---

## 1. Why Silk-Screen & UV Surface Printing Are NOT Recommended on Metal Fidgets
- **Physical Root Cause**: Polished, electroplated, anodized (6061/6063 aluminum), and PVD-coated metal surfaces are ultra-smooth and chemically inert (`low surface energy / poor mechanical ink adhesion`).
- **Failure Mode**: Surface-applied silk-screen or flatbed UV ink cannot mechanically bite into smooth metal and easily peels, flakes, or scratches off under continuous everyday thumb friction and pocket carry.
- **Copywriting Rule**:
  - **NEVER** recommend silk-screen printing or surface UV printing as a positive customization option on metal fidget hardware.
  - Whenever silk-screen or UV printing is mentioned in educational comparisons or FAQs, explicitly state that **our factory does NOT recommend surface silk-screen or UV ink printing on smooth metal fidgets due to poor ink adhesion and peeling under thumb friction**.

---

## 2. The 2 Factory-Recommended Metal Branding Processes & Exact Pricing

| Process | Best For | Wholesale Unit Add-On Cost | Bulk MOQ | Paid Sample Fee | Sample & Bulk Lead Time |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 50W MOPA Fiber Laser Engraving** | Monochrome vector logos, serial numbers, high-contrast permanent marks | **`+$0.15 – $0.30 USD/pc`** (`$0` setup fee) | **100 pcs/SKU** | **`$50 USD`** | **10–15 Days** |
| **2. Deep Laser Engraving + Color Fill** | Colored corporate logos (0.15–0.25mm recessed laser cavity filled with Pantone enamel so color sits below the friction plane and never peels) | **`+$0.35 – $0.60 USD/pc`** | **100–200 pcs/SKU** | **`$80 – $150 USD`** | **10–15 Days** |

---

## 3. Pre-Production Sampling Invariants
- **Paid Sampling Policy**: Custom logo pre-production sampling is ALWAYS paid:
  - Standard Fiber Laser Engraving physical sample: **`$50 USD`**.
  - Deep Laser Engraving + Color Fill physical sample: **`$80 – $150 USD`** (depending on color count and SKU geometry).
  - Pre-production sampling lead time: **`10 – 15 days`**.
- **Prohibited Legacy Claims**:
  - **NEVER** claim free physical samples, `$49 sample kits`, `100% sample fee refund/deduction`, or `48-hour / 72-hour physical custom logo samples`.
  - Free 1:1 digital vector placement mockups (`12–24 hours`) are provided prior to paid physical sampling.

---

## 4. Ready-Mold Evaluation Samples & International Courier Transit Realism
- **Tiered 1-Pc Blank Sample Pricing (Plus Buyer Courier)**: Because single-unit picking, magnetic shielding prep, and payment gateway fees make sub-MOQ `tier50` unit prices unviable on single pieces, ALL 1-pc blank evaluation samples follow a deterministic 5-tier table anchored to the SKU's 50-pc wholesale price (`tier50`):
  - `tier50 < $10 USD`: **`$25.00 USD`** (`src/utils/samplePricing.ts`)
  - `$10 <= tier50 < $15 USD`: **`$30.00 USD`**
  - `$15 <= tier50 < $20 USD`: **`$40.00 USD`**
  - `$20 <= tier50 <= $25 USD`: **`$50.00 USD`**
  - `tier50 > $25 USD`: **`Math.ceil((tier50 * 2) / 10) * 10`** (2x `tier50` rounded up to nearest `$10`, e.g. `$52.31` -> `$110`)
  - Custom logo sample add-on (when selected alongside `1-Pc Sample`): **50W Fiber Laser `+$50 USD`**, **Deep Laser + Color Fill `+$80–$150 USD`** (`+$80` base in interactive PDP calculator), plus buyer-paid courier shipping.
- **Buyer-Paid & Non-Refundable**: Because all 140 catalog items are ready-mold stock products, 1-piece physical evaluation samples and international courier shipping (DHL / FedEx / UPS) are **always paid by the buyer and non-refundable**. NEVER promise "sample fee refunded/credited toward bulk orders."
- **No Fixed Courier Transit Promises**: NEVER promise fixed international delivery windows such as `"3–5 day DHL/FedEx delivery"` or `"8–12 days door-to-door"`. Only quote controllable Fuzhou warehouse dispatch / production lead time (`3–5 days blank dispatch`, `10–15 days custom logo production`), and state clearly that final transit speed depends on the selected carrier and destination customs.
- **No Legacy `Laser / UV` Badges**: All UI metric cards and 18-language i18n dictionaries (`geo.metricLogoMoqVal`, etc.) MUST display `50W Laser` (never `Laser / UV` or silk-screen on metal).

---

## 5. Real Factory Packaging Workflow & Mold-Realistic MOQs
- **Tier 1 (Standard Included · `$0.00` · MOQ 50 pcs)**: Individual textured **Anti-Oxidation Vacuum-Sealed Pouch** (protects alloys and R188 bearings from ocean/air humidity).
- **Tier 2 (Low-MOQ Branded Upgrade · `+$0.75+/pc` · MOQ 100 pcs)**: **Stock-Mold Black Shockproof EVA Zipper Case** with silk-screen/heat-transfer logo (`$0` EVA mold fee; vacuum-sealed unit seats inside).
- **Tier 3 (Custom Retail & VIP · MOQ 500+ pcs)**: **Custom Two-Piece Rigid Cardboard Gift Box** with foil stamping & foam tray (`+$1.45+/pc`, **MOQ 500 pcs**).
- **Made-to-Order Bespoke Molds (`MOQ 1,000+ pcs`)**: Never advertise low-MOQ (200–300 pc) stock-mold Window Metal Tin Boxes unless confirmed in stock; position Window Tin Boxes and bespoke dimensions strictly as **Made-to-Order (`MOQ 1,000+ pcs`)**.
