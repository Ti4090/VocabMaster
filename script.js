// VocabMaster - Enhanced Vocabulary Learning Application
class VocabularyApp {
    constructor() {
        this.words = [
            { id: 1, english: "hello", turkish: "merhaba", category: "greetings", level: "beginner" },
            { id: 2, english: "goodbye", turkish: "hoşçakal", category: "greetings", level: "beginner" },
            { id: 3, english: "thank you", turkish: "teşekkür ederim", category: "greetings", level: "beginner" },
            { id: 4, english: "please", turkish: "lütfen", category: "greetings", level: "beginner" },
            { id: 5, english: "computer", turkish: "bilgisayar", category: "technology", level: "intermediate" },
            { id: 6, english: "internet", turkish: "internet", category: "technology", level: "intermediate" },
            { id: 7, english: "software", turkish: "yazılım", category: "technology", level: "advanced" },
            { id: 8, english: "programming", turkish: "programlama", category: "technology", level: "advanced" },
            { id: 9, english: "beautiful", turkish: "güzel", category: "adjectives", level: "beginner" },
            { id: 10, english: "excellent", turkish: "mükemmel", category: "adjectives", level: "intermediate" }
        ];
        this.favoriteWords = new Set();
        this.studiedWords = new Set();
        this.currentUser = '';
        this.init();
    }

    init() {
        this.createToastContainer();
        this.setupEventListeners();
        this.initializeTheme();
        this.updateStats();
        this.showScreen('home');
        console.log('VocabMaster initialized successfully');
    }

    createToastContainer() {
        if (document.getElementById('toast-container')) return;
        
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 10000;
            pointer-events: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(container);
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.style.cssText = `
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85));
            border: 2px solid ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : type === 'error' ? '#ef4444' : '#3b82f6'};
            border-radius: 12px;
            padding: 15px 25px;
            color: #333;
            font-weight: 600;
            font-size: 16px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
            backdrop-filter: blur(20px);
            min-width: 300px;
            text-align: center;
            opacity: 0;
            transform: translateY(-20px) scale(0.9);
            transition: all 0.3s ease;
        `;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0) scale(1)';
        }, 100);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-20px) scale(0.9)';
            setTimeout(() => {
                if (container.contains(toast)) {
                    container.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Theme toggle
        this.addListener('theme-toggle', 'click', () => this.toggleThemeOptions());
        
        // Theme options
        document.querySelectorAll('.theme-option').forEach(option => {
            option.addEventListener('click', (e) => this.switchTheme(e.target.dataset.theme));
        });
        
        // Main navigation buttons
        this.addListener('start-learning-btn', 'click', () => {
            this.showToast('Opening Learn Words section', 'success');
            this.showScreen('learning');
        });
        
        this.addListener('categories-btn', 'click', () => {
            this.showToast('Categories - Browse vocabulary by topic', 'info');
        });
        
        this.addListener('difficult-words-btn', 'click', () => {
            this.showToast('Difficult Words - Practice challenging vocabulary', 'warning');
        });
        
        this.addListener('favorite-words-btn', 'click', () => {
            this.showToast('Favorite Words - Your starred vocabulary', 'info');
        });
        
        this.addListener('notes-btn', 'click', () => {
            this.showToast('Notes - Your personal vocabulary notes', 'info');
        });
        
        this.addListener('add-word-btn', 'click', () => {
            this.showToast('Add Word - Create custom vocabulary entries', 'success');
        });
        
        this.addListener('dictionary-btn', 'click', () => {
            this.showToast('Dictionary - Browse all vocabulary words', 'info');
            this.showScreen('dictionary');
        });
        
        this.addListener('data-management-btn', 'click', () => {
            this.showToast('Data Management - Import/Export your vocabulary', 'info');
        });

        // Back buttons
        this.addListener('back-to-home', 'click', () => {
            this.showToast('Returning to home screen', 'info');
            this.showScreen('home');
        });
        
        this.addListener('back-to-learning', 'click', () => {
            this.showToast('Returning to learning screen', 'info');
            this.showScreen('learning');
        });

        // Learning mode buttons
        this.addListener('quiz-mode', 'click', () => {
            this.showToast('Quiz Mode - Test your vocabulary knowledge', 'success');
        });
        
        this.addListener('personalize-quiz', 'click', () => {
            this.showToast('Personalize Quiz - Customize your learning experience', 'info');
        });
        
        this.addListener('learned-words-practice', 'click', () => {
            this.showToast('Review Learned Words - Reinforce your knowledge', 'success');
        });
        
        this.addListener('difficult-words-practice', 'click', () => {
            this.showToast('Difficult Words Practice - Focus on challenging vocabulary', 'warning');
        });
        
        this.addListener('favorite-words-practice', 'click', () => {
            this.showToast('Favorite Words Practice - Practice your starred words', 'info');
        });
        
        this.addListener('repeat-practice', 'click', () => {
            this.showToast('Repeat Practice - Custom word practice sessions', 'info');
        });

        // Specialized practice modes
        this.addListener('listening-practice', 'click', () => {
            this.showToast('Listening Practice - Improve pronunciation skills', 'info');
        });
        
        this.addListener('voice-recognition-practice', 'click', () => {
            this.showToast('Voice Recognition Practice - Speak words for pronunciation practice', 'success');
        });
        
        this.addListener('translation-practice', 'click', () => {
            this.showToast('Translation Practice - Turkish to English', 'info');
        });
        
        this.addListener('reverse-translation-practice', 'click', () => {
            this.showToast('Reverse Translation - English to Turkish', 'info');
        });
        
        this.addListener('writing-practice', 'click', () => {
            this.showToast('Writing Practice - Type words from memory', 'info');
        });

        // Personalization
        this.addListener('save-personalization', 'click', () => this.savePersonalization());

        console.log('Event listeners setup complete');
    }

    addListener(id, event, handler) {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener(event, handler);
            console.log(`Added ${event} listener to ${id}`);
        } else {
            console.warn(`Element with id '${id}' not found`);
        }
    }

    showScreen(screenName) {
        console.log(`Switching to screen: ${screenName}`);
        
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const targetScreen = document.getElementById(screenName + '-screen');
        if (targetScreen) {
            targetScreen.classList.add('active');
            console.log(`Screen ${screenName} activated`);
        } else {
            console.warn(`Screen ${screenName} not found`);
        }
    }

    initializeTheme() {
        const savedTheme = localStorage.getItem('selectedTheme') || 'default';
        document.body.setAttribute('data-theme', savedTheme);
    }

    toggleThemeOptions() {
        const options = document.getElementById('theme-options');
        if (options) {
            const isVisible = options.style.display !== 'none';
            options.style.display = isVisible ? 'none' : 'block';
            this.showToast(isVisible ? 'Theme options closed' : 'Theme options opened', 'info');
        }
    }

    switchTheme(themeName) {
        document.body.setAttribute('data-theme', themeName);
        localStorage.setItem('selectedTheme', themeName);
        this.showToast(`Theme changed to ${themeName}`, 'success');
        
        // Hide theme options
        const options = document.getElementById('theme-options');
        if (options) {
            options.style.display = 'none';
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
            } else {
                this.showToast('Please enter your name', 'warning');
            }
        }
    }

    updateStats() {
        const stats = {
            'total-words': this.words.length,
            'learned-words-count': this.studiedWords.size,
            'favorite-words-count': this.favoriteWords.size,
            'difficult-words-count': 0,
            'categories-count': 6,
            'daily-streak': 0
        };

        Object.entries(stats).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }
}

// Initialize when page loads
console.log('Script loaded, waiting for DOM...');

function initializeApp() {
    console.log('Initializing VocabMaster...');
    window.vocabApp = new VocabularyApp();
    console.log('VocabMaster ready!');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}