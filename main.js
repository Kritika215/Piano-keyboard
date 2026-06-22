const whiteNotes = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7'];

whiteNotes.forEach(note => {
    const elements = document.querySelectorAll(`.${note}`);
    
    elements.forEach(element => {
        const audio = new Audio(`./audio/${note.toUpperCase()}.mp3`);
        element.addEventListener('click', () => {
            audio.currentTime = 0;
            audio.play();
        });
    });
});


const blackNotes = ['b1', 'b2', 'b3', 'b4', 'b5'];

blackNotes.forEach(note => {
    const elements = document.querySelectorAll(`.${note}`);
    
    elements.forEach(element => {
        const audio = new Audio(`./audio/${note.toUpperCase()}.mp3`);
        element.addEventListener('click', () => {
            audio.currentTime = 0;
            audio.play();
        });
    });
});


const keyboardMap = {
    'c': 'a1', 'd': 'a2', 'e': 'a3', 'f': 'a4', 
    'g': 'a5', 'a': 'a6', 'b': 'a7',
    'w': 'b1', 'x': 'b2', 'q': 'b3', 'r': 'b4', 't': 'b5'
};

document.addEventListener('keydown', (e) => {
    const note = keyboardMap[e.key.toLowerCase()];
    if (note) {
        const element = document.querySelector(`.${note}`);
        if (element) element.click();
    }
});