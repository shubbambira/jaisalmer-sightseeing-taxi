# Photo Slots & Fare Configuration Guide

Place compressed JPEG images (recommended width `900px–1200px`, `< 250 KB` each) inside this `assets/` folder, then set the matching key inside `SITE_CONFIG.photos` in `app.js`:

## 1. Fleet Carousel (`#fleet`)
- `innovaExterior: 'assets/innova-exterior.jpg'` — Toyota Innova 7-Seater (Owner-Operated Flagship)
- `sedanExterior: 'assets/sedan-exterior.jpg'` — Toyota Etios / Swift Dzire (AC Sedan · Direct Partner)
- `suvExterior: 'assets/suv-exterior.jpg'` — Innova Crysta / Ertiga (Premium 6–7 Seater)
- `tempoExterior: 'assets/tempo-exterior.jpg'` — Tempo Traveller (12–17 Seater Pushback AC Coach)

## 2. Jaisalmer Sights & Routes Carousel (`#routes`)
- `sightFort: 'assets/sight-fort.jpg'` — Jaisalmer Fort (Sonar Quila) & Gadisar Lake
- `sightSamDunes: 'assets/sight-sam-dunes.jpg'` — Sam Sand Dunes & Kuldhara Sunset
- `sightLongewala: 'assets/sight-longewala.jpg'` — Longewala War Memorial & Tanot Mata
- `sightTransfers: 'assets/sight-transfers.jpg'` — Jaisalmer Airport, Railway Station & Camp Transfers
- `sightJodhpur: 'assets/sight-jodhpur.jpg'` — Jaisalmer to Jodhpur Direct Highway Route
- `sightRajasthan: 'assets/sight-rajasthan.jpg'` — Outstation Rajasthan Circuits (Udaipur / Bikaner / Jaipur)

## 3. Photo Gallery (`#gallery`, revealed automatically once at least 1 key is set)
- `innovaInterior: 'assets/innova-interior.jpg'` — Dual-AC Cabin & Seats (Toyota Innova)
- `innovaLuggage: 'assets/innova-luggage.jpg'` — 4–5 Bag Boot Space (Innova)
- `gadisarOffice: 'assets/gadisar-office.jpg'` — Mohangarh Road Office near Gadisar Choraha

Leaving unuploaded keys as `null` keeps zero 404 console errors and hides unpopulated photo containers cleanly.

## 4. Exact Fares
Edit `SITE_CONFIG.fares` in `app.js` with numeric INR values (e.g., `etios: 1800, innova: 2600`) to display exact fares on the route cards.
