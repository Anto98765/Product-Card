const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// Make the canvas full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Character set (Matrix code mix)
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

const fontSize = 16;
// Calculate how many columns fit on the screen width
const columns = canvas.width / fontSize;

// An array to track the y-position of the rain for each column
const rainDrops = [];

// Initialize the starting y-coordinate to 1 for every column
for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

const draw = () => {
    // Semi-transparent black rectangle creates a trailing/fading effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0'; // Green text
    ctx.font = fontSize + 'px monospace';

    // Loop through each column to draw a single character
    for (let i = 0; i < rainDrops.length; i++) {
        // Pick a random character from the alphabet
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        
        // x coordinate = column index * font size; y coordinate = rainDrop value * font size
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        // Reset drop back to the top randomly once it hits the bottom
        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        
        // Move the drop down the screen
        rainDrops[i]++;
    }
};

// Adjust canvas size if user resizes the window
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Run the draw function every 30 milliseconds
setInterval(draw, 30);
