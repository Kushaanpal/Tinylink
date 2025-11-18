TinyLink is a lightweight and efficient URL shortening service built using Node.js, Express, MongoDB, and a static HTML/JS frontend.
It allows users to shorten long URLs, track usage, view analytics, and manage multiple short links from a clean dashboard UI.

🌟 Features
🔗 URL Shortening

Generate a short, alphanumeric code of 6–8 characters

Optionally specify your own custom code

Prevents duplicate codes (returns 409 Conflict)

🚥 Redirect With Click Tracking

Visiting /code redirects using HTTP 302

Automatically increments click count

Tracks last clicked timestamp


Stats Page

View link details at:

/code/:code


Shows:

Target URL

Total clicks

Last clicked

Created at

🗑 Link Management

Delete a short link from the dashboard

After deletion, redirects return 404

💻 Clean UI

Dashboard built using TailwindCSS

Search, filter, copy link, and delete features

Fully responsive frontend

🩺 Health Check
GET /healthz


Returns:

{ "ok": true, "version": "1.0", "uptime": 123 }

🛠️ Tech Stack
Backend

Node.js

Express.js

MongoDB (Atlas)

Mongoose

nanoid (custom alphabet)

Frontend

Static HTML

TailwindCSS CDN

Vanilla JavaScript

Fetch API
