// Pantone colors data (simplified list of common Pantone colors)
const pantoneColors = [
  { name: 'PANTONE 19-1664 TCX', hex: '#C71F2D' }, // Fiery Red
  { name: 'PANTONE 18-1750 TCX', hex: '#C5281C' }, // Red 032 C
  { name: 'PANTONE 17-1664 TCX', hex: '#E03C31' }, // Scarlet Red
  { name: 'PANTONE 18-1443 TCX', hex: '#A52A2A' }, // Brown
  { name: 'PANTONE 16-1546 TCX', hex: '#FF6F61' }, // Living Coral
  { name: 'PANTONE 17-1462 TCX', hex: '#FF6B53' }, // Bittersweet
  { name: 'PANTONE 16-1548 TCX', hex: '#FF6F61' }, // Living Coral
  { name: 'PANTONE 15-5519 TCX', hex: '#009B77' }, // Teal
  { name: 'PANTONE 16-4725 TCX', hex: '#45B8AC' }, // Turquoise
  { name: 'PANTONE 17-1452 TCX', hex: '#00A78B' }, // Green
  { name: 'PANTONE 15-5519 TCX', hex: '#009B77' }, // Teal
  { name: 'PANTONE 18-2120 TCX', hex: '#7F3F98' }, // Purple
  { name: 'PANTONE 19-4052 TCX', hex: '#2D5C88' }, // Classic Blue
  { name: 'PANTONE 19-3832 TCX', hex: '#1D428A' }, // Navy Blue
  { name: 'PANTONE 15-4020 TCX', hex: '#98B4D4' }, // Serenity
  { name: 'PANTONE 18-3943 TCX', hex: '#5B5EA6' }, // Ultra Violet
  { name: 'PANTONE 16-4139 TCX', hex: '#92A8D1' }, // Serenity
  { name: 'PANTONE 15-3919 TCX', hex: '#B1C3D7' }, // Airy Blue
  { name: 'PANTONE 19-4151 TCX', hex: '#1E3F66' }, // Navy Peony
  { name: 'PANTONE 16-5938 TCX', hex: '#88B04B' }, // Greenery
  { name: 'PANTONE 18-0840 TCX', hex: '#B5651D' }, // Golden Brown
  { name: 'PANTONE 15-1247 TCX', hex: '#DD4124' }, // Tangerine Tango
  { name: 'PANTONE 16-1360 TCX', hex: '#DF7500' }, // Orange
  { name: 'PANTONE 15-1264 TCX', hex: '#FF6F61' }, // Living Coral
  { name: 'PANTONE 14-4123 TCX', hex: '#9BB7D4' }, // Airy Blue
  { name: 'PANTONE 15-0343 TCX', hex: '#CEFF1D' }, // Lime Green
  { name: 'PANTONE 18-1763 TCX', hex: '#BF1932' }, // True Red
  { name: 'PANTONE 18-2043 TCX', hex: '#C74375' }, // Fuchsia Rose
  { name: 'PANTONE 17-1463 TCX', hex: '#E2583E' }, // Tigerlily
  { name: 'PANTONE 19-1557 TCX', hex: '#9B1B30' }, // Chili Pepper
  { name: 'PANTONE 16-1546 TCX', hex: '#E2583E' }, // Tangerine Tango
  { name: 'PANTONE 15-5519 TCX', hex: '#7BC4C4' }, // Blue Turquoise
  { name: 'PANTONE 18-3949 TCX', hex: '#5A5B9F' }, // Blue Iris
  { name: 'PANTONE 15-5217 TCX', hex: '#45B8AC' }, // Turquoise
  { name: 'PANTONE 15-5519 TCX', hex: '#7BC4C4' }, // Blue Turquoise
  { name: 'PANTONE 16-4139 TCX', hex: '#92A8D1' }, // Serenity
  { name: 'PANTONE 19-4052 TCX', hex: '#1D4F91' }, // Classic Blue
  { name: 'PANTONE 15-3919 TCX', hex: '#9BB7D4' }, // Airy Blue
  { name: 'PANTONE 16-5938 TCX', hex: '#7FBC55' }, // Greenery
  { name: 'PANTONE 18-0840 TCX', hex: '#C46210' }, // Golden Brown
  { name: 'PANTONE 15-1247 TCX', hex: '#E2583E' }, // Tangerine Tango
  { name: 'PANTONE 16-1360 TCX', hex: '#FF6F00' }, // Orange
  { name: 'PANTONE 15-1264 TCX', hex: '#FF6F61' }, // Living Coral
  { name: 'PANTONE 14-4123 TCX', hex: '#9BB7D4' }, // Airy Blue
  { name: 'PANTONE 15-0343 TCX', hex: '#B5B644' }, // Olive Green
];

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const pickColorBtn = document.getElementById('pickColorBtn');
  const colorDisplay = document.getElementById('colorDisplay');
  const colorValue = document.getElementById('colorValue');
  const copyBtn = document.getElementById('copyBtn');
  const colorSchemes = document.getElementById('colorSchemes');
  const colorHistory = document.getElementById('colorHistory');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  const formatTabs = document.querySelectorAll('.format-tab');
  
  // State
  let currentColor = '';
  let currentFormat = 'hex';
  let history = JSON.parse(localStorage.getItem('colorHistory') || '[]');

  // Initialize the UI
  updateHistoryDisplay();
  if (history.length > 0) {
    currentColor = history[0];
    updateColorDisplay(currentColor);
  }

  // Check if EyeDropper API is supported
  if (!window.EyeDropper) {
    pickColorBtn.disabled = true;
    pickColorBtn.textContent = 'EyeDropper not supported';
    return;
  }

  const eyeDropper = new EyeDropper();

  // Color conversion functions
  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  }

  function rgbToHsl(r, g, b) {
    r /= 255, g /= 255, b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0; // achromatic
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: h * 360,
      s: s * 100,
      l: l * 100
    };
  }

  function hslToRgb(h, s, l) {
    h /= 360;
    s /= 100;
    l /= 100;
    let r, g, b;
    
    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1/6) return p + (q - p) * 6 * t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
        return p;
      };

      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    };
  }

  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  }

  function formatColor(hex, format) {
    if (format === 'hex') return hex;
    
    const {r, g, b} = hexToRgb(hex);
    if (format === 'rgb') {
      return `rgb(${r}, ${g}, ${b})`;
    } else if (format === 'hsl') {
      const {h, s, l} = rgbToHsl(r, g, b);
      return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
    }
    return hex;
  }

  function hslToHex(h, s, l) {
    const {r, g, b} = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
  }

  function setActiveTab(format) {
    formatTabs.forEach(tab => {
      if (tab.dataset.format === format) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
    currentFormat = format;
    if (currentColor) {
      colorValue.value = formatColor(currentColor, currentFormat);
    }
  }

  // Pantone colors data (simplified list of common Pantone colors)
  // const pantoneColors = [
  //   { name: 'PANTONE 19-1664 TCX', hex: '#C71F2D' }, // Fiery Red
  //   { name: 'PANTONE 18-1750 TCX', hex: '#C5281C' }, // Red 032 C
  //   { name: 'PANTONE 17-1664 TCX', hex: '#E03C31' }, // Scarlet Red
  //   { name: 'PANTONE 18-1443 TCX', hex: '#A52A2A' }, // Brown
  //   { name: 'PANTONE 16-1546 TCX', hex: '#FF6F61' }, // Living Coral
  //   { name: 'PANTONE 17-1462 TCX', hex: '#FF6B53' }, // Bittersweet
  //   { name: 'PANTONE 16-1548 TCX', hex: '#FF6F61' }, // Living Coral
  //   { name: 'PANTONE 15-5519 TCX', hex: '#009B77' }, // Teal
  //   { name: 'PANTONE 16-4725 TCX', hex: '#45B8AC' }, // Turquoise
  //   { name: 'PANTONE 17-1452 TCX', hex: '#00A78B' }, // Green
  //   { name: 'PANTONE 15-5519 TCX', hex: '#009B77' }, // Teal
  //   { name: 'PANTONE 18-2120 TCX', hex: '#7F3F98' }, // Purple
  //   { name: 'PANTONE 19-4052 TCX', hex: '#2D5C88' }, // Classic Blue
  //   { name: 'PANTONE 19-3832 TCX', hex: '#1D428A' }, // Navy Blue
  //   { name: 'PANTONE 15-4020 TCX', hex: '#98B4D4' }, // Serenity
  //   { name: 'PANTONE 18-3943 TCX', hex: '#5B5EA6' }, // Ultra Violet
  //   { name: 'PANTONE 16-4139 TCX', hex: '#92A8D1' }, // Serenity
  //   { name: 'PANTONE 15-3919 TCX', hex: '#B1C3D7' }, // Airy Blue
  //   { name: 'PANTONE 19-4151 TCX', hex: '#1E3F66' }, // Navy Peony
  //   { name: 'PANTONE 16-5938 TCX', hex: '#88B04B' }, // Greenery
  //   { name: 'PANTONE 18-0840 TCX', hex: '#B5651D' }, // Golden Brown
  //   { name: 'PANTONE 15-1247 TCX', hex: '#DD4124' }, // Tangerine Tango
  //   { name: 'PANTONE 16-1360 TCX', hex: '#DF7500' }, // Orange
  //   { name: 'PANTONE 15-1264 TCX', hex: '#FF6F61' }, // Living Coral
  //   { name: 'PANTONE 14-4123 TCX', hex: '#9BB7D4' }, // Airy Blue
  //   { name: 'PANTONE 15-0343 TCX', hex: '#CEFF1D' }, // Lime Green
  //   { name: 'PANTONE 18-1763 TCX', hex: '#BF1932' }, // True Red
  //   { name: 'PANTONE 18-2043 TCX', hex: '#C74375' }, // Fuchsia Rose
  //   { name: 'PANTONE 17-1463 TCX', hex: '#E2583E' }, // Tigerlily
  //   { name: 'PANTONE 19-1557 TCX', hex: '#9B1B30' }, // Chili Pepper
  //   { name: 'PANTONE 16-1546 TCX', hex: '#E2583E' }, // Tangerine Tango
  //   { name: 'PANTONE 15-5519 TCX', hex: '#7BC4C4' }, // Blue Turquoise
  //   { name: 'PANTONE 18-3949 TCX', hex: '#5A5B9F' }, // Blue Iris
  //   { name: 'PANTONE 15-5217 TCX', hex: '#45B8AC' }, // Turquoise
  //   { name: 'PANTONE 15-5519 TCX', hex: '#7BC4C4' }, // Blue Turquoise
  //   { name: 'PANTONE 16-4139 TCX', hex: '#92A8D1' }, // Serenity
  //   { name: 'PANTONE 19-4052 TCX', hex: '#1D4F91' }, // Classic Blue
  //   { name: 'PANTONE 15-3919 TCX', hex: '#9BB7D4' }, // Airy Blue
  //   { name: 'PANTONE 16-5938 TCX', hex: '#7FBC55' }, // Greenery
  //   { name: 'PANTONE 18-0840 TCX', hex: '#C46210' }, // Golden Brown
  //   { name: 'PANTONE 15-1247 TCX', hex: '#E2583E' }, // Tangerine Tango
  //   { name: 'PANTONE 16-1360 TCX', hex: '#FF6F00' }, // Orange
  //   { name: 'PANTONE 15-1264 TCX', hex: '#FF6F61' }, // Living Coral
  //   { name: 'PANTONE 14-4123 TCX', hex: '#9BB7D4' }, // Airy Blue
  //   { name: 'PANTONE 15-0343 TCX', hex: '#B5B644' }, // Olive Green
  //   { name: 'PANTONE 18-1763 TCX', hex: '#BF1932' }, // True Red
  //   { name: 'PANTONE 18-2043 TCX', hex: '#C74375' }, // Fuchsia Rose
  //   { name: 'PANTONE 17-1463 TCX', hex: '#E2583E' }, // Tigerlily
  //   { name: 'PANTONE 19-1557 TCX', hex: '#9B1B30' }, // Chili Pepper
  //   { name: 'PANTONE 16-1546 TCX', hex: '#E2583E' }, // Tangerine Tango
  //   { name: 'PANTONE 15-5519 TCX', hex: '#7BC4C4' }, // Blue Turquoise
  //   { name: 'PANTONE 18-3949 TCX', hex: '#5A5B9F' }, // Blue Iris
  //   { name: 'PANTONE 15-5217 TCX', hex: '#45B8AC' }, // Turquoise
  //   { name: 'PANTONE 15-5519 TCX', hex: '#7BC4C4' }, // Blue Turquoise
  //   { name: 'PANTONE 16-4139 TCX', hex: '#92A8D1' }, // Serenity
  //   { name: 'PANTONE 19-4052 TCX', hex: '#1D4F91' }, // Classic Blue
  //   { name: 'PANTONE 15-3919 TCX', hex: '#9BB7D4' }, // Airy Blue
  //   { name: 'PANTONE 16-5938 TCX', hex: '#7FBC55' }, // Greenery
  //   { name: 'PANTONE 18-0840 TCX', hex: '#C46210' }, // Golden Brown
  //   { name: 'PANTONE 15-1247 TCX', hex: '#E2583E' }, // Tangerine Tango
  //   { name: 'PANTONE 16-1360 TCX', hex: '#FF6F00' }, // Orange
  //   { name: 'PANTONE 15-1264 TCX', hex: '#FF6F61' }, // Living Coral
  //   { name: 'PANTONE 14-4123 TCX', hex: '#9BB7D4' }, // Airy Blue
  //   { name: 'PANTONE 15-0343 TCX', hex: '#B5B644' }, // Olive Green
  // ];

  // Function to calculate color distance (delta E)
  function colorDistance(c1, c2) {
    const r1 = parseInt(c1.substring(1, 3), 16);
    const g1 = parseInt(c1.substring(3, 5), 16);
    const b1 = parseInt(c1.substring(5, 7), 16);
    
    const r2 = parseInt(c2.substring(1, 3), 16);
    const g2 = parseInt(c2.substring(3, 5), 16);
    const b2 = parseInt(c2.substring(5, 7), 16);
    
    // Simple Euclidean distance in RGB space
    return Math.sqrt(
      Math.pow(r1 - r2, 2) + 
      Math.pow(g1 - g2, 2) + 
      Math.pow(b1 - b2, 2)
    );
  }

  // Find closest Pantone color
  function findClosestPantone(hex) {
    let minDistance = Infinity;
    let closestColor = { name: 'N/A', hex: '#000000' };
    
    for (const color of pantoneColors) {
      const distance = colorDistance(hex, color.hex);
      if (distance < minDistance) {
        minDistance = distance;
        closestColor = color;
      }
    }
    
    return closestColor;
  }

  function updateColorDisplay(hex) {
    if (!hex) return;
    
    currentColor = hex;
    colorDisplay.style.backgroundColor = hex;
    colorValue.value = formatColor(hex, currentFormat);
    
    // Find and display closest Pantone color
    const pantoneColor = findClosestPantone(hex);
    const pantoneDisplay = document.getElementById('pantoneDisplay');
    if (pantoneDisplay) {
      pantoneDisplay.textContent = `Pantone: ${pantoneColor.name}`;
      pantoneDisplay.title = `HEX: ${pantoneColor.hex}`;
      pantoneDisplay.style.backgroundColor = pantoneColor.hex;
      pantoneDisplay.style.color = '#fff';
    }
    
    // Enable all format tabs
    formatTabs.forEach(tab => {
      tab.disabled = false;
    });
    
    addToHistory(hex);
    updateColorSchemes(hex);
  }

  function generateColorSchemes(hex) {
    const {r, g, b} = hexToRgb(hex);
    const {h, s, l} = rgbToHsl(r, g, b);
    
    // Analogous colors
    const analogous1 = [(h + 330) % 360, s, l];
    const analogous2 = [(h + 30) % 360, s, l];
    
    // Complementary color
    const complementary = [(h + 180) % 360, s, l];
    
    // Triadic colors
    const triadic1 = [(h + 120) % 360, s, l];
    const triadic2 = [(h + 240) % 360, s, l];
    
    // Monochromatic colors
    const monoLight1 = [h, s, Math.min(l + 40, 95)];
    const monoLight2 = [h, s, Math.min(l + 20, 90)];
    const monoDark1 = [h, s, Math.max(l - 20, 10)];
    const monoDark2 = [h, s, Math.max(l - 40, 5)];
    
    // Analogous variations
    const analogousLight1 = [(h + 330) % 360, s, Math.min(l + 15, 90)];
    const analogousDark1 = [(h + 330) % 360, s, Math.max(l - 15, 15)];
    const analogousLight2 = [(h + 30) % 360, s, Math.min(l + 15, 90)];
    const analogousDark2 = [(h + 30) % 360, s, Math.max(l - 15, 15)];
    
    // Complementary variations
    const compLight1 = [(h + 180) % 360, s, Math.min(l + 20, 90)];
    const compDark1 = [(h + 180) % 360, s, Math.max(l - 20, 10)];
    const compLight2 = [(h + 180) % 360, Math.min(s + 20, 100), l];
    const compDark2 = [(h + 180) % 360, Math.max(s - 20, 20), l];
    
    // Triadic variations
    const triadic1Light = [(h + 120) % 360, s, Math.min(l + 15, 90)];
    const triadic1Dark = [(h + 120) % 360, s, Math.max(l - 15, 10)];
    const triadic2Light = [(h + 240) % 360, s, Math.min(l + 15, 90)];
    const triadic2Dark = [(h + 240) % 360, s, Math.max(l - 15, 10)];
    
    // Split complementary variations
    const splitComp1Light = [(h + 150) % 360, s, Math.min(l + 15, 90)];
    const splitComp1Dark = [(h + 150) % 360, s, Math.max(l - 15, 10)];
    const splitComp2Light = [(h + 210) % 360, s, Math.min(l + 15, 90)];
    const splitComp2Dark = [(h + 210) % 360, s, Math.max(l - 15, 10)];
    
    // Square colors variations
    const square1Light = [(h + 90) % 360, s, Math.min(l + 15, 90)];
    const square1Dark = [(h + 90) % 360, s, Math.max(l - 15, 10)];
    const square2Light = [(h + 180) % 360, s, Math.min(l + 15, 90)];
    const square2Dark = [(h + 180) % 360, s, Math.max(l - 15, 10)];
    const square3Light = [(h + 270) % 360, s, Math.min(l + 15, 90)];
    const square3Dark = [(h + 270) % 360, s, Math.max(l - 15, 10)];
    
    const schemes = [
      {
        name: 'Monochromatic',
        colors: [
          hslToHex(...monoLight1),
          hslToHex(...monoLight2),
          hex,
          hslToHex(...monoDark1),
          hslToHex(...monoDark2)
        ]
      },
      {
        name: 'Analogous',
        colors: [
          hslToHex(...analogousLight1),
          hslToHex(...analogousDark1),
          hex,
          hslToHex(...analogousLight2),
          hslToHex(...analogousDark2)
        ]
      },
      {
        name: 'Complementary',
        colors: [
          hex,
          hslToHex(...compLight1),
          hslToHex(...compDark1),
          hslToHex(...compLight2),
          hslToHex(...compDark2)
        ]
      },
      {
        name: 'Triadic',
        colors: [
          hex,
          hslToHex(...triadic1),
          hslToHex(...triadic1Light),
          hslToHex(...triadic2),
          hslToHex(...triadic2Dark)
        ]
      },
      {
        name: 'Split Complementary',
        colors: [
          hex,
          hslToHex(...splitComp1Light),
          hslToHex(...splitComp1Dark),
          hslToHex(...splitComp2Light),
          hslToHex(...splitComp2Light)
        ]
      },
      {
        name: 'Square',
        colors: [
          hex,
          hslToHex(...square1Dark),
          hslToHex(...square1Light),
          hslToHex(...square2Dark),
          hslToHex(...square3Dark)
        ]
      }
    ];
    
    return schemes;
  }

  function updateColorSchemes(hex) {
    colorSchemes.innerHTML = '';
    const schemes = generateColorSchemes(hex);
    
    schemes.forEach(scheme => {
      const schemeEl = document.createElement('div');
      schemeEl.className = 'color-scheme';
      
      const nameEl = document.createElement('div');
      nameEl.className = 'scheme-name';
      nameEl.textContent = scheme.name;
      
      const colorsEl = document.createElement('div');
      colorsEl.className = 'scheme-colors';
      
      scheme.colors.forEach(color => {
        const colorEl = document.createElement('div');
        colorEl.className = 'color-swatch';
        colorEl.style.backgroundColor = color;
        colorEl.title = color;
        
        // Create tooltip element
        const tooltip = document.createElement('span');
        tooltip.className = 'color-tooltip';
        tooltip.textContent = 'Copied!';
        
        colorEl.addEventListener('click', (e) => {
          // Copy color to clipboard
          navigator.clipboard.writeText(color);
          
          // Show tooltip
          const rect = colorEl.getBoundingClientRect();
          tooltip.style.left = `${rect.left + rect.width/2 - 25}px`;
          tooltip.style.top = `${rect.top - 30}px`;
          tooltip.style.display = 'block';
          
          // Hide tooltip after 1.5 seconds
          setTimeout(() => {
            tooltip.style.display = 'none';
          }, 1500);
        });
        
        document.body.appendChild(tooltip);
        colorEl.appendChild(tooltip);
        colorsEl.appendChild(colorEl);
      });
      
      schemeEl.appendChild(nameEl);
      schemeEl.appendChild(colorsEl);
      colorSchemes.appendChild(schemeEl);
    });
  }

  function addToHistory(hex) {
    if (!hex) return;
    
    // Remove if already in history
    history = history.filter(color => color !== hex);
    // Add to beginning
    history.unshift(hex);
    // Keep only last 20 colors
    if (history.length > 20) history.pop();
    
    // Save to localStorage
    localStorage.setItem('colorHistory', JSON.stringify(history));
    updateHistoryDisplay();
  }

  function updateHistoryDisplay() {
    colorHistory.innerHTML = '';
    history.forEach(color => {
      const colorEl = document.createElement('div');
      colorEl.className = 'history-color';
      colorEl.style.backgroundColor = color;
      colorEl.title = color;
      colorEl.addEventListener('click', () => {
        updateColorDisplay(color);
      });
      colorHistory.appendChild(colorEl);
    });
  }

  // Event Listeners
  pickColorBtn.addEventListener('click', async () => {
    try {
      const result = await eyeDropper.open();
      updateColorDisplay(result.sRGBHex);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Error selecting color:', err);
      }
    }
  });

  copyBtn.addEventListener('click', () => {
    if (!currentColor) {
      alert('No color selected!');
      return;
    }
    
    navigator.clipboard.writeText(colorValue.value).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy:', err);
      alert('Failed to copy to clipboard');
    });
  });

  // Add click event listeners to format tabs
  formatTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      if (!tab.disabled) {
        setActiveTab(tab.dataset.format);
      }
    });
  });

  clearHistoryBtn.addEventListener('click', () => {
    history = [];
    localStorage.setItem('colorHistory', JSON.stringify(history));
    updateHistoryDisplay();
    if (!currentColor) {
      formatTabs.forEach(tab => {
        tab.disabled = true;
      });
    }
  });

  // Initialize format tabs as disabled
  // formatTabs.forEach(tab => {
  //   tab.disabled = true;
  // });

  // Initialize with a default color if no history
  if (!currentColor && history.length === 0) {
    updateColorDisplay('#6c5ce7'); // Default color
  }
});