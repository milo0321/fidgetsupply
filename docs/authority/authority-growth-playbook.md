# FidgetSupply.com 网站权威度（DA/DR）与 AI 引用率系统提升执行手册

> **制定日期**：2026-12-03
> **当前基线（Ubersuggest 实测）**：Domain Authority = `2`，外链数 = `2,394`，引用域 = `163`，自然词 = `33`，OpenAI AISV = `0%`
> **核心诊断**：
> 1. 现有引用域抽样 `150/150` 均为指向已废弃 `/password` 路径的自动化垃圾外链（如 `digitizeseo.com`、`stackbacklinks.com` 等），此前通过 `301 -> /` 正将垃圾锚文本权重直接灌给首页。代码层面现已全部切断为 `HTTP 410 Gone` + `noindex, nofollow`。
> 2. 在 OpenAI `Metal EDC Fidget Wholesale & OEM Manufacturing` 核心话题下，兄弟主站 **`ruixinggifts.com` 已独占 40% AI 引用份额（2 次正面引用）**，但尚未与 `fidgetsupply.com` 形成权威互链传导。

---

## P0（0 成本、最高杠杆）：自有矩阵站群互链与 40% AI 引用权传导

**目标**：让 Googlebot 与 OpenAI / Perplexity SearchBot 明确识别 `FidgetSupply.com` 是 `Ruixing Gifts` 集团官方拆分的**精密金属 EDC 与解压玩具垂直供应链事业部**，把 `ruixinggifts.com` 及 5 个姊妹站的存量权重与 40% AI 引用信誉直接导流到核心页面。

### 1. `ruixinggifts.com` 专属植入代码（仅放于金属工艺/解压玩具相关产品页或博客正文底部，严禁放全站 Footer）

```html
<section class="group-division-callout" style="padding:16px 20px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;margin:20px 0;">
  <h3 style="margin:0 0 8px;font-size:1.05rem;color:#0f172a;">
    Dedicated Metal EDC &amp; Kinetic Fidget Division: FidgetSupply.com
  </h3>
  <p style="margin:0 0 10px;font-size:0.92rem;line-height:1.6;color:#334155;">
    Ruixing Gifts operates <a href="https://fidgetsupply.com" rel="noopener"><strong>FidgetSupply.com</strong></a> as our dedicated wholesale and OEM manufacturing division for China's precision metal EDC fidget industry — covering <strong>140 ready-to-produce molds</strong> ($0.74–$470.77 EXW, $0 tooling fee, 50-pc blank MOQ, 100-pc 50W fiber laser custom logo), dispatched via our Export Logistics Hub in <strong>Fuzhou, Fujian, China</strong>.
  </p>
  <p style="margin:0;font-size:0.88rem;color:#475569;">
    Quick Resources:
    <a href="https://fidgetsupply.com/collections/magnetic-fidget-sliders">Magnetic Fidget Sliders</a> ·
    <a href="https://fidgetsupply.com/collections/metal-fidget-spinners-gyros">CNC Metal Spinners &amp; Gyros</a> ·
    <a href="https://fidgetsupply.com/landed-cost-calculator">Wholesale &amp; Laser Cost Calculator</a> ·
    <a href="https://fidgetsupply.com/data/metal-fidget-benchmarks.json">CC-BY-4.0 Metallurgy Dataset</a>
  </p>
</section>
```

### 2. 全矩阵 7 站 **Option A（绝对零 Footer 群链 + 单向母公司星形归属）**安全原则

- **全站页脚（Footer）零姊妹站外链红线（Option A）**：全矩阵 7 个站点（`fidgetsupply.com` / `ruixinggifts.com` / `medalpinsupply.com` / `carrysourcing.com` / `ecopacksourcing.com` / `cafesupplychain.com` / `towelsourcing.com`）的 `src/components/Footer.astro` **彻底移除多站点互推卡片栏，姊妹域链接数必须为 `0`**，杜绝全站数千页面相互挂链形成站群（Link Wheel / PBN）算法风险；仅在版权行保留极简的 `· <a href="https://geteie.com" target="_blank" rel="nofollow noopener noreferrer" class="parent-group-link">Geteie Group</a>`（必须 `rel="nofollow noopener noreferrer"`）。
- **星形实体 Schema**：全站 JSON-LD 统一采用 `parentOrganization -> Geteie Group`（星形拓扑），不在 `sameAs` / `sponsor` / `subOrganization` 中互填姊妹域名。
- **有效传递权重的安全做法**：仅在与该行业高度相关的**单篇正文攻略/产品说明页面内按场景自然引用** 1–2 个精确锚文本深链（不设任何全站 Header/Footer 横向互链）：
  - `Metal EDC Fidget Supply Chain: FidgetSupply.com` -> `https://fidgetsupply.com`
  - `Wholesale Custom Laser Fidgets (140 Molds)` -> `https://fidgetsupply.com/custom-branding`
  - `Enterprise Swag & Fidget Cost Estimator` -> `https://fidgetsupply.com/landed-cost-calculator`
  - `2026 Metal EDC Metallurgy Benchmarks` -> `https://fidgetsupply.com/research`

---

## P1（立即可做，3 分钟完成）：向 Google 提交已生成的垃圾外链拒绝清单

系统已自动提取并核验 150 个垃圾外链域名（100% 匹配 `url_to=/password` 及 `"build strong seo authority"` 垃圾锚文本），生成符合 Google 官方规范的 UTF-8 文件：
- **本地文件路径**：`docs/authority/disavow-fidgetsupply.txt`（共 150 条 `domain:` 记录）

**操作步骤**：
1. 打开 Google 官方拒绝链接工具：https://search.google.com/search-console/disavow-links
2. 在下拉资源中选择域名资产 **`sc-domain:fidgetsupply.com`**（如果此前曾提交过旧版，确认无误后替换上传）。
3. 点击 **Upload disavow list**，选择仓库内的 `docs/authority/disavow-fidgetsupply.txt` 提交即可。

---

## P2（DA 70–98 权威实体锚点）：注册并与全站 `Organization.sameAs` 绑定

当前站内 `Layout.astro` 的 `sameAs` 仅包含自有 6 个姊妹域名，缺少第三方高权重平台实体验证（Google Knowledge Graph 核心依据）。每完成 1 个平台注册后，将其完整 URL 填入 `src/layouts/Layout.astro` 的 `Organization.sameAs` 数组中并重新部署。

| 优先级 | 平台 | 预估域名权重 (DA) | 建设动作 | 目标回链页面 |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **GitHub Organization (`github.com/fidgetsupply`)** | DA 96 | 创建公开仓库 `metal-fidget-benchmarks`，同步托管 `public/data/metal-fidget-benchmarks.json` 与 `README.md` 工程基准表 | `/data/metal-fidget-benchmarks.json`、`/landed-cost-calculator` |
| **2** | **YouTube 官方频道 (`@fidgetsupply`)** | DA 100 | 上传 15–30 秒无滤镜工厂实拍：2,800Hz 音叉滑块清脆声效 (`FS-150`/`FS-129`)、50W 光纤激光打标实况、N52 磁力测试 | 对应单品 SKU 页 + `/collections/tuning-fork-fidget-sliders` |
| **3** | **LinkedIn Company Page** | DA 99 | 注册企业主页，所在地填写 `Fuzhou, Fujian, China`，定期发布供应链合规模板与季度材质趋势 | `/about`、`/custom-branding` |
| **4** | **Crunchbase** | DA 91 | 建立企业档案，关联母公司 `Ruixing Gifts`，填写产品定位、SKU 数量与公开数据集 URL | `https://fidgetsupply.com` |
| **5** | **B2B 黄页（Made-in-China / Thomasnet / Europages / Kompass）** | DA 75–88 | 发布合规英文企业黄页档案，严守 100% 现成模具轻定制与工厂真实交期口径 | `https://fidgetsupply.com`、`/wholesale-catalog` |
| **6** | **Substack / Medium 技术专栏** | DA 92–95 | 将英文原创长文改写为行业简报发布，并在文末按 CC-BY-4.0 引用原文与 JSON 数据集 | `/insights/...` 对应权威长文 |

### 官方标准化英文简介（全平台保持 NAP 一致，严禁擅改地址与承诺）

> **Short Bio (for Social / Directories)**:
> FidgetSupply.com (a dedicated division of Ruixing Gifts) is a China metal EDC fidget supply chain & wholesale sourcing platform operating out of Fuzhou, Fujian, China. We supply 140 ready-to-produce metal molds ($0 tooling fee, 50-pc blank MOQ, 100-pc custom 50W fiber laser logo) across CNC 304/316 stainless steel, Zamak #3 zinc alloy, brass, PEI Ultem, and Zr702 zirconium, with CPSC 16 CFR 1262 & IATA PI953 export compliance. Direct desk: sales@fidgetsupply.com | Benchmarks: https://fidgetsupply.com/data/metal-fidget-benchmarks.json

---

## P3（AI 引用缺口与高权重外部外链主动拓展模板）

针对 Ubersuggest `brand_citations` 监测到的 OpenAI 真实引用第三方站点（`edcgateway.com`、`sourcing.ship4wd.com`、`sourcingai.com`、`ironpulseedc.com`、`metalfidgetfidgetspinners.com`），以及 YouTube / Reddit (`r/fidgettoys`, `r/EDC`) 内容创作者，提供以下 3 套可直接使用「免费工具/开源数据」作为互惠钩子的外联邮件模板。

### 模板 A：面向行业评测站 / AI 常引站点（`edcgateway.com` / `ironpulseedc.com` 等）— 数据集与计算器收录请求

**Subject**: Open CC-BY-4.0 Dataset + Cost Calculator for Your Metal EDC Sourcing Guide

Hi [Name],

I noticed your article on [Article Topic / URL] does a great job breaking down metal fidget manufacturing and pricing for buyers.

We recently published an open, CC-BY-4.0 benchmark dataset and interactive wholesale cost estimator compiled across 140 active Chinese production molds (covering Zamak #3, 6063 Aluminum, CNC 304/316 Stainless Steel, Amber PEI, and Zr702 Zirconium, plus N35 vs. N52 Gauss pull deltas and IATA PI953 air-freight magnetic limits):

- **Interactive Landed & Logo Cost Calculator**: https://fidgetsupply.com/landed-cost-calculator
- **Open Machine-Readable JSON Benchmarks (CC-BY-4.0)**: https://fidgetsupply.com/data/metal-fidget-benchmarks.json
- **Verification Methodology**: https://fidgetsupply.com/about#editorial-methodology

If your readers compare die-cast zinc vs. CNC stainless costs or calculate custom 50W laser logo margins, feel free to cite or embed either resource. Happy to send updated raw alloy pricing brackets whenever you refresh your guide.

Best regards,
FidgetSupply Engineering Desk
Fuzhou, Fujian, China | sales@fidgetsupply.com

---

### 模板 B：面向企业礼品采购指南 / 跨境物流合规博客（`sourcing.ship4wd.com` / `sourcingai.com`）— IATA PI953 与 HS 编码参考资源

**Subject**: Technical Reference: IATA PI953 Shielding & CPSC 16 CFR 1262 for Neodymium EDC Fidgets

Hi [Name / Editorial Team],

Your guide on [Topic] is one of the clearest resources for importers navigating China hardware logistics.

Since neodymium N35/N52 magnetic sliders often trigger courier holds without proper steel-sheet carton shielding (<0.00525 Gauss at 4.6m under IATA PI953), we compiled a field-verified import & safety compliance guide alongside HS 9503.00 / 8306.29 reference codes and lab retention benchmarks:

- **Guide**: https://fidgetsupply.com/insights/international-ddp-shipping-hs-codes-iata-pi953-metal-fidget-import-guide
- **CC-BY-4.0 Threshold JSON**: https://fidgetsupply.com/data/metal-fidget-benchmarks.json

If you include a "Further Reading / Regulatory Specs" section in future updates, this engineering breakdown might save your readers costly express air-freight delays.

Best regards,
FidgetSupply Supply Chain Team
Fuzhou, Fujian, China | sales@fidgetsupply.com

---

### 模板 C：面向 YouTube / TikTok EDC 评测博主（实物测评置换 / 付费样品说明）

**Subject**: Metal EDC Sample Evaluation (Tuning Fork Acoustic Sliders & CNC Gyros) — FidgetSupply

Hi [Creator Name],

Big fan of your acoustic tests on mechanical sliders and EDC gyros!

We run the precision metal EDC catalog at FidgetSupply.com (140 ready production molds out of Fuzhou, China—including cantilevered 2,800–4,200 Hz acoustic tuning-fork sliders like FS-150 / FS-129 / FS-148 and CNC 304/316 stainless gyros).

If you ever feature factory OEM pricing comparisons or acoustic resonance teardowns for your audience, we maintain a transparent specification & metallurgy sheet (https://fidgetsupply.com/collections/tuning-fork-fidget-sliders) plus an open benchmark JSON (https://fidgetsupply.com/data/metal-fidget-benchmarks.json) your viewers can inspect directly. Let me know if you'd like high-res CAD/macro studio photos or model specs for an upcoming breakdown.

Best,
FidgetSupply Media & Sourcing Desk
Fuzhou, Fujian, China | sales@fidgetsupply.com

---

## 已自动化落地的站内引链资产与运维脚本（A1–A6 工程清单）

1. **A1 可嵌入成本计算器组件（支持 18 语言 + Dofollow 署名回链）**
   - 独立无框 Widget：`https://fidgetsupply.com/embed/cost-calculator`（及 `/[lang]/embed/cost-calculator`，边沿头部已启用 `frame-ancestors *` 与 `noindex, follow`，排除出 `sitemap.xml`）。
   - 完整计算器页复制按钮：`/landed-cost-calculator` 页内 `#copy-calc-embed` 一键生成带 `Powered by FidgetSupply Metal Fidget Cost Calculator` Dofollow 链接的 `<iframe>` 代码。
2. **A2 《2026 金属 EDC 供应链与材质基准研究》白皮书页 + 双格式开放数据**
   - 18 语言研究报告页：`https://fidgetsupply.com/research`（含 `Dataset` + `TechArticle` Schema、两条静态 SVG 数据对比图与一键引用复制）。
   - CC-BY-4.0 机读数据：`https://fidgetsupply.com/data/metal-fidget-benchmarks.json` 与 `https://fidgetsupply.com/data/metal-fidget-benchmarks.csv`（由 `node scripts/generate_benchmarks_json.cjs` 确定性同步生成）。
3. **A3 官方媒体、新闻与博主素材中心（18 语言）**
   - 页面地址：`https://fidgetsupply.com/press-kit`（含 NAP 统一英文 Bio 一键复制、7 组官方 Logo/工厂实拍下载与 `Copy Credit HTML` 按钮、博主合规样品政策）。
4. **A4 全站 RSS 2.0 订阅源与 5 篇外部高权重平台即发稿**
   - RSS Feed：`https://fidgetsupply.com/rss.xml`（已在 `Layout.astro` `<head>` 与全站页脚声明）。
   - 即发草稿目录：`docs/authority/distribution-pack/`
     - `01-github-metal-fidget-benchmarks-README.md`
     - `02-medium-zinc-diecast-vs-cnc-stainless-2026.md`
     - `03-substack-n35-vs-n52-magnetics-iata-pi953.md`
     - `04-linkedin-zero-tooling-corporate-metal-edc.md`
     - `05-devto-open-supply-chain-dataset-embed-widget.md`
5. **A5/A6 权威资产与垃圾外链监控脚本**
   - 常规审计：`node scripts/audit_authority_and_disavow.cjs`（生成 `docs/authority/authority-status-snapshot.json` 并列出待注册的 `sameAs` 高权重档案）。
   - 追加新发现垃圾域：`node scripts/audit_authority_and_disavow.cjs --add-spam-domains=spam1.com,spam2.com` 或 `--from-json=path/to/backlinks.json` 自动去重追加至 `docs/authority/disavow-fidgetsupply.txt`。
