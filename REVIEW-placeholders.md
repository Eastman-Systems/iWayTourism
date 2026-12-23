# Review: placeholder text replaced (2026-12-19)

Branch: `content/fill-placeholders`. Deployed to https://iway-tourism.web.app on 2026-12-19 (hosting only, from commit 5e5c323). The same paths below work on the live site.

## Start the site

```bash
cd /Users/unkn0wn/workspace/source_codes/2026/iWay/iway-tourism && npm run build && npm run preview -- --port 4399
```

Check each page at 375px (mobile) and 1280px (desktop). The site has a light theme only.

## Pages to open

1. http://localhost:4399/contact — address, map and "Open in Google Maps" link, phone and email links, three team bios. Check that the map pin is on your office.
2. http://localhost:4399/about-us — three story paragraphs, three team bios. "Since YYYY" removed from the page title.
3. http://localhost:4399/reviews — sample reviews and the 4.9 rating removed. The page now invites travellers to send a review.
4. http://localhost:4399/ — "What Our Travellers Say" section hidden until there are real reviews.
5. http://localhost:4399/cab-rental-fleet — five price notes now say "Price on request".
6. http://localhost:4399/terms-conditions — sections 2, 3, 8 and 9, and the "Last updated" date.
7. http://localhost:4399/local-tours/faq — one-way transfers, Innova day rate, early/late pickups, WhatsApp number, cancellation.
8. http://localhost:4399/international-tours/faq — WhatsApp number, advance payment, cancellation.
9. http://localhost:4399/local-tours/cuisine-guide — restaurant suggestions.
10. http://localhost:4399/local-tours/trivandrum-kanyakumari-3-days — first FAQ (cost).
11. Footer on any page — social links, phone and email.

## Please confirm (I could not verify these)

- **Terms:** quotations valid 7 days; refunds in 7–14 business days; passport copies deleted within 30 days; courts in Nagercoil. These were the draft values already in the file.
- **Local cancellations:** full refund more than 48 hours before pickup, partial refund at 24–48 hours, none within 24 hours.
- **Team bios:** written only from each person's job title.
- **Restaurants:** found by web search, not visited. The Ocean Restaurant (Kanyakumari) has mixed reviews.
- **YouTube link:** https://youtube.com/@iwaytourism returns 404.
- **Google link:** https://g.page/iwaytourism opens a Google search, not a business profile.

## Adding real reviews

Add them to `testimonials` in `src/content/core/reviews.json` and set `ratingValue` and `reviewCount` to the real figures. Add up to three to `featuredTestimonials` in `src/content/core/homepage.json`. Both sections then appear again.
