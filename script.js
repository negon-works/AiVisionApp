// Hero Mockups Animation
gsap.to(".mockup1",{ scale:1, opacity:1, duration:1.2, y:-10, ease:"power3.out", delay:0.4 });
gsap.to(".mockup2",{ scale:1, opacity:1, duration:1.2, y:-10, ease:"power3.out", delay:0.6 });

// Scroll-triggered animations for features
gsap.utils.toArray(".feature").forEach((card,i)=>{
  gsap.from(card,{ scrollTrigger:{ trigger:card, start:"top 85%" }, opacity:0, y:50, duration:0.8, delay:i*0.1, ease:"power2.out" });
});

// Enhancer Section
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const demoCard = document.getElementById('demoCard');
const originalImage = document.getElementById('originalImage');
const enhancedImage = document.getElementById('enhancedImage');
const slider = document.getElementById('slider');
const dragOverlay = document.getElementById('dragOverlay');

function handleFiles(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    originalImage.src = e.target.result;
    enhancedImage.src = e.target.result;
    originalImage.classList.add('blurred');
    demoCard.style.display='block';
    slider.style.left='50%';
  };
  reader.readAsDataURL(file);
}

fileInput.addEventListener('change', e => handleFiles(e.target.files[0]));
uploadBox.addEventListener('click', ()=>fileInput.click());

// Fullscreen drag overlay
document.addEventListener('dragover', e=>{
  e.preventDefault();
  dragOverlay.style.opacity='1';
  uploadBox.classList.add('drag-over');
});
document.addEventListener('dragleave', e=>{
  e.preventDefault();
  dragOverlay.style.opacity='0';
  uploadBox.classList.remove('drag-over');
});
document.addEventListener('drop', e=>{
  e.preventDefault();
  dragOverlay.style.opacity='0';
  uploadBox.classList.remove('drag-over');
  if(e.dataTransfer.files.length){
    handleFiles(e.dataTransfer.files[0]);
  }
});

// Function to update slider and clip-path
function updateSlider(x) {
  const rect = demoCard.getBoundingClientRect();
  x = Math.max(0, Math.min(x, rect.width));
  const percent = x / rect.width * 100;
  slider.style.left = `${percent}%`;
  originalImage.style.clipPath = `inset(0 ${100-percent}% 0 0)`;
}

// Mouse move
demoCard.addEventListener('mousemove', e=>{
  updateSlider(e.clientX - demoCard.getBoundingClientRect().left);
});

// Touch move (mobile)
demoCard.addEventListener('touchmove', e=>{
  if(e.touches.length > 0){
    updateSlider(e.touches[0].clientX - demoCard.getBoundingClientRect().left);
  }
}, {passive: true});
