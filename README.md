<!--
  CodeEarn — Project README
  Brand: Luxury Black & Gold
-->

<div align="center">
  <img src="assets/codeearn-banner.svg" alt="CodeEarn — Learn. Build. Earn." width="100%" />
  <br />

  <h1>CodeEarn</h1>
  <p><strong>Learn. Build. Earn.</strong></p>
  <p>A learning and digital resources platform designed to help learners explore programming, build practical skills, and access curated digital resources.</p>

  <p>
    <a href="https://github.com/smmrunal16-lgtm/Code-Earn/stargazers"><img src="https://img.shields.io/github/stars/smmrunal16-lgtm/Code-Earn?style=for-the-badge&color=C9A227&labelColor=111111" alt="GitHub stars" /></a>
    <a href="https://github.com/smmrunal16-lgtm/Code-Earn/network/members"><img src="https://img.shields.io/github/forks/smmrunal16-lgtm/Code-Earn?style=for-the-badge&color=C9A227&labelColor=111111" alt="GitHub forks" /></a>
    <a href="https://github.com/smmrunal16-lgtm/Code-Earn/issues"><img src="https://img.shields.io/github/issues/smmrunal16-lgtm/Code-Earn?style=for-the-badge&color=C9A227&labelColor=111111" alt="GitHub issues" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-C9A227?style=for-the-badge&labelColor=111111" alt="Apache 2.0 license" /></a>
  </p>
</div>

---

## ✦ Overview

**CodeEarn** is a web-based learning and digital products platform. It brings together programming courses, structured learning outlines, student accounts, enrollment workflows, certificates, and a digital resource catalogue in one place.

The project is built around a simple idea: make it easier for learners to discover technical topics, follow a learning path, and keep track of their progress.

> **Brand promise:** Learn with purpose. Build with confidence. Grow your skills.

## ✨ Key Features

- **Learning catalogue** — Browse courses across C, C++, Java, Python, JavaScript, HTML/CSS, PHP, SQL, C#, Kotlin, Go, and Ruby.
- **Course details** — Explore structured course curriculum outlines and submit enrollment requests.
- **Student accounts** — Register, sign in, and access a personal dashboard.
- **Digital resource store** — Browse digital resources and submit order requests.
- **Admin dashboard** — Review enrollment requests, payment submissions, and product orders.
- **Certificate generation** — Generate platform-issued certificates for approved courses and export them as PDFs in the browser.
- **Manual payment review** — Submit a UPI transaction reference for administrator verification.
- **Cloud storage options** — With valid owner-configured OAuth credentials, students can save approved certificates to Google Drive or OneDrive.
- **Responsive interface** — Designed for a range of screen sizes, with motion and visual effects throughout the experience.

## 🧰 Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, React Router, Vite |
| UI and motion | HTML, CSS, JavaScript, Framer Motion, Lucide React |
| Backend | Node.js, Express |
| Database | SQLite (better-sqlite3) |
| Authentication and sessions | Passport, bcryptjs, express-session |
| Security | Helmet |
| PDF generation | PDFKit |
| External integrations | Google OAuth, Microsoft OAuth, Google Drive API, Microsoft Graph (credentials required) |

**Repository accuracy note:** The current checked-in implementation uses React, Node.js/Express, and SQLite. PHP and MySQL are not the active application stack in the repository as currently documented by its package configuration.

## 🗂️ Platform Areas

The application includes routes or pages for:

- Home
- Courses and course details
- Digital Store
- About and Contact
- Login and Registration
- Student Dashboard
- Certificates
- Admin Dashboard

## 🚀 Getting Started

### Prerequisites

Install the following before running the project:

- Node.js **20 or newer**
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/smmrunal16-lgtm/Code-Earn.git
cd Code-Earn
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development environment

```bash
npm run dev
```

The development command starts the Express API server and Vite frontend. Open the Vite local URL shown in your terminal (normally `http://localhost:5173`). The Express server normally runs at `http://localhost:3000`.

## ⚙️ Production Build

Build the frontend:

```bash
npm install
npm run build
```

Start the production server:

```bash
NODE_ENV=production SESSION_SECRET="replace-with-a-long-random-secret" npm start
```

Set `PORT` if your hosting provider requires a specific port. Use HTTPS and a host with a persistent writable disk for the SQLite database in the `data/` directory.

**Hosting note:** This is a server-backed application. Static-only hosting such as GitHub Pages cannot run its Express server or persistent SQLite database.

## 🔐 Create an Administrator

Run this command from the project root on the server:

```bash
npm run admin -- admin@example.com "use-a-unique-password-of-at-least-12-characters"
```

Replace the example email and password with your own secure credentials. Keep administrator credentials private and configure a strong random `SESSION_SECRET` in production.

## ☁️ Optional Google & Microsoft Integrations

Google and Microsoft sign-in and certificate cloud-storage workflows are implemented, but they remain inactive until the project owner configures valid OAuth application credentials.

1. Copy `.env.example` to `.env` for local development.
2. Configure the required environment variables in your local environment or hosting provider.
3. Register the exact OAuth callback URLs with the relevant provider.
4. Enable the required Google Drive API or Microsoft Graph delegated permissions.

Environment variables used by the application include:

- `APP_URL`
- `SESSION_SECRET`
- `TOKEN_ENCRYPTION_KEY`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_CALLBACK_URL`
- `MICROSOFT_CLIENT_ID`
- `MICROSOFT_CLIENT_SECRET`
- `MICROSOFT_CALLBACK_URL`

Never commit a real `.env` file, OAuth client secret, token-encryption key, or production credential to GitHub.

## 👑 CodeEarn Pro Membership

CodeEarn includes a Free plan and an optional **CodeEarn Pro** 30-day membership.

- **Free:** public courses, standard achievements, and the student dashboard.
- **Pro:** selected exclusive courses, a premium gold certificate design for Pro course credentials, and the Pro Member achievement badge.
- The default Pro price is **₹299 for 30 days**. Set `CODEEARN_PRO_PRICE_PAISE` to change it (for example, `49900` = ₹499).
- Membership does **not** auto-renew. Learners renew manually after expiry.
- Pro checkout uses Razorpay Orders and server-side HMAC signature verification. No card, UPI PIN, or OTP details are stored by CodeEarn.
- Premium courses are flagged in the database and the server checks active membership before granting access.

### Enable Pro checkout

1. Create or sign in to the platform owner's Razorpay account.
2. Start with Razorpay **Test Mode** API keys and add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to the server environment.
3. Optionally set `CODEEARN_PRO_PRICE_PAISE=29900`.
4. Deploy/restart the server and test a complete subscription checkout before switching to Live Mode.
5. Keep the Razorpay secret only in the hosting provider's environment settings. Never put it in React/Vite variables or commit it to GitHub.

The membership checkout is unavailable until the owner configures both Razorpay keys. Existing individual course payments continue to use the separate manual administrator-verification workflow.

## 💳 Payment & Digital Resource Workflow

CodeEarn currently uses a **manual verification workflow** rather than an integrated payment gateway:

1. The site owner publishes payment instructions.
2. A student makes a payment using their own payment application.
3. The student submits the transaction reference through the platform.
4. An administrator independently verifies the transaction.
5. The administrator approves or rejects the request.

Product orders are request records; digital file delivery is arranged manually by the administrator.

**Safety:** Never request or store a customer's UPI PIN, card PIN, password, or OTP. Verify transactions independently before granting access.

## 📌 Current Scope & Important Notes

- Course pages currently provide structured curriculum outlines; full lesson content and videos still need to be added.
- Certificates are platform-issued learning records. They are not government, university, or accreditation-body qualifications.
- Digital product delivery is not automated yet.
- Google and Microsoft features require valid owner-managed OAuth credentials and correctly configured callback URLs.
- Configure and verify your own payment instructions before accepting real orders.

## 🛣️ Possible Future Enhancements

These are ideas for future development, not claims about features already delivered:

- Full course lessons, quizzes, and assessments
- Learning progress tracking
- Automated digital-resource delivery
- Integrated payment gateway
- More detailed analytics for students and administrators
- Automated testing and deployment pipeline

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m "Add: your feature"`.
4. Push your branch: `git push origin feature/your-feature`.
5. Open a Pull Request describing your changes.

For major changes, open an issue first to discuss the proposal.

## 📄 License

This project is distributed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for details.

## 👩‍💻 Project

**CodeEarn** — Learn. Build. Earn.

- GitHub: [smmrunal16-lgtm/Code-Earn](https://github.com/smmrunal16-lgtm/Code-Earn)
- Issues and feedback: [Open an issue](https://github.com/smmrunal16-lgtm/Code-Earn/issues)

---

<div align="center">
  <sub>Designed with a black-and-gold identity · Built for curious minds and lifelong learners</sub>
</div>
