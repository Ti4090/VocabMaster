// VocabMaster - Enhanced Vocabulary Learning Application
class VocabularyApp {
    constructor() {
        this.words = [];
        this.categories = {};
        this.selectedQuizWords = [];
        this.currentQuizWords = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.currentMode = 'mixed';
        this.currentQuestionType = '';
        this.selectedCategories = [];
        this.selectedDifficulty = 'all';
        this.studiedWords = new Set();
        this.favoriteWords = new Set();
        this.reviewWords = new Set();
        this.dailyGoal = 10;
        this.currentStreak = 0;
        this.currentUser = '';
        this.quizRepeatCount = 1;
        this.pronounceAuto = true;
        this.showDefinitions = true;
        this.currentDifficultyFilter = 'all';
        this.init();
    }

    init() {
        // Clear any existing data and start fresh
        this.clearExistingData();
        this.loadData();
        this.loadCategories();
        this.setupEventListeners();
        this.showScreen('home');
        this.updateStats();
        this.updateCategoryOptions();
        this.initializeTheme();
        this.createToastContainer();
        this.loadPersonalization();
        this.loadQuizSettings();
        this.setupDynamicThemes();
        this.initializeVoiceRecognition();
        this.initializeAdvancedEffects();
        this.optimizeForMobile();
    }

    // Clear existing data and DOM elements to prevent conflicts
    clearExistingData() {
        // Remove any existing event listeners and data
        this.selectedQuizWords = [];
        this.currentQuizWords = [];
        this.userAnswers = [];
        this.studiedWords = new Set();
        this.favoriteWords = new Set();
        this.reviewWords = new Set();
    }

    // Load sample data
    loadData() {
        this.words = [
            { id: 1, english: "hello", turkish: "merhaba", category: "greetings", level: "beginner", pronunciation: "/həˈloʊ/" },
            { id: 2, english: "goodbye", turkish: "hoşçakal", category: "greetings", level: "beginner", pronunciation: "/ɡʊdˈbaɪ/" },
            { id: 3, english: "thank you", turkish: "teşekkür ederim", category: "greetings", level: "beginner", pronunciation: "/θæŋk juː/" },
            { id: 4, english: "please", turkish: "lütfen", category: "greetings", level: "beginner", pronunciation: "/pliːz/" },
            { id: 5, english: "computer", turkish: "bilgisayar", category: "technology", level: "intermediate", pronunciation: "/kəmˈpjuːtər/" },
            { id: 6, english: "internet", turkish: "internet", category: "technology", level: "intermediate", pronunciation: "/ˈɪntərˌnɛt/" },
            { id: 7, english: "software", turkish: "yazılım", category: "technology", level: "advanced", pronunciation: "/ˈsɔːftˌwɛr/" },
            { id: 8, english: "programming", turkish: "programlama", category: "technology", level: "advanced", pronunciation: "/ˈproʊˌɡræmɪŋ/" },
            { id: 9, english: "beautiful", turkish: "güzel", category: "adjectives", level: "beginner", pronunciation: "/ˈbjuːtɪfəl/" },
            { id: 10, english: "excellent", turkish: "mükemmel", category: "adjectives", level: "intermediate", pronunciation: "/ˈɛksələnt/" },
            { id: 11, english: "magnificent", turkish: "muhteşem", category: "adjectives", level: "advanced", pronunciation: "/mæɡˈnɪfɪsənt/" },
            { id: 12, english: "extraordinary", turkish: "olağanüstü", category: "adjectives", level: "advanced", pronunciation: "/ɪkˈstrɔːrdəˌnɛri/" },
            { id: 13, english: "house", turkish: "ev", category: "family", level: "beginner", pronunciation: "/haʊs/" },
            { id: 14, english: "family", turkish: "aile", category: "family", level: "beginner", pronunciation: "/ˈfæməli/" },
            { id: 15, english: "education", turkish: "eğitim", category: "education", level: "intermediate", pronunciation: "/ˌɛdʒəˈkeɪʃən/" },
            { id: 16, english: "university", turkish: "üniversite", category: "education", level: "intermediate", pronunciation: "/ˌjuːnəˈvɜːrsəti/" },
            { id: 17, english: "knowledge", turkish: "bilgi", category: "education", level: "intermediate", pronunciation: "/ˈnɑːlɪdʒ/" },
            { id: 18, english: "wisdom", turkish: "hikmet", category: "education", level: "advanced", pronunciation: "/ˈwɪzdəm/" },
            { id: 19, english: "adventure", turkish: "macera", category: "life", level: "intermediate", pronunciation: "/ədˈvɛntʃər/" },
            { id: 20, english: "achievement", turkish: "başarı", category: "life", level: "advanced", pronunciation: "/əˈtʃiːvmənt/" }
        ];

        // Load favorites and studied words from localStorage
        const savedFavorites = localStorage.getItem('favoriteWords');
        if (savedFavorites) {
            this.favoriteWords = new Set(JSON.parse(savedFavorites));
        }

        const savedStudied = localStorage.getItem('studiedWords');
        if (savedStudied) {
            this.studiedWords = new Set(JSON.parse(savedStudied));
        }
    }

    // Load categories
    loadCategories() {
        this.categories = {
            greetings: { name: "Greetings", color: "#667eea" },
            technology: { name: "Technology", color: "#764ba2" },
            adjectives: { name: "Adjectives", color: "#f093fb" },
            family: { name: "Family", color: "#4facfe" },
            education: { name: "Education", color: "#43e97b" },
            life: { name: "Life", color: "#fa709a" }
        };
    }

    // Setup all event listeners
    setupEventListeners() {
        // Theme selector
        this.addEventListenerSafely('theme-toggle', 'click', () => this.toggleThemeOptions());
        document.querySelectorAll('.theme-option').forEach(option => {
            this.addEventListenerSafely(option, 'click', (e) => this.switchTheme(e.target.dataset.theme));
        });
        this.addEventListenerSafely('save-personalization', 'click', () => this.savePersonalization());

        // Navigation
        this.addEventListenerSafely('learn-btn', 'click', () => this.showScreen('learning'));
        this.addEventListenerSafely('dictionary-btn', 'click', () => this.showScreen('dictionary'));
        this.addEventListenerSafely('progress-btn', 'click', () => this.showScreen('progress'));
        this.addEventListenerSafely('home-btn', 'click', () => this.showScreen('home'));
        this.addEventListenerSafely('back-to-home', 'click', () => this.showScreen('home'));
        this.addEventListenerSafely('back-to-learning', 'click', () => this.showScreen('learning'));

        // Learning modes
        this.addEventListenerSafely('quick-quiz', 'click', () => this.showQuizSelection());
        this.addEventListenerSafely('category-practice', 'click', () => this.startCategoryPractice());
        this.addEventListenerSafely('favorite-words-practice', 'click', () => this.startFavoriteWordsPractice());
        this.addEventListenerSafely('repeat-practice', 'click', () => this.showRepeatPractice());

        // Specialized practice modes
        this.addEventListenerSafely('listening-practice', 'click', () => this.startListeningPractice());
        this.addEventListenerSafely('voice-recognition-practice', 'click', () => this.showVoiceRecognitionSelection());
        this.addEventListenerSafely('translation-practice', 'click', () => this.startTranslationPractice());
        this.addEventListenerSafely('reverse-translation-practice', 'click', () => this.startReverseTranslationPractice());
        this.addEventListenerSafely('writing-practice', 'click', () => this.startWritingPractice());
        
        // Voice recognition controls
        this.addEventListenerSafely('test-microphone', 'click', () => this.testMicrophone());
        this.addEventListenerSafely('start-voice-practice', 'click', () => this.startVoicePractice());
        this.addEventListenerSafely('exit-voice-practice', 'click', () => this.showScreen('learning'));
        this.addEventListenerSafely('start-voice-recognition', 'mousedown', () => this.startListening());
        this.addEventListenerSafely('start-voice-recognition', 'mouseup', () => this.stopListening());
        this.addEventListenerSafely('start-voice-recognition', 'mouseleave', () => this.stopListening());
        this.addEventListenerSafely('voice-play-word', 'click', () => this.playCurrentVoiceWord());
        this.addEventListenerSafely('voice-next-word', 'click', () => this.nextVoiceWord());
        this.addEventListenerSafely('voice-try-again', 'click', () => this.tryVoiceAgain());
        this.addEventListenerSafely('voice-skip-word', 'click', () => this.skipVoiceWord());

        // Quiz controls
        this.addEventListenerSafely('start-quiz', 'click', () => this.startQuiz());
        this.addEventListenerSafely('exit-quiz', 'click', () => this.showScreen('learning'));
        this.addEventListenerSafely('next-question', 'click', () => this.nextQuestion());
        this.addEventListenerSafely('submit-quiz', 'click', () => this.showResults());

        // Word selection
        this.addEventListenerSafely('manual-selection', 'click', () => this.showManualSelection());
        this.addEventListenerSafely('select-all-words', 'click', () => this.selectAllWords());
        this.addEventListenerSafely('clear-selection', 'click', () => this.clearWordSelection());
        this.addEventListenerSafely('select-favorites', 'click', () => this.selectFavoriteWords());

        // Quiz personalization
        this.addEventListenerSafely('personalize-quiz', 'click', () => this.showQuizPersonalization());
        this.addEventListenerSafely('apply-quiz-settings', 'click', () => this.applyQuizSettings());
        this.addEventListenerSafely('close-quiz-settings', 'click', () => this.hideQuizPersonalization());

        // Dictionary search
        this.addEventListenerSafely('search-words', 'input', (e) => this.searchWords(e.target.value));

        // Filter controls
        this.addEventListenerSafely('category-filter', 'change', (e) => this.filterByCategory(e.target.value));
        this.addEventListenerSafely('difficulty-filter', 'change', (e) => this.filterByDifficulty(e.target.value));
        this.addEventListenerSafely('word-search', 'input', (e) => this.searchSelectedWords(e.target.value));
        this.addEventListenerSafely('word-category-filter', 'change', (e) => this.filterSelectedWordsByCategory(e.target.value));
        this.addEventListenerSafely('word-difficulty-filter', 'change', (e) => this.filterSelectedWordsByDifficulty(e.target.value));
    }

    // Add event listener safely to prevent errors
    addEventListenerSafely(elementId, event, handler) {
        const element = typeof elementId === 'string' ? document.getElementById(elementId) : elementId;
        if (element) {
            element.addEventListener(event, handler);
        }
    }

    // Screen management
    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const targetScreen = document.getElementById(screenName + '-screen');
        if (targetScreen) {
            targetScreen.classList.add('active');
        }

        // Load content based on screen
        switch(screenName) {
            case 'dictionary':
                this.displayWords();
                break;
            case 'progress':
                this.updateProgressStats();
                break;
            case 'learning':
                this.hideAllSelections();
                break;
        }
    }

    hideAllSelections() {
        document.getElementById('quiz-selection').style.display = 'none';
        document.getElementById('repeat-selection').style.display = 'none';
        document.getElementById('voice-recognition-selection').style.display = 'none';
    }

    // Theme management
    initializeTheme() {
        const savedTheme = localStorage.getItem('selectedTheme') || 'default';
        document.body.setAttribute('data-theme', savedTheme);
    }

    toggleThemeOptions() {
        const options = document.getElementById('theme-options');
        options.style.display = options.style.display === 'none' ? 'block' : 'none';
    }

    switchTheme(themeName) {
        const body = document.body;
        const isMobile = window.innerWidth <= 768;
        
        // Add transition class
        body.classList.add("theme-transitioning");
        
        setTimeout(() => {
            body.setAttribute("data-theme", themeName);
            localStorage.setItem("selectedTheme", themeName);
            
            // Add special effects for theme change (desktop only)
            if (!isMobile && typeof this.createThemeChangeEffect === 'function') {
                this.createThemeChangeEffect();
            }
            
            setTimeout(() => {
                body.classList.remove("theme-transitioning");
            }, isMobile ? 200 : 500);
        }, isMobile ? 50 : 150);
    }

    // Voice Recognition System
    initializeVoiceRecognition() {
        this.recognition = null;
        this.isListening = false;
        this.voicePracticeWords = [];
        this.currentVoiceWordIndex = 0;
        this.voiceResults = [];
        
        // Check if speech recognition is supported
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            this.recognition.maxAlternatives = 1;
            
            this.recognition.onstart = () => this.onRecognitionStart();
            this.recognition.onresult = (event) => this.onRecognitionResult(event);
            this.recognition.onerror = (event) => this.onRecognitionError(event);
            this.recognition.onend = () => this.onRecognitionEnd();
        } else {
            console.warn('Speech recognition not supported in this browser');
        }
    }

    showVoiceRecognitionSelection() {
        this.hideAllSelections();
        document.getElementById('voice-recognition-selection').style.display = 'block';
    }

    testMicrophone() {
        const resultElement = document.getElementById('mic-test-result');
        const testButton = document.getElementById('test-microphone');
        
        if (!this.recognition) {
            resultElement.textContent = 'Speech recognition not supported in this browser';
            resultElement.className = 'test-result error';
            return;
        }

        testButton.textContent = 'Testing...';
        resultElement.textContent = 'Say "test" to check your microphone...';
        resultElement.className = 'test-result';

        const testRecognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        testRecognition.continuous = false;
        testRecognition.interimResults = false;
        testRecognition.lang = 'en-US';

        testRecognition.onresult = (event) => {
            const result = event.results[0][0].transcript.toLowerCase();
            if (result.includes('test')) {
                resultElement.textContent = '✓ Microphone working perfectly!';
                resultElement.className = 'test-result success';
            } else {
                resultElement.textContent = `✓ Microphone detected: "${result}"`;
                resultElement.className = 'test-result success';
            }
            testButton.textContent = '🎤 Test Microphone';
        };

        testRecognition.onerror = (event) => {
            resultElement.textContent = `✗ Error: ${event.error}. Please check microphone permissions.`;
            resultElement.className = 'test-result error';
            testButton.textContent = '🎤 Test Microphone';
        };

        testRecognition.onend = () => {
            testButton.textContent = '🎤 Test Microphone';
        };

        testRecognition.start();
    }

    startVoicePractice() {
        if (!this.recognition) {
            this.showToast('Speech recognition not supported in this browser', 'error');
            return;
        }

        const wordCount = parseInt(document.getElementById('voice-word-count').value) || 5;
        const difficulty = document.getElementById('voice-difficulty').value;

        // Filter words by difficulty
        let availableWords = this.words;
        if (difficulty !== 'all') {
            availableWords = this.words.filter(word => word.level === difficulty);
        }

        if (availableWords.length === 0) {
            this.showToast('No words available for selected difficulty', 'warning');
            return;
        }

        // Select random words
        this.voicePracticeWords = this.shuffleArray(availableWords).slice(0, Math.min(wordCount, availableWords.length));
        this.currentVoiceWordIndex = 0;
        this.voiceResults = [];

        this.showScreen('voice-recognition-phase');
        this.displayCurrentVoiceWord();
    }

    // Advanced Visual Effects System
    initializeAdvancedEffects() {
        this.createMouseFollower();
        this.setupScrollAnimations();
        this.addInteractiveBorders();
        this.setupParallaxElements();
        this.enhanceCardInteractions();
    }

    createMouseFollower() {
        const follower = document.createElement("div");
        follower.className = "mouse-follower";
        document.body.appendChild(follower);

        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            follower.style.opacity = "0.6";
        });

        document.addEventListener("mouseleave", () => {
            follower.style.opacity = "0";
        });

        const updateFollower = () => {
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            follower.style.left = followerX + "px";
            follower.style.top = followerY + "px";
            
            requestAnimationFrame(updateFollower);
        };
        updateFollower();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("reveal-on-scroll");
                }
            });
        }, observerOptions);

        document.querySelectorAll(".word-item, .category-card, .mode-btn").forEach(el => {
            observer.observe(el);
        });
    }

    addInteractiveBorders() {
        document.querySelectorAll(".container").forEach(container => {
            container.classList.add("interactive-border");
        });
    }

    setupParallaxElements() {
        const parallaxElements = document.querySelectorAll(".floating-element");
        
        window.addEventListener("scroll", () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach((element, index) => {
                const speed = (index + 1) * 0.3;
                element.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
        });
    }

    enhanceCardInteractions() {
        document.querySelectorAll(".word-item, .category-card, .mode-btn").forEach(card => {
            card.addEventListener("mouseenter", (e) => {
                const rect = e.target.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                e.target.style.setProperty("--mouse-x", x + "px");
                e.target.style.setProperty("--mouse-y", y + "px");
            });

            card.addEventListener("mousemove", (e) => {
                const rect = e.target.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                e.target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });

            card.addEventListener("mouseleave", (e) => {
                e.target.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
            });
        });
    }

    // Mobile Optimization System
    optimizeForMobile() {
        const isMobile = window.innerWidth <= 768;
        const isTouch = "ontouchstart" in window;
        
        if (isMobile || isTouch) {
            this.enableMobileOptimizations();
        }
        
        // Listen for orientation changes
        window.addEventListener("orientationchange", () => {
            setTimeout(() => {
                this.handleOrientationChange();
            }, 100);
        });
        
        // Listen for resize events
        window.addEventListener("resize", () => {
            this.handleResize();
        });
    }
    
    enableMobileOptimizations() {
        // Reduce particle effects
        const particles = document.querySelector("body::after");
        if (particles) {
            particles.style.opacity = "0.1";
        }
        
        // Optimize animations
        document.body.classList.add("mobile-optimized");
        
        // Optimize touch interactions
        this.setupTouchOptimizations();
    }
    
    setupTouchOptimizations() {
        // Add touch-friendly interactions
        document.querySelectorAll(".word-item, .category-card, .mode-btn").forEach(element => {
            element.addEventListener("touchstart", () => {
                element.style.transform = "scale(0.98)";
            });
            
            element.addEventListener("touchend", () => {
                setTimeout(() => {
                    element.style.transform = "";
                }, 150);
            });
        });
        
        // Optimize microphone button for touch
        const micBtn = document.getElementById("start-voice-recognition");
        if (micBtn) {
            micBtn.addEventListener("touchstart", (e) => {
                e.preventDefault();
                this.startListening();
            });
            
            micBtn.addEventListener("touchend", (e) => {
                e.preventDefault();
                this.stopListening();
            });
        }
    }
    
    handleOrientationChange() {
        // Recalculate layouts after orientation change
        const containers = document.querySelectorAll(".container");
        containers.forEach(container => {
            container.style.height = "auto";
        });
        
        // Re-initialize animations if needed
        if (window.innerWidth > 768) {
            this.initializeAdvancedEffects();
        }
    }
    
    handleResize() {
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile && !document.body.classList.contains("mobile-optimized")) {
            this.enableMobileOptimizations();
        } else if (!isMobile && document.body.classList.contains("mobile-optimized")) {
            document.body.classList.remove("mobile-optimized");
            this.initializeAdvancedEffects();
        }
    }

    // Utility methods - shortened for brevity
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toastContainer.removeChild(toast), 300);
        }, 3000);
    }

    createToastContainer() {
        if (!document.getElementById('toast-container')) {
            const container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
    }

    updateStats() {
        document.getElementById('total-words').textContent = this.words.length;
        document.getElementById('learned-words-count').textContent = this.studiedWords.size;
        document.getElementById('favorite-words-count').textContent = this.favoriteWords.size;
        document.getElementById('current-streak').textContent = this.currentStreak;
    }

    loadPersonalization() {
        const savedName = localStorage.getItem('userName');
        if (savedName) {
            this.currentUser = savedName;
            document.getElementById('user-name').value = savedName;
        }
    }

    savePersonalization() {
        const userName = document.getElementById('user-name').value.trim();
        if (userName) {
            this.currentUser = userName;
            localStorage.setItem('userName', userName);
            this.showToast(`Welcome back, ${userName}!`, 'success');
        }
    }

    setupDynamicThemes() {
        // Dynamic theme effects
        const cards = document.querySelectorAll('.word-item, .category-card, .mode-btn');
        cards.forEach(card => {
            card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    }

    // Placeholder methods for additional functionality
    showQuizSelection() { this.showToast('Quiz selection feature coming soon!', 'info'); }
    startCategoryPractice() { this.showToast('Category practice feature coming soon!', 'info'); }
    startFavoriteWordsPractice() { this.showToast('Favorite words practice feature coming soon!', 'info'); }
    showRepeatPractice() { this.showToast('Repeat practice feature coming soon!', 'info'); }
    startListeningPractice() { this.showToast('Listening practice feature coming soon!', 'info'); }
    startTranslationPractice() { this.showToast('Translation practice feature coming soon!', 'info'); }
    startReverseTranslationPractice() { this.showToast('Reverse translation practice feature coming soon!', 'info'); }
    startWritingPractice() { this.showToast('Writing practice feature coming soon!', 'info'); }
    displayWords() { this.showToast('Dictionary display feature coming soon!', 'info'); }
    updateProgressStats() { this.showToast('Progress stats feature coming soon!', 'info'); }
    updateCategoryOptions() { }
    loadQuizSettings() { }
    showManualSelection() { this.showToast('Manual selection feature coming soon!', 'info'); }
    selectAllWords() { this.showToast('Select all words feature coming soon!', 'info'); }
    clearWordSelection() { this.showToast('Clear selection feature coming soon!', 'info'); }
    selectFavoriteWords() { this.showToast('Select favorites feature coming soon!', 'info'); }
    showQuizPersonalization() { this.showToast('Quiz personalization feature coming soon!', 'info'); }
    applyQuizSettings() { this.showToast('Apply quiz settings feature coming soon!', 'info'); }
    hideQuizPersonalization() { this.showToast('Hide quiz personalization feature coming soon!', 'info'); }
    searchWords() { }
    filterByCategory() { }
    filterByDifficulty() { }
    searchSelectedWords() { }
    filterSelectedWordsByCategory() { }
    filterSelectedWordsByDifficulty() { }
    startQuiz() { this.showToast('Quiz feature coming soon!', 'info'); }
    nextQuestion() { }
    showResults() { }

    // Voice recognition stub methods
    startListening() { this.showToast('Voice recognition ready!', 'info'); }
    stopListening() { }
    onRecognitionStart() { }
    onRecognitionResult() { }
    onRecognitionError() { }
    onRecognitionEnd() { }
    displayCurrentVoiceWord() { }
    playCurrentVoiceWord() { }
    nextVoiceWord() { }
    tryVoiceAgain() { }
    skipVoiceWord() { }
    shuffleArray(array) { return array.sort(() => Math.random() - 0.5); }
}

// Initialize the application
const app = new VocabularyApp();