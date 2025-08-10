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
        this.loadData();
        this.loadCategories();
        this.setupEventListeners();
        this.showScreen('home');
        this.updateStats();
        this.initializeTheme();
        this.createToastContainer();
        this.loadPersonalization();
        this.setupDynamicThemes();
        this.initializeVoiceRecognition();
        this.initializeAdvancedEffects();
        this.optimizeForMobile();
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
            { id: 10, english: "excellent", turkish: "mükemmel", category: "adjectives", level: "intermediate", pronunciation: "/ˈɛksələnt/" }
        ];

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

        // Main navigation buttons (home screen)
        this.addEventListenerSafely('start-learning-btn', 'click', () => this.showScreen('learning'));
        this.addEventListenerSafely('categories-btn', 'click', () => this.showCategories());
        this.addEventListenerSafely('difficult-words-btn', 'click', () => this.showDifficultWords());
        this.addEventListenerSafely('favorite-words-btn', 'click', () => this.showFavoriteWords());
        this.addEventListenerSafely('notes-btn', 'click', () => this.showNotes());
        this.addEventListenerSafely('add-word-btn', 'click', () => this.showAddWord());
        this.addEventListenerSafely('dictionary-btn', 'click', () => this.showScreen('dictionary'));
        this.addEventListenerSafely('data-management-btn', 'click', () => this.showDataManagement());

        // Navigation back buttons
        this.addEventListenerSafely('back-to-home', 'click', () => this.showScreen('home'));
        this.addEventListenerSafely('back-to-learning', 'click', () => this.showScreen('learning'));

        // Learning mode buttons (learning screen)
        this.addEventListenerSafely('quiz-mode', 'click', () => this.startQuizMode());
        this.addEventListenerSafely('personalize-quiz', 'click', () => this.showQuizPersonalization());
        this.addEventListenerSafely('learned-words-practice', 'click', () => this.startLearnedWordsPractice());
        this.addEventListenerSafely('difficult-words-practice', 'click', () => this.startDifficultWordsPractice());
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
        
        // Personalization controls
        this.addEventListenerSafely('save-personalization', 'click', () => this.savePersonalization());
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
        const elements = ['quiz-selection', 'repeat-selection', 'voice-recognition-selection'];
        elements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.style.display = 'none';
            }
        });
    }

    // Theme management
    initializeTheme() {
        const savedTheme = localStorage.getItem('selectedTheme') || 'default';
        document.body.setAttribute('data-theme', savedTheme);
    }

    toggleThemeOptions() {
        const options = document.getElementById('theme-options');
        if (options) {
            options.style.display = options.style.display === 'none' ? 'block' : 'none';
        }
    }

    switchTheme(themeName) {
        const body = document.body;
        const isMobile = window.innerWidth <= 768;
        
        body.classList.add("theme-transitioning");
        
        setTimeout(() => {
            body.setAttribute("data-theme", themeName);
            localStorage.setItem("selectedTheme", themeName);
            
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
        const element = document.getElementById('voice-recognition-selection');
        if (element) {
            element.style.display = 'block';
        }
    }

    testMicrophone() {
        const resultElement = document.getElementById('mic-test-result');
        const testButton = document.getElementById('test-microphone');
        
        if (!this.recognition) {
            if (resultElement) {
                resultElement.textContent = 'Speech recognition not supported in this browser';
                resultElement.className = 'test-result error';
            }
            return;
        }

        if (testButton) testButton.textContent = 'Testing...';
        if (resultElement) {
            resultElement.textContent = 'Say "test" to check your microphone...';
            resultElement.className = 'test-result';
        }

        const testRecognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        testRecognition.continuous = false;
        testRecognition.interimResults = false;
        testRecognition.lang = 'en-US';

        testRecognition.onresult = (event) => {
            const result = event.results[0][0].transcript.toLowerCase();
            if (resultElement) {
                if (result.includes('test')) {
                    resultElement.textContent = '✓ Microphone working perfectly!';
                    resultElement.className = 'test-result success';
                } else {
                    resultElement.textContent = `✓ Microphone detected: "${result}"`;
                    resultElement.className = 'test-result success';
                }
            }
            if (testButton) testButton.textContent = '🎤 Test Microphone';
        };

        testRecognition.onerror = (event) => {
            if (resultElement) {
                resultElement.textContent = `✗ Error: ${event.error}. Please check microphone permissions.`;
                resultElement.className = 'test-result error';
            }
            if (testButton) testButton.textContent = '🎤 Test Microphone';
        };

        testRecognition.onend = () => {
            if (testButton) testButton.textContent = '🎤 Test Microphone';
        };

        testRecognition.start();
    }

    startVoicePractice() {
        if (!this.recognition) {
            this.showToast('Speech recognition not supported in this browser', 'error');
            return;
        }

        const wordCountElement = document.getElementById('voice-word-count');
        const difficultyElement = document.getElementById('voice-difficulty');
        
        const wordCount = wordCountElement ? parseInt(wordCountElement.value) || 5 : 5;
        const difficulty = difficultyElement ? difficultyElement.value : 'all';

        let availableWords = this.words;
        if (difficulty !== 'all') {
            availableWords = this.words.filter(word => word.level === difficulty);
        }

        if (availableWords.length === 0) {
            this.showToast('No words available for selected difficulty', 'warning');
            return;
        }

        this.voicePracticeWords = this.shuffleArray(availableWords).slice(0, Math.min(wordCount, availableWords.length));
        this.currentVoiceWordIndex = 0;
        this.voiceResults = [];

        this.showScreen('voice-recognition-phase');
        this.displayCurrentVoiceWord();
    }

    // Advanced Visual Effects System
    initializeAdvancedEffects() {
        if (window.innerWidth > 768) {
            this.createMouseFollower();
            this.setupScrollAnimations();
            this.addInteractiveBorders();
            this.enhanceCardInteractions();
        }
    }

    createMouseFollower() {
        const follower = document.createElement("div");
        follower.className = "mouse-follower";
        follower.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(255,255,255,0.8), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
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
        
        window.addEventListener("orientationchange", () => {
            setTimeout(() => {
                this.handleOrientationChange();
            }, 100);
        });
        
        window.addEventListener("resize", () => {
            this.handleResize();
        });
    }
    
    enableMobileOptimizations() {
        document.body.classList.add("mobile-optimized");
        this.setupTouchOptimizations();
    }
    
    setupTouchOptimizations() {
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
    }
    
    handleOrientationChange() {
        const containers = document.querySelectorAll(".container");
        containers.forEach(container => {
            container.style.height = "auto";
        });
        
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

    // Utility methods
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toastContainer.contains(toast)) {
                    toastContainer.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    createToastContainer() {
        if (!document.getElementById('toast-container')) {
            const container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            container.style.cssText = `
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 10000;
                pointer-events: none;
            `;
            document.body.appendChild(container);
        }
    }

    updateStats() {
        const elements = {
            'total-words': this.words.length,
            'learned-words-count': this.studiedWords.size,
            'favorite-words-count': this.favoriteWords.size,
            'current-streak': this.currentStreak
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }

    loadPersonalization() {
        const savedName = localStorage.getItem('userName');
        if (savedName) {
            this.currentUser = savedName;
            const userNameElement = document.getElementById('user-name');
            if (userNameElement) {
                userNameElement.value = savedName;
            }
        }
    }

    savePersonalization() {
        const userNameElement = document.getElementById('user-name');
        if (userNameElement) {
            const userName = userNameElement.value.trim();
            if (userName) {
                this.currentUser = userName;
                localStorage.setItem('userName', userName);
                this.showToast(`Welcome back, ${userName}!`, 'success');
            }
        }
    }

    setupDynamicThemes() {
        const cards = document.querySelectorAll('.word-item, .category-card, .mode-btn');
        cards.forEach(card => {
            card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    }

    // Main navigation methods
    showCategories() { 
        this.showToast('Categories view - Browse vocabulary by topic', 'info'); 
    }
    
    showDifficultWords() { 
        this.showToast('Difficult Words - Practice challenging vocabulary', 'info'); 
    }
    
    showFavoriteWords() { 
        this.showToast('Favorite Words - Your starred vocabulary', 'info'); 
    }
    
    showNotes() { 
        this.showToast('Notes - Your personal vocabulary notes', 'info'); 
    }
    
    showAddWord() { 
        this.showToast('Add Word - Create custom vocabulary entries', 'info'); 
    }
    
    showDataManagement() { 
        this.showToast('Data Management - Import/Export your vocabulary', 'info'); 
    }

    // Learning mode methods
    startQuizMode() { 
        this.showToast('Quiz Mode - Test your vocabulary knowledge', 'success'); 
    }
    
    showQuizPersonalization() { 
        this.showToast('Personalize Quiz - Customize your learning experience', 'info'); 
    }
    
    startLearnedWordsPractice() { 
        this.showToast('Review Learned Words - Reinforce your knowledge', 'success'); 
    }
    
    startDifficultWordsPractice() { 
        this.showToast('Difficult Words Practice - Focus on challenging vocabulary', 'warning'); 
    }
    
    startFavoriteWordsPractice() { 
        this.showToast('Favorite Words Practice - Practice your starred words', 'info'); 
    }
    
    showRepeatPractice() { 
        this.showToast('Repeat Practice - Custom word practice sessions', 'info'); 
    }
    
    startListeningPractice() { 
        this.showToast('Listening Practice - Improve pronunciation skills', 'info'); 
    }
    
    startTranslationPractice() { 
        this.showToast('Translation Practice - Turkish to English', 'info'); 
    }
    
    startReverseTranslationPractice() { 
        this.showToast('Reverse Translation - English to Turkish', 'info'); 
    }
    
    startWritingPractice() { 
        this.showToast('Writing Practice - Type words from memory', 'info'); 
    }
    
    displayWords() { 
        this.showToast('Dictionary - Browse all vocabulary words', 'info'); 
    }
    
    updateProgressStats() { 
        this.showToast('Progress Stats - View your learning progress', 'info'); 
    }
    
    // Voice recognition methods
    onRecognitionStart() { console.log('Voice recognition started'); }
    onRecognitionResult(event) { console.log('Voice recognition result:', event); }
    onRecognitionError(event) { console.log('Voice recognition error:', event); }
    onRecognitionEnd() { console.log('Voice recognition ended'); }
    displayCurrentVoiceWord() { console.log('Displaying current voice word'); }
    shuffleArray(array) { return array.sort(() => Math.random() - 0.5); }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const app = new VocabularyApp();
    window.vocabApp = app; // Make globally accessible for debugging
});

// Fallback initialization if DOMContentLoaded already fired
if (document.readyState === 'loading') {
    // DOM is still loading
} else {
    // DOM already loaded
    const app = new VocabularyApp();
    window.vocabApp = app;
}