const firefly = gsap.timeline({
    repeat: -1
});

firefly
    .to(".firefly", {
        x: 25,
        y: -20,
        duration: 2.5,
        ease: "sine.inOut"
    })
    .to(".firefly", {
        x: 55,
        y: 10,
        duration: 3,
        ease: "sine.inOut"
    })
    .to(".firefly", {
        x: 40,
        y: -45,
        duration: 2,
        ease: "sine.inOut"
    })
    .to(".firefly", {
        x: 0,
        y: 0,
        duration: 4,
        ease: "sine.inOut"
    });

    gsap.to(".firefly", {
    opacity: 0.2,
    duration: 1.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});