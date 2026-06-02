# InboxIQ — Interview Email Agent

A professional job interview portal featuring a secure email inbox with 300 applicant entries, code-based access verification, and a timed interview session.

## Features

- **300 Email Entries** — 298 from USA (state-level), 2 from Kenya
- **Masked Emails** — Only first 3 and last 2 characters visible; rest hidden with `***`
- **Secure Code Access** — 10-digit verification code system with no codes exposed in the UI
- **Wrong Code Protection** — All unauthorized codes show "Use the correct code."
- **Interview Session** — 10 advanced questions (MCQ + open-ended), 30-minute timer, score summary
- **Search & Filter** — Search by name, email, country, or subject; filter by country and status
- **Pagination** — 20 emails per page with smart page-range controls
- **GitHub Pages Ready** — Pure HTML/CSS/JS, no build step required

## Access Credentials

Two applicants have valid access codes (not visible in source or UI):
- `omondierickouma001@gmail.com` — code: `UERHS5P458`
- `mtm78152@gmail.com` — code: `UER875JD6H`

All other 298 email entries will return "Use the correct code." for any input.

## Deploy to GitHub Pages

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Your site will be live at `https://<username>.github.io/<repo-name>/`

## Color Palette

| Token | Hex |
|-------|-----|
| Charcoal Deep | `#1a1a1a` |
| Charcoal | `#2d2d2d` |
| Green | `#15803d` |
| Green Light | `#22c55e` |
| White | `#ffffff` |

## Project Structure

```
email-agent/
├── index.html          # Main dashboard
├── pages/
│   └── interview.html  # Interview session page
├── css/
│   ├── style.css       # Global styles
│   └── interview.css   # Interview-specific styles
├── js/
│   ├── emails.js       # 300 email records
│   ├── app.js          # Dashboard logic, modal, code verification
│   ├── questions.js    # 10 interview questions
│   └── interview.js    # Session logic, timer, scoring
└── README.md
```

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, animations
- **Vanilla JS** — no frameworks, zero dependencies
- **Google Fonts** — DM Serif Display + DM Sans
- **Font Awesome 6** — icons
