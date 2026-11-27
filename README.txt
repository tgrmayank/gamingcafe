Heritage Gaming Cafe - app files (sab files ek hi folder me, koi subfolder nahi)

Kholne ke liye: index.html double-click karo (internet / server ki zarurat nahi).

Page files (har ek seedha apne page par khulti hai):
  index.html          Home
  games.html          Games
  bookings.html       Bookings
  offers.html         Offers
  notifications.html  Notifications
  profile.html        Profile

Design:  base.css, features.css, extras.css, ticket.css, stamp.css
Code:    app.js (main) + baki *.js (auth, bookings, payment, legal, animations...)
Images:  logo.png, ps5.webp, game-*.webp, offer-banner.webp, payment-logo-*.jpg ...

Zaruri: zip ko pehle Extract karo, phir kholo. Sab files ek saath ek hi folder me rehni chahiye.
Google login abhi UI-only hai: window.hgGoogleLogin define karke, user milne par hgGoogleDone({name,email,picture}) call karo (google-step2.js / google-login.js).
