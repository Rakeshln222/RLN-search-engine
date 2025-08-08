document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const voiceBtn = document.getElementById('voice-btn');
    const optionBtns = document.querySelectorAll('.option-btn');
    const backBtn = document.querySelector('.back-btn');
    const searchContainer = document.querySelector('.search-container');
    const resultsContainer = document.querySelector('.results-container');
    const resultsGrid = document.querySelector('.results-grid');
    const cube = document.querySelector('.cube');
    const hoverSound = document.getElementById('hover-sound');
    const clickSound = document.getElementById('click-sound');
    
    // Current search type
    let currentSearchType = 'web';
    
    // Initialize particles
    initParticles();
    
    // Event Listeners
    searchBtn.addEventListener('click', performSearch);
    voiceBtn.addEventListener('click', startVoiceRecognition);
    backBtn.addEventListener('click', returnToSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            playSound(clickSound);
            currentSearchType = this.dataset.type;
            updateActiveOption();
        });
        
        btn.addEventListener('mouseenter', function() {
            playSound(hoverSound);
            animateButton(this);
        });
    });
    
    // Add hover effects to interactive elements
    [searchBtn, voiceBtn, backBtn].forEach(el => {
        el.addEventListener('mouseenter', () => playSound(hoverSound));
    });
    
    // Add cube interaction
    cube.addEventListener('mouseenter', () => {
        cube.style.animation = 'rotate 5s infinite linear';
    });
    
    cube.addEventListener('mouseleave', () => {
        cube.style.animation = 'rotate 15s infinite linear';
    });
    
    // Functions
    function performSearch() {
        const query = searchInput.value.trim();
        if (query === '') return;
        
        playSound(clickSound);
        
        // Animate search container
        searchContainer.style.transform = 'translate(-50%, -50%) scale(0.9)';
        searchContainer.style.opacity = '0';
        
        // Simulate search delay
        setTimeout(() => {
            searchContainer.classList.add('hidden');
            resultsContainer.classList.add('show');
            
            // Generate mock results
            displayResults(query);
            
            // Reset search container style for when we return
            setTimeout(() => {
                searchContainer.style.transform = 'translate(-50%, -50%)';
                searchContainer.style.opacity = '1';
            }, 300);
        }, 500);
    }
    
    function displayResults(query) {
        resultsGrid.innerHTML = '';
        
        // Create mock results based on search type
        let results = [];
        const resultCount = 12;
        
        for (let i = 0; i < resultCount; i++) {
            results.push(createMockResult(query, i, currentSearchType));
        }
        
        // Display results
        results.forEach(result => {
            const resultCard = document.createElement('div');
            resultCard.className = 'result-card';
            
            resultCard.innerHTML = `
                <h3 class="result-title">${result.title}</h3>
                <div class="result-url">${result.url}</div>
                <p class="result-snippet">${result.snippet}</p>
                ${result.image ? `<img src="${result.image}" alt="${result.title}" class="result-image">` : ''}
            `;
            
            resultCard.addEventListener('click', function() {
                playSound(clickSound);
                // In a real app, this would navigate to the result
                alert(`Navigating to: ${result.url}`);
            });
            
            resultsGrid.appendChild(resultCard);
        });
        
        // Animate results in
        animateResults();
    }
    
    function createMockResult(query, index, type) {
        const types = {
            web: {
                title: `${query} - Result ${index + 1}`,
                url: `https://www.${query.toLowerCase().replace(/\s/g, '')}-result${index + 1}.com`,
                snippet: `This is a detailed description about ${query} and how it relates to result number ${index + 1}. 
                         The search engine found this content to be highly relevant to your query.`,
                image: null
            },
            images: {
                title: `Image of ${query} ${index + 1}`,
                url: `https://www.images.com/${query.toLowerCase().replace(/\s/g, '-')}-${index + 1}`,
                snippet: `High quality image of ${query}, resolution: ${Math.floor(Math.random() * 2000) + 1000}x${Math.floor(Math.random() * 2000) + 1000}`,
                image: `https://source.unsplash.com/random/300x200/?${query},${index}`
            },
            videos: {
                title: `Video about ${query} part ${index + 1}`,
                url: `https://www.videos.com/watch?v=${generateRandomId()}`,
                snippet: `This video explores the topic of ${query} in depth. Duration: ${Math.floor(Math.random() * 30) + 5}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
                image: `https://source.unsplash.com/random/300x200/?video,${query},${index}`
            },
            news: {
                title: `Latest news about ${query} - ${new Date().toLocaleDateString()}`,
                url: `https://www.news.com/${query.toLowerCase().replace(/\s/g, '-')}-news-${index + 1}`,
                snippet: `Breaking news story about ${query}. Published ${Math.floor(Math.random() * 24)} hours ago by ${['CNN', 'BBC', 'Reuters', 'AP', 'Al Jazeera'][Math.floor(Math.random() * 5)]}.`,
                image: `https://source.unsplash.com/random/300x200/?news,${query},${index}`
            },
            '3d': {
                title: `3D Model of ${query} version ${index + 1}`,
                url: `https://www.3dmodels.com/model/${generateRandomId()}`,
                snippet: `Downloadable 3D model of ${query}. Format: ${['OBJ', 'STL', 'FBX', 'GLTF'][Math.floor(Math.random() * 4)]}. Polygons: ${Math.floor(Math.random() * 50000) + 1000}.`,
                image: `https://source.unsplash.com/random/300x200/?3d,${query},${index}`
            }
        };
        
        return types[type] || types.web;
    }
    
    function generateRandomId() {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }
    
    function animateResults() {
        const cards = document.querySelectorAll('.result-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    function returnToSearch() {
        playSound(clickSound);
        resultsContainer.classList.remove('show');
        setTimeout(() => {
            searchContainer.classList.remove('hidden');
        }, 500);
    }
    
    function updateActiveOption() {
        optionBtns.forEach(btn => {
            btn.style.background = btn.dataset.type === currentSearchType 
                ? 'var(--primary)' 
                : 'rgba(255, 255, 255, 0.1)';
        });
    }
    
    function startVoiceRecognition() {
        playSound(clickSound);
        searchInput.placeholder = 'Listening...';
        
        // In a real app, this would use the Web Speech API
        setTimeout(() => {
            const mockQueries = [
                'latest technology trends',
                'how to build a website',
                'best 3D animation software',
                'RLN search engine features',
                'future of web development'
            ];
            
            const randomQuery = mockQueries[Math.floor(Math.random() * mockQueries.length)];
            searchInput.value = randomQuery;
            searchInput.placeholder = 'Explore the universe of knowledge...';
        }, 2000);
    }
    
    function animateButton(button) {
        button.style.transform = 'translateY(-5px)';
        button.style.boxShadow = '0 8px 20px rgba(110, 69, 226, 0.5)';
        
        setTimeout(() => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = '0 5px 15px rgba(110, 69, 226, 0.4)';
        }, 300);
    }
    
    function playSound(sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Sound playback prevented:', e));
    }
    
    function initParticles() {
        // Create a Three.js scene for particles
        if (typeof THREE !== 'undefined') {
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            document.querySelector('.particles').appendChild(renderer.domElement);
            
            // Create particles
            const particlesGeometry = new THREE.BufferGeometry();
            const particlesCount = 1000;
            
            const posArray = new Float32Array(particlesCount * 3);
            
            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * 10;
            }
            
            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            
            const particlesMaterial = new THREE.PointsMaterial({
                size: 0.02,
                color: 0x88d3ce,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending
            });
            
            const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particlesMesh);
            
            camera.position.z = 3;
            
            // Animation loop
            function animate() {
                requestAnimationFrame(animate);
                
                particlesMesh.rotation.x += 0.0005;
                particlesMesh.rotation.y += 0.0005;
                
                renderer.render(scene, camera);
            }
            
            animate();
            
            // Handle window resize
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }
    }
    
    // Initial setup
    updateActiveOption();
});
// Previous code remains the same until the displayResults function

function displayResults(query) {
    resultsGrid.innerHTML = '';
    
    // Show loading state
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Searching across the ${currentSearchType} universe...</p>
    `;
    resultsGrid.appendChild(loading);
    
    // Simulate API delay
    setTimeout(() => {
        resultsGrid.removeChild(loading);
        
        // Create mock results based on search type
        let results = [];
        const resultCount = currentSearchType === 'images' ? 15 : 
                          currentSearchType === 'videos' ? 9 : 
                          currentSearchType === '3d' ? 6 : 12;
        
        for (let i = 0; i < resultCount; i++) {
            results.push(createMockResult(query, i, currentSearchType));
        }
        
        // Display results with different layouts based on type
        if (currentSearchType === 'images') {
            displayImageResults(results);
        } else if (currentSearchType === 'videos') {
            displayVideoResults(results);
        } else if (currentSearchType === '3d') {
            display3DResults(results);
        } else {
            displayWebResults(results);
        }
        
        // Animate results in
        animateResults();
    }, 1500);
}

function displayWebResults(results) {
    results.forEach(result => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        
        resultCard.innerHTML = `
            <h3 class="result-title">${result.title}</h3>
            <div class="result-url">${result.url}</div>
            <p class="result-snippet">${result.snippet}</p>
        `;
        
        resultCard.addEventListener('click', function() {
            playSound(clickSound);
            alert(`Navigating to: ${result.url}`);
        });
        
        resultsGrid.appendChild(resultCard);
    });
}

function displayImageResults(results) {
    resultsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    
    results.forEach(result => {
        const imageCard = document.createElement('div');
        imageCard.className = 'image-card';
        
        imageCard.innerHTML = `
            <div class="image-container">
                <img src="${result.image}" alt="${result.title}" loading="lazy">
                <div class="image-overlay">
                    <h3 class="image-title">${result.title}</h3>
                    <div class="image-info">${result.resolution}</div>
                </div>
            </div>
            <div class="image-footer">
                <span class="image-source">${result.source}</span>
                <button class="view-button">View</button>
            </div>
        `;
        
        imageCard.querySelector('.view-button').addEventListener('click', function(e) {
            e.stopPropagation();
            playSound(clickSound);
            openLightbox(result.image, result.title);
        });
        
        imageCard.addEventListener('click', function() {
            playSound(clickSound);
            alert(`Viewing image from: ${result.url}`);
        });
        
        resultsGrid.appendChild(imageCard);
    });
}

function displayVideoResults(results) {
    resultsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(320px, 1fr))';
    
    results.forEach(result => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        
        videoCard.innerHTML = `
            <div class="video-thumbnail">
                <img src="${result.image}" alt="${result.title}" loading="lazy">
                <div class="play-icon">▶</div>
                <div class="duration">${result.duration}</div>
            </div>
            <div class="video-info">
                <h3 class="video-title">${result.title}</h3>
                <div class="video-meta">
                    <span class="channel">${result.channel}</span>
                    <span class="views">${result.views} views</span>
                </div>
                <p class="video-description">${result.description}</p>
            </div>
        `;
        
        videoCard.addEventListener('click', function() {
            playSound(clickSound);
            openVideoPlayer(result.url, result.title);
        });
        
        resultsGrid.appendChild(videoCard);
    });
}

function display3DResults(results) {
    resultsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
    
    results.forEach(result => {
        const modelCard = document.createElement('div');
        modelCard.className = 'model-card';
        
        modelCard.innerHTML = `
            <div class="model-preview">
                <img src="${result.image}" alt="${result.title}" loading="lazy">
                <div class="model-overlay">
                    <div class="model-stats">
                        <span>${result.polygons} polygons</span>
                        <span>${result.format}</span>
                    </div>
                </div>
            </div>
            <div class="model-info">
                <h3 class="model-title">${result.title}</h3>
                <div class="model-actions">
                    <button class="preview-btn">3D Preview</button>
                    <button class="download-btn">Download</button>
                </div>
            </div>
        `;
        
        modelCard.querySelector('.preview-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            playSound(clickSound);
            open3DViewer(result.modelUrl, result.title);
        });
        
        modelCard.querySelector('.download-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            playSound(clickSound);
            alert(`Downloading ${result.title} (${result.format})`);
        });
        
        modelCard.addEventListener('click', function() {
            playSound(clickSound);
            alert(`Viewing 3D model details: ${result.title}`);
        });
        
        resultsGrid.appendChild(modelCard);
    });
}

function openLightbox(imageUrl, title) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="close-btn">&times;</span>
            <img src="${imageUrl}" alt="${title}">
            <div class="lightbox-footer">
                <h3>${title}</h3>
                <div class="lightbox-actions">
                    <button class="download-btn">Download</button>
                    <button class="share-btn">Share</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(lightbox);
    
    lightbox.querySelector('.close-btn').addEventListener('click', function() {
        document.body.removeChild(lightbox);
    });
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            document.body.removeChild(lightbox);
        }
    });
}

function openVideoPlayer(videoUrl, title) {
    const player = document.createElement('div');
    player.className = 'video-player';
    player.innerHTML = `
        <div class="player-container">
            <span class="close-btn">&times;</span>
            <div class="video-placeholder">
                <h3>${title}</h3>
                <p>In a real implementation, this would embed the video player</p>
                <p>Video URL: ${videoUrl}</p>
            </div>
            <div class="player-controls">
                <button class="play-btn">▶ Play</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(player);
    
    player.querySelector('.close-btn').addEventListener('click', function() {
        document.body.removeChild(player);
    });
    
    player.querySelector('.play-btn').addEventListener('click', function() {
        alert(`Playing video from ${videoUrl}`);
    });
}

function open3DViewer(modelUrl, title) {
    const viewer = document.createElement('div');
    viewer.className = 'model-viewer';
    viewer.innerHTML = `
        <div class="viewer-container">
            <span class="close-btn">&times;</span>
            <div class="model-placeholder">
                <h3>${title}</h3>
                <p>In a real implementation, this would show a 3D model viewer</p>
                <p>Model URL: ${modelUrl}</p>
            </div>
            <div class="viewer-controls">
                <button class="rotate-btn">Rotate</button>
                <button class="zoom-btn">Zoom</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(viewer);
    
    viewer.querySelector('.close-btn').addEventListener('click', function() {
        document.body.removeChild(viewer);
    });
    
    viewer.querySelector('.rotate-btn').addEventListener('click', function() {
        alert('Rotating 3D model');
    });
    
    viewer.querySelector('.zoom-btn').addEventListener('click', function() {
        alert('Zooming 3D model');
    });
}

// Update createMockResult to include more detailed mock data
function createMockResult(query, index, type) {
    const baseUrl = `https://www.${query.toLowerCase().replace(/\s/g, '')}-${index + 1}.com`;
    const types = {
        web: {
            title: `${query} - Result ${index + 1}`,
            url: baseUrl,
            snippet: `This is a detailed description about ${query} and how it relates to result number ${index + 1}. The search engine found this content to be highly relevant to your query.`
        },
        images: {
            title: `Image of ${query} ${index + 1}`,
            url: baseUrl,
            image: `https://source.unsplash.com/random/600x400/?${query},${index}`,
            resolution: `${Math.floor(Math.random() * 2000) + 1000}x${Math.floor(Math.random() * 2000) + 1000}`,
            source: ['Unsplash', 'Pexels', 'Pixabay'][Math.floor(Math.random() * 3)],
            snippet: `High quality image of ${query}`
        },
        videos: {
            title: `Video about ${query} part ${index + 1}`,
            url: `https://www.videos.com/watch?v=${generateRandomId()}`,
            image: `https://source.unsplash.com/random/600x400/?video,${query},${index}`,
            duration: `${Math.floor(Math.random() * 30) + 5}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
            channel: ['Tech Channel', 'Science TV', 'Knowledge Hub'][Math.floor(Math.random() * 3)],
            views: `${Math.floor(Math.random() * 1000) + 1}K`,
            description: `This video explores the topic of ${query} in depth with expert commentary.`
        },
        '3d': {
            title: `3D Model: ${query} v${index + 1}`,
            url: baseUrl,
            image: `https://source.unsplash.com/random/600x400/?3d,${query},${index}`,
            modelUrl: `https://3dmodels.com/view/${generateRandomId()}`,
            format: ['OBJ', 'STL', 'FBX', 'GLTF'][Math.floor(Math.random() * 4)],
            polygons: Math.floor(Math.random() * 50000) + 1000,
            description: `Detailed 3D model of ${query} ready for download.`
        }
    };
    
    return types[type] || types.web;
}

// Rest of the previous code remains the same