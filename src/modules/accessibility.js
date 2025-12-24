// Accessibility features

class AccessibilityManager {
    constructor() {
        this.fontSize = 'normal';
        this.highContrast = false;
        this.init();
    }

    init() {
        // Load saved preferences
        this.fontSize = localStorage.getItem('simplify-font-size') || 'normal';
        this.highContrast = localStorage.getItem('simplify-high-contrast') === 'true';
        this.apply();
    }

    setFontSize(size) {
        this.fontSize = size;
        localStorage.setItem('simplify-font-size', size);
        this.apply();
    }

    toggleHighContrast() {
        this.highContrast = !this.highContrast;
        localStorage.setItem('simplify-high-contrast', this.highContrast);
        this.apply();
    }

    apply() {
        const root = document.documentElement;

        // Font size
        const sizes = {
            small: '14px',
            normal: '16px',
            large: '18px',
            xlarge: '20px'
        };
        root.style.fontSize = sizes[this.fontSize] || sizes.normal;

        // High contrast
        if (this.highContrast) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }
    }

    // Create accessibility panel HTML
    createPanel() {
        return `
      <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200">
        <h3 class="font-semibold text-slate-900 mb-3">Accessibility</h3>
        <div class="space-y-3">
          <div>
            <label class="text-sm text-slate-600 mb-1 block">Text Size</label>
            <div class="flex gap-2">
              <button data-size="small" class="a11y-size-btn px-3 py-1 rounded text-sm border">A</button>
              <button data-size="normal" class="a11y-size-btn px-3 py-1 rounded text-sm border">A</button>
              <button data-size="large" class="a11y-size-btn px-3 py-1 rounded border">A</button>
              <button data-size="xlarge" class="a11y-size-btn px-4 py-1 rounded text-lg border">A</button>
            </div>
          </div>
          <div>
            <button id="toggle-contrast" class="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors">
              Toggle High Contrast
            </button>
          </div>
        </div>
      </div>
    `;
    }
}

export const accessibility = new AccessibilityManager();
