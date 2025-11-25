# 🎮 Word Quest - English Vocabulary Learning Game

A fun and interactive word guessing game designed to help beginners improve their English vocabulary using A1 level words. Built with vanilla HTML, CSS, and JavaScript.

![Word Quest Game](https://img.shields.io/badge/Level-A1-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue)

## 🌟 Features

- **30 A1 Level Words** - Simple, everyday vocabulary perfect for beginners
- **💡 Hint System** - Helpful clues for each word to guide learning
- **⏭️ Skip Function** - 2 free skips per game, then -1 life per additional skip
- **❤️ Lives System** - 3 lives with visual heart indicators
- **📊 Score Tracking** - Earn 10 points for each correct word
- **📈 Progress Tracking** - Detailed results screen showing correct and missed words
- **🎨 Beautiful Dark Theme** - Modern UI with green accents and smooth animations
- **📱 Responsive Design** - Works on desktop, tablet, and mobile devices

## 🎯 Game Rules

1. **Objective**: Guess 10 words to complete the game
2. **Lives**: You start with 3 lives
3. **Guessing**: 
   - Enter a single letter to reveal it in the word
   - Or type the complete word to solve it instantly
4. **Skipping**: 
   - First 2 skips are FREE
   - After that, you lose 1 life per skip
5. **Scoring**: Earn 10 points for each correctly guessed word
6. **Game Over**: The game ends when you complete 10 questions or run out of lives

## 🚀 Quick Start

### Option 1: Single File (Recommended)
Simply open `word-quest-complete.html` in any web browser - no installation required!

### Option 2: Separate Files
1. Clone this repository:
```bash
git clone https://github.com/fakruddin01/Word-Quest.git
cd Word-Quest
```

2. Open `index.html` in your web browser

That's it! No build process or dependencies needed.

## 📁 Project Structure

```
Word-Quest/
├── index.html              # Main HTML structure
├── style.css               # Styling and animations
├── app.js                  # Game logic and functionality
├── word-quest-complete.html # Standalone version (all-in-one file)
└── README.md               # Project documentation
```

## 🎨 Screenshots

### Welcome Screen
The landing page with an attractive hero section and call-to-action button.

### Game Screen
- Masked word display with revealed letters
- Helpful hints for each word
- Input field for letter/word guessing
- Skip button for difficult words
- Used letters tracker
- Live stats (Question number, Lives, Score)

### Results Screen
- Final score display
- Correct vs. missed words breakdown
- Progress bar visualization
- Detailed list of all words attempted

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Vanilla JS for game logic
- **Google Fonts** - Inter font family

## 📚 Word List

The game includes 30 carefully selected A1 level words:
- **Animals**: cat, dog, fish
- **Objects**: book, car, pen, cup, bed, ball, hat, bag, door, chair, table, phone, house
- **Body Parts**: hand, foot, eye, ear, nose
- **Food**: milk, egg, cake, apple, bread
- **Nature**: sun, tree, rain, snow

Each word comes with a simple, easy-to-understand hint!

## 🎓 Educational Value

This game is perfect for:
- **English Language Learners** - Practice basic vocabulary
- **Children** - Learn new words in a fun way
- **ESL Students** - Build foundational English skills
- **Teachers** - Use as a classroom activity

## 🔧 Customization

Want to add your own words? Edit the `WORDS` array in `app.js` or `word-quest-complete.html`:

```javascript
const WORDS = [
  { word: "cat", hint: "A small animal that says meow" },
  { word: "dog", hint: "A pet animal that says woof" },
  // Add your own words here!
];
```

You can also customize:
- Number of questions: Change `MAX_QUESTIONS` (default: 10)
- Number of lives: Change `MAX_LIVES` (default: 3)
- Points per word: Modify the `score += 10` lines
- Colors and styling: Edit the CSS variables in `style.css`

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📝 License

This project is licensed under the MIT License - feel free to use it for personal or educational purposes!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more A1 level words
- Improve the UI/UX
- Fix bugs
- Add new features

## 👨‍💻 Author

**Fakruddin**
- GitHub: [@fakruddin01](https://github.com/fakruddin01)

## 🙏 Acknowledgments

- Designed for English language learners worldwide
- Inspired by classic word guessing games
- Built with ❤️ for education

## 📞 Support

If you encounter any issues or have suggestions, please [open an issue](https://github.com/fakruddin01/Word-Quest/issues) on GitHub.

---

⭐ If you find this project helpful, please give it a star on GitHub!

**Happy Learning! 📚✨**
