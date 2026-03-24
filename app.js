const { APP_DATA } = window;

const DAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
const SLOT_LABELS = ['Desayuno', 'Almuerzo', 'Cena', 'Snack'];
const SLOT_EMOJI = { Desayuno: '☀️', Almuerzo: '🌿', Cena: '🌙', Snack: '🍎' };
const STORAGE_KEYS = {
    prefs: 'ag-prefs',
    checked: 'ag-checked',
    pantry: 'ag-pantry',
    engine: 'ag-engine',
    pinnedWeeks: 'ag-pinned-weeks'
};

const refs = {
    activeWeekLabel: document.getElementById('active-week-label'),
    todayCard: document.getElementById('today-card'),
    typeFilters: document.getElementById('type-filters'),
    recipesGrid: document.getElementById('recipes-grid'),
    recipeSpotlight: document.getElementById('recipe-spotlight'),
    weekTabs: document.getElementById('week-tabs'),
    weekSummary: document.getElementById('week-summary'),
    daysGrid: document.getElementById('days-grid'),
    shoppingWeekTabs: document.getElementById('shopping-week-tabs'),
    shoppingGrid: document.getElementById('shopping-grid'),
    clearChecked: document.getElementById('clear-checked'),
    preferencesForm: document.getElementById('preferences-form'),
    preferencesOutput: document.getElementById('preferences-output'),
    engineForm: document.getElementById('engine-form'),
    pantryGrid: document.getElementById('pantry-grid'),
    pantrySelectBasics: document.getElementById('pantry-select-basics'),
    pantryClear: document.getElementById('pantry-clear'),
    runToday: document.getElementById('run-today'),
    runWeek: document.getElementById('run-week'),
    pinWeek: document.getElementById('pin-week'),
    smartTodayResults: document.getElementById('smart-today-results'),
    smartWeekResults: document.getElementById('smart-week-results')
};

const pantryCatalog = buildPantryCatalog();
const pantryBasics = buildPantryBasics();

const state = {
    type: 'Todos',
    selectedRecipeId: APP_DATA.recipes[0].id,
    selectedWeekIndex: 0,
    selectedShoppingWeekIndex: 0,
    generatedWeekPlan: null,
    pinnedWeekPlans: loadPinnedWeekPlans(),
    todayRecommendations: null,
    checkedItems: loadCheckedItems(),
    pantryItems: loadPantryItems(),
    preferences: loadPreferences(),
    engine: loadEngineSettings()
};

function loadPreferences() {
    const fallback = { goal: 'comerSano', people: '2' };
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.prefs);
        return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
    } catch {
        return fallback;
    }
}

function savePreferences() {
    localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(state.preferences));
}

function loadCheckedItems() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.checked);
        return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
        return new Set();
    }
}

function saveCheckedItems() {
    localStorage.setItem(STORAGE_KEYS.checked, JSON.stringify([...state.checkedItems]));
}

function loadPantryItems() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.pantry);
        return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
        return new Set();
    }
}

function savePantryItems() {
    localStorage.setItem(STORAGE_KEYS.pantry, JSON.stringify([...state.pantryItems]));
}

function loadEngineSettings() {
    const fallback = { ...APP_DATA.engineConfig.defaults };
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.engine);
        return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
    } catch {
        return fallback;
    }
}

function saveEngineSettings() {
    localStorage.setItem(STORAGE_KEYS.engine, JSON.stringify(state.engine));
}

function loadPinnedWeekPlans() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.pinnedWeeks);
        return saved ? JSON.parse(saved) : {};
    } catch {
        return {};
    }
}

function savePinnedWeekPlans() {
    localStorage.setItem(STORAGE_KEYS.pinnedWeeks, JSON.stringify(state.pinnedWeekPlans));
}

function serializePlanDays(days) {
    return days.map((day) => ({
        day: day.day,
        slots: day.slots.map((slot) => ({
            slot: slot.slot,
            recipeId: slot.recipe?.id || null
        }))
    }));
}

function deserializePlanDays(serializedDays) {
    return serializedDays.map((day) => ({
        day: day.day,
        slots: day.slots.map((slot) => ({
            slot: slot.slot,
            recipe: slot.recipeId ? APP_DATA.recipes.find((recipe) => recipe.id === slot.recipeId) || null : null,
            score: 0
        }))
    }));
}

function getPinnedPlanForWeek(weekIndex) {
    const serialized = state.pinnedWeekPlans[String(weekIndex)];
    if (!serialized || !Array.isArray(serialized)) {
        return null;
    }

    return deserializePlanDays(serialized);
}

function getTodayName() {
    return DAYS_ES[new Date().getDay()];
}

function normalizeText(value) {
    return value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function parseMinutes(timeLabel) {
    const match = String(timeLabel).match(/\d+/);
    return match ? Number(match[0]) : 999;
}

function getRecipeMinutes(recipe) {
    return parseMinutes(recipe.time);
}

function getProteinFamily(recipe) {
    const joined = normalizeText(recipe.ingredients.join(' '));

    if (joined.includes('salmon') || joined.includes('atun') || joined.includes('tilapia') || joined.includes('bacalao') || joined.includes('camarones')) {
        return 'marino';
    }

    if (joined.includes('pollo') || joined.includes('pavo')) {
        return 'ave';
    }

    if (joined.includes('res')) {
        return 'res';
    }

    if (joined.includes('tofu') || joined.includes('tempeh')) {
        return 'vegetal';
    }

    if (joined.includes('huevo')) {
        return 'huevo';
    }

    if (joined.includes('lentejas') || joined.includes('frijoles') || joined.includes('garbanzos')) {
        return 'legumbre';
    }

    return 'mixto';
}

function getRecipeCoverage(recipe) {
    const normalized = recipe.ingredients.map((item) => normalizeText(item));
    const unique = [...new Set(normalized)];

    if (unique.length === 0) {
        return 0;
    }

    const matched = unique.filter((item) => state.pantryItems.has(item)).length;
    return matched / unique.length;
}

function getGoalBoost(recipe) {
    const weights = APP_DATA.engineConfig.goalWeights[state.preferences.goal] || APP_DATA.engineConfig.goalWeights.comerSano;
    const focusSet = new Set(recipe.focus || []);

    let score = 0;
    if (focusSet.has('Ligero')) score += weights.ligero;
    if (focusSet.has('Vegetal')) score += weights.vegetal;
    if (focusSet.has('Alta saciedad')) score += weights.saciedad;
    if (focusSet.has('Omega-3')) score += weights.omega3;
    if (focusSet.has('Batch cooking')) score += weights.batch;

    return score;
}

function createUsageContext() {
    return {
        recipeUsage: new Map(),
        proteinUsage: new Map(),
        maxRecipeRepeats: Number(state.engine.maxRecipeRepeats),
        maxProteinRepeats: Number(state.engine.maxProteinRepeats),
        maxMinutes: Number(state.engine.maxMinutes),
        minPantryMatch: Number(state.engine.minPantryMatch)
    };
}

function updateUsageContext(context, recipe) {
    const protein = getProteinFamily(recipe);
    context.recipeUsage.set(recipe.id, (context.recipeUsage.get(recipe.id) || 0) + 1);
    context.proteinUsage.set(protein, (context.proteinUsage.get(protein) || 0) + 1);
}

function canUseRecipe(recipe, context) {
    const coverage = getRecipeCoverage(recipe);
    const minutes = getRecipeMinutes(recipe);
    const protein = getProteinFamily(recipe);
    const recipeCount = context.recipeUsage.get(recipe.id) || 0;
    const proteinCount = context.proteinUsage.get(protein) || 0;

    if (minutes > context.maxMinutes) return false;
    if (coverage < context.minPantryMatch) return false;
    if (recipeCount >= context.maxRecipeRepeats) return false;
    if (proteinCount >= context.maxProteinRepeats) return false;
    return true;
}

function scoreRecipe(recipe, context) {
    const coverage = getRecipeCoverage(recipe);
    const minutes = getRecipeMinutes(recipe);
    const recipeCount = context.recipeUsage.get(recipe.id) || 0;
    const proteinCount = context.proteinUsage.get(getProteinFamily(recipe)) || 0;
    const goalBoost = getGoalBoost(recipe);

    const coverageScore = coverage * 5;
    const timeScore = (context.maxMinutes - minutes) * 0.08;
    const repetitionPenalty = recipeCount * 1.8 + proteinCount * 0.75;

    return coverageScore + goalBoost + timeScore - repetitionPenalty;
}

function collectCandidates(slotType, context, limit) {
    return APP_DATA.recipes
        .filter((recipe) => recipe.type === slotType)
        .filter((recipe) => canUseRecipe(recipe, context))
        .map((recipe) => ({
            recipe,
            score: scoreRecipe(recipe, context),
            coverage: getRecipeCoverage(recipe),
            minutes: getRecipeMinutes(recipe)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}

function getFallbackRecipe(slotType) {
    return APP_DATA.recipes
        .filter((recipe) => recipe.type === slotType)
        .sort((a, b) => getRecipeMinutes(a) - getRecipeMinutes(b))[0] || null;
}

function findRecipeByName(name) {
    return APP_DATA.recipes.find((recipe) => recipe.name === name) || null;
}

function renderTodayCard() {
    const todayLabel = getTodayName();
    const week = APP_DATA.weeks[state.selectedWeekIndex];

    if (refs.activeWeekLabel) {
        refs.activeWeekLabel.textContent = week.label;
    }

    const activeDays = getActiveWeekDays();
    const todayData = activeDays.find((d) => normalizeText(d.day) === normalizeText(todayLabel));
    const todayComputed = state.todayRecommendations && state.todayRecommendations.weekIndex === state.selectedWeekIndex
        ? state.todayRecommendations.data
        : null;

    if ((!todayData && !todayComputed) || !refs.todayCard) {
        return;
    }

    const slots = todayComputed
        ? todayComputed.map((entry) => ({
            emoji: SLOT_EMOJI[entry.slot],
            label: entry.slot,
            value: entry.candidates[0]?.recipe?.name || 'Sin receta'
        }))
        : [
            { emoji: '☀️', label: 'Desayuno', value: todayData.breakfast },
            { emoji: '🌿', label: 'Almuerzo', value: todayData.lunch },
            { emoji: '🌙', label: 'Cena', value: todayData.dinner },
            { emoji: '🍎', label: 'Snack', value: todayData.snack }
        ];

    refs.todayCard.innerHTML = `
        <div class="today-header">
            <p class="panel-label">Hoy es ${todayLabel}</p>
            <h2>${week.label}</h2>
            <p class="recipe-meta">${todayComputed ? 'Modo sugerido por motor acotado.' : 'Modo plan semanal activo.'}</p>
        </div>
        <ul class="today-slots">
            ${slots.map((s) => `
                <li class="today-slot">
                    <span class="today-emoji">${s.emoji}</span>
                    <div>
                        <span class="slot-label">${s.label}</span>
                        <strong>${s.value}</strong>
                    </div>
                </li>
            `).join('')}
        </ul>
        <a class="button button-primary today-cta" href="#planner">Ver toda la semana</a>
    `;
}

function createFilterButtons(container, items, currentValue, onClick) {
    if (!container) return;

    container.innerHTML = items.map((item) => `
        <button
            type="button"
            class="filter-chip${item === currentValue ? ' active' : ''}"
            data-filter="${item}"
        >
            ${item}
        </button>
    `).join('');

    container.querySelectorAll('button').forEach((button) => {
        button.addEventListener('click', () => onClick(button.dataset.filter));
    });
}

function getFilteredRecipes() {
    return APP_DATA.recipes.filter((recipe) => {
        const matchesType = state.type === 'Todos' || recipe.type === state.type;
        return matchesType;
    });
}

function ensureSelectedRecipe(filteredRecipes) {
    if (!filteredRecipes.some((recipe) => recipe.id === state.selectedRecipeId)) {
        state.selectedRecipeId = filteredRecipes[0]?.id ?? APP_DATA.recipes[0].id;
    }
}

function renderRecipeFilters() {
    createFilterButtons(refs.typeFilters, APP_DATA.recipeTypes, state.type, (value) => {
        state.type = value;
        renderRecipesSection();
    });
}

function renderRecipesSection() {
    const filteredRecipes = getFilteredRecipes();
    ensureSelectedRecipe(filteredRecipes);
    renderRecipeFilters();

    if (!refs.recipesGrid) return;

    refs.recipesGrid.innerHTML = filteredRecipes.map((recipe) => `
        <article class="recipe-card${recipe.id === state.selectedRecipeId ? ' active' : ''}" data-recipe-id="${recipe.id}">
            <div class="recipe-topline">
                <span class="tag">${recipe.type}</span>
                <span class="inline-badge">⏱ ${recipe.time}</span>
            </div>
            <h3>${recipe.name}</h3>
            <p class="recipe-meta">${recipe.description}</p>
        </article>
    `).join('');

    refs.recipesGrid.querySelectorAll('[data-recipe-id]').forEach((card) => {
        card.addEventListener('click', () => {
            state.selectedRecipeId = card.dataset.recipeId;
            renderRecipesSection();
        });
    });

    renderSpotlight();
}

function renderSpotlight() {
    if (!refs.recipeSpotlight) return;

    const recipe = APP_DATA.recipes.find((item) => item.id === state.selectedRecipeId) ?? APP_DATA.recipes[0];
    const coveragePct = Math.round(getRecipeCoverage(recipe) * 100);

    refs.recipeSpotlight.innerHTML = `
        <p class="recipe-label">${recipe.type} · ⏱ ${recipe.time}</p>
        <h3>${recipe.name}</h3>
        <p class="recipe-meta">${recipe.benefit}</p>

        <div class="spotlight-section">
            <div class="spotlight-tags">
                <span class="tag">${recipe.type}</span>
                <span class="inline-badge">${recipe.time}</span>
                <span class="inline-badge">Despensa ${coveragePct}%</span>
            </div>
        </div>

        <div class="spotlight-section">
            <strong>Ingredientes clave</strong>
            <ul class="spotlight-list">
                ${recipe.ingredients.map((ingredient) => `<li>${ingredient}</li>`).join('')}
            </ul>
        </div>

        <div class="spotlight-section">
            <strong>Logica de preparacion</strong>
            <p class="recipe-meta">${recipe.batch}</p>
        </div>

        <div class="spotlight-section">
            <strong>Variaciones sugeridas</strong>
            <ul class="spotlight-list">
                ${recipe.variations.map((variation) => `<li>${variation}</li>`).join('')}
            </ul>
        </div>
    `;
}

function renderWeekTabs() {
    if (!refs.weekTabs) return;

    refs.weekTabs.innerHTML = APP_DATA.weeks.map((week, index) => `
        <button type="button" class="week-tab${index === state.selectedWeekIndex ? ' active' : ''}" data-week-index="${index}">
            ${week.label}
        </button>
    `).join('');

    refs.weekTabs.querySelectorAll('[data-week-index]').forEach((button) => {
        button.addEventListener('click', () => {
            state.selectedWeekIndex = Number(button.dataset.weekIndex);
            renderPlanner();
            renderTodayCard();
        });
    });
}

function generatedDayToFlat(dayPlan) {
    const slotMap = new Map(dayPlan.slots.map((slot) => [slot.slot, slot.recipe?.name || 'Sin receta']));
    return {
        day: dayPlan.day,
        breakfast: slotMap.get('Desayuno') || 'Sin receta',
        lunch: slotMap.get('Almuerzo') || 'Sin receta',
        dinner: slotMap.get('Cena') || 'Sin receta',
        snack: slotMap.get('Snack') || 'Sin receta'
    };
}

function getDerivedPlanForWeek(weekIndex) {
    if (state.generatedWeekPlan && state.generatedWeekPlan.weekIndex === weekIndex) {
        return { mode: 'generated', days: state.generatedWeekPlan.days };
    }

    const pinned = getPinnedPlanForWeek(weekIndex);
    if (pinned) {
        return { mode: 'pinned', days: pinned };
    }

    return { mode: 'base', days: null };
}

function getActiveWeekDays() {
    const derived = getDerivedPlanForWeek(state.selectedWeekIndex);
    if (derived.days) {
        return derived.days.map(generatedDayToFlat);
    }

    return APP_DATA.weeks[state.selectedWeekIndex].days;
}

function renderWeekSummary() {
    if (!refs.weekSummary) return;

    const week = APP_DATA.weeks[state.selectedWeekIndex];
    const derived = getDerivedPlanForWeek(state.selectedWeekIndex);
    refs.weekSummary.innerHTML = `
        <div>
            <p class="week-theme">${week.theme}</p>
            <h3>${week.label}</h3>
            <p class="section-intro compact">${week.description}</p>
        </div>
        <div class="week-highlights">
            <article>
                <strong>🛍️ Prepara el domingo</strong>
                <p>${week.batchCooking}</p>
            </article>
            <article>
                <strong>🔄 Si os aburris</strong>
                <p>${week.swaps.join('. ')}</p>
            </article>
            <article>
                <strong>🧠 Cruce logico activo</strong>
                <p>${derived.mode === 'generated' ? 'Esta semana usa el plan auto-generado y su compra derivada.' : derived.mode === 'pinned' ? 'Esta semana usa una version fijada previamente.' : 'Pulsa "Semana automatica" para cruzar plan y compra en tiempo real.'}</p>
            </article>
        </div>
    `;
}

function renderDayCard(day) {
    const isToday = normalizeText(day.day) === normalizeText(getTodayName());
    const slots = [
        { label: 'Desayuno', value: day.breakfast },
        { label: 'Almuerzo', value: day.lunch },
        { label: 'Cena', value: day.dinner },
        { label: 'Snack', value: day.snack }
    ];

    return `
        <article class="day-card${isToday ? ' day-card--today' : ''}">
            <header class="day-header">
                <h3>${day.day}${isToday ? ' <span class="today-badge">hoy</span>' : ''}</h3>
            </header>
            <ul class="slot-list">
                ${slots.map((slot) => `
                    <li>
                        <span class="slot-label">${SLOT_EMOJI[slot.label]} ${slot.label}</span>
                        <strong>${slot.value}</strong>
                    </li>
                `).join('')}
            </ul>
        </article>
    `;
}

function renderDays() {
    if (!refs.daysGrid) return;
    refs.daysGrid.innerHTML = getActiveWeekDays().map(renderDayCard).join('');
}

function renderPlanner() {
    renderWeekTabs();
    renderWeekSummary();
    renderDays();
}

function shoppingKey(weekIdx, catName, itemName) {
    return `w${weekIdx}::${catName}::${itemName}`;
}

function peopleNote() {
    if (state.preferences.people === '1') return 'Cantidades para 1 persona.';
    if (state.preferences.people === '4') return 'Para 3-4 personas, duplica cantidades.';
    return 'Cantidades orientativas para 2 personas.';
}

function renderShoppingWeekTabs() {
    if (!refs.shoppingWeekTabs) return;

    refs.shoppingWeekTabs.innerHTML = APP_DATA.weeks.map((week, i) => `
        <button type="button" class="filter-chip${i === state.selectedShoppingWeekIndex ? ' active' : ''}" data-shopping-week="${i}">
            ${week.label}
        </button>
    `).join('');

    refs.shoppingWeekTabs.querySelectorAll('[data-shopping-week]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.selectedShoppingWeekIndex = Number(btn.dataset.shoppingWeek);
            renderShoppingList();
        });
    });
}

function buildShoppingListFromPlanDays(days, sourceLabel) {
    const missing = new Set();
    const available = new Set();

    days.forEach((day) => {
        day.slots.forEach((slot) => {
            if (!slot.recipe) return;

            slot.recipe.ingredients.forEach((ingredient) => {
                const normalized = normalizeText(ingredient);
                if (state.pantryItems.has(normalized)) {
                    available.add(ingredient);
                } else {
                    missing.add(ingredient);
                }
            });
        });
    });

    const toSorted = (setValue) => [...setValue].sort((a, b) => a.localeCompare(b, 'es'));
    const categories = [
        { name: '🧾 Faltantes de la semana generada', items: toSorted(missing) },
        { name: '✅ Ya disponible en despensa', items: toSorted(available) }
    ].filter((cat) => cat.items.length > 0);

    return {
        weekId: 'generated',
        sourceLabel,
        categories
    };
}

function getActiveShoppingList() {
    const derived = getDerivedPlanForWeek(state.selectedShoppingWeekIndex);
    if (derived.mode === 'generated' && derived.days) {
        return buildShoppingListFromPlanDays(derived.days, 'lista derivada del plan auto-generado');
    }

    if (derived.mode === 'pinned' && derived.days) {
        return buildShoppingListFromPlanDays(derived.days, 'lista derivada de semana fijada');
    }

    return {
        ...APP_DATA.shoppingListByWeek[state.selectedShoppingWeekIndex],
        sourceLabel: 'lista base del plan'
    };
}

function renderShoppingList() {
    if (!refs.shoppingGrid) return;

    renderShoppingWeekTabs();
    const list = getActiveShoppingList();
    const weekIdx = state.selectedShoppingWeekIndex;

    refs.shoppingGrid.innerHTML = `
        <p class="shopping-note">${peopleNote()} Marca lo que ya teneis en casa. Fuente: ${list.sourceLabel}.</p>
        ${list.categories.map((cat) => `
            <article class="shopping-category">
                <h3 class="shopping-cat-title">${cat.name}</h3>
                <ul class="shopping-items">
                    ${cat.items.map((item) => {
                        const key = shoppingKey(weekIdx, cat.name, item);
                        const checked = state.checkedItems.has(key);
                        return `
                            <li class="shopping-item${checked ? ' shopping-item--checked' : ''}">
                                <label>
                                    <input type="checkbox" data-key="${key}" ${checked ? 'checked' : ''}>
                                    <span>${item}</span>
                                </label>
                            </li>
                        `;
                    }).join('')}
                </ul>
            </article>
        `).join('')}
    `;

    refs.shoppingGrid.querySelectorAll('[data-key]').forEach((cb) => {
        cb.addEventListener('change', () => {
            if (cb.checked) {
                state.checkedItems.add(cb.dataset.key);
            } else {
                state.checkedItems.delete(cb.dataset.key);
            }

            saveCheckedItems();
            cb.closest('li')?.classList.toggle('shopping-item--checked', cb.checked);
        });
    });
}

function buildPantryCatalog() {
    const all = APP_DATA.recipes
        .flatMap((recipe) => recipe.ingredients)
        .map((item) => item.trim())
        .filter(Boolean);

    const unique = [...new Set(all.map((item) => normalizeText(item)))];
    const labelByNormalized = new Map();

    for (const raw of all) {
        const normalized = normalizeText(raw);
        if (!labelByNormalized.has(normalized)) {
            labelByNormalized.set(normalized, raw);
        }
    }

    return unique
        .map((normalized) => ({
            id: normalized,
            label: labelByNormalized.get(normalized) || normalized
        }))
        .sort((a, b) => a.label.localeCompare(b.label, 'es'));
}

function buildPantryBasics() {
    const counts = new Map();

    APP_DATA.recipes.forEach((recipe) => {
        recipe.ingredients.forEach((ingredient) => {
            const key = normalizeText(ingredient);
            counts.set(key, (counts.get(key) || 0) + 1);
        });
    });

    return [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([key]) => key);
}

function renderPantry() {
    if (!refs.pantryGrid) return;

    refs.pantryGrid.innerHTML = pantryCatalog.map((item) => {
        const checked = state.pantryItems.has(item.id);
        return `
            <label class="pantry-item${checked ? ' pantry-item--checked' : ''}">
                <input type="checkbox" data-pantry-id="${item.id}" ${checked ? 'checked' : ''}>
                <span>${item.label}</span>
            </label>
        `;
    }).join('');

    refs.pantryGrid.querySelectorAll('[data-pantry-id]').forEach((checkbox) => {
        checkbox.addEventListener('change', () => {
            const id = checkbox.dataset.pantryId;
            if (checkbox.checked) {
                state.pantryItems.add(id);
            } else {
                state.pantryItems.delete(id);
            }

            savePantryItems();
            checkbox.closest('.pantry-item')?.classList.toggle('pantry-item--checked', checkbox.checked);
            renderRecipesSection();
        });
    });
}

function syncPreferenceForm() {
    if (!refs.preferencesForm) return;

    refs.preferencesForm.goal.value = state.preferences.goal;
    refs.preferencesForm.people.value = state.preferences.people;
}

function syncEngineForm() {
    if (!refs.engineForm) return;

    refs.engineForm.maxMinutes.value = String(state.engine.maxMinutes);
    refs.engineForm.minPantryMatch.value = String(state.engine.minPantryMatch);
    refs.engineForm.maxRecipeRepeats.value = String(state.engine.maxRecipeRepeats);
    refs.engineForm.maxProteinRepeats.value = String(state.engine.maxProteinRepeats);
    refs.engineForm.optionsPerSlot.value = String(state.engine.optionsPerSlot);
}

function renderPreferencesOutput() {
    if (!refs.preferencesOutput) return;

    const profile = APP_DATA.goalProfiles[state.preferences.goal];
    const pNote = state.preferences.people === '1'
        ? 'Las cantidades del plan estan para una persona. Ajusta el batch cooking a la mitad.'
        : state.preferences.people === '4'
            ? 'Para 3-4 personas, dobla las cantidades de compra y los lotes del domingo.'
            : 'Las cantidades encajan bien para dos personas.';

    refs.preferencesOutput.innerHTML = `
        <p class="panel-label">Vuestro enfoque</p>
        <h3>${profile.title}</h3>
        <p>${profile.summary}</p>
        <div class="preferences-notes">
            ${profile.tips.map((tip) => `<article class="preferences-note">${tip}</article>`).join('')}
            <article class="preferences-note">👥 ${pNote}</article>
        </div>
    `;
}

function generateTodayRecommendations() {
    const context = createUsageContext();
    const limit = Math.max(2, Number(state.engine.optionsPerSlot));

    return SLOT_LABELS.map((slot) => {
        const candidates = collectCandidates(slot, context, limit);
        const fallback = getFallbackRecipe(slot);

        if (candidates.length === 0 && fallback) {
            return {
                slot,
                candidates: [{
                    recipe: fallback,
                    score: 0,
                    coverage: getRecipeCoverage(fallback),
                    minutes: getRecipeMinutes(fallback),
                    reason: 'Fallback por restricciones muy duras.'
                }]
            };
        }

        return {
            slot,
            candidates: candidates.map((candidate) => ({
                ...candidate,
                reason: `Despensa ${Math.round(candidate.coverage * 100)}% · ${candidate.minutes} min`
            }))
        };
    });
}

function generateWeeklyPlan() {
    const context = createUsageContext();
    const week = APP_DATA.weeks[state.selectedWeekIndex];
    const beamWidth = Math.max(2, Number(state.engine.optionsPerSlot));
    const days = week.days.map((day) => ({ day: day.day, slots: [] }));

    days.forEach((dayPlan) => {
        SLOT_LABELS.forEach((slot) => {
            const candidates = collectCandidates(slot, context, beamWidth);
            const chosen = candidates[0]?.recipe || getFallbackRecipe(slot);

            if (!chosen) {
                dayPlan.slots.push({ slot, recipe: null, score: 0 });
                return;
            }

            dayPlan.slots.push({ slot, recipe: chosen, score: scoreRecipe(chosen, context) });
            updateUsageContext(context, chosen);
        });
    });

    return days;
}

function buildMissingIngredients(plan) {
    const missing = new Set();

    plan.forEach((day) => {
        day.slots.forEach((slot) => {
            if (!slot.recipe) return;
            slot.recipe.ingredients.forEach((ingredient) => {
                const normalized = normalizeText(ingredient);
                if (!state.pantryItems.has(normalized)) {
                    missing.add(ingredient);
                }
            });
        });
    });

    return [...missing].sort((a, b) => a.localeCompare(b, 'es'));
}

function analyzePlanPatterns(plan) {
    const recipeCounts = new Map();
    const proteinCounts = new Map();
    let totalCoverage = 0;
    let totalSlots = 0;
    let hardestDay = { day: '-', minutes: 0 };

    plan.forEach((day) => {
        let dayMinutes = 0;

        day.slots.forEach((slot) => {
            if (!slot.recipe) return;

            const recipe = slot.recipe;
            const protein = getProteinFamily(recipe);
            const coverage = getRecipeCoverage(recipe);
            const minutes = getRecipeMinutes(recipe);

            recipeCounts.set(recipe.name, (recipeCounts.get(recipe.name) || 0) + 1);
            proteinCounts.set(protein, (proteinCounts.get(protein) || 0) + 1);

            totalCoverage += coverage;
            totalSlots += 1;
            dayMinutes += minutes;
        });

        if (dayMinutes > hardestDay.minutes) {
            hardestDay = { day: day.day, minutes: dayMinutes };
        }
    });

    const repeatedRecipes = [...recipeCounts.entries()]
        .filter(([, count]) => count > 1)
        .sort((a, b) => b[1] - a[1]);

    const topProteins = [...proteinCounts.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([protein, count]) => `${protein}: ${count}`)
        .join(' · ');

    return {
        avgCoverage: totalSlots ? Math.round((totalCoverage / totalSlots) * 100) : 0,
        repeatedRecipes,
        topProteins: topProteins || 'sin datos',
        hardestDay
    };
}

function renderTodayResults() {
    if (!refs.smartTodayResults) return;

    const data = generateTodayRecommendations();
    state.todayRecommendations = {
        weekIndex: state.selectedWeekIndex,
        data
    };
    renderTodayCard();

    refs.smartTodayResults.innerHTML = `
        <p class="panel-label">Recetas listas hoy</p>
        <h3>Top por franja</h3>
        <div class="engine-columns">
            ${data.map((block) => `
                <section class="engine-slot">
                    <h4>${SLOT_EMOJI[block.slot]} ${block.slot}</h4>
                    <ul>
                        ${block.candidates.slice(0, Number(state.engine.optionsPerSlot)).map((item) => `
                            <li>
                                <strong>${item.recipe.name}</strong>
                                <span>${item.reason}</span>
                            </li>
                        `).join('')}
                    </ul>
                </section>
            `).join('')}
        </div>
    `;
}

function renderWeekResults() {
    if (!refs.smartWeekResults) return;

    const plan = generateWeeklyPlan();
    state.generatedWeekPlan = { weekIndex: state.selectedWeekIndex, days: plan };
    const missing = buildMissingIngredients(plan);
    const patterns = analyzePlanPatterns(plan);

    state.selectedShoppingWeekIndex = state.selectedWeekIndex;
    renderPlanner();
    renderTodayCard();
    renderShoppingList();

    refs.smartWeekResults.innerHTML = `
        <p class="panel-label">Semana automatica</p>
        <h3>Plan acotado generado</h3>
        <div class="engine-week-list">
            ${plan.map((day) => `
                <article>
                    <strong>${day.day}</strong>
                    <p>${day.slots.map((slot) => `${SLOT_EMOJI[slot.slot]} ${slot.recipe ? slot.recipe.name : 'Sin receta'}`).join(' · ')}</p>
                </article>
            `).join('')}
        </div>
        <div class="engine-missing">
            <strong>Compra faltante estimada</strong>
            <p>${missing.length ? missing.join(', ') : 'No faltan ingredientes segun tu despensa.'}</p>
        </div>
        <div class="engine-patterns">
            <strong>Patrones detectados</strong>
            <p>Cobertura media de despensa: ${patterns.avgCoverage}%.</p>
            <p>Proteinas dominantes: ${patterns.topProteins}.</p>
            <p>Dia mas exigente: ${patterns.hardestDay.day} (${patterns.hardestDay.minutes} min acumulados).</p>
            <p>${patterns.repeatedRecipes.length ? `Recetas repetidas: ${patterns.repeatedRecipes.slice(0, 3).map(([name, count]) => `${name} x${count}`).join(', ')}.` : 'No hay repeticiones por encima del limite configurado.'}</p>
        </div>
    `;
}

function renderEnginePlaceholders() {
    if (refs.smartTodayResults) {
        refs.smartTodayResults.innerHTML = `
            <p class="panel-label">Recetas listas hoy</p>
            <h3>Pulsa "Recetas para hoy"</h3>
            <p class="recipe-meta">Te devolvera solo opciones dentro de tus limites de tiempo, despensa y variedad.</p>
        `;
    }

    if (refs.smartWeekResults) {
        refs.smartWeekResults.innerHTML = `
            <p class="panel-label">Semana automatica</p>
            <h3>Pulsa "Semana automatica"</h3>
            <p class="recipe-meta">Se genera con restricciones duras para evitar cruces infinitos.</p>
        `;
    }
}

function bindEvents() {
    refs.clearChecked?.addEventListener('click', () => {
        state.checkedItems.clear();
        saveCheckedItems();
        renderShoppingList();
    });

    refs.preferencesForm?.addEventListener('change', () => {
        const fd = new FormData(refs.preferencesForm);
        state.preferences = {
            goal: String(fd.get('goal')),
            people: String(fd.get('people'))
        };

        savePreferences();
        state.todayRecommendations = null;
        renderPreferencesOutput();
        renderRecipesSection();
        renderTodayCard();
        renderEnginePlaceholders();
    });

    refs.engineForm?.addEventListener('change', () => {
        const fd = new FormData(refs.engineForm);
        state.engine = {
            ...state.engine,
            maxMinutes: Number(fd.get('maxMinutes')),
            minPantryMatch: Number(fd.get('minPantryMatch')),
            maxRecipeRepeats: Number(fd.get('maxRecipeRepeats')),
            maxProteinRepeats: Number(fd.get('maxProteinRepeats')),
            optionsPerSlot: Number(fd.get('optionsPerSlot'))
        };

        state.generatedWeekPlan = null;
        state.todayRecommendations = null;

        saveEngineSettings();
        renderEnginePlaceholders();
        renderRecipesSection();
        renderPlanner();
        renderTodayCard();
        renderShoppingList();
    });

    refs.pantrySelectBasics?.addEventListener('click', () => {
        state.pantryItems = new Set(pantryBasics);
        state.generatedWeekPlan = null;
        state.todayRecommendations = null;
        savePantryItems();
        renderPantry();
        renderRecipesSection();
        renderEnginePlaceholders();
        renderPlanner();
        renderTodayCard();
        renderShoppingList();
    });

    refs.pantryClear?.addEventListener('click', () => {
        state.pantryItems.clear();
        state.generatedWeekPlan = null;
        state.todayRecommendations = null;
        savePantryItems();
        renderPantry();
        renderRecipesSection();
        renderEnginePlaceholders();
        renderPlanner();
        renderTodayCard();
        renderShoppingList();
    });

    refs.runToday?.addEventListener('click', () => {
        renderTodayResults();
    });

    refs.runWeek?.addEventListener('click', () => {
        renderWeekResults();
    });

    refs.pinWeek?.addEventListener('click', () => {
        if (!state.generatedWeekPlan || state.generatedWeekPlan.weekIndex !== state.selectedWeekIndex) {
            if (refs.smartWeekResults) {
                refs.smartWeekResults.insertAdjacentHTML('beforeend', '<p class="recipe-meta">Genera una semana automatica antes de fijarla.</p>');
            }
            return;
        }

        state.pinnedWeekPlans[String(state.selectedWeekIndex)] = serializePlanDays(state.generatedWeekPlan.days);
        savePinnedWeekPlans();
        renderPlanner();
        renderTodayCard();
        renderShoppingList();

        if (refs.smartWeekResults) {
            refs.smartWeekResults.insertAdjacentHTML('beforeend', '<p class="recipe-meta">Semana fijada y guardada correctamente.</p>');
        }
    });
}

function init() {
    syncPreferenceForm();
    syncEngineForm();
    renderTodayCard();
    renderRecipesSection();
    renderPlanner();
    renderShoppingList();
    renderPantry();
    renderPreferencesOutput();
    renderEnginePlaceholders();
    bindEvents();
}

init();
