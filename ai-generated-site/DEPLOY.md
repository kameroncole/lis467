# QUICK DEPLOYMENT GUIDE
## Museum of Science Boston Learning Portal
### For Simmons Web Server

---

## ⚡ 60-Second Deployment

### What You Need
- SSH or SFTP access to web.simmons.edu
- Your Simmons username
- These 3 files from `/Users/kameronacole/simmons2/lis467/ai-generated-site/`:
  - `index.html`
  - `style.css`
  - `script.js`

### Step 1: Connect via SFTP
```bash
sftp your_username@web.simmons.edu
```

### Step 2: Navigate to Public Directory
```bash
cd public_html
# or cd www
# or cd html
# (depends on your Simmons configuration)
```

### Step 3: Upload Files
```bash
put index.html
put style.css
put script.js
bye
```

### Step 4: Visit Your Site
```
http://web.simmons.edu/~your_username/
```

**Done!** Your site is live. 🎉

---

## Alternative: Command Line (SSH + SCP)

```bash
# From your local directory containing the files
scp index.html your_username@web.simmons.edu:public_html/
scp style.css your_username@web.simmons.edu:public_html/
scp script.js your_username@web.simmons.edu:public_html/

# Then SSH in and set permissions (if needed)
ssh your_username@web.simmons.edu
cd public_html
chmod 644 index.html style.css script.js
exit
```

---

## Troubleshooting

### "Page won't load"
- Ensure all three files are in the same directory
- Check file names are exactly: `index.html`, `style.css`, `script.js`
- Verify file permissions are 644

### "Styling looks broken"
- Confirm `style.css` is in same directory as `index.html`
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Check browser console for 404 errors

### "Search/buttons don't work"
- Verify `script.js` is in same directory
- Check browser console for JavaScript errors
- Try different browser or clear cache

### "Mobile version looks wrong"
- Clear browser cache
- Verify viewport meta tag is in `index.html`
- Try a different device or browser

---

## File Descriptions

### `index.html` (16 KB)
Main webpage structure. Contains:
- Header with navigation
- Carousel for events
- Role selector (educator/student/parent)
- Semantic search bar
- Browse sections with tabs
- Modal for ticket information
- Footer with contact info
- Link to style.css and script.js

### `style.css` (13 KB)
Complete responsive styling. Features:
- Museum branding colors (blue #003da5, red #e74c3c, gold #f39c12)
- CSS Grid and Flexbox layouts
- Mobile-first responsive design
- Animations and transitions
- Proper color contrast (WCAG AA)
- Touch-friendly button sizing

### `script.js` (14 KB)
Interactive functionality. Includes:
- Carousel auto-advance
- Role selector logic
- Semantic search simulation
- Tab switching
- Modal open/close
- Dynamic result display
- Event handlers

---

## Features at a Glance

✓ **Semantic Search** - Type naturally: "I need a 6th grade engineering activity"  
✓ **Role-Based Views** - Different interfaces for educators, students, parents  
✓ **Event Carousel** - Auto-rotating exhibit showcase  
✓ **Standards Aligned** - Maps to Massachusetts STEM curriculum  
✓ **Fully Responsive** - Works on desktop, tablet, mobile  
✓ **Interactive** - Modals, tabs, filters, search results  
✓ **Museum Integration** - Ticket info, hours, contact details  

---

## Usage Examples

**As an Educator:**
1. Click "Educator" role
2. Search: "I need a 5th grade engineering lesson aligned to MA standards"
3. Results show Engineering Design Challenge with standards alignment

**As a Student:**
1. Click "Student" role
2. Search: "I'm researching space and physics"
3. Results show Space Exploration and Energy Lab exhibits with learning resources

**As a Parent:**
1. Click "Parent/Visitor" role
2. Search: "My kids like robots and building"
3. Results show Engineering Design Challenge with ticket pricing and hours

---

## Technical Specs

**Technologies:** HTML5, CSS3, Vanilla JavaScript  
**Dependencies:** None (fully self-contained)  
**Browser Support:** Chrome 90+, Firefox 88+, Safari 14+, Mobile browsers  
**File Size:** 43 KB total (loads in < 2 seconds)  
**Server Requirements:** Any static HTTP server (no backend needed)  
**Maintenance:** None required (no external APIs or databases)  

---

## Post-Deployment

### Verify Functionality
1. Load homepage - header, carousel, search bar visible ✓
2. Try searches - "engineering", "space", "biology" ✓
3. Switch roles - educator, student, parent views ✓
4. Click ticket button - modal should open ✓
5. Test on mobile - responsive layout should work ✓

### Monitor
- Site loads quickly (< 2 seconds)
- No browser console errors
- All buttons responsive and clickable
- Carousel animates smoothly
- Search results display correctly

### Future Enhancements
- Connect to Node.js backend for real data
- Add MongoDB database
- Integrate real AI/ML semantic search
- Add user accounts and favorites
- Include analytics dashboard

---

## Support Files Included

1. **README.md** - Quick start overview
2. **DOCUMENTATION.md** - Complete development process (how this was built)
3. **TESTING.md** - Validation checklist (what was tested)
4. **DEPLOY.md** - This file (deployment instructions)

---

## Questions?

- **How it was built:** See `DOCUMENTATION.md`
- **What's included:** See `README.md`
- **How to test it:** See `TESTING.md`
- **How to deploy it:** See `DEPLOY.md` (you're reading it!)

---

## Final Checklist Before Deployment

- [ ] All 3 files downloaded (index.html, style.css, script.js)
- [ ] Files copied to public_html directory
- [ ] File permissions set to 644
- [ ] Homepage loads at http://web.simmons.edu/~your_username/
- [ ] Search functionality works
- [ ] Role switching works
- [ ] Responsive design works on mobile
- [ ] All links and buttons are clickable
- [ ] No browser console errors

---

**Status:** Ready for Deployment  
**Version:** 1.0  
**Created:** December 3, 2024  
**Exercise:** Specification-Driven AI Development
