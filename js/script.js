// ==========================================
// 1. NAVIGATIE & SCHERM ELEMENTEN
// ==========================================
const screenStart = document.getElementById('screen-start');
const screenDiet = document.getElementById('screen-diet');
const screenDislikes = document.getElementById('screen-dislikes');
const screenCamera = document.getElementById('screen-camera');
const screenScan = document.getElementById('screen-scan');
const screenRecipes = document.getElementById('screen-recipes');
const screenIngredientsList = document.getElementById('screen-ingredients-list');
const screenCookingSteps = document.getElementById('screen-cooking-steps');
const screenRating = document.getElementById('screen-rating');
const screenSuccess = document.getElementById('screen-success');
const screenCo2Success = document.getElementById('screen-co2-success');
const screenStats = document.getElementById('screen-stats');

const btnStart = document.getElementById('btn-start');
const btnToDislikes = document.getElementById('btn-to-dislikes');
const btnToCamera = document.getElementById('btn-to-camera');
const btnBack = document.getElementById('btn-back');
const btnProfile = document.getElementById('btn-profile'); 
const btnShowStats = document.getElementById('btn-show-stats'); 
const btnCloseStats = document.getElementById('btn-close-stats'); 
const btnToRecipe = document.getElementById('btn-to-recipe');
const btnToCooking = document.getElementById('btn-to-cooking');
const btnFinish = document.getElementById('btn-finish');
const btnSubmitRating = document.getElementById('btn-submit-rating');
const btnSuccessNext = document.getElementById('btn-success-next'); 
const btnFinalFinish = document.getElementById('btn-final-finish');

// ==========================================
// 2. CAMERA, SCAN, INPUT & RATING ELEMENTEN
// ==========================================
const btnCapture = document.getElementById('btn-capture');
const cameraInput = document.getElementById('camera-input');
const cameraPreview = document.getElementById('camera-preview');
const scanPreview = document.getElementById('scan-preview');
const scanWrapper = document.querySelector('.scan-wrapper');
const savingsCounter = document.getElementById('savings-counter');
const co2Counter = document.getElementById('co2-counter');

// Onboarding & Smaakvoorkeuren elementen
const dietButtons = document.querySelectorAll('.diet-opt-btn');
const dislikesPresetsContainer = document.getElementById('dislikes-presets');
const inputManualDislike = document.getElementById('input-manual-dislike');
const btnAddDislike = document.getElementById('btn-add-dislike');

// Handmatige ingrediënten elementen op Scherm 3
const ingredientsListContainer = document.getElementById('ingredients-list');
const inputManualIngredient = document.getElementById('input-manual-ingredient');
const btnAddIngredient = document.getElementById('btn-add-ingredient');

// Rating elementen
const stars = document.querySelectorAll('.star-btn');
const feedbackText = document.getElementById('feedback-text');
let currentRatingValue = 0;
let savedImage = null;

// Navigatie-geheugen voor profiel en statistieken knoppen
let previousActiveScreen = null; 
let isEditingFromProfileBtn = false;

// Gebruikersprofiel data-object
let userPreferences = {
    diet: 'none',
    dislikes: []
};

// Globale statistieken
let selectedRecipeTitle = "Romige spinazie-paprika pasta"; 
let appTotals = {
    totalMoney: 0.00,
    totalCo2: 0.0,
    cookedHistory: [] 
};

// ==========================================
// 3. TOP BAR BUTTONS LOGICA (Profiel & Statistieken Dashboard)
// ==========================================

// Profiel openen
btnProfile.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');
    if (activeScreen.id === 'screen-diet' || activeScreen.id === 'screen-dislikes' || activeScreen.id === 'screen-stats') return;

    previousActiveScreen = activeScreen;
    isEditingFromProfileBtn = true;

    activeScreen.classList.remove('active');
    // GEFIXT: classList toegevoegd zodat het scherm foutloos opent
    screenDiet.classList.add('active');
    btnBack.classList.remove('hidden');
    btnToCamera.innerText = "Instellingen opslaan";
});

// Statistieken dashboard openen via het grafiek-icoontje
btnShowStats.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');
    if (activeScreen.id === 'screen-diet' || activeScreen.id === 'screen-dislikes' || activeScreen.id === 'screen-stats') return;

    previousActiveScreen = activeScreen;

    // Bouw live het dashboard op met de nieuwste data
    updateStatsDashboardDisplay();

    activeScreen.classList.remove('active');
    screenStats.classList.add('active');
    btnBack.classList.remove('hidden');
});

// Statistieken sluiten
btnCloseStats.addEventListener('click', () => {
    screenStats.classList.remove('active');
    if (previousActiveScreen) {
        previousActiveScreen.classList.add('active');
        if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
    } else {
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    }
});

// ==========================================
// 4. FLUIDE FLOW LOGICA (Knoppen vooruit)
// ==========================================

// Scherm 1 -> Scherm 1b
btnStart.addEventListener('click', () => {
    isEditingFromProfileBtn = false;
    btnToCamera.innerText = "Profiel opslaan";
    screenStart.classList.remove('active');
    screenDiet.classList.add('active');
    btnBack.classList.remove('hidden');
});

// Scherm 1b -> Scherm 1c
btnToDislikes.addEventListener('click', () => {
    screenDiet.classList.remove('active');
    screenDislikes.classList.add('active');
});

// Scherm 1c -> Scherm 2
btnToCamera.addEventListener('click', () => {
    screenDislikes.classList.remove('active');
    if (isEditingFromProfileBtn && previousActiveScreen) {
        previousActiveScreen.classList.add('active');
        if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
    } else {
        screenCamera.classList.add('active');
    }
});

// Scherm 2 -> Scherm 3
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

// Scherm 3 -> Scherm 4
btnToRecipe.addEventListener('click', () => {
    screenScan.classList.remove('active');
    screenRecipes.classList.add('active');
});

// Scherm 4 -> Scherm 5
document.querySelectorAll('.btn-select-recipe').forEach((button) => {
    button.addEventListener('click', () => {
        selectedRecipeTitle = button.getAttribute('data-recipe-title') || "Lekkere maaltijd";
        screenRecipes.classList.remove('active');
        screenIngredientsList.classList.add('active');
    });
});

// Scherm 5 -> Scherm 6
btnToCooking.addEventListener('click', () => {
    screenIngredientsList.classList.remove('active');
    screenCookingSteps.classList.add('active');
});

// Scherm 6 -> Scherm 7
btnFinish.addEventListener('click', () => {
    screenCookingSteps.classList.remove('active');
    screenRating.classList.add('active');
    btnBack.classList.add('hidden'); 
});

// Scherm 7 -> Scherm 8
btnSubmitRating.addEventListener('click', () => {
    appTotals.totalMoney += 2.80;
    appTotals.totalCo2 += 0.6;
    appTotals.cookedHistory.push({
        title: selectedRecipeTitle,
        rating: currentRatingValue || 5 
    });

    screenRating.classList.remove('active');
    screenSuccess.classList.add('active');
    animateCounter(savingsCounter, 2.80, "€ ", true);
});

// Scherm 8 -> Scherm 9
btnSuccessNext.addEventListener('click', () => {
    screenSuccess.classList.remove('active');
    screenCo2Success.classList.add('active');
    animateCounter(co2Counter, 0.6, "", false, " kg");
});

// Scherm 9 -> Terug naar Scherm 1
btnFinalFinish.addEventListener('click', () => {
    screenCo2Success.classList.remove('active');
    screenStart.classList.add('active');
    
    btnCapture.innerText = "Maak foto";
    btnCapture.style.backgroundColor = "";
    btnCapture.style.color = "";
    cameraPreview.src = "img/keuken-placeholder.png";
    savedImage = null;

    inputManualIngredient.value = "";
    inputManualDislike.value = "";

    currentRatingValue = 0;
    feedbackText.value = "";
    stars.forEach(s => {
        s.classList.remove('active', 'fa-solid');
        s.classList.add('fa-regular');
    });
});

// ==========================================
// 5. FUNCTIE: UPDATE DASHBOARD DATA
// ==========================================
function updateStatsDashboardDisplay() {
    document.getElementById('total-money-saved').innerText = "€ " + appTotals.totalMoney.toFixed(2).replace('.', ',');
    document.getElementById('total-co2-saved').innerText = appTotals.totalCo2.toFixed(1).replace('.', ',') + " kg";

    const beerKratten = appTotals.totalMoney / 14.00;
    const festivalTickets = appTotals.totalMoney / 80.00;

    document.getElementById('conversion-beer').innerText = beerKratten.toFixed(1).replace('.', ',') + " kratten";
    document.getElementById('conversion-tickets').innerText = festivalTickets.toFixed(2).replace('.', ',') + " tickets";

    const historyContainer = document.getElementById('history-recipes-list');
    historyContainer.innerHTML = ""; 

    if (appTotals.cookedHistory.length === 0) {
        historyContainer.innerHTML = `<p class="empty-history-text">Je hebt nog geen gerechten gekookt met Chef Bram. Aan de slag!</p>`;
    } else {
        appTotals.cookedHistory.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.classList.add('history-item-card');

            let starsHtml = "";
            for (let i = 1; i <= 5; i++) {
                if (i <= item.rating) {
                    starsHtml += `<i class="fa-solid fa-star"></i>`;
                } else {
                    starsHtml += `<i class="fa-regular fa-star"></i>`;
                }
            }

            historyItem.innerHTML = `
                <span class="history-recipe-name">${item.title}</span>
                <div class="history-stars">${starsHtml}</div>
            `;
            historyContainer.appendChild(historyItem);
        });
    }
}

// ==========================================
// 6. INTERACTIE LOGICA: DIËTEN & DISLIKES
// ==========================================
dietButtons.forEach(button => {
    button.addEventListener('click', () => {
        dietButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        userPreferences.diet = button.getAttribute('data-diet');
    });
});

document.querySelectorAll('.dislike-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        chip.classList.toggle('selected');
        const value = chip.getAttribute('data-value');
        if (chip.classList.contains('selected')) {
            userPreferences.dislikes.push(value);
        } else {
            userPreferences.dislikes = userPreferences.dislikes.filter(item => item !== value);
        }
    });
});

function addManualDislike() {
    const textValue = inputManualDislike.value.trim().toLowerCase();
    if (textValue !== "") {
        if (!userPreferences.dislikes.includes(textValue)) {
            userPreferences.dislikes.push(textValue);
        }
        const newChip = document.createElement('span');
        newChip.classList.add('chip', 'dislike-chip', 'selected');
        newChip.innerText = inputManualDislike.value.trim();
        newChip.addEventListener('click', () => {
            newChip.remove();
            userPreferences.dislikes = userPreferences.dislikes.filter(item => item !== textValue);
        });
        dislikesPresetsContainer.appendChild(newChip);
        inputManualDislike.value = "";
        inputManualDislike.focus();
    }
}

btnAddDislike.addEventListener('click', addManualDislike);
inputManualDislike.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addManualDislike();
});

// ==========================================
// 7. LOGICA HANDMATIGE CHIPS TOEVOEGEN
// ==========================================
function addSingleIngredientChip() {
    const textValue = inputManualIngredient.value.trim();
    if (textValue !== "") {
        const newChip = document.createElement('span');
        newChip.classList.add('chip');
        newChip.innerText = textValue;
        ingredientsListContainer.appendChild(newChip);
        inputManualIngredient.value = "";
        inputManualIngredient.focus();
    }
}

btnAddIngredient.addEventListener('click', addSingleIngredientChip);
inputManualIngredient.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') addSingleIngredientChip();
});

// ==========================================
// 8. LOGICA INTERACTIEVE STERREN
// ==========================================
stars.forEach((star) => {
    star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-value'));
        currentRatingValue = rating;
        stars.forEach((s) => {
            const sValue = parseInt(s.getAttribute('data-value'));
            if (sValue <= rating) {
                s.classList.add('active', 'fa-solid');
                s.classList.remove('fa-regular');
            } else {
                s.classList.remove('active', 'fa-solid');
                s.classList.add('fa-regular');
            }
        });
    });
});

// ==========================================
// 9. FUNCTIES: AI SCAN & UNIVERSELE TELLER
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
// 10. TERUGKNOP LOGICA (Achteruit reizen)
// ==========================================
btnBack.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');

    if (activeScreen.id === 'screen-stats') {
        activeScreen.classList.remove('active');
        if (previousActiveScreen) {
            previousActiveScreen.classList.add('active');
            if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
        } else {
            screenStart.classList.add('active');
            btnBack.classList.add('hidden');
        }
        return;
    }

    if (isEditingFromProfileBtn && (activeScreen.id === 'screen-diet' || activeScreen.id === 'screen-dislikes')) {
        activeScreen.classList.remove('active');
        previousActiveScreen.classList.add('active');
        if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
        isEditingFromProfileBtn = false;
        return;
    }

    if (screenDiet.classList.contains('active')) {
        screenDiet.classList.remove('active');
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    }
    else if (screenDislikes.classList.contains('active')) {
        screenDislikes.classList.remove('active');
        screenDiet.classList.add('active');
    }
    else if (screenCamera.classList.contains('active')) {
        screenCamera.classList.remove('active');
        screenDislikes.classList.add('active');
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