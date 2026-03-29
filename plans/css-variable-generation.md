# CSS Variable Generation System

## Implementation Plan for CSS Variable Generation from Theme Configs

### 1. Core Architecture

#### 1.1 File Structure
```
src/theme/
├── cssVariables.js          # Main CSS variable generator
├── themeUtils.js           # Utility functions
├── themeConfigs/           # JSON theme configurations
└── ThemeContext.jsx        # React context for theme management
```

#### 1.2 Data Flow
```
Theme JSON Config → CSS Variable Generator → DOM Injection → Template Consumption
```

### 2. CSS Variable Generator Implementation

#### 2.1 `src/theme/cssVariables.js`
```javascript
/**
 * Generates CSS variables from theme configuration
 * @param {Object} themeConfig - Theme configuration object
 * @returns {string} CSS string with variables
 */
export const generateCSSVariables = (themeConfig) => {
  const { id, variables } = themeConfig;
  
  let css = `/* CSS Variables for ${themeConfig.name} Theme */\n`;
  css += `.theme-${id} {\n`;
  
  // Generate color variables
  if (variables.colors) {
    Object.entries(variables.colors).forEach(([key, value]) => {
      css += `  --color-${key}: ${value};\n`;
    });
  }
  
  // Generate typography variables
  if (variables.typography) {
    const { typography } = variables;
    
    // Font family
    if (typography.fontFamily) {
      css += `  --font-family: ${typography.fontFamily};\n`;
    }
    
    // Font scale
    if (typography.fontScale) {
      Object.entries(typography.fontScale).forEach(([key, value]) => {
        css += `  --font-size-${key}: ${value};\n`;
      });
    }
    
    // Font weights
    if (typography.fontWeights) {
      Object.entries(typography.fontWeights).forEach(([key, value]) => {
        css += `  --font-weight-${key}: ${value};\n`;
      });
    }
    
    // Line heights
    if (typography.lineHeights) {
      Object.entries(typography.lineHeights).forEach(([key, value]) => {
        css += `  --line-height-${key}: ${value};\n`;
      });
    }
  }
  
  // Generate spacing variables
  if (variables.spacing) {
    Object.entries(variables.spacing).forEach(([key, value]) => {
      css += `  --spacing-${key}: ${value};\n`;
    });
  }
  
  // Generate border variables
  if (variables.borders) {
    const { borders } = variables;
    
    // Border radius
    if (borders.radius) {
      Object.entries(borders.radius).forEach(([key, value]) => {
        css += `  --border-radius-${key}: ${value};\n`;
      });
    }
    
    // Border width
    if (borders.width) {
      Object.entries(borders.width).forEach(([key, value]) => {
        css += `  --border-width-${key}: ${value};\n`;
      });
    }
  }
  
  // Generate shadow variables
  if (variables.shadows) {
    Object.entries(variables.shadows).forEach(([key, value]) => {
      css += `  --shadow-${key}: ${value};\n`;
    });
  }
  
  // Generate component variables
  if (variables.components) {
    Object.entries(variables.components).forEach(([key, value]) => {
      css += `  --component-${key}: ${value};\n`;
    });
  }
  
  css += '}\n\n';
  
  // Add theme-specific overrides
  if (themeConfig.cssOverrides) {
    css += `/* Theme-specific overrides for ${themeConfig.name} */\n`;
    css += `.theme-${id} {\n`;
    css += `  ${themeConfig.cssOverrides}\n`;
    css += '}\n';
  }
  
  return css;
};

/**
 * Injects CSS variables into the DOM
 * @param {Object} themeConfig - Theme configuration object
 */
export const injectCSSVariables = (themeConfig) => {
  const styleId = `theme-${themeConfig.id}-variables`;
  let styleElement = document.getElementById(styleId);
  
  // Remove existing style element if it exists
  if (styleElement) {
    styleElement.remove();
  }
  
  // Create new style element
  styleElement = document.createElement('style');
  styleElement.id = styleId;
  styleElement.textContent = generateCSSVariables(themeConfig);
  
  // Add to document head
  document.head.appendChild(styleElement);
  
  // Apply theme class to document body
  document.body.className = document.body.className
    .split(' ')
    .filter(className => !className.startsWith('theme-'))
    .join(' ');
  
  document.body.classList.add(`theme-${themeConfig.id}`);
};

/**
 * Generates CSS for all themes (for static CSS file generation)
 * @param {Object} themes - Object containing all theme configurations
 * @returns {string} Combined CSS for all themes
 */
export const generateAllThemeCSS = (themes) => {
  let css = '/* Auto-generated theme CSS variables */\n';
  css += '/* Generated from theme configurations */\n\n';
  
  Object.values(themes).forEach(themeConfig => {
    css += generateCSSVariables(themeConfig);
    css += '\n';
  });
  
  return css;
};
```

#### 2.2 `src/theme/themeUtils.js`
```javascript
/**
 * Utility functions for theme management
 */

/**
 * Merges base theme with customizations
 * @param {Object} baseTheme - Base theme configuration
 * @param {Object} customizations - User customizations
 * @returns {Object} Merged theme configuration
 */
export const mergeThemeWithCustomizations = (baseTheme, customizations) => {
  const merged = JSON.parse(JSON.stringify(baseTheme));
  
  // Deep merge customizations
  const deepMerge = (target, source) => {
    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        if (!target[key]) target[key] = {};
        deepMerge(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    }
  };
  
  if (customizations.variables) {
    deepMerge(merged.variables, customizations.variables);
  }
  
  return merged;
};

/**
 * Validates theme configuration
 * @param {Object} themeConfig - Theme configuration to validate
 * @returns {Object} Validation result { isValid: boolean, errors: Array }
 */
export const validateThemeConfig = (themeConfig) => {
  const errors = [];
  
  // Required fields
  const requiredFields = ['id', 'name', 'category', 'layout', 'variables'];
  requiredFields.forEach(field => {
    if (!themeConfig[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  });
  
  // Validate variables structure
  if (themeConfig.variables) {
    const { variables } = themeConfig;
    
    // Validate colors
    if (variables.colors) {
      const colorFields = ['primary', 'secondary', 'background', 'text'];
      colorFields.forEach(field => {
        if (!variables.colors[field]) {
          errors.push(`Missing required color: ${field}`);
        }
      });
    }
    
    // Validate typography
    if (variables.typography && !variables.typography.fontFamily) {
      errors.push('Missing required fontFamily in typography');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Gets CSS variable value by name
 * @param {string} variableName - CSS variable name (without --)
 * @param {HTMLElement} element - Element to get variable from (default: document.documentElement)
 * @returns {string} Variable value
 */
export const getCSSVariable = (variableName, element = document.documentElement) => {
  return getComputedStyle(element).getPropertyValue(`--${variableName}`).trim();
};

/**
 * Sets CSS variable value
 * @param {string} variableName - CSS variable name (without --)
 * @param {string} value - Value to set
 * @param {HTMLElement} element - Element to set variable on (default: document.documentElement)
 */
export const setCSSVariable = (variableName, value, element = document.documentElement) => {
  element.style.setProperty(`--${variableName}`, value);
};

/**
 * Converts theme to CSS custom properties object
 * @param {Object} themeConfig - Theme configuration
 * @returns {Object} Object with CSS custom properties
 */
export const themeToCSSProperties = (themeConfig) => {
  const properties = {};
  const { variables } = themeConfig;
  
  if (variables.colors) {
    Object.entries(variables.colors).forEach(([key, value]) => {
      properties[`--color-${key}`] = value;
    });
  }
  
  if (variables.typography?.fontFamily) {
    properties['--font-family'] = variables.typography.fontFamily;
  }
  
  return properties;
};
```

### 3. Integration with React Components

#### 3.1 Theme Hook `src/theme/useTheme.js`
```javascript
import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

/**
 * Custom hook for accessing theme context
 * @returns {Object} Theme context value
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
};

/**
 * Hook for getting CSS variable values
 * @param {string} variableName - CSS variable name
 * @returns {string} Variable value
 */
export const useCSSVariable = (variableName) => {
  const { themeConfig } = useTheme();
  
  // Extract value from theme config
  const getValueFromTheme = () => {
    const parts = variableName.split('-');
    
    if (parts[0] === 'color' && parts[1]) {
      const colorKey = parts.slice(1).join('-');
      return themeConfig.variables?.colors?.[colorKey];
    }
    
    if (parts[0] === 'font' && parts[1] === 'family') {
      return themeConfig.variables?.typography?.fontFamily;
    }
    
    if (parts[0] === 'font' && parts[1] === 'size' && parts[2]) {
      const sizeKey = parts[2];
      return themeConfig.variables?.typography?.fontScale?.[sizeKey];
    }
    
    if (parts[0] === 'spacing' && parts[1]) {
      const spacingKey = parts[1];
      return themeConfig.variables?.spacing?.[spacingKey];
    }
    
    return null;
  };
  
  return getValueFromTheme();
};
```

### 4. CSS Variable Usage in Templates

#### 4.1 Updated Template Structure
```jsx
// src/components/Resume/templates/ModernTemplate.jsx (updated)
import { useTheme } from '../../../theme/useTheme';

export default function ModernTemplate({ data }) {
  const { themeConfig } = useTheme();
  
  return (
    <div
      className="theme-modern-minimal"
      style={{
        // Using CSS variables
        backgroundColor: 'var(--color-background)',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-family)',
        padding: 'var(--spacing-section) var(--spacing-item)',
        minHeight: '100%',
      }}
    >
      {/* Header using theme variables */}
      <div
        style={{
          borderBottom: 'var(--border-width-thick) solid var(--color-primary)',
          paddingBottom: 'var(--spacing-item)',
          marginBottom: 'var(--spacing-item)',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 'var(--font-size-h1)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-text)',
          }}
        >
          {data?.personal?.name || 'Your Name'}
        </h1>
        {/* ... rest of template */}
      </div>
    </div>
  );
}
```

#### 4.2 CSS Utility Classes
```css
/* src/styles/theme-utilities.css */
/* Auto-generated utility classes based on theme variables */

/* Color utilities */
.text-primary { color: var(--color-primary); }
.bg-primary { background-color: var(--color-primary); }
.border-primary { border-color: var(--color-primary); }

.text-secondary { color: var(--color-secondary); }
.bg-secondary { background-color: var(--color-secondary); }

/* Typography utilities */
.font-heading { font-family: var(--font-family); font-weight: var(--font-weight-bold); }
.font-body { font-family: var(--font-family); font-weight: var(--font-weight-normal); }

.text-h1 { font-size: var(--font-size-h1); line-height: var(--line-height-tight); }
.text-h2 { font-size: var(--font-size-h2); line-height: var(--line-height-tight); }
.text-body { font-size: var(--font-size-body); line-height: var(--line-height-normal); }

/* Spacing utilities */
.p-section { padding: var(--spacing-section); }
.m-section { margin: var(--spacing-section); }
.p-item { padding: var(--spacing-item); }
.m-item { margin: var(--spacing-item); }

/* Border utilities */
.rounded-sm { border-radius: var(--border-radius-sm); }
.rounded-md { border-radius: var(--border-radius-md); }
.border-thin { border-width: var(--border-width-thin); }

/* Shadow utilities */
.shadow-md { box-shadow: var(--shadow-md); }
.shadow-lg { box-shadow: var(--shadow-lg); }
```

### 5. Performance Optimization

#### 5.1 Lazy Loading Themes
```javascript
// src/theme/themeLoader.js
const themeCache = new Map();

export const loadTheme = async (themeId) => {
  // Check cache first
  if (themeCache.has(themeId)) {
    return themeCache.get(themeId);
  }
  
  try {
    // Dynamic import of theme configuration
    const module = await import(`./themeConfigs/${themeId}.json`);
    const themeConfig = module.default;
    
    // Validate theme
    const validation = validateThemeConfig(themeConfig);
    if (!validation.isValid) {
      throw new Error(`Invalid theme configuration: ${validation.errors.join(', ')}`);
    }
    
    // Cache theme
    themeCache.set(themeId, themeConfig);
    
    return themeConfig;
  } catch (error) {
    console.error(`Failed to load theme ${themeId}:`, error);
    // Fallback to default theme
    return loadTheme('modern-minimal');
  }
};

export const preloadThemes = (themeIds) => {
  themeIds.forEach(themeId => {
    loadTheme(themeId).catch(() => {
      // Silently fail for preloading
    });
  });
};
```

#### 5.2 CSS Variable Injection Optimization
```javascript
// Optimized version that batches DOM updates
export const injectCSSVariablesOptimized = (themeConfig) => {
  const styleId = `theme-${themeConfig.id}-variables`;
  
  // Use requestAnimationFrame for smoother updates
  requestAnimationFrame(() => {
    let styleElement = document.getElementById(styleId);
    
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }
    
    // Update style content
    styleElement.textContent = generateCSSVariables(themeConfig);
    
    // Update body class
    document.body.classList.add(`theme-${themeConfig.id}`);
    
    // Remove other theme classes
    const themeClasses = Array.from(document.body.classList)
      .filter(className => className.startsWith('theme-') && className !== `theme-${themeConfig.id}`);
    
    themeClasses.forEach(className => {
      document.body.classList.remove(className);
    });
  });
};
```

### 6. Testing Strategy

#### 6.1 Unit Tests
```javascript
// __tests__/theme/cssVariables.test.js
import { generateCSSVariables, injectCSSVariables } from '../../src/theme/cssVariables';

describe('CSS Variable Generation', () => {
  const mockTheme = {
    id: 'test-theme',
    name: 'Test Theme',
    variables: {
      colors: {
        primary: '#ff0000',
        background: '#ffffff'
      },
      typography: {
        fontFamily: 'Arial, sans-serif'
      }
    }
  };
  
  test('generates correct CSS variables', () => {
    const css = generateCSSVariables(mockTheme);
    
    expect(css).toContain('.theme-test-theme');
    expect(css).toContain('--color-primary: #ff0000');
    expect(css).toContain('--color-background: #ffffff');
    expect(css).toContain('--font-family: Arial, sans-serif');
  });
  
  test('injects CSS into DOM', () => {
    // Mock DOM methods
    document.head.innerHTML = '';
    document.body.className = '';
    
    injectCSSVariables(mockTheme);
    
    const styleElement = document.getElementById('theme-test-theme-variables');
    expect(styleElement).not.toBeNull();
    expect(document.body.classList.contains('theme-test-theme')).toBe(true);
  });
});
```

#### 6.2 Integration Tests
```javascript
// __tests__/theme/themeIntegration.test.js
describe('Theme Integration', () => {
  test('template uses CSS variables', () => {
    // Render template with theme context
    // Verify that styles use var() functions
    // Check that theme switching updates styles
  });
});
```

### 7. Build Process Integration

#### 7.1 Vite Configuration
```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      // Generate theme CSS during build