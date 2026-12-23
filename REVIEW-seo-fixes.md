# Review: SEO and speed fixes (2026-12-23)

Check each page at 375px (mobile) and 1280px (desktop). The site has a light theme only.

## Photos to look at

The top photo on these pages was compressed at the same 1200x675 size. Check that it still looks sharp.

1. https://iwaytourism.com/about-us
2. https://iwaytourism.com/contact
3. https://iwaytourism.com/cab-rental-fleet
4. https://iwaytourism.com/reviews
5. https://iwaytourism.com/tools/budget-calculator

## Text to look at

6. https://iwaytourism.com/international-tours/thailand — first package now reads "5 Nights / 6 Days" (the 6 was missing).
7. https://iwaytourism.com/llms.txt — new summary for AI tools.

Browser tab titles changed on the Bali, Dubai, Thailand and Singapore-Malaysia pages.

## Please confirm

- Singapore-Malaysia 9N/10D starts at ₹1,00,000. The page said this; the Google description said ₹1,30,000.

## Run it locally

```bash
cd /Users/unkn0wn/workspace/source_codes/2026/iWay/iway-tourism && npm run build && npm run preview -- --port 4399
```

Staff photo originals are in `originals/team/`. They are not in Git, so keep a backup.
