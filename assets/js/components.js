/**
 * PDF Tools Platform - Reusable UI Components
 * Provides: Header, Footer, File Uploader, Progress, Toast Notifications
 */

class Components {
  /**
   * Initialize components on page load
   */
  static init() {
    this.createHeader();
    this.createFooter();
    this.createToastContainer();
    this.loadGoogleFonts();
    this.initLanguageSupport();
  }

  /**
   * Load Google Fonts for premium typography
   */
  static loadGoogleFonts() {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Cairo:wght@400;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }

  /**
   * Create dynamic header with navigation
   */
  static createHeader() {
    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = `
      <style>
        .site-header {
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          border-bottom: 1px solid var(--glass-border);
          padding: var(--spacing-4) 0;
          margin-bottom: var(--spacing-8);
        }
        
        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
        }
        
        .logo {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
        }
        
        .logo-icon {
          font-size: 2rem;
        }
        
        .nav-menu {
          display: flex;
          gap: var(--spacing-2);
          align-items: center;
        }
        
        .nav-menu a {
          padding: var(--spacing-2) var(--spacing-4);
          color: var(--color-text-secondary);
          border-radius: var(--radius-lg);
          transition: all var(--transition-fast);
          font-weight: 500;
        }
        
        .nav-menu a:hover {
          background: var(--glass-bg-hover);
          color: var(--color-text-primary);
        }
        
        .menu-toggle {
          display: none;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          padding: var(--spacing-2);
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          .nav-menu {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: var(--color-bg-secondary);
            flex-direction: column;
            padding: var(--spacing-4);
            border-bottom: 1px solid var(--glass-border);
            transform: translateY(-100%);
            opacity: 0;
            transition: all var(--transition-base);
            pointer-events: none;
          }
          
          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }
          
          .menu-toggle {
            display: block;
          }
        }
      </style>
      
      <div class="header-content">
        <a href="/index.html" class="logo">
          <span class="logo-icon">🛠️</span>
          <span>Toolizy</span>
        </a>
        
        <nav class="nav-menu" id="navMenu">
          <a href="/index.html">🏠 Home</a>
          <a href="#tools">🛠️ Tools</a>
          <a href="https://github.com" target="_blank">💻 GitHub</a>
          <button class="btn btn-small btn-primary" onclick="Components.toggleLanguage()">
            <span id="langToggle">عربي</span>
          </button>
        </nav>
        
        <button class="menu-toggle" onclick="Components.toggleMenu()">
          <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12h18M3 6h18M3 18h18"/>
          </svg>
        </button>
      </div>
    `;

    document.body.prepend(header);
  }

  /**
   * Create footer
   */
  static createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <style>
        .site-footer {
          margin-top: var(--spacing-20);
          padding: var(--spacing-12) 0;
          background: var(--color-bg-secondary);
          border-top: 1px solid var(--glass-border);
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
          text-align: center;
        }
        
        .footer-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          margin-bottom: var(--spacing-4);
        }
        
        .footer-description {
          color: var(--color-text-tertiary);
          max-width: 600px;
          margin: 0 auto var(--spacing-6);
        }
        
        .footer-links {
          display: flex;
          gap: var(--spacing-6);
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: var(--spacing-6);
        }
        
        .footer-copyright {
          color: var(--color-text-tertiary);
          font-size: var(--font-size-sm);
        }
      </style>
      
      <div class="footer-content">
        <div class="footer-title">Toolizy</div>
        <p class="footer-description">
          100% free, client-side PDF processing. Your files never leave your browser. 
          Fast, secure, and private.
        </p>
        <p class="footer-description rtl" style="display: none;">
          معالجة PDF مجانية 100% على المتصفح. ملفاتك لا تغادر متصفحك أبداً. 
          سريع، آمن، وخاص.
        </p>
        
        <div class="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="https://github.com" target="_blank">GitHub Repository</a>
          <a href="#contact">Contact</a>
        </div>
        
        <div class="footer-copyright">
          &copy; 2024 Toolizy. Designed with ❤️ by Dr.Adam
          <br>
          Powered by PDF.js, pdf-lib, and other open-source libraries.
        </div>
      </div>
    `;

    document.body.appendChild(footer);
  }

  /**
   * Create toast notification container
   */
  static createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    container.id = 'toastContainer';
    document.body.appendChild(container);
  }

  /**
   * Show toast notification
   * @param {string} message - Message to display
   * @param {string} type - 'success', 'error', 'warning', or 'info'
   * @param {number} duration - Duration in milliseconds
   */
  static showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };

    toast.innerHTML = `
      <span style="font-size: 1.5rem;">${icons[type] || icons.info}</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  /**
   * Create file upload component
   * @param {Object} options - Configuration options
   * @returns {HTMLElement} File upload element
   */
  static createFileUpload(options = {}) {
    const {
      accept = '.pdf',
      multiple = false,
      maxSize = 50 * 1024 * 1024, // 50MB default
      onFilesSelected = null,
      title = 'Drop files here or click to upload',
      subtitle = 'Supported format: PDF (Max 50MB)',
      icon = '📄'
    } = options;

    const uploadZone = document.createElement('div');
    uploadZone.className = 'file-upload-zone';
    uploadZone.innerHTML = `
      <div class="file-upload-icon">${icon}</div>
      <h3 style="margin-bottom: var(--spacing-2);">${title}</h3>
      <p style="color: var(--color-text-tertiary); margin: 0;">${subtitle}</p>
      <input type="file" accept="${accept}" ${multiple ? 'multiple' : ''} />
    `;

    const input = uploadZone.querySelector('input');

    // Click to upload
    uploadZone.addEventListener('click', () => input.click());

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
      uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('dragover');
      handleFiles(e.dataTransfer.files);
    });

    // File selection
    input.addEventListener('change', (e) => {
      handleFiles(e.target.files);
    });

    function handleFiles(files) {
      if (!files || files.length === 0) return;

      // Validate file size
      for (const file of files) {
        if (file.size > maxSize) {
          Components.showToast(
            `File "${file.name}" is too large. Maximum size: ${(maxSize / 1024 / 1024).toFixed(0)}MB`,
            'error'
          );
          return;
        }
      }

      if (onFilesSelected) {
        onFilesSelected(Array.from(files));
      }
    }

    return uploadZone;
  }

  /**
   * Create progress bar component
   * @param {number} progress - Progress percentage (0-100)
   * @returns {HTMLElement} Progress bar element
   */
  static createProgressBar(progress = 0) {
    const container = document.createElement('div');
    container.className = 'progress';
    container.innerHTML = `
      <div class="progress-bar" style="width: ${progress}%"></div>
    `;
    return container;
  }

  /**
   * Update progress bar
   * @param {HTMLElement} progressBar - Progress bar element
   * @param {number} progress - Progress percentage (0-100)
   */
  static updateProgress(progressBar, progress) {
    const bar = progressBar.querySelector('.progress-bar');
    if (bar) {
      bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  }

  /**
   * Create loading spinner
   * @param {string} size - 'small' or 'normal'
   * @returns {HTMLElement} Spinner element
   */
  static createSpinner(size = 'normal') {
    const spinner = document.createElement('div');
    spinner.className = size === 'small' ? 'spinner spinner-small' : 'spinner';
    return spinner;
  }

  /**
   * Toggle mobile menu
   */
  static toggleMenu() {
    const menu = document.getElementById('navMenu');
    if (menu) {
      menu.classList.toggle('active');
    }
  }

  /**
   * Initialize language support
   */
  static initLanguageSupport() {
    const savedLang = localStorage.getItem('pdftools_lang') || 'en';
    if (savedLang === 'ar') {
      this.setLanguage('ar');
    }
  }

  /**
   * Toggle language between English and Arabic
   */
  static toggleLanguage() {
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    this.setLanguage(newLang);
  }

  /**
   * Set language
   * @param {string} lang - 'en' or 'ar'
   */
  static setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Toggle RTL elements visibility
    document.querySelectorAll('.rtl').forEach(el => {
      el.style.display = lang === 'ar' ? 'block' : 'none';
    });

    document.querySelectorAll('.ltr').forEach(el => {
      el.style.display = lang === 'en' ? 'block' : 'none';
    });

    // Update toggle button
    const toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = lang === 'en' ? 'عربي' : 'English';
    }

    localStorage.setItem('pdftools_lang', lang);
  }

  /**
   * Format file size for display
   * @param {number} bytes - File size in bytes
   * @returns {string} Formatted file size
   */
  static formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Download file
   * @param {Blob} blob - File blob
   * @param {string} filename - Download filename
   */
  static downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    Components.showToast(`Downloaded: ${filename}`, 'success');
  }
}

// Initialize components when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Components.init());
} else {
  Components.init();
}
