// ==========================================
// 1. NAVIGATIE & SCHERM ELEMENTEN
// ==========================================
const screenStart = document.getElementById('screen-start');
const screenCamera = document.getElementById('screen-camera');
const screenScan = document.getElementById('screen-scan');
const screenRecipes = document.getElementById('screen-recipes');
const screenIngredientsList = document.getElementById('screen-ingredients-list');
const screenCookingSteps = document.getElementById('screen-cooking-steps');
const screenSuccess = document.getElementById('screen-success');
const screenCo2Success = document.getElementById('screen-co2-success'); // Nieuw

const btnStart = document.getElementById('btn-start');
const btnBack = document.getElementById('btn-back');
const btnToRecipe = document.getElementById('btn-to-recipe');
const btnToCooking = document.getElementById('btn-to-cooking');
const btnFinish = document.getElementById('btn-finish');
const btnSuccessNext = document.getElementById('btn-success-next'); 
const btnFinalFinish = document.getElementById('btn-final-finish'); // Nieuw

// ==========================================
// 2. CAMERA & SCAN ELEMENTEN
// ==========================================
const btnCapture = document.getElementById('btn-capture');
const cameraInput = document.getElementById('camera-input');
const cameraPreview = document.getElementById('camera-preview');
const scanPreview = document.getElementById('scan-preview');
const scanWrapper = document.querySelector('.scan-wrapper');
const savingsCounter = document.getElementById('savings-counter');
const co2Counter = document.getElementById('co2-counter'); // Nieuw

let savedImage = null;

// ==========================================
// 3. FLUIDE FLOW LOGICA (Knoppen vooruit)
// ==========================================

btnStart.addEventListener('click', () => {
    screenStart.classList.remove('active');
    screenCamera.classList.add('active');
    btnBack.classList.remove('hidden');
});

btnCapture.addEventListener('click', () => {
    if (btnCapture.innerText === "Volgende") {
        screenCamera.classList.remove('active');
        screenScan.classList.add('active');
        startAIScan();
    } else {
        cameraInput.click();
    }
});

cameraInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        savedImage = URL.createObjectURL(file);
        cameraPreview.src = savedImage;
        btnCapture.innerText = "Volgende";
        btnCapture.style.backgroundColor = "#4CAF50"; 
        btnCapture.style.color = "#ffffff";
    }
});

btnToRecipe.addEventListener('click', () => {
    screenScan.classList.remove('active');
    screenRecipes.classList.add('active');
});

document.querySelectorAll('.btn-select-recipe').forEach((button) => {
    button.addEventListener('click', () => {
        screenRecipes.classList.remove('active');
        screenIngredientsList.classList.add('active');
    });
});

btnToCooking.addEventListener('click', () => {
    screenIngredientsList.classList.remove('active');
    screenCookingSteps.classList.add('active');
});

btnFinish.addEventListener('click', () => {
    screenCookingSteps.classList.remove('active');
    screenSuccess.classList.add('active');
    btnBack.classList.add('hidden'); 
    animateCounter(savingsCounter, 2.80, "€ ", true);
});

// Van Geldscherm naar CO2-scherm
btnSuccessNext.addEventListener('click', () => {
    screenSuccess.classList.remove('active');
    screenCo2Success.classList.add('active');
    // Start de CO2-teller tot 0,6 kg
    animateCounter(co2Counter, 0.6, "", false, " kg");
});

// DEFINITIEVE RESET: Terug naar het begin
btnFinalFinish.addEventListener('click', () => {
    screenCo2Success.classList.remove('active');
    screenStart.classList.add('active');
    
    // Reset alle variabelen en previews
    btnCapture.innerText = "Maak foto";
    btnCapture.style.backgroundColor = "#d1d5db";
    btnCapture.style.color = "#000000";
    cameraPreview.src = "img/keuken-placeholder.png";
    savedImage = null;
});

// ==========================================
// 4. FUNCTIES: AI SCAN & UNIVERSELE TELLER
// ==========================================
function startAIScan() {
    if (savedImage) {
        scanPreview.src = savedImage;
    }
    scanWrapper.classList.remove('scanned');
    setTimeout(() => {
        scanWrapper.classList.add('scanned');
    }, 3000); 
}

// Een verbeterde teller-functie die we voor beide schermen kunnen gebruiken
function animateCounter(element, target, prefix = "", isMoney = true, suffix = "") {
    let current = 0;
    const duration = 1500;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        current = progress * target;
        
        if (isMoney) {
            element.innerText = prefix + current.toFixed(2).replace('.', ',');
        } else {
            element.innerText = prefix + current.toFixed(1).replace('.', ',') + suffix;
        }

        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ==========================================
// 5. TERUGKNOP LOGICA
// ==========================================
btnBack.addEventListener('click', () => {
    if (screenCamera.classList.contains('active')) {
        screenCamera.classList.remove('active');
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    } 
    else if (screenScan.classList.contains('active')) {
        screenScan.classList.remove('active');
        screenCamera.classList.add('active');
    } 
    else if (screenRecipes.classList.contains('active')) {
        screenRecipes.classList.remove('active');
        screenScan.classList.add('active');
        startAIScan();
    } 
    else if (screenIngredientsList.classList.contains('active')) {
        screenIngredientsList.classList.remove('active');
        screenRecipes.classList.add('active');
    }
    else if (screenCookingSteps.classList.contains('active')) {
        screenCookingSteps.classList.remove('active');
        screenIngredientsList.classList.add('active');
    }
});