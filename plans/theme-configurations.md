# Theme Configuration System

## Theme JSON Schema Specifications

### Base Schema Structure
```json
{
  "id": "string (required)",
  "name": "string (required)",
  "description": "string",
  "category": "professional|creative|ats|student|executive",
  "tags": ["array", "of", "tags"],
  "layout": "single-column|two-column|grid|timeline",
  "recommendedFor": ["array", "of", "professions"],
  "variables": {
    "colors": {},
    "typography": {},
    "spacing": {},
    "borders": {},
    "shadows": {},
    "components": {}
  },
  "cssOverrides": "string (optional CSS)",
  "previewColors": ["array", "of", "hex", "colors"],
  "version": "string",
  "createdAt": "date",
  "updatedAt": "date"
}
```

## Core Theme Configurations

### 1. Modern Minimal Theme
```json
{
  "id": "modern-minimal",
  "name": "Modern Minimal",
  "description": "Clean, professional design with ample whitespace and subtle accents. Perfect for software engineers and startup professionals.",
  "category": "professional",
  "tags": ["modern", "minimal", "developer", "ats-friendly", "popular"],
  "layout": "single-column",
  "recommendedFor": ["Software Engineers", "Startups", "Tech Professionals", "Remote Workers"],
  "variables": {
    "colors": {
      "primary": "#2563eb",
      "secondary": "#64748b",
      "accent": "#3b82f6",
      "background": "#ffffff",
      "surface": "#f8fafc",
      "text": "#1e293b",
      "textSecondary": "#475569",
      "textMuted": "#94a3b8",
      "border": "#e2e8f0",
      "success": "#10b981",
      "warning": "#f59e0b",
      "error": "#ef4444"
    },
    "typography": {
      "fontFamily": "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      "fontScale": {
        "h1": "2.5rem",
        "h2": "2rem",
        "h3": "1.5rem",
        "h4": "1.25rem",
        "body": "1rem",
        "small": "0.875rem",
        "tiny": "0.75rem"
      },
      "fontWeights": {
        "light": 300,
        "normal": 400,
        "medium": 500,
        "semibold": 600,
        "bold": 700
      },
      "lineHeights": {
        "tight": 1.2,
        "normal": 1.5,
        "relaxed": 1.75
      }
    },
    "spacing": {
      "section": "3rem",
      "subsection": "2rem",
      "item": "1.5rem",
      "element": "1rem",
      "tiny": "0.5rem"
    },
    "borders": {
      "radius": {
        "sm": "0.375rem",
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "full": "9999px"
      },
      "width": {
        "thin": "1px",
        "medium": "2px",
        "thick": "3px"
      }
    },
    "shadows": {
      "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
      "inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)"
    },
    "components": {
      "headerStyle": "centered",
      "sectionDivider": "underline",
      "bulletStyle": "circle",
      "skillDisplay": "badges",
      "timelineStyle": "simple"
    }
  },
  "cssOverrides": ":root { --primary: #2563eb; --font-family: 'Inter', sans-serif; }",
  "previewColors": ["#2563eb", "#64748b", "#ffffff", "#1e293b"],
  "version": "1.0.0",
  "createdAt": "2024-01-01",
  "updatedAt": "2024-01-01"
}
```

### 2. Classic Professional Theme
```json
{
  "id": "classic-professional",
  "name": "Classic Professional",
  "description": "Traditional, formal design with serif fonts and black & white color scheme. Ideal for government jobs, legal, and academia.",
  "category": "professional",
  "tags": ["classic", "formal", "traditional", "ats-friendly", "academic"],
  "layout": "single-column",
  "recommendedFor": ["Government Jobs", "Legal Professionals", "Academia", "Corporate Roles"],
  "variables": {
    "colors": {
      "primary": "#000000",
      "secondary": "#333333",
      "accent": "#666666",
      "background": "#ffffff",
      "surface": "#f9f9f9",
      "text": "#000000",
      "textSecondary": "#333333",
      "textMuted": "#666666",
      "border": "#dddddd",
      "success": "#228B22",
      "warning": "#FF8C00",
      "error": "#B22222"
    },
    "typography": {
      "fontFamily": "'Times New Roman', Times, serif",
      "fontScale": {
        "h1": "2.25rem",
        "h2": "1.875rem",
        "h3": "1.5rem",
        "h4": "1.25rem",
        "body": "1rem",
        "small": "0.875rem",
        "tiny": "0.75rem"
      },
      "fontWeights": {
        "light": 300,
        "normal": 400,
        "medium": 500,
        "semibold": 600,
        "bold": 700
      },
      "lineHeights": {
        "tight": 1.1,
        "normal": 1.3,
        "relaxed": 1.5
      }
    },
    "spacing": {
      "section": "2.5rem",
      "subsection": "1.75rem",
      "item": "1.25rem",
      "element": "0.875rem",
      "tiny": "0.375rem"
    },
    "borders": {
      "radius": {
        "sm": "0",
        "md": "0",
        "lg": "0",
        "xl": "0",
        "full": "0"
      },
      "width": {
        "thin": "1px",
        "medium": "1px",
        "thick": "2px"
      }
    },
    "shadows": {
      "sm": "none",
      "md": "none",
      "lg": "none",
      "xl": "none",
      "inner": "none"
    },
    "components": {
      "headerStyle": "left-aligned",
      "sectionDivider": "line",
      "bulletStyle": "square",
      "skillDisplay": "list",
      "timelineStyle": "minimal"
    }
  },
  "cssOverrides": ":root { --primary: #000000; --font-family: 'Times New Roman', serif; }",
  "previewColors": ["#000000", "#333333", "#ffffff", "#666666"],
  "version": "1.0.0",
  "createdAt": "2024-01-01",
  "updatedAt": "2024-01-01"
}
```

### 3. ATS-Friendly Theme
```json
{
  "id": "ats-friendly",
  "name": "ATS-Friendly",
  "description": "Optimized for Applicant Tracking Systems with no graphics, standard fonts, and plain structure. Critical for job portals.",
  "category": "ats",
  "tags": ["ats-optimized", "plain", "simple", "job-portal", "must-have"],
  "layout": "single-column",
  "recommendedFor": ["All Job Applications", "Large Corporations", "Recruitment Agencies", "Online Portals"],
  "variables": {
    "colors": {
      "primary": "#000000",
      "secondary": "#000000",
      "accent": "#000000",
      "background": "#ffffff",
      "surface": "#ffffff",
      "text": "#000000",
      "textSecondary": "#000000",
      "textMuted": "#000000",
      "border": "#000000",
      "success": "#000000",
      "warning": "#000000",
      "error": "#000000"
    },
    "typography": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontScale": {
        "h1": "14pt",
        "h2": "12pt",
        "h3": "11pt",
        "h4": "11pt",
        "body": "11pt",
        "small": "10pt",
        "tiny": "9pt"
      },
      "fontWeights": {
        "light": 400,
        "normal": 400,
        "medium": 600,
        "semibold": 600,
        "bold": 700
      },
      "lineHeights": {
        "tight": 1.0,
        "normal": 1.15,
        "relaxed": 1.3
      }
    },
    "spacing": {
      "section": "12pt",
      "subsection": "8pt",
      "item": "6pt",
      "element": "4pt",
      "tiny": "2pt"
    },
    "borders": {
      "radius": {
        "sm": "0",
        "md": "0",
        "lg": "0",
        "xl": "0",
        "full": "0"
      },
      "width": {
        "thin": "0",
        "medium": "0",
        "thick": "0"
      }
    },
    "shadows": {
      "sm": "none",
      "md": "none",
      "lg": "none",
      "xl": "none",
      "inner": "none"
    },
    "components": {
      "headerStyle": "plain",
      "sectionDivider": "space",
      "bulletStyle": "hyphen",
      "skillDisplay": "comma-separated",
      "timelineStyle": "text-only"
    }
  },
  "cssOverrides": ":root { --primary: #000000; --font-family: Arial, sans-serif; font-size: 11pt; }",
  "previewColors": ["#000000", "#ffffff"],
  "version": "1.0.0",
  "createdAt": "2024-01-01",
  "updatedAt": "2024-01-01"
}
```

## Additional Theme Configurations (For Future Implementation)

### 4. Creative Designer Theme
```json
{
  "id": "creative-designer",
  "name": "Creative Designer",
  "description": "Bold colors, unique section separators, icons and visual hierarchy for UI/UX designers and creatives.",
  "category": "creative",
  "tags": ["creative", "bold", "visual", "designer", "portfolio"],
  "layout": "grid",
  "recommendedFor": ["UI/UX Designers", "Graphic Designers", "Art Directors", "Creative Professionals"]
}
```

### 5. Corporate Executive Theme
```json
{
  "id": "corporate-executive",
  "name": "Corporate Executive",
  "description": "Strong typography with left sidebar + main content layout and dark accents for managers and executives.",
  "category": "executive",
  "tags": ["corporate", "executive", "sidebar", "professional", "management"],
  "layout": "two-column",
  "recommendedFor": ["Managers", "Executives", "Directors", "Senior Leadership"]
}
```

### 6. Tech Developer Theme
```json
{
  "id": "tech-developer",
  "name": "Tech Developer",
  "description": "Monospace touches with GitHub-style aesthetic and skills highlighted in badges for developers.",
  "category": "professional",
  "tags": ["developer", "tech", "github", "monospace", "badges"],
  "layout": "single-column",
  "recommendedFor": ["Software Developers", "DevOps Engineers", "Data Scientists", "Tech Leads"]
}
```

## Theme Configuration Index File

### `src/theme/themeConfigs/index.js`
```javascript
import modernMinimal from './modern-minimal.json';
import classicProfessional from './classic-professional.json';
import atsFriendly from './ats-friendly.json';
import creativeDesigner from './creative-designer.json';
import corporateExecutive from './corporate-executive.json';
import techDeveloper from './tech-developer.json';

export const themes = {
  'modern-minimal': modernMinimal,
  'classic-professional': classicProfessional,
  'ats-friendly': atsFriendly,
  'creative-designer': creativeDesigner,
  'corporate-executive': corporateExecutive,
  'tech-developer': techDeveloper,
};

export const themeCategories = {
  professional: ['modern-minimal', 'classic-professional', 'tech-developer'],
  creative: ['creative-designer'],
  ats: ['ats-friendly'],
  executive: ['corporate-executive'],
  student: [] // Future implementation
};

export const getTheme = (themeId) => themes[themeId] || themes['modern-minimal'];
export const getAllThemes = () => Object.values(themes);
export const getThemesByCategory = (category) => 
  themeCategories[category]?.map(id => themes[id]) || [];
```

## CSS Variable Mapping

### Variable Naming Convention
```
--color-{name}: color value
--font-{property}: typography value  
--spacing-{size}: spacing value
--border-{property}: border value
--shadow-{size}: shadow value
--component-{element}: component style
```

### Example CSS Variable Generation
```css
.theme-modern-minimal {
  /* Colors */
  --color-primary: #2563eb;
  --color-secondary: #64748b;
  --color-background: #ffffff;
  --color-text: #1e293b;
  
  /* Typography */
  --font-family: 'Inter', sans-serif;
  --font-size-h1: 2.5rem;
  --font-size-body: 1rem;
  
  /* Spacing */
  --spacing-section: 3rem;
  --spacing-item: 1.5rem;
  
  /* Borders */
  --border-radius-md: 0.5rem;
  --border-width-thin: 1px;
  
  /* Shadows */
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  
  /* Components */
  --component-header-style: centered;
  --component-bullet-style: circle;
}
```

## Implementation Notes

### 1. File Structure
```
src/theme/themeConfigs/
├── modern-minimal.json
├── classic-professional.json
├── ats-friendly.json
├── creative-designer.json
├── corporate-executive.json
├── tech-developer.json
└── index.js
```

### 2. Validation Requirements
- All theme files must validate against JSON schema
- Required fields: id, name, category, layout, variables
- Color values must be valid hex codes
- Font families must be web-safe or Google Fonts

### 3. Performance Considerations
- Theme configs should be tree-shakeable
- Lazy load theme CSS when selected
- Cache theme configurations in localStorage

### 4. Extensibility
- New themes can be added by creating JSON files
- Theme variables can be extended without breaking changes
- Custom themes can be imported/exported by users

## Next Steps for Implementation

1. **Create theme configuration files** using the JSON structures above
2. **Build theme index module** to export all themes
3. **Implement theme validation** to ensure schema compliance
4. **Create CSS variable generator** that converts JSON to CSS
5. **Integrate with ThemeContext** for state management
6. **Update templates** to use theme variables instead of hardcoded styles

This configuration system provides a solid foundation for a flexible, extensible theme engine that can grow with your resume builder application.