const fireflies = gsap.utils.toArray(".firefly");

const leaves = document.querySelectorAll(".leaf");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Smoke Animation
const smoke = document.querySelectorAll(".smoke");

smoke.forEach((particle) => {
    gsap.to(particle, {
        keyframes: {
            "0%":   { y: 0, scale: 3, opacity: 0 },
            "25%":  { opacity: 0.5 },
            "35%":  { opacity: 0.4 },
            "50%":  { opacity: 0.3 },
            "60%":  { opacity: 0.32 },
            "75%":  { opacity: 0.25 },
            "100%": { y: -70, scale: 1.5, opacity: 0 },
            easeEach: "sine.inOut"
        },
        repeat: -1,
        duration: 8,
        ease: "none"
    }).progress(Math.random());
});

// Leaf Animation
leaves.forEach((leaf) => {
    gsap.to(leaf, {
        rotationY: () => gsap.utils.random(30, -5),
        rotationX: () => gsap.utils.random(20, -50),
        duration: 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
    });
});

fireflies.forEach((firefly, index) => {

    // Divide fireflies into three depth groups
    const depth = index % 3;

    let size;
    let brightness;

    if (depth === 0) {
        // Background fireflies
        size = gsap.utils.random(2, 3);
        brightness = 0.5;
    } else if (depth === 1) {
        // Midground fireflies
        size = gsap.utils.random(4, 5);
        brightness = 0.8;
    } else {
        // Foreground fireflies
        size = gsap.utils.random(7, 9);
        brightness = 1;
    }

    // Give each firefly a different location
    gsap.set(firefly, {
        left: gsap.utils.random(5, 95) + "%",
        top: gsap.utils.random(5, 95) + "%",
        width: size,
        height: size,
        opacity: brightness
    });

    // Floating movement
    gsap.to(firefly, {
        x: () => gsap.utils.random(-70, 70),
        y: () => gsap.utils.random(-60, 60),

        duration: gsap.utils.random(3, 8),
        ease: "sine.inOut",

        repeat: -1,
        repeatRefresh: true
    });

    // Independent blinking
    gsap.to(firefly, {
        opacity: gsap.utils.random(0.1, 0.4),
        duration: gsap.utils.random(0.8, 2.5),

        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
});

// lightweight level editor
const editor = document.querySelector("#entrance");
editor.addEventListener("click", (e) => {
    const rect = editor.getBoundingClientRect();
    const left = ((e.clientX - rect.left) / rect.width) * 100;
    const top = ((e.clientY - rect.top) / rect.height) * 100;
    console.log("Relative position in % left, top: ", left.toFixed(2), top.toFixed(2));
})