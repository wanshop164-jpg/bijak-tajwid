# 🎲 Tajwid Warrior

**Learn Tajwid through an exciting board game experience!**

Tajwid Warrior is an educational Islamic board game designed to teach the rules of Quranic recitation (Tajwid) in an engaging and interactive way. Players move around a board, answer Tajwid questions, and compete to be the first to reach the finish line while learning essential Islamic knowledge.

## 🌟 Features

### 🎮 Game Features
- **Interactive Board Game**: 24-space board with special squares
- **2-5 Players**: Support for multiple players with customizable names and colors
- **Educational Questions**: 25+ Tajwid questions covering various rules
- **Special Squares**: 
  - Question squares (❓) - Answer Tajwid questions
  - Bonus squares (🎁) - Scan QR codes for rewards
  - Prison square (🚨) - Penalty system with multiple escape options
- **Scoring System**: Points for correct answers and passing start
- **Leaderboard**: Track high scores and achievements
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### 📚 Educational Content
- **Tajwid Rules**: Comprehensive coverage of major Tajwid principles
- **Question Categories**:
  - Idgham (Bighunnah, Bilaghunnah, Mutamasilain)
  - Izhar (Halqi, Syafawi)
  - Ikhfa (Halqi, Syafawi)
  - Iqlab
  - Qalqalah
  - Mad (Asli, Jaiz Munfasil, Wajib Muttasil, Lazim Kalimi, Badal)
  - Ghunnah

### 🎨 User Interface
- **Modern Design**: Beautiful gradient backgrounds and glassmorphism effects
- **Smooth Animations**: Dice rolling, player movement, and UI transitions
- **Accessible**: High contrast colors and clear typography
- **Mobile-Friendly**: Responsive design for all screen sizes

## 🚀 How to Play

### Getting Started
1. **Open the Game**: Navigate to `index.html` or use the launcher
2. **Setup Players**: Choose number of players (2-5) and customize names/colors
3. **Start Playing**: Click "Start Game" to begin

### Game Rules
1. **Objective**: Be the first player to reach the finish line
2. **Turns**: Players take turns rolling a dice and moving their token
3. **Movement**: Move clockwise around the board based on dice roll
4. **Special Squares**:
   - **Question Squares (❓)**: Answer Tajwid questions correctly to continue
   - **Bonus Squares (🎁)**: Scan QR codes for special rewards
   - **Prison Square (🚨)**: Choose to skip turns, pay points, or answer a question
5. **Scoring**: 
   - +200 points for correct question answers
   - +1000 points for passing start
   - -500 points for prison penalty
6. **Winning**: First player to reach the finish line wins!

### Question System
- **3 Attempts**: Players get 3 attempts to answer questions correctly
- **Prison Penalty**: Failing 3 times sends player to prison for 2 turns
- **Flexible Answers**: System accepts partial matches and synonyms
- **Educational Feedback**: Immediate feedback on answers

## 📁 File Structure

```
Tajwid Warrior/
├── index.html              # Main landing page
├── launcher.html           # Game launcher
├── start-game.html         # Player setup page
├── game.html              # Main game interface
├── game.js                # Game logic and mechanics
├── rules.html             # Game rules and instructions
├── leaderboard.html       # High scores and achievements
├── about.html             # About page
├── contact.html           # Contact information
├── bonus-qr.png.jpeg      # Bonus QR code image
├── SOALAN KAD TAJWID.txt  # Question database
├── README.md              # This file
└── [other supporting files]
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Game logic, state management, and interactivity
- **Local Storage**: Save game state and leaderboard data

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- **Optimized Assets**: Compressed images and efficient code
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Responsive Design**: Mobile-first approach
- **Offline Capable**: Works without internet connection

## 🎯 Educational Value

### Learning Objectives
- **Tajwid Mastery**: Understand and apply Tajwid rules
- **Quranic Recitation**: Improve reading skills
- **Islamic Knowledge**: Deepen understanding of Quranic sciences
- **Critical Thinking**: Analyze and apply rules in context

### Target Audience
- **Students**: Islamic schools and madrasahs
- **Families**: Educational family game time
- **Teachers**: Classroom teaching tool
- **Individuals**: Self-study and practice

## 🔧 Customization

### Adding Questions
Edit `SOALAN KAD TAJWID.txt` or modify the questions array in `game.js`:

```javascript
this.questions = [
    {
        question: "Your question here?",
        answer: "Expected answer keywords"
    }
    // Add more questions...
];
```

### Modifying Game Rules
- **Board Size**: Change `this.boardSize` in `game.js`
- **Scoring**: Modify point values in the constructor
- **Special Squares**: Update positions and effects
- **Prison Rules**: Adjust penalty durations and options

### Styling Changes
- **Colors**: Modify CSS variables and gradient values
- **Layout**: Adjust grid systems and responsive breakpoints
- **Animations**: Customize transition timings and effects

## 📱 Mobile Experience

### Touch-Friendly Interface
- **Large Buttons**: Easy-to-tap interactive elements
- **Swipe Support**: Gesture-based navigation
- **Responsive Layout**: Optimized for all screen sizes
- **Fast Loading**: Minimal resource usage

### Mobile-Specific Features
- **Portrait Mode**: Optimized for vertical orientation
- **Touch Feedback**: Visual feedback for interactions
- **Accessibility**: Screen reader support and high contrast

## 🏆 Leaderboard System

### Features
- **Score Tracking**: Automatic saving of game results
- **Top 10 List**: Maintains highest scores
- **Player Names**: Personalized leaderboard entries
- **Date Tracking**: Timestamp for each entry
- **Multiple Categories**: Different leaderboard views

### Data Storage
- **Local Storage**: Persistent data across sessions
- **JSON Format**: Structured data storage
- **Automatic Cleanup**: Maintains performance

## 🎨 Design Philosophy

### Visual Design
- **Islamic Aesthetics**: Respectful and culturally appropriate
- **Modern UI**: Clean, intuitive interface
- **Color Psychology**: Calming blues and energizing accents
- **Typography**: Readable and accessible fonts

### User Experience
- **Intuitive Navigation**: Clear information hierarchy
- **Progressive Disclosure**: Information revealed as needed
- **Error Prevention**: Helpful feedback and validation
- **Accessibility**: Inclusive design principles

## 🔮 Future Enhancements

### Planned Features
- **Multiplayer Online**: Real-time multiplayer support
- **Audio Integration**: Quranic recitation examples
- **Advanced Questions**: More complex Tajwid scenarios
- **Achievement System**: Badges and milestones
- **Teacher Dashboard**: Progress tracking and analytics

### Technical Improvements
- **PWA Support**: Progressive Web App capabilities
- **Offline Mode**: Enhanced offline functionality
- **Performance**: Further optimization and caching
- **Accessibility**: Enhanced screen reader support

## 📞 Support

### Getting Help
- **Documentation**: Check this README and game rules
- **Bug Reports**: Report issues with detailed descriptions
- **Feature Requests**: Suggest improvements and new features
- **Educational Support**: Questions about Tajwid content

### Contributing
- **Code Contributions**: Welcome improvements and fixes
- **Content Contributions**: Additional questions and educational material
- **Translation**: Help with multilingual support
- **Testing**: Report bugs and usability issues

## 📄 License

This project is created for educational purposes. All content is designed to promote Islamic learning and Quranic education.

## 🙏 Acknowledgments

- **Islamic Scholars**: For Tajwid knowledge and guidance
- **Educational Community**: For feedback and suggestions
- **Open Source Community**: For inspiration and tools
- **Beta Testers**: For valuable feedback and testing

---

**Made with ❤️ for Islamic education**

*Tajwid Warrior - Learning Tajwid through gaming* 