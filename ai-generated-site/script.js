// Global state
let currentRole = 'educator';
let currentSlide = 0;
let carouselSlides = [];

// Sample database of content matching requirements
const contentDatabase = {
    exhibits: [
        {
            id: 'engineering',
            name: 'Engineering Design Challenge',
            grades: '3-8',
            ages: '6-13',
            description: 'Build and test your own mechanical and robotic designs through hands-on experiments',
            standards: ['MA.3-5.ET', 'MA.5-7.PS'],
            tags: ['Engineering', 'Technology', 'Problem-solving'],
            studentResources: ['Robotics basics', 'Mechanical design', 'Prototyping'],
            parentDescription: 'Kids love building and creating! This exhibit lets them design and test their own creations.'
        },
        {
            id: 'space',
            name: 'Space Exploration Exhibit',
            grades: '1-12',
            ages: 'All ages',
            description: 'Journey through the cosmos and discover planets, stars, and the universe around us',
            standards: ['MA.5-8.ESS'],
            tags: ['Space Science', 'Astronomy', 'Universe'],
            studentResources: ['Planets guide', 'Solar system activities', 'Astronomy basics'],
            parentDescription: 'Perfect for families! Explore planets, touch meteorites, and experience the wonder of space.'
        },
        {
            id: 'biology',
            name: 'Biology & Life Sciences',
            grades: '4-10',
            ages: '5-12',
            description: 'Explore living systems, organism structures, and biological diversity through interactive exhibits',
            standards: ['MA.4-6.LS'],
            tags: ['Biology', 'Life Science', 'Ecosystems'],
            studentResources: ['Ecology lab', 'Animal adaptations', 'Plant science'],
            parentDescription: 'Hands-on exploration of animals, plants, and how life works.'
        },
        {
            id: 'energy',
            name: 'Energy Lab',
            grades: '5-9',
            ages: '7-14',
            description: 'Investigate forms of energy and energy transformation through experimental activities',
            standards: ['MA.5-7.PS'],
            tags: ['Physics', 'Energy', 'Science'],
            studentResources: ['Energy types', 'Heat transfer', 'Renewable energy'],
            parentDescription: 'Fun, interactive activities where kids can experiment with different forms of energy.'
        }
    ],
    standards: [
        {
            id: 'ma-3-5-et',
            name: 'Engineering & Technology (MA.3-5.ET)',
            description: 'Elementary engineering design and technological literacy',
            exhibits: ['Engineering Design Challenge'],
            activities: ['Design challenges', 'Building projects', 'Problem-solving']
        },
        {
            id: 'ma-4-6-ls',
            name: 'Life Sciences (MA.4-6.LS)',
            description: 'Biological systems, organism structures, and living processes',
            exhibits: ['Biology & Life Sciences'],
            activities: ['Ecosystem exploration', 'Life cycle studies', 'Animal behavior']
        },
        {
            id: 'ma-5-7-ps',
            name: 'Physical Sciences (MA.5-7.PS)',
            description: 'Matter, energy, motion, and forces',
            exhibits: ['Energy Lab', 'Engineering Design Challenge'],
            activities: ['Force experiments', 'Energy investigations', 'Physics demonstrations']
        },
        {
            id: 'ma-5-8-ess',
            name: 'Earth & Space Science (MA.5-8.ESS)',
            description: 'Earth systems, weather, climate, and space exploration',
            exhibits: ['Space Exploration Exhibit'],
            activities: ['Astronomy activities', 'Weather investigation', 'Earth systems']
        }
    ]
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    carouselSlides = document.querySelectorAll('.carousel-slide');
    updateView();
});

// Set user role and update display
function setRole(role) {
    currentRole = role;
    
    // Update active button
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-role="${role}"]`).classList.add('active');
    
    // Update view
    updateView();
    
    // Clear results when switching roles
    clearResults();
}

// Update displayed content based on role
function updateView() {
    const educatorView = document.getElementById('educatorView');
    const studentView = document.getElementById('studentView');
    const parentView = document.getElementById('parentView');
    
    educatorView.style.display = currentRole === 'educator' ? 'block' : 'none';
    studentView.style.display = currentRole === 'student' ? 'block' : 'none';
    parentView.style.display = currentRole === 'parent' ? 'block' : 'none';
}

// Carousel functionality
function changeSlide(direction) {
    carouselSlides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (currentSlide + direction + carouselSlides.length) % carouselSlides.length;
    carouselSlides[currentSlide].classList.add('active');
}

// Auto-advance carousel every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Switch category tabs
function switchCategory(category) {
    // Update active button
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update active tab
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const tabMap = {
        'standards': 'standardsTab',
        'exhibits': 'exhibitsTab',
        'activities': 'activitiesTab'
    };
    
    document.getElementById(tabMap[category]).classList.add('active');
}

// AI-powered semantic search simulation
function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
        alert('Please enter a search query');
        return;
    }
    
    // Simulate AI semantic search
    const results = semanticSearch(query, currentRole);
    displayResults(query, results);
}

// Handle Enter key in search
function handleSearchEnter(event) {
    if (event.key === 'Enter') {
        performSearch();
    }
}

// Simulate semantic search with AI understanding
function semanticSearch(query, role) {
    const queryLower = query.toLowerCase();
    let results = [];
    
    // Parse query for keywords
    const keywords = {
        robotics: ['robot', 'robotic', 'engineering', 'design', 'challenge', 'build', 'create', 'mechanical'],
        space: ['space', 'planet', 'star', 'universe', 'astronomy', 'moon', 'solar'],
        biology: ['animal', 'plant', 'life', 'biology', 'ecosystem', 'nature', 'living'],
        energy: ['energy', 'power', 'force', 'motion', 'physics', 'heat', 'electricity'],
        grade: ['grade', 'class', 'student', 'elementary', 'middle', 'primary', 'secondary'],
        interest: ['like', 'interested', 'enjoy', 'love', 'want', 'learn', 'explore']
    };
    
    // Extract grade level if mentioned
    let gradeMatch = queryLower.match(/(?:grade|class)\s*(\d+|pre-k|k)/i);
    
    // Determine exhibit matches
    if (keywords.robotics.some(kw => queryLower.includes(kw))) {
        results.push(contentDatabase.exhibits[0]); // Engineering
    }
    if (keywords.space.some(kw => queryLower.includes(kw))) {
        results.push(contentDatabase.exhibits[1]); // Space
    }
    if (keywords.biology.some(kw => queryLower.includes(kw))) {
        results.push(contentDatabase.exhibits[2]); // Biology
    }
    if (keywords.energy.some(kw => queryLower.includes(kw))) {
        results.push(contentDatabase.exhibits[3]); // Energy
    }
    
    // If no specific topic matched, return all relevant exhibits based on role
    if (results.length === 0) {
        results = contentDatabase.exhibits;
    }
    
    // Filter by role-specific metadata
    results = results.map(exhibit => ({
        ...exhibit,
        roleSpecific: getRoleSpecificContent(exhibit, role)
    }));
    
    return results;
}

// Get role-specific content representation
function getRoleSpecificContent(exhibit, role) {
    if (role === 'educator') {
        return {
            standards: exhibit.standards,
            description: exhibit.description,
            grades: exhibit.grades,
            tags: exhibit.tags
        };
    } else if (role === 'student') {
        return {
            studentResources: exhibit.studentResources,
            description: exhibit.description,
            tags: exhibit.tags
        };
    } else { // parent
        return {
            parentDescription: exhibit.parentDescription,
            ages: exhibit.ages,
            tags: exhibit.tags
        };
    }
}

// Display search results
function displayResults(query, results) {
    const resultsSection = document.getElementById('resultsSection');
    const resultsContent = document.getElementById('resultsContent');
    const searchQuery = document.getElementById('searchQuery');
    
    searchQuery.textContent = `"${query}" (${results.length} result${results.length !== 1 ? 's' : ''})`;
    
    // Clear previous results
    resultsContent.innerHTML = '';
    
    if (results.length === 0) {
        resultsContent.innerHTML = '<p class="no-results">No results found. Try a different search query.</p>';
    } else {
        results.forEach(result => {
            const resultCard = createResultCard(result);
            resultsContent.appendChild(resultCard);
        });
    }
    
    // Show results section
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Create result card based on role
function createResultCard(exhibit) {
    const card = document.createElement('div');
    card.className = 'card';
    
    let content = `<h4>${exhibit.name}</h4>`;
    
    if (currentRole === 'educator') {
        content += `
            <p><strong>Grades:</strong> ${exhibit.grades}</p>
            <p>${exhibit.description}</p>
            <div class="aligned-standards">
                <strong>Aligned Standards:</strong>
                <ul class="aligned-exhibits">
        `;
        exhibit.standards.forEach(std => {
            const standard = contentDatabase.standards.find(s => s.id.includes(std.toLowerCase()));
            if (standard) {
                content += `<li>${standard.name}</li>`;
            }
        });
        content += '</ul></div>';
    } else if (currentRole === 'student') {
        content += `
            <p>${exhibit.description}</p>
            <strong>Resources for You:</strong>
            <ul class="resources">
        `;
        exhibit.roleSpecific.studentResources.forEach(resource => {
            content += `<li>${resource}</li>`;
        });
        content += '</ul>';
    } else { // parent
        content += `
            <p><strong>Ages:</strong> ${exhibit.ages}</p>
            <p>${exhibit.roleSpecific.parentDescription}</p>
            <button class="visit-btn" onclick="showTicketInfo('${exhibit.id}')">View Tickets & Hours</button>
        `;
    }
    
    content += `<div class="card-tags">`;
    exhibit.tags.forEach(tag => {
        content += `<span class="tag">${tag}</span>`;
    });
    content += '</div>';
    
    card.innerHTML = content;
    return card;
}

// Clear results
function clearResults() {
    document.getElementById('resultsSection').style.display = 'none';
}

// Show ticket information
function showTicketInfo(exhibitId) {
    const exhibit = contentDatabase.exhibits.find(e => e.id === exhibitId);
    if (!exhibit) return;
    
    const modal = document.getElementById('resultsModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <h2>${exhibit.name}</h2>
        <p><strong>Ages:</strong> ${exhibit.ages}</p>
        <div class="ticket-info">
            <h3>Ticket Information</h3>
            <p><strong>Regular Admission:</strong> $24.95 (members free)</p>
            <p><strong>Hours:</strong> Daily 9 AM - 5 PM (Fridays until 9 PM)</p>
            <p><strong>Location:</strong> 1 Science Park, Boston, MA 02114</p>
        </div>
        <div class="group-info">
            <h3>Group Visits & School Field Trips</h3>
            <p>Groups of 15 or more receive discounted rates. School groups can schedule educational workshops.</p>
            <p><strong>Contact:</strong> <a href="mailto:education@mos.org">education@mos.org</a></p>
        </div>
        <button class="visit-btn" onclick="closeModal()" style="width: 100%; margin-top: 1rem;">Close</button>
    `;
    
    modal.style.display = 'flex';
}

// Close modal
function closeModal() {
    document.getElementById('resultsModal').style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('resultsModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Add CSS for modal content
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .ticket-info, .group-info {
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 8px;
            margin: 1rem 0;
            border-left: 4px solid var(--primary-color);
        }
        
        .no-results {
            text-align: center;
            padding: 2rem;
            color: #999;
            font-size: 1.1rem;
        }
        
        .modal-content a {
            color: var(--primary-color);
            text-decoration: none;
        }
        
        .modal-content a:hover {
            text-decoration: underline;
        }
    `;
    document.head.appendChild(style);
});
