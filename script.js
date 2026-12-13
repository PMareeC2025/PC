const fireflies = gsap.utils.toArray(".firefly");

const leaf = document.querySelector(".leaf");

gsap.to(leaf, {
    transformOrigin: "0% 100%",
    rotation: 50,
    duration: 3,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
});

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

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

    if (reducedMotion) {
        return;
    }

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