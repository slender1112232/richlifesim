const DAY_LENGTH_MS = 2000;
const DAYS_PER_MONTH = 30;
const MONTHS_PER_YEAR = 12;
const MAX_LOG_ENTRIES = 8;

const gameState = {
    age: 18,
    year: 1,
    month: 1,
    day: 1,
    daysElapsed: 0,
    cash: 1250,
    debt: 0,
    monthlyIncome: 900,
    monthlyExpenses: 650,
    monthlyCashflow: 250,
    health: 85,
    energy: 90,
    happiness: 60,
    reputation: 10,
    skills: {
        professional: 0,
        business: 0,
        finance: 0,
        social: 0,
        discipline: 0
    },
    isPaused: false,
    speed: 1,
    dayAccumulator: 0,
    eventLog: [],
    warnings: []
};

const elements = {};
let lastFrameTime = performance.now();

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function formatMoney(value) {
    const rounded = Math.round(value);
    return `$${rounded.toLocaleString()}`;
}

function formatSignedMoney(value) {
    const sign = value >= 0 ? '+' : '-';
    return `${sign}${formatMoney(Math.abs(value))}`;
}

function addEvent(message) {
    gameState.eventLog.unshift({
        date: `Y${gameState.year} M${gameState.month} D${gameState.day}`,
        message
    });
    gameState.eventLog = gameState.eventLog.slice(0, MAX_LOG_ENTRIES);
}

function cacheElements() {
    elements.balance = document.getElementById('balance');
    elements.healthFill = document.getElementById('health-fill');
    elements.happinessFill = document.getElementById('happiness-fill');
    elements.cashflowFill = document.getElementById('cashflow-fill');
    elements.energyFill = document.getElementById('energy-fill');
    elements.healthValue = document.getElementById('health-value');
    elements.happinessValue = document.getElementById('happiness-value');
    elements.cashflowValue = document.getElementById('cashflow-value');
    elements.energyValue = document.getElementById('energy-value');
    elements.timeLabel = document.getElementById('time-label');
    elements.cashflowLabel = document.getElementById('cashflow-label');
    elements.profileSummary = document.getElementById('profile-summary');
    elements.settlementMoney = document.getElementById('settlement-money');
    elements.settlementCashflow = document.getElementById('settlement-cashflow');
    elements.speedButtons = document.querySelectorAll('.speed-btn');
    elements.pauseBtn = document.getElementById('pause-btn');
}

function updateWarnings() {
    const warnings = [];

    if (gameState.cash < gameState.monthlyExpenses) {
        warnings.push({ type: 'cash', label: 'Cash Crisis' });
    }

    if (gameState.debt > Math.max(gameState.cash + gameState.monthlyIncome, 1)) {
        warnings.push({ type: 'debt', label: 'Debt Spiral' });
    }

    if (gameState.energy < 25 || gameState.happiness < 25) {
        warnings.push({ type: 'burnout', label: 'Burnout Risk' });
    }

    if (gameState.health < 35) {
        warnings.push({ type: 'health', label: 'Health Risk' });
    }

    gameState.warnings = warnings;
}

function hasCrisis() {
    return gameState.warnings.length > 0;
}

function processDailyTick() {
    gameState.daysElapsed += 1;
    gameState.day += 1;

    updateWarnings();

    gameState.energy = clamp(gameState.energy - 1, 0, 100);

    if (gameState.cash < gameState.monthlyExpenses) {
        gameState.happiness = clamp(gameState.happiness - 0.3, 0, 100);
    }

    if (gameState.energy < 25) {
        gameState.health = clamp(gameState.health - 0.2, 0, 100);
    }

    if (!hasCrisis() && gameState.energy < 40) {
        gameState.energy = clamp(gameState.energy + 0.5, 0, 100);
    }

    if (gameState.day > DAYS_PER_MONTH) {
        gameState.day = 1;
        gameState.month += 1;
        processMonthlySettlement();
    }

    if (gameState.month > MONTHS_PER_YEAR) {
        gameState.month = 1;
        gameState.year += 1;
        gameState.age += 1;
        addEvent(`Birthday reached: age ${gameState.age}.`);
    }

    updateWarnings();
}

function processMonthlySettlement() {
    const debtInterest = gameState.debt > 0 ? Math.ceil(gameState.debt * 0.03) : 0;

    gameState.cash += gameState.monthlyIncome;
    addEvent(`Salary received: ${formatMoney(gameState.monthlyIncome)}.`);

    gameState.cash -= gameState.monthlyExpenses;
    addEvent(`Monthly bills paid: ${formatMoney(gameState.monthlyExpenses)}.`);

    if (debtInterest > 0) {
        gameState.cash -= debtInterest;
        addEvent(`Debt interest charged: ${formatMoney(debtInterest)}.`);
    }

    if (gameState.cash < 0) {
        const deficit = Math.abs(gameState.cash);
        gameState.debt += deficit;
        gameState.cash = 0;
        addEvent(`Deficit converted into debt: ${formatMoney(deficit)}.`);
    }

    gameState.monthlyCashflow = gameState.monthlyIncome - gameState.monthlyExpenses - debtInterest;
    addEvent(`New month started: Y${gameState.year} M${gameState.month}.`);
}

function updateSpeedButtons() {
    elements.speedButtons.forEach((button) => {
        const buttonSpeed = Number(button.dataset.speed);
        const isActive = !gameState.isPaused && buttonSpeed === gameState.speed;
        button.classList.toggle('active', isActive);
    });

    if (elements.pauseBtn) {
        const icon = elements.pauseBtn.querySelector('i');
        if (icon) {
            icon.setAttribute('data-lucide', gameState.isPaused ? 'play' : 'pause');
        }
    }
}

function render() {
    elements.balance.textContent = formatMoney(gameState.cash);
    elements.healthFill.style.width = `${gameState.health}%`;
    elements.happinessFill.style.width = `${gameState.happiness}%`;
    elements.energyFill.style.width = `${gameState.energy}%`;
    elements.healthValue.textContent = Math.round(gameState.health);
    elements.happinessValue.textContent = Math.round(gameState.happiness);
    elements.energyValue.textContent = Math.round(gameState.energy);

    const cashflowScore = clamp(50 + gameState.monthlyCashflow / 10, 0, 100);
    elements.cashflowFill.style.width = `${cashflowScore}%`;
    elements.cashflowFill.classList.toggle('negative', gameState.monthlyCashflow < 0);
    elements.cashflowValue.textContent = formatSignedMoney(gameState.monthlyCashflow);

    elements.timeLabel.textContent = `Age ${gameState.age} • Y${gameState.year} M${gameState.month} D${gameState.day}`;
    elements.cashflowLabel.textContent = formatSignedMoney(gameState.monthlyCashflow);
    elements.profileSummary.textContent = `Age ${gameState.age} | Rep ${Math.round(gameState.reputation)} | Debt ${formatMoney(gameState.debt)}`;
    elements.settlementMoney.textContent = `Income ${formatMoney(gameState.monthlyIncome)} | Expenses ${formatMoney(gameState.monthlyExpenses)} | Debt ${formatMoney(gameState.debt)}`;
    elements.settlementCashflow.textContent = formatSignedMoney(gameState.monthlyCashflow);
    elements.settlementCashflow.classList.toggle('danger-text', gameState.monthlyCashflow < 0);

    updateSpeedButtons();

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function gameLoop(currentTime) {
    const delta = currentTime - lastFrameTime;
    lastFrameTime = currentTime;

    if (!gameState.isPaused) {
        gameState.dayAccumulator += delta * gameState.speed;
        let didProcessTick = false;

        while (gameState.dayAccumulator >= DAY_LENGTH_MS) {
            gameState.dayAccumulator -= DAY_LENGTH_MS;
            processDailyTick();
            didProcessTick = true;
        }

        if (didProcessTick) {
            render();
        }
    }

    requestAnimationFrame(gameLoop);
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');

    navItems.forEach((item) => {
        item.addEventListener('click', () => {
            const targetView = item.getAttribute('data-view');

            navItems.forEach((navItem) => navItem.classList.remove('active'));
            item.classList.add('active');

            views.forEach((view) => {
                view.classList.remove('active');
                if (view.id === `view-${targetView}`) {
                    view.classList.add('active');
                    view.style.animation = 'none';
                    view.offsetHeight;
                    view.style.animation = null;
                }
            });

            if (window.navigator.vibrate) {
                window.navigator.vibrate(10);
            }
        });
    });
}

function setupSpeedControls() {
    elements.speedButtons.forEach((button) => {
        button.addEventListener('click', () => {
            gameState.speed = Number(button.dataset.speed);
            gameState.isPaused = false;
            addEvent(`Speed set to ${gameState.speed}x.`);
            render();
        });
    });

    if (elements.pauseBtn) {
        elements.pauseBtn.addEventListener('click', () => {
            gameState.isPaused = !gameState.isPaused;
            addEvent(gameState.isPaused ? 'Simulation paused.' : 'Simulation resumed.');
            render();
        });
    }
}

function setupComingSoonButtons() {
    document.querySelectorAll('[data-coming-soon]').forEach((button) => {
        button.addEventListener('click', () => {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 100);

            addEvent(button.dataset.comingSoon);
            render();

            if (window.navigator.vibrate) {
                window.navigator.vibrate(15);
            }
        });
    });
}

function init() {
    cacheElements();
    setupNavigation();
    setupSpeedControls();
    setupComingSoonButtons();
    addEvent('Realtime simulation initialized.');
    render();
    requestAnimationFrame(gameLoop);
}

init();
