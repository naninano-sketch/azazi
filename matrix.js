// MATRIX RAINING CODE ANIMATION (30 FPS)
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas-matrix');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Set full screen bounds
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters: Katakana + alpha-numerics
    const katakana = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const alphabet = katakana.split("");

    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);

    // Arr of drops - one per column
    let rainDrops = [];
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = Math.random() * -100; // staggered entry
    }

    // Draw frame at 30 FPS (~33ms)
    function draw() {
        // Redraw black background with high trailing alpha
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00FF41'; // Matrix neon green
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet[Math.floor(Math.random() * alphabet.length)];
            const x = i * fontSize;
            const y = rainDrops[i] * fontSize;

            // Render random char
            ctx.fillText(text, x, y);

            // Reset drop if it hits the bottom
            if (y > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            } else {
                rainDrops[i]++;
            }
        }
    }

    setInterval(draw, 33); // 30 FPS exact
});
