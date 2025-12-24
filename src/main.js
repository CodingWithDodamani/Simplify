// Simplify App - Main Entry Point
import './styles/main.css';
import { examples } from './data/examples.js';
import { ui } from './modules/ui.js';
import { textProcessor } from './modules/textProcessor.js';
import { fileUpload } from './modules/fileUpload.js';
import { exportManager } from './modules/export.js';
import { accessibility } from './modules/accessibility.js';
import { tts } from './modules/tts.js';
import { medicalAnalyzer } from './modules/medicalAnalyzer.js';

class SimplifyApp {
  constructor() {
    this.currentText = '';
    this.lastResult = null;
    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = this.getHTML();
  }

  getHTML() {
    return `
      ${this.getHeader()}
      ${this.getHeroSection()}
      ${this.getMedicalReportSection()}
      ${this.getExamplesSection()}
      ${this.getFeaturesSection()}
      ${this.getStatsSection()}
      ${this.getUseCasesSection()}
      ${this.getTestimonialsSection()}
      ${this.getCTASection()}
      ${this.getFooter()}
      ${this.getResultsModal()}
    `;
  }

  getHeader() {
    return `
      <header class="bg-white border-b border-slate-200 h-16 fixed w-full top-0 z-50 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <a href="#" class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
            </div>
            <span class="text-xl font-bold gradient-text">Simplify</span>
          </a>
          <nav class="flex items-center gap-4 sm:gap-6">
            <a href="#features" class="hidden sm:inline text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#examples" class="hidden sm:inline text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Examples</a>
            <button id="mobile-menu-btn" class="sm:hidden p-2 text-slate-600 hover:text-slate-900">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            <a href="#" class="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-md hover:shadow-lg transition-all">
              Get Started
            </a>
          </nav>
        </div>
      </header>
    `;
  }

  getHeroSection() {
    return `
      <main class="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
        <div class="text-center mb-12">
          <div class="mb-6 flex justify-center">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 text-blue-700 rounded-full text-sm font-medium shadow-sm">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
              <span>Trusted by 50,000+ users worldwide</span>
            </div>
          </div>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Make <span class="gradient-text">Complex Documents</span><br/>Easy to Read
          </h1>
          <p class="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-4">
            Transform legal documents, research papers, and technical manuals into clear, understandable language in seconds.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
              <span>No signup required</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
              <span>100% secure</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
              <span>Results in 30 seconds</span>
            </div>
          </div>
        </div>
        
        <div class="max-w-4xl mx-auto">
          <div class="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 mb-8 border border-slate-100">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-4">
              <label class="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                </svg>
                Paste your text or upload a file
              </label>
              <div class="flex items-center gap-2">
                <label class="text-sm text-slate-600">Simplification Level:</label>
                <select id="level-select" class="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none">
                  <option value="1">Elementary</option>
                  <option value="2">Middle School</option>
                  <option value="3" selected>High School</option>
                  <option value="4">General Adult</option>
                  <option value="5">Professional</option>
                </select>
              </div>
            </div>
            
            <textarea id="text-input" class="input-field h-40 sm:h-52 resize-none mb-6" placeholder="Paste your complex text here... Or try one of the sample examples below!"></textarea>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <label class="btn-secondary flex items-center justify-center gap-3 cursor-pointer">
                <input type="file" id="pdf-upload" accept=".pdf" class="hidden" />
                <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                </svg>
                <div class="text-left">
                  <div>Upload PDF</div>
                  <div class="text-xs text-slate-500">Maximum 10MB</div>
                </div>
              </label>
              <label class="btn-secondary flex items-center justify-center gap-3 cursor-pointer">
                <input type="file" id="image-upload" accept="image/*" class="hidden" />
                <svg class="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                </svg>
                <div class="text-left">
                  <div>Upload Image</div>
                  <div class="text-xs text-slate-500">Maximum 5MB</div>
                </div>
              </label>
            </div>
            
            <button id="simplify-btn" class="btn-primary w-full flex items-center justify-center gap-3 text-lg">
              <span>Make it easy</span>
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
            </button>
            
            <div class="flex items-center justify-center gap-2 mt-4 text-sm text-slate-500">
              <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
              <span>Your documents are encrypted and never stored</span>
            </div>
          </div>
        </div>
      </main>
    `;
  }

  getMedicalReportSection() {
    return `
      <section id="medical" class="py-16 bg-gradient-to-br from-red-50 via-pink-50 to-purple-50">
        <div class="max-w-4xl mx-auto px-4 sm:px-6">
          <div class="text-center mb-10">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-red-200 rounded-full text-sm font-medium text-red-600 shadow-sm mb-4">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              New Feature
            </div>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              <span class="text-red-500">🏥</span> Medical Report <span class="gradient-text">Analyzer</span>
            </h2>
            <p class="text-lg text-slate-600 max-w-2xl mx-auto">
              Upload your blood test, scan report, or any medical document. We'll help you understand what each value means.
            </p>
          </div>
          
          <div class="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-100">
            <div class="mb-6">
              <label class="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Upload your medical report
              </label>
              
              <div id="medical-drop-zone" class="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-red-400 transition-colors cursor-pointer bg-slate-50">
                <svg class="w-12 h-12 mx-auto mb-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
                <p class="text-slate-600 mb-2">Drag & drop your report here</p>
                <p class="text-sm text-slate-400">or click to browse</p>
                <input type="file" id="medical-upload" accept=".pdf,image/*" class="hidden" />
              </div>
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <label class="flex items-center justify-center gap-3 px-6 py-4 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-red-400 hover:bg-red-50 transition-all">
                <input type="file" id="medical-pdf-upload" accept=".pdf" class="hidden" />
                <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
                <div class="text-left">
                  <div class="font-medium text-slate-900">Upload PDF Report</div>
                  <div class="text-xs text-slate-500">Blood tests, lab reports</div>
                </div>
              </label>
              <label class="flex items-center justify-center gap-3 px-6 py-4 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all">
                <input type="file" id="medical-image-upload" accept="image/*" class="hidden" />
                <svg class="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <div class="text-left">
                  <div class="font-medium text-slate-900">Upload Image</div>
                  <div class="text-xs text-slate-500">Photo of report, X-ray</div>
                </div>
              </label>
            </div>
            
            <div class="flex flex-wrap gap-2 mb-6">
              <span class="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">✓ Blood Tests</span>
              <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">✓ Lipid Panel</span>
              <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">✓ Thyroid</span>
              <span class="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">✓ Liver Function</span>
              <span class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">✓ Kidney Function</span>
              <span class="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-medium">✓ Vitamins</span>
            </div>
            
            <div class="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                </svg>
                <div class="text-sm text-amber-800">
                  <strong>Important:</strong> This tool helps you understand your reports but is NOT a substitute for professional medical advice. Always consult your doctor.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  getExamplesSection() {
    return `
      <section id="examples" class="bg-gradient-to-br from-slate-50 to-blue-50 py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="text-center mb-12">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 shadow-sm mb-4">
              <svg class="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path>
              </svg>
              Try Sample Examples
            </div>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              See the <span class="gradient-text">Magic</span> in Action
            </h2>
            <p class="text-lg text-slate-600 max-w-2xl mx-auto">
              Click any example below to see how we transform complex language into clear, understandable text
            </p>
          </div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            ${this.getExampleCard('legal', examples.legal)}
            ${this.getExampleCard('academic', examples.academic)}
            ${this.getExampleCard('medical', examples.medical)}
            ${this.getExampleCard('technical', examples.technical)}
          </div>
        </div>
      </section>
    `;
  }

  getExampleCard(key, example) {
    const colors = {
      legal: 'from-amber-400 to-orange-500',
      academic: 'from-blue-400 to-indigo-500',
      medical: 'from-red-400 to-pink-500',
      technical: 'from-purple-400 to-indigo-500'
    };
    const btnColors = {
      legal: 'from-amber-500 to-orange-500',
      academic: 'from-blue-500 to-indigo-500',
      medical: 'from-red-500 to-pink-500',
      technical: 'from-purple-500 to-indigo-500'
    };

    return `
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-12 h-12 bg-gradient-to-br ${colors[key]} rounded-xl flex items-center justify-center shadow-md">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-900">${example.title}</h3>
            <p class="text-sm text-slate-500">${example.subtitle}</p>
          </div>
        </div>
        <div class="space-y-4">
          <div class="result-before">
            <div class="flex items-start gap-2 mb-2">
              <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
              </svg>
              <div>
                <div class="text-xs font-semibold text-red-700 mb-1">BEFORE - Complex</div>
                <p class="text-sm text-slate-700 leading-relaxed">"${example.original.substring(0, 150)}..."</p>
              </div>
            </div>
          </div>
          <div class="result-after">
            <div class="flex items-start gap-2">
              <svg class="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
              <div>
                <div class="text-xs font-semibold text-emerald-700 mb-1">AFTER - Simplified</div>
                <p class="text-sm text-slate-700 leading-relaxed">"${example.simplified.substring(0, 150)}..."</p>
              </div>
            </div>
          </div>
        </div>
        <button data-example="${key}" class="try-example-btn w-full mt-4 px-6 py-3 bg-gradient-to-r ${btnColors[key]} text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all">
          Try this example
        </button>
      </div>
    `;
  }

  getFeaturesSection() {
    return `
      <section id="features" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              <span class="gradient-text">Powerful Features</span> for Everyone
            </h2>
            <p class="text-lg text-slate-600 max-w-2xl mx-auto">
              Advanced AI technology combined with accessibility-first design to make any document easy to understand
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            ${this.getFeatureCard('Lightning Fast', 'Get results in under 30 seconds. Our advanced AI instantly analyzes and simplifies your documents.', 'blue', 'bolt')}
            ${this.getFeatureCard('Accessibility First', 'Adjustable font sizes, line spacing, and high contrast modes for people with reading difficulties.', 'purple', 'eye')}
            ${this.getFeatureCard('Bank-Grade Security', 'End-to-end encryption with automatic deletion. Your documents are never stored permanently.', 'emerald', 'shield')}
            ${this.getFeatureCard('Multiple Formats', 'Upload PDFs, images, or paste text directly. We support all major document formats.', 'amber', 'document')}
            ${this.getFeatureCard('Free to Start', 'No credit card required. Start simplifying documents immediately with our generous free tier.', 'rose', 'gift')}
            ${this.getFeatureCard('Customizable Output', 'Adjust the simplification level, choose reading grade, and customize formatting.', 'cyan', 'settings')}
          </div>
        </div>
      </section>
    `;
  }

  getFeatureCard(title, description, color, icon) {
    return `
      <div class="bg-gradient-to-br from-${color}-50 to-${color}-100/50 rounded-2xl p-8 border-2 border-${color}-100 shadow-lg hover:shadow-xl transition-shadow">
        <div class="w-16 h-16 bg-gradient-to-br from-${color}-500 to-${color}-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
          </svg>
        </div>
        <h3 class="text-xl font-bold text-slate-900 mb-3">${title}</h3>
        <p class="text-slate-600 leading-relaxed">${description}</p>
      </div>
    `;
  }

  getStatsSection() {
    return `
      <section class="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="text-center mb-12">
            <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">Trusted by Thousands Worldwide</h2>
          </div>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="text-5xl sm:text-6xl font-extrabold text-white mb-2">50K+</div>
              <div class="text-base text-blue-100 font-medium">Active Users</div>
            </div>
            <div class="text-center">
              <div class="text-5xl sm:text-6xl font-extrabold text-white mb-2">1.2M+</div>
              <div class="text-base text-blue-100 font-medium">Documents Processed</div>
            </div>
            <div class="text-center">
              <div class="text-5xl sm:text-6xl font-extrabold text-white mb-2">99.9%</div>
              <div class="text-base text-blue-100 font-medium">Uptime Guarantee</div>
            </div>
            <div class="text-center">
              <div class="text-5xl sm:text-6xl font-extrabold text-white mb-2">4.9★</div>
              <div class="text-base text-blue-100 font-medium">User Rating</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  getUseCasesSection() {
    return `
      <section class="py-20 bg-slate-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Perfect For <span class="gradient-text">Every Industry</span>
            </h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="card p-8">
              <h3 class="text-xl font-bold text-slate-900 mb-3">Legal Professionals</h3>
              <p class="text-slate-600">Help clients understand contracts, agreements, and legal documents.</p>
            </div>
            <div class="card p-8">
              <h3 class="text-xl font-bold text-slate-900 mb-3">Students & Educators</h3>
              <p class="text-slate-600">Break down complex academic papers and textbooks into understandable language.</p>
            </div>
            <div class="card p-8">
              <h3 class="text-xl font-bold text-slate-900 mb-3">Healthcare Workers</h3>
              <p class="text-slate-600">Translate medical jargon into patient-friendly language.</p>
            </div>
            <div class="card p-8">
              <h3 class="text-xl font-bold text-slate-900 mb-3">Business Professionals</h3>
              <p class="text-slate-600">Simplify technical reports and compliance documents.</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  getTestimonialsSection() {
    return `
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Loved by <span class="gradient-text">Thousands</span>
            </h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            ${this.getTestimonialCard('Sarah M.', 'College Student', 'As someone with dyslexia, this tool has been life-changing. I can finally understand my documents without struggling.', 'blue')}
            ${this.getTestimonialCard('Dr. Robert C.', 'Family Physician', 'I use this for my elderly clients who need help understanding medical documents. Saves hours of explanation time.', 'purple')}
            ${this.getTestimonialCard('Jennifer L.', 'Corporate Attorney', 'Game changer for our law firm. Client satisfaction has increased significantly.', 'emerald')}
          </div>
        </div>
      </section>
    `;
  }

  getTestimonialCard(name, role, quote, color) {
    return `
      <div class="bg-gradient-to-br from-${color}-50 to-${color}-100/50 rounded-2xl p-8 border-2 border-${color}-100">
        <div class="flex items-center gap-1 mb-4">
          ${'<svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>'.repeat(5)}
        </div>
        <p class="text-slate-700 leading-relaxed mb-6">"${quote}"</p>
        <div class="font-semibold text-slate-900">${name}</div>
        <div class="text-sm text-slate-500">${role}</div>
      </div>
    `;
  }

  getCTASection() {
    return `
      <section class="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 class="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
            Ready to Make Documents Easy?
          </h2>
          <p class="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of users who simplify complex documents every day.
          </p>
          <a href="#" class="inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-600 text-lg font-bold rounded-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all">
            <span>Get Started Free</span>
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
            </svg>
          </a>
          <p class="text-blue-100 text-sm mt-6">No signup required • 10 free documents per month</p>
        </div>
      </section>
    `;
  }

  getFooter() {
    return `
      <footer class="bg-white border-t border-slate-200 py-8 sm:py-12">
        <div class="max-w-5xl mx-auto px-4 sm:px-6">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mb-8">
            <div>
              <h4 class="text-xs sm:text-sm font-semibold text-slate-900 mb-3 flex items-center gap-1">
                <svg class="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"></path>
                </svg>
                Product
              </h4>
              <ul class="space-y-2">
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Features</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Pricing</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-xs sm:text-sm font-semibold text-slate-900 mb-3 flex items-center gap-1">
                <svg class="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
                </svg>
                Company
              </h4>
              <ul class="space-y-2">
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">About</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Blog</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-xs sm:text-sm font-semibold text-slate-900 mb-3 flex items-center gap-1">
                <svg class="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd"></path>
                </svg>
                Resources
              </h4>
              <ul class="space-y-2">
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Help Center</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Community</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-xs sm:text-sm font-semibold text-slate-900 mb-3 flex items-center gap-1">
                <svg class="w-3 h-3 sm:w-4 sm:h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path>
                </svg>
                Legal
              </h4>
              <ul class="space-y-2">
                <li><a href="/privacy.html" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Privacy</a></li>
                <li><a href="/terms.html" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Terms</a></li>
                <li><a href="#" class="text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div class="pt-6 sm:pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p class="text-xs sm:text-sm text-slate-500 text-center sm:text-left">© 2024 Simplify. All rights reserved.</p>
            <div class="flex gap-4 sm:gap-6">
              <a href="#" class="text-slate-400 hover:text-slate-600 transition-colors">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                </svg>
              </a>
              <a href="#" class="text-slate-400 hover:text-slate-600 transition-colors">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
                </svg>
              </a>
              <a href="#" class="text-slate-400 hover:text-slate-600 transition-colors">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  getResultsModal() {
    return `
      <div id="results-modal" class="hidden">
        <!-- Modal content will be injected dynamically -->
      </div>
    `;
  }

  bindEvents() {
    // Simplify button
    document.getElementById('simplify-btn')?.addEventListener('click', () => this.handleSimplify());

    // Level selector
    document.getElementById('level-select')?.addEventListener('change', (e) => {
      textProcessor.setLevel(parseInt(e.target.value));
    });

    // PDF upload
    document.getElementById('pdf-upload')?.addEventListener('change', (e) => this.handleFileUpload(e, 'pdf'));

    // Image upload
    document.getElementById('image-upload')?.addEventListener('change', (e) => this.handleFileUpload(e, 'image'));

    // Medical Report Uploads
    document.getElementById('medical-upload')?.addEventListener('change', (e) => this.handleMedicalUpload(e));
    document.getElementById('medical-pdf-upload')?.addEventListener('change', (e) => this.handleMedicalUpload(e));
    document.getElementById('medical-image-upload')?.addEventListener('change', (e) => this.handleMedicalUpload(e));

    // Medical drop zone
    const dropZone = document.getElementById('medical-drop-zone');
    if (dropZone) {
      dropZone.addEventListener('click', () => {
        document.getElementById('medical-upload')?.click();
      });

      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('border-red-400', 'bg-red-50');
      });

      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('border-red-400', 'bg-red-50');
      });

      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('border-red-400', 'bg-red-50');
        const file = e.dataTransfer.files[0];
        if (file) {
          this.processMedicalFile(file);
        }
      });
    }

    // Example buttons
    document.querySelectorAll('.try-example-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const key = e.currentTarget.dataset.example;
        this.loadExample(key);
      });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href !== '#') {
          e.preventDefault();
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  loadExample(key) {
    const example = examples[key];
    if (example) {
      const textarea = document.getElementById('text-input');
      textarea.value = example.original;
      textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
      ui.toast(`Loaded ${example.title} example`, 'success');
    }
  }

  async handleSimplify() {
    const textarea = document.getElementById('text-input');
    const text = textarea.value.trim();

    if (!text) {
      ui.toast('Please enter some text to simplify', 'error');
      return;
    }

    const loading = ui.showLoading('Simplifying your document...');

    try {
      const result = await textProcessor.simplify(text);
      this.lastResult = result;
      ui.hideLoading();
      this.showResults(result);
    } catch (error) {
      ui.hideLoading();
      ui.toast(error.message, 'error');
    }
  }

  async handleFileUpload(event, type) {
    const file = event.target.files[0];
    if (!file) return;

    const loading = ui.showLoading(`Extracting text from ${type.toUpperCase()}...`);

    try {
      const result = await fileUpload.processFile(file);
      ui.hideLoading();

      const textarea = document.getElementById('text-input');
      textarea.value = result.text;

      ui.toast(`Extracted ${result.text.split(/\s+/).length} words from ${file.name}`, 'success');
    } catch (error) {
      ui.hideLoading();
      ui.toast(error.message, 'error');
    }

    // Reset input
    event.target.value = '';
  }

  // Medical Report Upload Handler
  async handleMedicalUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    await this.processMedicalFile(file);

    // Reset input
    event.target.value = '';
  }

  async processMedicalFile(file) {
    const loading = ui.showLoading('Analyzing your medical report...');

    try {
      // Extract text from file using existing fileUpload module
      const extractResult = await fileUpload.processFile(file);
      const text = extractResult.text;

      if (!text || text.trim().length < 10) {
        throw new Error('Could not extract readable text from the report. Please try a clearer image.');
      }

      // Analyze the medical report
      const result = await medicalAnalyzer.analyzeReport(text);

      ui.hideLoading();

      if (result.values.length === 0) {
        ui.toast('No medical values detected. Try uploading a clearer image of your report.', 'error');
        return;
      }

      this.showMedicalResults(result);
      ui.toast(`Analyzed ${result.values.length} medical parameters`, 'success');

    } catch (error) {
      ui.hideLoading();
      ui.toast(error.message || 'Failed to analyze report', 'error');
    }
  }

  showMedicalResults(result) {
    const modalContent = medicalAnalyzer.getResultsHTML(result);

    ui.showModal(modalContent, {
      title: '🏥 Medical Report Analysis'
    });
  }

  showResults(result) {
    // Stop any playing TTS when opening new results
    tts.stop();

    const modalContent = `
      <div class="space-y-6">
        <div class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <div class="flex items-center gap-4">
            <div class="text-center">
              <div class="text-2xl font-bold text-slate-900">${result.wordCount?.original || '-'}</div>
              <div class="text-xs text-slate-500">Original Words</div>
            </div>
            <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
            <div class="text-center">
              <div class="text-2xl font-bold text-emerald-600">${result.wordCount?.simplified || '-'}</div>
              <div class="text-xs text-slate-500">Simplified Words</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-sm text-slate-500">Readability Level</div>
            <div class="font-semibold text-slate-900">${result.levelName}</div>
          </div>
        </div>
        
        <!-- Text-to-Speech Controls -->
        ${tts.getControlsHTML()}
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 class="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <span class="w-3 h-3 bg-red-500 rounded-full"></span>
              Original
            </h3>
            <div class="result-before p-4 max-h-64 overflow-auto">
              <p class="text-slate-700 leading-relaxed">${result.original}</p>
            </div>
          </div>
          <div>
            <h3 class="font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <span class="w-3 h-3 bg-emerald-500 rounded-full"></span>
              Simplified
            </h3>
            <div class="result-after p-4 max-h-64 overflow-auto">
              <p class="text-slate-700 leading-relaxed">${result.simplified}</p>
            </div>
          </div>
        </div>
        
        <div class="flex flex-wrap gap-3">
          <button id="copy-result" class="btn-secondary flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
            </svg>
            Copy Simplified
          </button>
          <button id="download-txt" class="btn-secondary flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            Download TXT
          </button>
          <button id="download-pdf" class="btn-secondary flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
            Download PDF
          </button>
        </div>
      </div>
    `;

    const modal = ui.showModal(modalContent, {
      title: '✨ Simplification Complete!',
      onClose: () => tts.stop() // Stop TTS when modal closes
    });

    // Bind TTS controls to the simplified text
    tts.bindControls(result.simplified);

    // Bind export actions
    modal.querySelector('#copy-result')?.addEventListener('click', async () => {
      await exportManager.copyToClipboard(result.simplified);
      ui.toast('Copied to clipboard!', 'success');
    });

    modal.querySelector('#download-txt')?.addEventListener('click', () => {
      exportManager.downloadAsTxt(result.simplified);
      ui.toast('Downloaded TXT file', 'success');
    });

    modal.querySelector('#download-pdf')?.addEventListener('click', () => {
      const html = exportManager.generateComparisonHtml(result.original, result.simplified);
      exportManager.downloadAsPdf(html, 'Simplified Document');
    });
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new SimplifyApp();
});
