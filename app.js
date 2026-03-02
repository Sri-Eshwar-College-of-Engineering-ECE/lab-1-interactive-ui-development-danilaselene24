const campusEvents = [
    { id: 1, type: 'event', title: 'Tech Fest 2024', date: '2024-02-15', location: 'Main Auditorium', description: 'Annual technology festival featuring exhibitions and guest speakers' },
    { id: 2, type: 'workshop', title: 'Web Development Bootcamp', date: '2024-02-10', location: 'Lab 301', description: 'Hands-on workshop on modern web technologies and frameworks' },
    { id: 3, type: 'seminar', title: 'AI & Machine Learning', date: '2024-02-12', location: 'Seminar Hall', description: 'Expert talk on latest trends in artificial intelligence' },
    { id: 4, type: 'competition', title: 'Hackathon 2024', date: '2024-02-20', location: 'Innovation Center', description: '24-hour coding competition with exciting prizes' },
    { id: 5, type: 'workshop', title: 'Cloud Computing Workshop', date: '2024-02-18', location: 'Lab 205', description: 'Learn AWS and Azure cloud platforms' },
    { id: 6, type: 'event', title: 'Cultural Night', date: '2024-02-25', location: 'Open Ground', description: 'Celebrate diversity with music, dance and food' },
    { id: 7, type: 'seminar', title: 'Cybersecurity Essentials', date: '2024-02-14', location: 'Conference Room', description: 'Understanding modern security threats and solutions' },
    { id: 8, type: 'competition', title: 'Code Sprint', date: '2024-02-22', location: 'Lab 401', description: 'Fast-paced programming competition' },
    { id: 9, type: 'workshop', title: 'Mobile App Development', date: '2024-02-16', location: 'Lab 302', description: 'Build Android and iOS apps from scratch' },
    { id: 10, type: 'event', title: 'Career Fair', date: '2024-02-28', location: 'Exhibition Hall', description: 'Meet recruiters from top companies' },
    { id: 11, type: 'seminar', title: 'Blockchain Technology', date: '2024-02-19', location: 'Seminar Hall', description: 'Explore decentralized systems and cryptocurrencies' },
    { id: 12, type: 'competition', title: 'Design Challenge', date: '2024-02-24', location: 'Design Studio', description: 'UI/UX design competition for creative minds' }
];

const fetchData = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(campusEvents), 500);
    });
};

let allEvents = [];
let currentFilter = 'all';

const renderCards = (data) => {
    const grid = document.getElementById('dataGrid');
    const filtered = currentFilter === 'all' ? data : data.filter(e => e.type === currentFilter);
    
    grid.innerHTML = filtered.map(item => `
        <article class="card" data-type="${item.type}">
            <span class="badge ${item.type}">${item.type}</span>
            <h3>${item.title}</h3>
            <p class="date">Date: ${item.date}</p>
            <p class="location">Venue:  ${item.location}</p>
            <p>${item.description}</p>
        </article>
    `).join('');
};

const updateStatus = (message, isError = false) => {
    const status = document.getElementById('status');
    status.textContent = message;
    status.style.color = isError ? '#e74c3c' : '#000301';
};

document.getElementById('loadBtn').addEventListener('click', () => {
    updateStatus('Loading events...');
    
    fetchData()
        .then(data => {
            allEvents = data;
            renderCards(data);
            updateStatus(`${data.length} events loaded!`);
        })
        .catch(error => {
            updateStatus(`Error: ${error.message}`, true);
        });
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        if (allEvents.length) renderCards(allEvents);
    });
});
