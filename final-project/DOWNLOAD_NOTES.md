# Museum Learning Connection - Downloaded Source Files

## Overview

This folder contains the original source files downloaded from the Museum Learning Connection website:
- **Source URL Base**: http://web.simmons.edu/~sobczykmoo/lis467/finalprojectpart3/

## Files

### index.html
- **URL**: http://web.simmons.edu/~sobczykmoo/lis467/finalprojectpart3/index.html
- **Purpose**: Main landing page for Museum Learning Connection
- **Features**:
  - Navigation bar with logo and menu
  - Hero section with tagline "Connect. Plan. Learn."
  - Search form with role selection (Students, Parents, Educators)
  - Interactive slideshow with 3 exhibit images
  - Footer with Museum of Science map embed
  - Responsive design elements

### about.html
- **URL**: http://web.simmons.edu/~sobczykmoo/lis467/finalprojectpart3/about.html
- **Purpose**: About page for Agentic Curriculum Designers, Inc.
- **Features**:
  - Team information (Ambrose Choyce, Kameron Cole, Jayne Sobczyk-Moore)
  - Project description
  - Contact email link
  - Legal/copyright information
  - Footer with Museum of Science map embed

## Important Notes

### Image & Asset References
Both HTML files reference external assets that may not be available locally:
- `alteredlogo.png` - Company logo
- `email.png` - Email icon
- `trains.jpg`, `room.jpg`, `illusion.jpg` - Slideshow images
- `style.css` - External stylesheet
- `script.js` - JavaScript functionality

**To fully view these pages**, you'll need to either:
1. Download the referenced images from the original website
2. Provide local versions of these assets
3. Update the HTML to reference available alternatives

### Original Styling
The HTML files reference `style.css` and `script.js` from the original website. For a standalone implementation, you should:
1. Download the `style.css` file from the original site
2. Download or recreate the `script.js` file (specifically the slideshow functionality)
3. Ensure all image paths are correct

### Related Implementation
See the webserver project for Jayne's new styled implementation:
- **jayne-index.html** - New search results page with integrated styling
- **css/jayne.css** - Comprehensive stylesheet matching the Museum Learning Connection color scheme

---

## Usage

### Option 1: Standalone Display (with style and script)
To display these pages standalone:
```html
1. Download all external resources (images, CSS, JavaScript)
2. Update file paths as needed
3. Open in a web browser
```

### Option 2: Integration with Webserver Project
To integrate with the assignment3 webserver:
1. Copy these files to the webserver's public directory
2. Update CSS and script paths to match the server structure
3. Use the jayne.css stylesheet for consistent styling
4. Reference the images directory structure used in the webserver

---

## Color Scheme Reference

Based on the CSS files in the assignment3/webserver project, the original design uses:

- **Primary Blue**: `#00205C` (dark), `#00318E` (mid), `#0042BC` (bright)
- **Purple Accents**: `#57007F` (dark), `#7900B2` (mid), `#9C00E5` (bright)
- **Grayscale**: `#575757` (dark), `#898989` (mid), `#BCBCBC` (light)

This color scheme is fully implemented in the new jayne.css file.

---

**Downloaded**: December 1, 2024
**Project**: LIS 467 - Museum Learning Connection
**Team**: Agentic Curriculum Designers, Inc.
