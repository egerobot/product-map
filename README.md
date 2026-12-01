# EGEROBOT Product Map · Ürün Haritası

Every EGEROBOT and Moberium product on one interactive mind map — grouped by product line,
with App Store, Google Play, website, desktop and GitHub links on each product's card. Browser
extensions (Chrome · Firefox · Edge · Opera) and helper apps (macOS · Windows) have their own branches.

EGEROBOT ve Moberium ürünlerinin tamamı tek etkileşimli haritada — ürün hattına göre
gruplanmış; her ürünün kartında App Store, Google Play, web sitesi, masaüstü ve GitHub bağlantıları.
Tarayıcı eklentileri (Chrome · Firefox · Edge · Opera) ve yardımcı uygulamalar (macOS · Windows) ayrı dallarda.

**Live / Canlı:** https://egerobot.github.io/product-map/

The same map is published on / Aynı harita şuralarda da yayında:

- https://moberium.com/en/product-map/ · https://moberium.com/tr/product-map/
- https://egerobot.com/en/product-map · https://egerobot.com/tr/urun-haritasi
- AppQery (macOS) → *Ürün haritası*

## Embed / Gömme

```html
<div data-ege-product-map data-lang="en" style="height:80vh"></div>
<script src="https://moberium.com/widget/product-map.js" defer></script>
```

| Attribute | Values |
|---|---|
| `data-lang` | `tr` · `en` (default: page `<html lang>`, then `en`) |
| `data-theme` | `light` · `dark` · `auto` (OS) · `inherit` (page `<html data-theme>` / `.dark`) |
| `data-wheel` | `auto` · `map` · `page` — whether the mouse wheel moves the map or the page |

## Data

`product-map.json` holds the same data the map shows. A store link appears only when the
listing was measured live (`measured_at`); a product registered in a store but not yet
released is shown as *registered*, without a link.

These files are generated — do not edit them here. They are rebuilt from the central source
and copied to every surface in one step.

Bu klasördeki dosyalar üretilir, burada elle düzenlenmez; merkezden tek adımda yeniden üretilip
bütün yüzeylere kopyalanır.

© EGEROBOT & MOBERIUM
