// Zoom disable kar diya + Smooth scroll
document.addEventListener('gesturestart', function(e) {
  e.preventDefault();
});

document.addEventListener('touchmove', function(e) {
  if(e.scale !== 1) { e.preventDefault(); }
}, { passive: false });

console.log("Tecno 10C Premium Portfolio Loaded ✅");