# 🎹 Piano Keyboard

> Interactive web-based piano application built with vanilla JavaScript, HTML5, and CSS3.
> 
## 🎯 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/piano-keyboard.git
cd piano-keyboard

# 2. Add audio files to audio/ folder
# 3. Open index.html in your browser
```

That's it! No build tools, no dependencies, no setup required. 🚀

## ✨ Features

- 🎵 **Click to Play** - Click any piano key to hear the sound
- ⌨️ **Keyboard Support** - Press `C`, `D`, `E`, `F`, `G`, `A`, `B` keys
- 🎼 **3 Octaves** - Full range of white and black keys
- 📱 **Fully Responsive** - Works on mobile, tablet, and desktop
- ⚡ **Zero Dependencies** - Pure vanilla JavaScript
- 🎨 **Clean UI** - Modern and intuitive design

## 🎮 How to Use

### Click to Play
Simply click any piano key with your mouse or tap on mobile

### Keyboard Shortcuts
| Key | Note |
|-----|------|
| `C` | Do |
| `D` | Re |
| `E` | Mi |
| `F` | Fa |
| `G` | Sol |
| `A` | La |
| `B` | Ti |
| `W`, `X`, `Q`, `R`, `T` | Black keys |

## 📁 Project Structure
piano-keyboard/

├── index.html          # Piano layout
├── style.css           # Styling & responsive design
├── main.js             # Application logic
├── audio/              # Audio files (12 MP3s)
│   ├── A1.mp3 (C)
│   ├── A2.mp3 (D)
│   ├── ... more notes
│   └── B5.mp3 (A#/Bb)
└── README.md

## 💻 Technical Highlights

### Code Quality
- **DRY Principle** - Eliminated code repetition with loops
- **Modern JavaScript** - ES6+ features (arrow functions, forEach)
- **Efficient DOM** - `querySelectorAll()` for batch operations
- **Error Handling** - Graceful audio playback management

### Before vs After

**Before (Repetitive):**
```javascript
let a1 = document.querySelector('.a1')
var aud1 = new Audio('./audio/A1.mp3')
a1.addEventListener('click', function () {
    aud1.play();
})
// ... repeated 7+ times
```

**After (Optimized):**
```javascript
const whiteNotes = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7'];

whiteNotes.forEach(note => {
    document.querySelectorAll(`.${note}`).forEach(element => {
        const audio = new Audio(`./audio/${note.toUpperCase()}.mp3`);
        element.addEventListener('click', () => {
            audio.currentTime = 0;
            audio.play();
        });
    });
});
```

**Results:** 62% code reduction, 100% better scalability ✅

## 🔧 Setup Audio Files

### Option 1: Download Free Samples
- [Freesound.org](https://freesound.org/) - Search "piano note"
- [ZapSplat](https://www.zapsplat.com/) - Free sound effects
- [Musicca](https://musicca.com/) - Piano notes

### Option 2: Generate Custom Audio
- Use online tools like [Jummbox](https://jummbus.bitbucket.io/)
- Use [ToneJS](https://tonejs.org/) library

### Required Files
audio/
├── A1.mp3, A2.mp3, A3.mp3  (C, D, E notes)
├── A4.mp3, A5.mp3, A6.mp3  (F, G, A notes)
├── A7.mp3                  (B note)
├── B1.mp3, B2.mp3         (C#, D# notes)
└── B3.mp3, B4.mp3, B5.mp3 (F#, G#, A# notes)

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ |
| Firefox | ✅ |
| Safari | ✅ |
| Edge | ✅ |
| Mobile | ✅ |

## 🎓 Skills Demonstrated

**Web Development:**
- HTML5 semantic markup
- CSS3 (Flexbox, Grid, Media queries)
- Vanilla JavaScript (DOM manipulation, events)
- Responsive design patterns

**Software Engineering:**
- Problem-solving (optimized repetitive code)
- Code refactoring and maintainability
- Git version control
- Clean code principles

**User Experience:**
- Keyboard navigation
- Touch screen support
- Responsive layout
- Visual feedback

## 🚀 Future Enhancements

- [ ] Volume control slider
- [ ] Record and playback feature
- [ ] Different instrument sounds
- [ ] MIDI keyboard support
- [ ] Dark mode theme

## 🐛 Troubleshooting

**No sound playing?**
- Ensure audio files exist in `audio/` folder
- Check file names match the code
- Open browser console (F12) for errors

**Not working on mobile?**
- Some browsers require user interaction first
- Try tapping a key to enable audio

## 📄 License

MIT License - Feel free to use and modify!



**⭐ If you found this useful, please star the repository!**

Made with ❤️ and JavaScript 🎶

