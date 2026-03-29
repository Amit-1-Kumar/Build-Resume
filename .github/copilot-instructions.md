# Resume Builder Development Instructions

## Project Overview
Resume Builder is a React application for creating, customizing, and exporting professional resumes. It uses React Router for navigation, Context API for state management, and provides PDF export functionality.

## Architecture & Best Practices

### Folder Structure Rules
- `pages/` = Routes (one component per page/route)
- `components/` = Reusable UI components organized by feature
- `context/` = Global state management (ResumeContext)
- `styles/` = CSS files matching component/page names
- `utils/` = Helper functions (e.g., exportPDF.js)

### State Management
- Use ResumeContext for all resume data persistence across pages
- Access via: `const { resume, ...methods } = useContext(ResumeContext)`
- Never create local state for data that needs to persist across pages
- All state methods are available in ResumeContext

### Component Guidelines
- Keep components under 200 lines of code
- One responsibility per component
- Extract complex logic into utility functions
- Always import styles in the component file
- Use prop drilling only when necessary; use Context for global state

### Routing Rules
1. Every new page must:
   - Be created in `src/pages/`
   - Be imported in `App.jsx`
   - Have a `<Route>` in App.jsx
   - Have a link in Navbar.jsx

2. Route pattern: `/page-name` (lowercase, kebab-case)

### Styling Rules
- Create a CSS file for each component/page
- naming convention: `{ComponentName}.css`
- Place in corresponding folder: `src/styles/` or `src/components/styles/`
- Use global colors defined in `src/styles/App.css`
- Always import CSS in the component file

### Form Components
- Keep form logic in the component that handles it
- Use onChange handlers to update context
- Validate before submission
- Provide user feedback (success/error messages)

## Adding Features

### Add a New Page
1. Create `src/pages/PageName.jsx`
2. Add to `App.jsx` imports and routes
3. Add navigation link in `Navbar.jsx`
4. Create `src/styles/PageName.css`

### Add a Form Field
1. Update ResumeContext to include the new field
2. Add input in the appropriate form component
3. Add onChange handler to update context
4. Add display in Preview or relevant location

### Add a Template
1. Create template object in `Templates.jsx`
2. Each template should include: id, name, description, preview emoji
3. Update the rendering logic in `Preview.jsx` to use selected template
4. Keep template components reusable

## Important Files Reference

- **App.jsx** - Routes and main structure
- **ResumeContext.jsx** - All state and methods
- **Navbar.jsx** - Navigation and page links
- **Builder.jsx** - Main editor interface
- **exportPDF.js** - PDF export functions

## Common Tasks

### Update Form Data
```javascript
const { resume, updateResume, addEducation } = useContext(ResumeContext);

// Update personal info
updateResume({ personal: { ...resume.personal, name: 'John' } });

// Add education
addEducation({ school: 'MIT', degree: 'BS', field: 'CS', graduationYear: '2023' });
```

### Fix Styling Issues
- Check CSS file is imported in component
- Verify class names match CSS selectors
- Clear browser cache if needed
- Restart dev server

### Test PDF Export
- Navigate to Preview page
- Click "Download PDF"
- Check browser console for errors
- Verify resume-preview element exists

## Code Quality Standards

1. **Naming Conventions**
   - Components: PascalCase (PersonalInfo.jsx)
   - Files: Match component names
   - CSS classes: kebab-case (.form-card)
   - Variables: camelCase

2. **Imports Organization**
   - React first
   - Third-party libraries
   - Local components
   - Styles last

3. **Error Handling**
   - Add try-catch for PDF export
   - Provide user-friendly error messages
   - Log errors to console for debugging

4. **Code Comments**
   - Comment complex logic only
   - Keep comments accurate and up-to-date
   - Use JSDoc for utility functions

## Git Workflow

Feature branch naming:
- `feature/add-[feature-name]`
- `bugfix/fix-[bug-name]`
- `docs/[update-description]`

Commit messages:
- Clear, descriptive, present tense
- Include issue/ticket reference if applicable
- Keep messages concise

## Testing Checklist

After making changes:
- [ ] Component renders without errors
- [ ] All imports are correct
- [ ] CSS styles load properly
- [ ] Context data updates correctly
- [ ] Navigation works as expected
- [ ] No console errors or warnings

## Troubleshooting Guide

**Dependencies not installing:**
- Delete node_modules folder
- Delete package-lock.json
- Run `npm install` again

**CSS not loading:**
- Verify CSS file path in import
- Check CSS file exists in correct location
- Restart dev server

**Context not updating:**
- Verify useContext hook is imported
- Check you're using the correct method name
- Inspect React DevTools for state changes

**PDF export failing:**
- Verify html2canvas installed: `npm list html2canvas`
- Check resume-preview element exists
- Look for browser console errors

## Resources

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- jsPDF: https://github.com/parallax/jsPDF
- html2canvas: https://html2canvas.hertzen.com
