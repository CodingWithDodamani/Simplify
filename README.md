# 📄 Simplify - Make Documents Easy to Read

> Transform complex documents into simple, easy-to-understand language in seconds!

![Made with JavaScript](https://img.shields.io/badge/Made%20with-JavaScript-yellow)
![Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF)
![TailwindCSS](https://img.shields.io/badge/Styled%20with-TailwindCSS-38B2AC)

---

## 🌟 What is Simplify?

**Simplify** is a web app that helps you understand difficult documents. It takes complex text from legal papers, medical reports, research papers, or technical manuals and turns them into simple English that anyone can understand.

### Perfect for:
- 📚 **Students** - Understand textbooks and research papers
- ⚖️ **Anyone reading legal documents** - Contracts, terms & conditions, agreements
- 🏥 **Patients** - Understand medical reports and prescriptions
- 👔 **Business professionals** - Simplify technical reports

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **Text Simplification** | Paste any complex text and get a simplified version |
| 📄 **PDF Upload** | Upload PDF files (up to 10MB) |
| 🖼️ **Image Upload** | Upload images of documents (up to 5MB) |
| 🏥 **Medical Report Analyzer** | Understand your blood tests and medical reports |
| 🔊 **Text-to-Speech** | Listen to the simplified text |
| ♿ **Accessibility Options** | Adjustable font sizes and high contrast modes |
| 📥 **Export Options** | Download results as PDF or copy to clipboard |
| 🔒 **Secure** | Your documents are never stored |

---

## 🚀 Quick Start

### Step 1: Install Node.js

First, you need Node.js installed on your computer.

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS version** (recommended)
3. Run the installer and follow the steps

To check if Node.js is installed, open your terminal and type:
```bash
node --version
```
You should see a version number like `v18.17.0`

---

### Step 2: Download the Project

If you downloaded this as a ZIP file:
1. Extract the ZIP file to a folder
2. Open that folder

If you're using Git:
```bash
git clone https://github.com/YOUR_USERNAME/simplify-app.git
cd simplify-app
```

---

### Step 3: Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This will download all the packages the app needs. Wait until it finishes (it may take 1-2 minutes).

---

### Step 4: Run the App

Start the development server:

```bash
npm run dev
```

You will see something like this:
```
  VITE v5.0.10  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.100:5173/
```

**Open your browser and go to:** `http://localhost:5173`

🎉 **That's it! The app is now running!**

---

## 📁 Project Structure

Here's what each folder and file does:

```
simplify-app/
├── index.html          # Main HTML file
├── package.json        # Project info and dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # TailwindCSS styling configuration
├── postcss.config.js   # PostCSS configuration
├── netlify.toml        # Netlify deployment settings
├── privacy.html        # Privacy policy page
├── terms.html          # Terms of service page
│
├── src/                # Source code folder
│   ├── main.js         # Main application file
│   ├── styles/
│   │   └── main.css    # Main stylesheet
│   ├── modules/        # JavaScript modules
│   │   ├── ui.js              # UI helper functions
│   │   ├── textProcessor.js   # Text simplification logic
│   │   ├── fileUpload.js      # PDF and image upload handling
│   │   ├── medicalAnalyzer.js # Medical report analysis
│   │   ├── tts.js             # Text-to-speech feature
│   │   ├── export.js          # Export to PDF/clipboard
│   │   └── accessibility.js   # Accessibility features
│   └── data/
│       └── examples.js # Sample example texts
│
├── public/             # Static files (favicon, etc.)
└── dist/               # Built production files (created after build)
```

---

## 🛠️ Available Commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the app in development mode |
| `npm run build` | Create production-ready files |
| `npm run preview` | Preview the production build |

---

## 🔧 How to Use the App

### 1. Simplify Text
1. Open the app in your browser
2. Paste your complex text in the text box
3. Choose a simplification level (Elementary to Professional)
4. Click **"Make it easy"**
5. Read your simplified text!

### 2. Upload a PDF
1. Click **"Upload PDF"**
2. Select a PDF file from your computer
3. The text will be extracted automatically
4. Click **"Make it easy"** to simplify

### 3. Upload an Image
1. Click **"Upload Image"**
2. Select an image of a document
3. The app will read the text from the image (OCR)
4. Click **"Make it easy"** to simplify

### 4. Analyze Medical Reports
1. Scroll down to the **Medical Report Analyzer** section
2. Upload your medical report (PDF or image)
3. See your test values with:
   - ✅ Normal (green)
   - ⚠️ Borderline (yellow)
   - ❌ Abnormal (red)
4. Read simple explanations for each value

---

## 📦 Dependencies

This project uses:

| Package | Purpose |
|---------|---------|
| [Vite](https://vitejs.dev/) | Fast build tool and dev server |
| [TailwindCSS](https://tailwindcss.com/) | CSS styling framework |
| [pdfjs-dist](https://mozilla.github.io/pdf.js/) | Read text from PDF files |
| [tesseract.js](https://tesseract.projectnaptha.com/) | Read text from images (OCR) |

---

## 🌐 Deploy to Production

### Option 1: Netlify (Recommended - Free)

1. Create an account at [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub repository
4. Build settings are already in `netlify.toml` ✅
5. Click **"Deploy"**

### Option 2: Manual Build

```bash
# Create production files
npm run build

# The files will be in the 'dist' folder
# Upload the 'dist' folder to any web server
```

---

## 🤝 Contributing

Want to help improve Simplify? Here's how:

1. **Fork** this repository
2. Create a new branch: `git checkout -b my-feature`
3. Make your changes
4. Commit: `git commit -m "Add my feature"`
5. Push: `git push origin my-feature`
6. Open a **Pull Request**

---

## 🐛 Troubleshooting

### "npm is not recognized"
- Make sure Node.js is installed
- Try restarting your terminal/computer

### "Port 5173 is already in use"
- Another app is using that port
- Close other development servers or use: `npm run dev -- --port 3000`

### PDF/Image upload not working
- Make sure the file is not corrupted
- Check file size limits (PDF: 10MB, Image: 5MB)
- Try a different browser

### Medical analyzer not detecting values
- Upload a clearer image
- Make sure the report is in English
- Try taking a better photo with good lighting

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 📞 Contact

Have questions or feedback? Open an issue on GitHub!

---

<p align="center">
  Made with ❤️ by the Simplify Team
</p>
