# Museum Learning Connection - Jayne's Implementation

## Project Summary

This project integrates the original Museum Learning Connection website with Jayne's search interface implementation. The files have been downloaded, reorganized, and styled to maintain visual consistency across the platform.

---

## Files Created & Locations

### 1. Downloaded Original Pages
Located in `/Users/kameronacole/simmons2/lis467/final-project/`

- **index.html** - Original Museum Learning Connection homepage with hero section and slideshow
  - Features: Title section, search form, exhibit slideshow, footer with map
  - Original styling preserved for reference

- **about.html** - About page for Agentic Curriculum Designers, Inc.
  - Content: Team information, project description, legal/copyright information
  - Maintains original layout and content

### 2. New Styling Implementation
Located in `/Users/kameronacole/simmons2/lis467/assignments/assignment3/webserver/public/css/`

- **jayne.css** - Comprehensive stylesheet matching the Museum Learning Connection color scheme
  - **Color Palette** (consistent with the project):
    - Blues: `#00205C` (dark), `#00318E` (mid), `#0042BC` (bright)
    - Purples: `#57007F` (dark), `#7900B2` (mid), `#9C00E5` (bright)
    - Grays: `#575757` (dark), `#898989` (mid), `#BCBCBC` (light)
  - **Features**:
    - Responsive navigation with mobile menu toggle
    - Styled search form with role selection
    - Result card layouts with images and descriptions
    - Resource grid display
    - Footer with embedded map
    - Mobile-responsive design (768px breakpoint)
    - Hover effects and transitions
    - Accessibility utilities (visually-hidden class)

### 3. New Search Results Page
Located in `/Users/kameronacole/simmons2/lis467/assignments/assignment3/webserver/public/`

- **jayne-index.html** - Integrated search page featuring:
  - **Header Section**:
    - Logo and navigation matching the original design
    - Responsive hamburger menu for mobile
  
  - **Search Form**:
    - Role selection (Students, Parents, Educators)
    - Query input field
    - Submit button styled with purple theme
  
  - **Featured Results**:
    - Card-based layout displaying exhibits
    - Each card includes:
      - Exhibit title and description
      - Standards reference (MASS STE)
      - "Learn More" button
      - Exhibit image with credit attribution
  
  - **Educational Resources**:
    - Grid-based resource display
    - Resource icons (PDF indicators)
    - Resource titles and descriptions
    - Hover effects for interactivity
  
  - **Footer**:
    - Legal information link
    - Embedded Google Map showing Museum of Science location
    - Copyright information

---

## Color Scheme Details

The jayne.css file implements the exact color scheme from the original Museum Learning Connection site:

| Element | Color | Hex Code |
|---------|-------|----------|
| Primary Dark (Headers, Buttons) | Blue Dark | #00205C |
| Secondary (Links) | Blue Bright | #0042BC |
| Accent (Hover, Highlights) | Purple Bright | #9C00E5 |
| Background (Nav, Footer) | Gray Dark | #575757 |
| Light Background (Cards, Sections) | Gray Light | #BCBCBC |
| Text Primary | Gray Dark | #575757 |

---

## Typography

- **Headings**: "Cascadia Code" (monospace fallback)
- **Body**: Verdana, Geneva, sans-serif

---

## Responsive Design

The jayne.css includes responsive breakpoints:

- **Desktop** (> 768px):
  - Multi-column layouts
  - Horizontal navigation
  - Two-column result cards (content + image)

- **Mobile** (≤ 768px):
  - Single-column layouts
  - Hamburger menu navigation
  - Stacked result cards
  - Full-width search inputs
  - Optimized image sizing

---

## How to Use

### Viewing the Search Page
1. Navigate to: `/Users/kameronacole/simmons2/lis467/assignments/assignment3/webserver/public/jayne-index.html`
2. The page includes:
   - A search form for entering queries
   - Featured result cards
   - Educational resource listings
   - Footer with museum location map

### Applying jayne.css to search-results.html
To apply the same styling to the original search-results.html:
- Replace the CSS link: `<link rel="stylesheet" href="css/jayne.css">`
- The layout is compatible with the existing HTML structure
- Note: Original search-results.html layout uses colors.css and layout.css separately; jayne.css combines both with enhanced styling

### Customization
All colors are defined in CSS custom properties (--blue-dark, --purple-mid, etc.) at the top of jayne.css for easy modification.

---

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design works on mobile devices (iOS, Android)
- Fallback fonts ensure compatibility across systems
- No special polyfills required

---

## Notes

- The original search-results.html was not modified to preserve your existing implementation
- jayne-index.html is a new standalone page integrating the search experience
- jayne.css is designed to be flexible and can be applied to other pages in the project
- All files maintain accessibility standards (semantic HTML, visually-hidden elements)
- Images paths in jayne-index.html reference `/images/` directory structure used in the webserver project

---

## Project Structure

```
/Users/kameronacole/simmons2/
├── lis467/
│   ├── final-project/
│   │   ├── index.html          (Original downloaded)
│   │   └── about.html          (Original downloaded)
│   │
│   └── assignments/assignment3/webserver/public/
│       ├── jayne-index.html    (New search page)
│       └── css/
│           └── jayne.css       (New comprehensive stylesheet)
```

---

**Created**: December 1, 2024
**Project**: Museum Learning Connection - LIS 467 Final Project
**Team**: Agentic Curriculum Designers, Inc.
