# VocabMaster - English Vocabulary Learning App

## Overview

VocabMaster is a client-side vocabulary learning application that helps users learn English vocabulary with Turkish translations. The app features interactive quizzes, pronunciation practice, progress tracking, and theme customization. It's built as a single-page application using vanilla HTML, CSS, and JavaScript with local storage for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

Recent User Requests (January 2025):
- Selective super black text for content visibility (not buttons/decorative elements)
- Enhanced word editing with comprehensive fields (pronunciation, antonyms, synonyms, examples, images)
- Visual effects and mouse cursor improvements without movement/shaking
- Footer with contact information and copyright (non-fixed, with Instagram icon)
- Performance optimization by removing complex animations
- Black theme with white background and black text for visibility
- Neon visual effects with glowing buttons and borders
- Black theme buttons with neon gradient colors but black text
- Removal of voice recognition and personalize quiz features (January 10, 2025)
- Addition of comprehensive quiz functionality to favorite words practice (January 10, 2025)
- Implementation of detailed progress analysis system with PDF-like report generation (January 10, 2025)
- Added Turkish definition field to word creation form for bilingual support (January 10, 2025)
- Fixed theme selector display with improved visual theme preview system (January 10, 2025)
- Enhanced black theme styling to ensure proper visibility across all components (January 10, 2025)
- Added complete Rose Pink theme with proper styling (January 10, 2025)
- Fixed all theme definitions to ensure consistent article/component visibility across all 8 themes (January 10, 2025)
- Comprehensive theme overhaul: white, black, green, orange, red, blue, pink, and default themes now fully support all UI components (January 10, 2025)
- Complete removal of all social features and replacement with comprehensive statistics and PDF generation system (January 10, 2025)
- PDF generation functionality fully implemented and tested working (January 11, 2025)
- Black theme completely overhauled to ensure proper black background with white text visibility throughout all sections (January 11, 2025)
- Fixed text visibility issues in data management, categories, notes, and all words sections for black theme (January 11, 2025)
- Fixed green theme to use actual natural green colors instead of teal/aqua palette (January 11, 2025)
- Updated default theme to be more professional and subtle like a normal website, removing overly colorful elements (January 11, 2025)
- Fixed red theme to use proper passion red colors with vibrant red gradients and styling (January 11, 2025)
- Added comprehensive CSS styling for file input elements and add words form across all themes (January 11, 2025)
- Implemented animated word card interactions with enhanced visual feedback and smooth transitions (January 11, 2025)
- Fixed favorite words quiz screen to show actual quiz interface instead of just word information (January 11, 2025)
- Added comprehensive personalization options for difficult and favorite word quizzes with word count, quiz type, and selection strategy settings (January 11, 2025)
- Restored and enhanced black theme text visibility fixes for all quiz, data management, categories, and notes sections (January 11, 2025)
- Implemented comprehensive daily practice system with automatic new-day detection and learned word review (January 11, 2025)
- Added pronunciation practice system with voice recognition, accuracy scoring, and real-time feedback (January 11, 2025)

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Uses vanilla JavaScript with a screen-based navigation system
- **Component-based Structure**: Main VocabularyApp class manages all application state and functionality
- **Responsive Design**: CSS flexbox and grid layouts with mobile-first approach
- **Theme System**: Multiple color themes (default, white, black, green, orange, red, blue) with CSS custom properties

### Data Management
- **Client-side Storage**: Uses browser localStorage for data persistence
- **In-memory State**: JavaScript objects and arrays manage application state during runtime
- **Data Structure**: Organized around vocabulary words with categories, difficulty levels, favorites, and user progress tracking

### Quiz System
- **Multi-format Questions**: Four question types (Turkish-to-English, English-to-Turkish, writing practice, audio pronunciation)
- **Adaptive Learning**: Tracks difficult words and provides focused practice
- **Progress Tracking**: Daily practice goals, streaks, and performance metrics
- **Randomized Questions**: Shuffles question order for better learning experience
- **Favorite Words Quiz**: Dedicated quiz interface for favorite words with multiple quiz types and customizable settings
- **Comprehensive Progress Analysis**: Detailed analytics with performance scoring, personalized recommendations, and downloadable reports

### Daily Practice System
- **Automatic New-Day Detection**: System automatically detects when user visits on a new day and prompts for daily practice
- **Learned Words Review**: Daily practice focuses on previously learned words to reinforce memory retention
- **Interactive Multiple Choice**: Dynamic question generation with various question types (Turkish meaning, definitions, usage examples)
- **Streak Tracking**: Maintains daily practice streaks with motivational messages and achievement milestones
- **Progress Visualization**: Real-time progress tracking with completion statistics and accuracy scoring
- **Flexible Options**: Users can start daily practice immediately, skip for later, or dismiss the prompt

### Pronunciation Practice System
- **Speech Synthesis Integration**: Uses Web Speech API for native English pronunciation playback
- **Voice Recognition**: Advanced speech recognition with real-time accuracy scoring using Levenshtein distance algorithm
- **Phonetic Representations**: Displays IPA phonetic transcriptions for correct pronunciation guidance
- **Accuracy Feedback**: Visual and textual feedback with color-coded accuracy indicators and improvement suggestions
- **Session Management**: Structured practice sessions with progress tracking and completion statistics

### Statistics & Analytics System
- **Four-Tab Interface**: Overview, Detailed Analysis, Progress Tracking, and Reports & PDF Generation
- **Real-time Analytics**: Live updates of learning progress, category breakdowns, and difficulty distributions
- **Interactive Progress Circle**: Visual representation of overall learning completion
- **Category Performance Tracking**: Individual category progress with visual progress bars
- **Quiz Performance Analytics**: Breakdown of performance across different quiz types
- **Weekly Goals & Streaks**: Goal setting and achievement tracking with visual indicators
- **Recent Activity Feed**: Timeline of learning activities and milestones

### PDF Report Generation
- **Multiple Report Types**: Summary, Analysis, Timeline, and Custom reports with configurable options
- **Comprehensive Data Export**: Words lists, category breakdowns, progress metrics, and recommendations
- **HTML-based Reports**: Professional-looking downloadable reports with charts and statistics
- **Report History**: Saved reports with easy re-download functionality
- **Customizable Date Ranges**: Filter reports by specific time periods for targeted analysis

### User Interface
- **Screen Management**: JavaScript-based screen switching with fade animations
- **Interactive Elements**: Buttons, forms, and dynamic content updates
- **Accessibility Features**: Semantic HTML structure and keyboard navigation support
- **Visual Feedback**: Animations and transitions for better user experience

### Audio Integration
- **Text-to-Speech**: Uses Web Speech API for pronunciation practice
- **Audio Controls**: Play/pause functionality for vocabulary pronunciation
- **Note**: Voice recognition features have been removed as requested

## External Dependencies

### Browser APIs
- **localStorage**: For persistent data storage across sessions
- **Web Speech API**: For text-to-speech pronunciation features and voice recognition
- **CSS Custom Properties**: For dynamic theme switching and advanced visual effects
- **Intersection Observer API**: For scroll-based animations and performance optimization
- **RequestAnimationFrame**: For smooth animations and mouse tracking effects

### Assets
- **SVG Logo**: Custom logo file referenced in HTML
- **Custom Fonts**: Uses system fonts (Segoe UI, Tahoma, Geneva, Verdana)

### Advanced Visual Features
- **3D CSS Transforms**: For card hover effects and interactive elements
- **Advanced Animations**: Multi-layer background systems, particle effects, and micro-interactions
- **Glassmorphism Design**: Backdrop filters and transparency effects
- **Mouse Tracking**: Real-time cursor following and interactive hover zones
- **Theme Transitions**: Smooth color transitions and visual feedback systems

### No External Libraries
- Pure vanilla JavaScript implementation without frameworks or libraries
- Self-contained CSS styling without external stylesheets
- No database or server-side dependencies required
- Advanced effects achieved through modern CSS and JavaScript APIs