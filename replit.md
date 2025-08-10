# VocabMaster - English Vocabulary Learning App

## Overview

VocabMaster is a client-side vocabulary learning application that helps users learn English vocabulary with Turkish translations. The app features interactive quizzes, pronunciation practice, progress tracking, and theme customization. It's built as a single-page application using vanilla HTML, CSS, and JavaScript with local storage for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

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

### User Interface
- **Screen Management**: JavaScript-based screen switching with fade animations
- **Interactive Elements**: Buttons, forms, and dynamic content updates
- **Accessibility Features**: Semantic HTML structure and keyboard navigation support
- **Visual Feedback**: Animations and transitions for better user experience

### Audio Integration
- **Text-to-Speech**: Uses Web Speech API for pronunciation practice
- **Audio Controls**: Play/pause functionality for vocabulary pronunciation

## External Dependencies

### Browser APIs
- **localStorage**: For persistent data storage across sessions
- **Web Speech API**: For text-to-speech pronunciation features
- **CSS Custom Properties**: For dynamic theme switching

### Assets
- **SVG Logo**: Custom logo file referenced in HTML
- **Custom Fonts**: Uses system fonts (Segoe UI, Tahoma, Geneva, Verdana)

### No External Libraries
- Pure vanilla JavaScript implementation without frameworks or libraries
- Self-contained CSS styling without external stylesheets
- No database or server-side dependencies required