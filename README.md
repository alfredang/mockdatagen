<div align="center">

# MockDataGen

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com)
[![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**AI-powered mock data generator for developers, testers, and data scientists.**

[Live Demo](https://alfredang.github.io/mockdatagen/) · [Report Bug](https://github.com/alfredang/mockdatagen/issues) · [Request Feature](https://github.com/alfredang/mockdatagen/issues)

</div>

---

## Screenshot

![Screenshot](screenshot.png)

## About

MockDataGen is a browser-based mock data generation tool inspired by [Mockaroo](https://www.mockaroo.com/), enhanced with AI-powered data generation using OpenAI and Gemini APIs. Define custom fields, generate realistic datasets, and export to CSV — all from your browser with zero backend required.

### Key Features

| Feature | Description |
|---------|-------------|
| **21 Data Types** | Names, emails, phones, addresses, numbers, dates, UUIDs, booleans, and more |
| **AI-Powered Generation** | Generate contextual data using OpenAI (GPT-4o-mini) or Gemini (2.0 Flash) |
| **Field Builder** | Add, edit, delete, and drag-to-reorder fields with dynamic settings |
| **Missing Data Control** | Set per-field missing data percentage for realistic datasets |
| **CSV Export** | RFC 4180 compliant export with proper escaping and UTF-8 BOM |
| **Dark/Light Themes** | Dashboard-style UI with theme toggle and localStorage persistence |
| **Up to 10,000 Rows** | Generate large datasets efficiently in the browser |
| **Correlated Data** | Email addresses automatically correlate with name fields |
| **No Dependencies** | Pure HTML, CSS, and JavaScript — no frameworks, no build step |

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript (ES Modules) |
| **AI Providers** | OpenAI API (GPT-4o-mini), Google Gemini API (2.0 Flash) |
| **Styling** | CSS Custom Properties, Flexbox, CSS Grid |
| **Storage** | Browser localStorage |
| **Deployment** | GitHub Pages |

## Architecture

```
┌─────────────────────────────────────────────┐
│                   Browser                    │
├─────────────────────────────────────────────┤
│  index.html                                  │
│  ├── css/theme.css    (Dark/Light themes)    │
│  ├── css/styles.css   (Layout & components)  │
│  └── js/app.js        (Entry point)          │
│       ├── types.js    (21 field types)       │
│       ├── generator.js (Data engine)         │
│       ├── ai.js       (OpenAI/Gemini API)    │
│       ├── preview.js  (Table renderer)       │
│       ├── csv.js      (CSV export)           │
│       └── storage.js  (localStorage)         │
├─────────────────────────────────────────────┤
│         External APIs (Optional)             │
│  ┌──────────────┐  ┌──────────────────┐      │
│  │  OpenAI API  │  │  Gemini API      │      │
│  │  GPT-4o-mini │  │  2.0 Flash       │      │
│  └──────────────┘  └──────────────────┘      │
└─────────────────────────────────────────────┘
```

## Project Structure

```
mockdatagen/
├── index.html          # Main application page
├── css/
│   ├── theme.css       # CSS custom properties (dark/light)
│   └── styles.css      # Layout, components, responsive
├── js/
│   ├── app.js          # Entry point, state, events
│   ├── types.js        # Field type registry (21 types)
│   ├── generator.js    # Data generation engine
│   ├── ai.js           # OpenAI & Gemini integration
│   ├── preview.js      # Preview table renderer
│   ├── csv.js          # CSV generation & export
│   └── storage.js      # localStorage wrapper
├── assets/
│   ├── screenshot-dark.png
│   └── screenshot-light.png
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- (Optional) An OpenAI or Gemini API key for AI-powered generation

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/alfredang/mockdatagen.git
   cd mockdatagen
   ```

2. Open `index.html` in your browser:
   ```bash
   # macOS
   open index.html

   # Linux
   xdg-open index.html

   # Or use a local server
   python3 -m http.server 8080
   # Then visit http://localhost:8080
   ```

3. (Optional) Configure AI:
   - Click **API Settings** in the navbar
   - Select your provider (OpenAI or Gemini)
   - Enter your API key
   - Keys are stored locally in your browser only

### Usage

1. **Define Fields** — Add fields using the Field Builder. Choose from 21 data types.
2. **Configure Settings** — Set field-specific options (min/max, format, custom values).
3. **Set Missing Data** — Optionally set a percentage of missing data per field.
4. **Generate** — Click "Generate Data" to create your dataset.
5. **Preview** — Review the first 20 rows in the preview table.
6. **Export** — Click "Export CSV" to download the full dataset.

## Supported Data Types

| Category | Types |
|----------|-------|
| **Person** | Full Name, First Name, Last Name, Email, Phone, Company, Job Title |
| **Location** | Country, City, Address |
| **Number** | Integer, Decimal, Boolean |
| **Date/Time** | Date, Datetime |
| **Text** | Sentence, Paragraph |
| **Identifier** | UUID, Sequence/ID |
| **Custom** | Category (custom list) |
| **AI** | AI Generated (powered by OpenAI/Gemini) |

## Deployment

### GitHub Pages

This project is deployed automatically via GitHub Actions. Simply push to `main` and the site will be live at:

```
https://alfredang.github.io/mockdatagen/
```

### Self-Hosting

Since this is a static site with no build step, you can host it anywhere:
- Drop the files into any web server (Nginx, Apache, Caddy)
- Upload to Netlify, Vercel, or Cloudflare Pages
- Serve directly from a CDN

## Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Developed By

**[Tertiary Infotech Academy Pte Ltd](https://www.tertiarycourses.com.sg/)**

Powered by Tertiary Infotech Academy Pte Ltd — visit [tertiarycourses.com.sg](https://www.tertiarycourses.com.sg/) for professional technology training courses.

## Acknowledgements

- Inspired by [Mockaroo](https://www.mockaroo.com/)
- AI powered by [OpenAI](https://openai.com/) and [Google Gemini](https://ai.google.dev/)
- Built with [Claude Code](https://claude.ai/claude-code)

---

<div align="center">

If you find this project useful, please give it a ⭐

</div>
