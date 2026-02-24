// Theme Customizer Module

document.addEventListener('DOMContentLoaded', () => {
    // 1. Create the Customizer UI HTML
    const customizerHTML = `
      <div id="theme-customizer" class="theme-customizer closed">
          <div class="customizer-toggle" id="customizer-toggle" title="Customize Theme">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          </div>
          <div class="customizer-panel">
              <h3>Theme Settings</h3>
              
              ${createControlGroup('Primary Color', 'color-primary', '--primary-color')}
              ${createControlGroup('Secondary Color', 'color-secondary', '--secondary-color')}
              ${createControlGroup('Accent Color', 'color-accent', '--accent-color')}
              ${createControlGroup('Button Color', 'color-button', '--button-color')}
              ${createControlGroup('Background', 'color-bg', '--bg-light')}
              ${createControlGroup('Text Color', 'color-text', '--text-body')}

              <button id="reset-theme" class="reset-btn">Reset Defaults</button>
          </div>
      </div>

      <style>
         /* Existing styles + new input styles */
          .theme-customizer {
              position: fixed;
              top: 120px;
              right: 0;
              z-index: 9999;
              font-family: 'Inter', sans-serif;
              display: flex;
              align-items: flex-start;
              transform: translateX(calc(100% - 50px));
              transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .theme-customizer.open { transform: translateX(0); }
          .customizer-toggle {
              width: 50px; height: 50px; background: white;
              border: 1px solid rgba(0,0,0,0.1); border-right: none;
              border-radius: 8px 0 0 8px; display: flex; align-items: center; justify-content: center;
              cursor: pointer; box-shadow: -2px 2px 5px rgba(0,0,0,0.05); color: #333;
          }
          .customizer-panel {
              width: 320px; /* Slightly wider for text inputs */
              background: white; padding: 1.5rem;
              box-shadow: -5px 0 15px rgba(0,0,0,0.1);
              height: auto; max-height: 80vh; overflow-y: auto; border-radius: 0 0 0 8px;
          }
          .customizer-panel h3 { margin-top: 0; margin-bottom: 1.5rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; color: #333; }
          .control-group { margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; }
          .control-group label { font-size: 0.9rem; color: #555; font-weight: 500; }
          .input-wrapper { display: flex; align-items: center; gap: 0.5rem; }
          .control-group input[type="color"] { border: none; width: 40px; height: 40px; cursor: pointer; background: none; padding: 0; }
          .control-group input[type="text"] {
              width: 80px; padding: 0.4rem; border: 1px solid #ddd; border-radius: 4px;
              font-family: monospace; font-size: 0.9rem; text-transform: uppercase;
          }
           .reset-btn { width: 100%; padding: 0.75rem; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 6px; color: #475569; font-weight: 600; cursor: pointer; margin-top: 1rem; }
          .reset-btn:hover { background: #e2e8f0; color: #1e293b; }
      </style>
  `;

    document.body.insertAdjacentHTML('beforeend', customizerHTML);

    // Helper to create controls
    function createControlGroup(label, id, varName) {
        return `
        <div class="control-group">
            <label for="${id}">${label}</label>
            <div class="input-wrapper">
                <input type="text" id="${id}-text" data-var="${varName}" maxlength="7" spellcheck="false">
                <input type="color" id="${id}" name="${varName}">
            </div>
        </div>`;
    }

    // 2. Logic to handle updates
    const root = document.documentElement;
    const colorInputs = document.querySelectorAll('.theme-customizer input[type="color"]');
    const textInputs = document.querySelectorAll('.theme-customizer input[type="text"]');
    const toggle = document.getElementById('customizer-toggle');
    const panel = document.getElementById('theme-customizer');
    const resetBtn = document.getElementById('reset-theme');

    // Default colors (fallback)
    const defaults = {
        '--primary-color': '#092F75',
        '--secondary-color': '#051b44',
        '--accent-color': '#ffd700',
        '--button-color': '#2E8B57', // Nature Green default
        '--bg-light': '#f8fafc',
        '--text-body': '#0f2545'
    };

    // Toggle Panel
    toggle.addEventListener('click', () => {
        panel.classList.toggle('open');
    });

    // Load Saved Preferences
    function loadTheme() {
        const savedTheme = JSON.parse(localStorage.getItem('user-theme')) || {};

        colorInputs.forEach(colorInput => {
            const cssVar = colorInput.name;
            const textInput = document.getElementById(`${colorInput.id}-text`);
            let value = savedTheme[cssVar];

            if (!value) {
                value = getComputedStyle(root).getPropertyValue(cssVar).trim() || defaults[cssVar];
            }

            // Normalize hex
            if (value && value.charAt(0) !== '#') {
                // Simple check for named colors or rgb, falling back to default if complex
                // For this implementation, we assume defaults are hex.
                value = defaults[cssVar];
            }

            if (value) {
                root.style.setProperty(cssVar, value);
                colorInput.value = value;
                textInput.value = value;
            }
        });
    }

    // Handle Color Input Changes
    colorInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const cssVar = e.target.name;
            const value = e.target.value;
            const textInput = document.getElementById(`${e.target.id}-text`);

            updateTheme(cssVar, value);
            textInput.value = value;
        });
    });

    // Handle Text Input Changes
    textInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            let value = e.target.value;
            const cssVar = e.target.dataset.var;
            const colorInput = document.querySelector(`input[type="color"][name="${cssVar}"]`);

            if (value.length >= 7 && /^#[0-9A-F]{6}$/i.test(value)) {
                updateTheme(cssVar, value);
                colorInput.value = value;
            }
        });

        // Auto-add # if missing
        input.addEventListener('blur', (e) => {
            let value = e.target.value;
            if (value.length === 6 && !value.startsWith('#')) {
                value = '#' + value;
                e.target.value = value;
                if (/^#[0-9A-F]{6}$/i.test(value)) {
                    const cssVar = e.target.dataset.var;
                    const colorInput = document.querySelector(`input[type="color"][name="${cssVar}"]`);
                    updateTheme(cssVar, value);
                    colorInput.value = value;
                }
            }
        });
    });

    function updateTheme(cssVar, value) {
        root.style.setProperty(cssVar, value);
        const savedTheme = JSON.parse(localStorage.getItem('user-theme')) || {};
        savedTheme[cssVar] = value;
        localStorage.setItem('user-theme', JSON.stringify(savedTheme));
    }

    // Reset Functionality
    resetBtn.addEventListener('click', () => {
        localStorage.removeItem('user-theme');
        location.reload();
    });

    // Initialize
    loadTheme();
});
