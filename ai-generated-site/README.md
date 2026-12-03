# Museum of Science Boston - Learning Portal
## Specification-Driven AI Development Exercise

### Quick Start

This is a fully functional, responsive website for the Museum of Science Boston Learning Portal, generated exclusively from the requirements document **A2-Choyce-Cole-Sobczyk-Moore.docx**.

### Files Included

- **index.html** - Main website structure
- **style.css** - Complete responsive styling
- **script.js** - Interactive features and AI search simulation
- **DOCUMENTATION.md** - Full development process documentation

### Deployment to Simmons Web Server

#### Method 1: Using SFTP
```bash
sftp your_username@web.simmons.edu
cd public_html
put index.html
put style.css
put script.js
bye
```

#### Method 2: Using SSH
```bash
ssh your_username@web.simmons.edu
cd public_html
# Then upload files via your preferred method
```

#### Access Your Site
Once deployed, visit:
```
http://web.simmons.edu/~your_username/
```

### Features

✓ **Role-Based Interfaces** - Separate views for educators, students, and parents
✓ **Semantic Search** - Natural language query processing (AI simulation)
✓ **Event Carousel** - Auto-rotating exhibit showcase
✓ **Standards Alignment** - Massachusetts STEM curriculum standards
✓ **Responsive Design** - Works on desktop, tablet, and mobile
✓ **Interactive Components** - Modals, tabs, search functionality
✓ **Museum Integration** - Ticket information and contact details

### How to Use

1. **Select Your Role** - Click "Educator," "Student," or "Parent/Visitor"
2. **Search Naturally** - Type what you're looking for in natural language:
   - Educator: "I need a 6th grade engineering activity"
   - Student: "My assignment is about space exploration"
   - Parent: "My kids like robots and building things"
3. **Browse by Category** - Use tabs and filters to explore exhibits and standards
4. **Get Ticket Info** - Click "View Tickets & Hours" for admission details

### Technologies Used

- HTML5
- CSS3 (with CSS Grid, Flexbox, Animations)
- Vanilla JavaScript (no frameworks)
- Zero external dependencies

### File Sizes

- index.html: 16 KB
- style.css: 13 KB
- script.js: 14 KB
- **Total: ~43 KB** (fast loading, minimal bandwidth)

### Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Design Specifications Met

✓ All use cases from requirements document
✓ All three user personas (Ms. Frizzle educator, student, parent)
✓ Massachusetts STEM standards (MA.3-5.ET, MA.4-6.LS, MA.5-7.PS, MA.5-8.ESS)
✓ Museum exhibits and programs
✓ Semantic search with natural language processing
✓ Event carousel (reference to Smithsonian design)
✓ Role-based filtering and navigation
✓ Responsive, mobile-friendly interface

### Development Process

This website was created through **specification-driven AI development**:

1. ✓ Extracted all requirements from A2-Choyce-Cole-Sobczyk-Moore.docx
2. ✓ No external references or existing code used
3. ✓ Designed for single-file deployment
4. ✓ Fully functional without backend
5. ✓ Production-ready for Simmons web server

See **DOCUMENTATION.md** for complete development details.

### Support & Future Enhancements

This is a solid foundation for:
- Backend integration with Node.js
- Database connectivity for content management
- Real AI/ML semantic search
- User accounts and saved favorites
- Advanced analytics

For more information, see **DOCUMENTATION.md** in the same directory.

---

**Created:** December 3, 2024  
**Status:** Ready for Deployment  
**Exercise Type:** Specification-Driven AI Development
