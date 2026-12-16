# Jerry Africa — build plan

1. ✅ Design system — palette, Syne/Montserrat/Caveat Brush fonts, topo contours, grain, brush underline, stamps, compass/acacia art, logo.
2. ✅ Sticky glass navigation with Book Your Adventure CTA, WhatsApp link and mobile menu.
3. ✅ Cinematic hero with generated photography and two-step booking planner (destination, tour type, duration, travellers, live estimate).
4. ✅ Home sections: trust marquee + stamps, Safari Tours (filterable), Kilimanjaro route explorer with elevation chart, Day Trips carousel, Zanzibar, Fleet hotspots, About Arusha, testimonials, Journal cards, Contact, footer, floating WhatsApp.
5. ✅ Tour itinerary pages at `/tours/<id>` with prefilled planner.
6. ⏳ Journal article route `src/routes/journal/$slug.tsx` (cards already link to it; data lives in `posts` in `src/data/tours.ts`).
7. ✅ Register forms: `public/__forms.html` registers hidden `safari-planner` and `contact` forms matching every submitted field; form detection enabled; email notification set up for submissions.
8. ⏳ Replace placeholder phone/email/address in `src/data/site.ts`; update stale tests; refresh AGENTS.md for the new structure.
