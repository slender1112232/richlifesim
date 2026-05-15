const DAY_LENGTH_MS = 2000;
const DAYS_PER_MONTH = 30;
const MONTHS_PER_YEAR = 12;
const MAX_LOG_ENTRIES = 8;

const JOBS = [
    {
        id: 'part_time_worker',
        title: 'Part-time Worker',
        salary: 700,
        stress: 8,
        workload: 18,
        requirements: {}
    },
    {
        id: 'delivery_driver',
        title: 'Delivery Driver',
        salary: 950,
        stress: 14,
        workload: 24,
        requirements: {}
    },
    {
        id: 'junior_developer',
        title: 'Junior Developer',
        salary: 1800,
        stress: 18,
        workload: 28,
        requirements: { professional: 3 }
    }
];

const FREELANCE_JOBS = [
    { id: 'data_entry', title: 'Data Entry Batch', reward: 90, durationDays: 3, energyCost: 8, stress: 4, skill: 'discipline', skillGain: 0.15, reputationGain: 0.4, requirements: {} },
    { id: 'delivery_shift', title: 'Weekend Delivery Shift', reward: 140, durationDays: 2, energyCost: 14, stress: 8, skill: 'discipline', skillGain: 0.1, reputationGain: 0.3, requirements: {} },
    { id: 'tutoring', title: 'Tutoring Session Pack', reward: 220, durationDays: 4, energyCost: 12, stress: 7, skill: 'social', skillGain: 0.2, reputationGain: 0.8, requirements: { social: 1 } },
    { id: 'logo_design', title: 'Logo Design Contract', reward: 300, durationDays: 5, energyCost: 16, stress: 10, skill: 'professional', skillGain: 0.25, reputationGain: 1, requirements: { professional: 1 } },
    { id: 'coding_task', title: 'Fix Website Bug', reward: 450, durationDays: 6, energyCost: 20, stress: 14, skill: 'professional', skillGain: 0.35, reputationGain: 1.4, requirements: { professional: 3 } }
];

const INVESTMENTS = [
    { id: 'savings', title: 'Savings Account', price: 500, monthlyReturnRate: 0.003, passiveIncomeRate: 0.001, volatility: 0 },
    { id: 'index_fund', title: 'Index Fund', price: 1000, monthlyReturnRate: 0.006, passiveIncomeRate: 0.002, volatility: 0.01 },
    { id: 'stocks', title: 'Growth Stocks', price: 1200, monthlyReturnRate: 0.01, passiveIncomeRate: 0.001, volatility: 0.03 },
    { id: 'crypto', title: 'Crypto Basket', price: 800, monthlyReturnRate: 0.015, passiveIncomeRate: 0, volatility: 0.06 },
    { id: 'rental_property', title: 'Rental Apartment', price: 120000, monthlyReturnRate: 0.002, passiveIncomeRate: 0.006, volatility: 0.005, maxOwned: 1 }
];

const ITEMS = [
    { id: 'family_home', title: 'Family Home', cost: 0, monthlyCost: 250, health: -2, happiness: -2, reputation: -1, category: 'housing', exclusiveCategory: true },
    { id: 'shared_room', title: 'Shared Room', cost: 400, monthlyCost: 400, health: 0, happiness: 0, reputation: 0, category: 'housing', exclusiveCategory: true },
    { id: 'apartment', title: 'Small Apartment', cost: 1200, monthlyCost: 850, health: 3, happiness: 4, reputation: 2, category: 'housing', exclusiveCategory: true },
    { id: 'laptop', title: 'Work Laptop', cost: 800, monthlyCost: 0, professional: 0.5, category: 'tool' },
    { id: 'phone', title: 'Modern Phone', cost: 500, monthlyCost: 0, social: 0.3, category: 'tool' },
    { id: 'health_insurance', title: 'Health Insurance', cost: 150, monthlyCost: 150, health: 2, category: 'insurance' },
    { id: 'entertainment', title: 'Entertainment Plan', cost: 100, monthlyCost: 100, happiness: 4, category: 'lifestyle' }
];

const BUSINESSES = [
    { id: 'mini_mart', title: 'Mini Mart', startupCost: 8000, monthlyRevenue: 2800, monthlyBurn: 1900, stress: 22, skill: 'business', skillGain: 0.5 },
    { id: 'freelance_agency', title: 'Freelance Agency', startupCost: 5000, monthlyRevenue: 900, monthlyBurn: 550, stress: 10, skill: 'business', skillGain: 0.25 },
    { id: 'online_store', title: 'Online Store', startupCost: 2200, monthlyRevenue: 420, monthlyBurn: 260, stress: 6, skill: 'business', skillGain: 0.15 }
];

const SHOP_TYPES = [
    { id: 'local_shop', title: 'Local shop', openingCost: 4899, stage: 1, category: 'Local shop', capitalization: 4899, incomePerHour: 102.06 },
    { id: 'small_chain', title: 'A small chain of shops', openingCost: 12999, stage: 2, category: 'Small chain', capitalization: 12999, incomePerHour: 285.40 },
    { id: 'large_chain', title: 'Large chain of shops', openingCost: 54999, stage: 3, category: 'Large chain', capitalization: 54999, incomePerHour: 1240.75 }
];

const gameState = {
    age: 18,
    year: 1,
    month: 1,
    day: 1,
    daysElapsed: 0,
    cash: 15000,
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

gameState.currentJobId = null;
gameState.activeContracts = [];
gameState.portfolio = {};
gameState.ownedItems = ['family_home'];
gameState.activeBusinesses = [];
gameState.netWorth = 15000;
gameState.passiveIncome = 0;
gameState.businessProfit = 0;
gameState.retirementProgress = 0;
gameState.statusMessage = 'Ready';
gameState.activeBusinessPanel = 'business_home';
gameState.selectedBusinessCategory = null;
gameState.selectedShopTypeId = null;
gameState.miniMart = {
    isCreated: false,
    name: 'Mini Mart',
    shopTypeId: null,
    openingCost: 0,
    stage: 0,
    category: 'Shop',
    earningsAllTime: 0,
    capitalization: 0,
    incomePerHour: 0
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

function setText(element, text) {
    if (element) element.textContent = text;
}

function setWidth(element, value) {
    if (element) element.style.width = `${clamp(value, 0, 100)}%`;
}

function setHTML(element, html) {
    if (element) element.innerHTML = html;
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function findById(collection, id) {
    return collection.find((item) => item.id === id);
}

function getCurrentJob() {
    return findById(JOBS, gameState.currentJobId);
}

function getOwnedItems() {
    return gameState.ownedItems
        .map((itemId) => findById(ITEMS, itemId))
        .filter(Boolean);
}

function canMeetRequirements(requirements = {}) {
    return Object.entries(requirements).every(([skill, requiredValue]) => {
        return (gameState.skills[skill] || 0) >= requiredValue;
    });
}

function formatRequirements(requirements = {}) {
    const entries = Object.entries(requirements);
    if (!entries.length) return 'No requirement';

    return entries
        .map(([skill, requiredValue]) => `${skill} ${requiredValue}`)
        .join(', ');
}

function formatMissingRequirements(requirements = {}) {
    const missing = Object.entries(requirements).filter(([skill, requiredValue]) => {
        return (gameState.skills[skill] || 0) < requiredValue;
    });

    if (!missing.length) return '';
    return missing
        .map(([skill, requiredValue]) => `${skill} skill ${requiredValue}`)
        .join(', ');
}

function getRetirementProjection() {
    if (gameState.retirementProgress >= 100) return 'Financial Freedom';
    if (gameState.netWorth < 0 || gameState.monthlyCashflow < -250) return 'Broke Risk';
    if (gameState.passiveIncome > 0 || getPortfolioValue() > 0) return 'Investor Path';
    return 'Stable Worker';
}

function getShopType(shopTypeId = gameState.selectedShopTypeId) {
    return SHOP_TYPES.find((shopType) => shopType.id === shopTypeId) || SHOP_TYPES[0];
}

function getTotalBusinessIncomePerHour() {
    if (gameState.miniMart.isCreated) {
        return gameState.miniMart.incomePerHour;
    }
    return Math.max(0, gameState.businessProfit / 160);
}

function showStatus(message) {
    gameState.statusMessage = message;
    setText(elements.statusToast, message);
}

function getPortfolioValue() {
    return Object.entries(gameState.portfolio).reduce((total, [assetId, holding]) => {
        const asset = findById(INVESTMENTS, assetId);
        return total + (asset ? holding.value : 0);
    }, 0);
}

function getItemMonthlyCost() {
    return getOwnedItems().reduce((total, item) => total + item.monthlyCost, 0);
}

function getBusinessTotals() {
    return gameState.activeBusinesses.reduce((totals, activeBusiness) => {
        const business = findById(BUSINESSES, activeBusiness.id);
        if (!business) return totals;

        totals.revenue += business.monthlyRevenue;
        totals.burn += business.monthlyBurn;
        totals.profit += business.monthlyRevenue - business.monthlyBurn;
        return totals;
    }, { revenue: 0, burn: 0, profit: 0 });
}

function calculatePassiveIncome() {
    const investmentIncome = Object.entries(gameState.portfolio).reduce((total, [assetId, holding]) => {
        const asset = findById(INVESTMENTS, assetId);
        return total + (asset ? holding.value * asset.passiveIncomeRate : 0);
    }, 0);

    const businessTotals = getBusinessTotals();
    return Math.round(investmentIncome + Math.max(0, businessTotals.profit));
}

function recalculateDerivedValues() {
    const currentJob = getCurrentJob();
    const jobIncome = currentJob ? currentJob.salary : 0;
    const itemExpenses = getItemMonthlyCost();
    const businessTotals = getBusinessTotals();

    gameState.businessProfit = businessTotals.profit;
    gameState.passiveIncome = calculatePassiveIncome();
    gameState.monthlyIncome = Math.round(jobIncome + gameState.passiveIncome);
    gameState.monthlyExpenses = Math.round(400 + itemExpenses + Math.max(0, businessTotals.burn - businessTotals.revenue));
    gameState.netWorth = Math.round(gameState.cash + getPortfolioValue() - gameState.debt);
    gameState.monthlyCashflow = gameState.monthlyIncome - gameState.monthlyExpenses - (gameState.debt > 0 ? Math.ceil(gameState.debt * 0.03) : 0);
    gameState.retirementProgress = clamp((gameState.passiveIncome / Math.max(gameState.monthlyExpenses * 1.2, 1)) * 100, 0, 100);
}

function getGameSnapshot() {
    const currentJob = getCurrentJob();
    const businessTotals = getBusinessTotals();

    return {
        time: {
            age: gameState.age,
            year: gameState.year,
            month: gameState.month,
            day: gameState.day,
            daysElapsed: gameState.daysElapsed
        },
        money: {
            cash: Math.round(gameState.cash),
            debt: Math.round(gameState.debt),
            netWorth: Math.round(gameState.netWorth),
            monthlyIncome: Math.round(gameState.monthlyIncome),
            monthlyExpenses: Math.round(gameState.monthlyExpenses),
            monthlyCashflow: Math.round(gameState.monthlyCashflow),
            passiveIncome: Math.round(gameState.passiveIncome),
            portfolioValue: Math.round(getPortfolioValue()),
            businessProfit: Math.round(gameState.businessProfit)
        },
        stats: {
            health: Math.round(gameState.health),
            energy: Math.round(gameState.energy),
            happiness: Math.round(gameState.happiness),
            reputation: Math.round(gameState.reputation)
        },
        skills: { ...gameState.skills },
        earnings: {
            currentJob,
            activeContracts: gameState.activeContracts.map((contract) => ({ ...contract }))
        },
        investing: {
            portfolio: { ...gameState.portfolio }
        },
        items: {
            ownedItems: getOwnedItems()
        },
        business: {
            activeBusinesses: gameState.activeBusinesses.map((activeBusiness) => ({ ...activeBusiness })),
            totals: businessTotals
        },
        retirementProgress: Math.round(gameState.retirementProgress)
    };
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
    elements.appContainer = document.querySelector('.app-container');
    elements.healthFill = document.getElementById('health-fill');
    elements.happinessFill = document.getElementById('happiness-fill');
    elements.energyFill = document.getElementById('energy-fill');
    elements.reputationFill = document.getElementById('reputation-fill');
    elements.healthValue = document.getElementById('health-value');
    elements.happinessValue = document.getElementById('happiness-value');
    elements.energyValue = document.getElementById('energy-value');
    elements.reputationValue = document.getElementById('reputation-value');
    elements.timeLabel = document.getElementById('time-label');
    elements.cashflowLabel = document.getElementById('cashflow-label');
    elements.profileSummary = document.getElementById('profile-summary');
    elements.earningsRate = document.getElementById('earnings-rate');
    elements.portfolioValue = document.getElementById('portfolio-value');
    elements.totalExpenses = document.getElementById('total-expenses');
    elements.businessProfit = document.getElementById('business-profit');
    elements.retirementPercent = document.getElementById('retirement-percent');
    elements.retirementFill = document.getElementById('retirement-fill');
    elements.statusToast = document.getElementById('status-toast');
    elements.earningsSub = document.getElementById('earnings-sub');
    elements.investingSub = document.getElementById('investing-sub');
    elements.itemsSub = document.getElementById('items-sub');
    elements.businessSub = document.getElementById('business-sub');
    elements.endingProjection = document.getElementById('ending-projection');
    elements.mainJobsList = document.getElementById('main-jobs-list');
    elements.freelanceList = document.getElementById('freelance-list');
    elements.activeContractsList = document.getElementById('active-contracts-list');
    elements.investmentList = document.getElementById('investment-list');
    elements.realEstateList = document.getElementById('real-estate-list');
    elements.housingList = document.getElementById('housing-list');
    elements.toolsList = document.getElementById('tools-list');
    elements.insuranceList = document.getElementById('insurance-list');
    elements.lifestyleList = document.getElementById('lifestyle-list');
    elements.businessOverview = document.getElementById('business-overview');
    elements.businessList = document.getElementById('business-list');
    elements.miniMartPanel = document.getElementById('mini-mart-panel');
    elements.skillGrid = document.getElementById('skill-grid');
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

    processActiveContracts();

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
    recalculateDerivedValues();
    const debtInterest = gameState.debt > 0 ? Math.ceil(gameState.debt * 0.03) : 0;

    gameState.cash += gameState.monthlyIncome;
    addEvent(`Monthly income received: ${formatMoney(gameState.monthlyIncome)}.`);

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
    applyMonthlyInvestmentReturns();
    applyMonthlyBusinessSkill();
    recalculateDerivedValues();
    addEvent(`New month started: Y${gameState.year} M${gameState.month}.`);
}

function applyJob(jobId) {
    const job = findById(JOBS, jobId);
    if (!job) return { ok: false, message: 'Job not found.' };
    if (!canMeetRequirements(job.requirements)) {
        const missing = formatMissingRequirements(job.requirements);
        addEvent(`Could not apply for ${job.title}: missing ${missing}.`);
        render();
        return { ok: false, message: `Missing ${missing}.` };
    }

    gameState.currentJobId = job.id;
    gameState.reputation = clamp(gameState.reputation + 0.5, 0, 100);
    recalculateDerivedValues();
    addEvent(`Started main job: ${job.title}.`);
    render();
    return { ok: true, message: `Started ${job.title}.` };
}

function acceptContract(contractId) {
    const contract = findById(FREELANCE_JOBS, contractId);
    if (!contract) return { ok: false, message: 'Contract not found.' };
    if (!canMeetRequirements(contract.requirements)) {
        const missing = formatMissingRequirements(contract.requirements);
        addEvent(`Could not accept ${contract.title}: missing ${missing}.`);
        render();
        return { ok: false, message: `Missing ${missing}.` };
    }
    if (gameState.activeContracts.some((activeContract) => activeContract.id === contract.id)) {
        return { ok: false, message: 'Contract already active.' };
    }
    if (gameState.energy < contract.energyCost) {
        addEvent(`Too tired to accept ${contract.title}.`);
        render();
        return { ok: false, message: 'Not enough energy.' };
    }

    gameState.energy = clamp(gameState.energy - contract.energyCost, 0, 100);
    gameState.happiness = clamp(gameState.happiness - contract.stress * 0.15, 0, 100);
    gameState.activeContracts.push({
        ...contract,
        remainingDays: contract.durationDays
    });
    addEvent(`Accepted freelance contract: ${contract.title}.`);
    render();
    return { ok: true, message: `Accepted ${contract.title}.` };
}

function buyInvestment(assetId) {
    const asset = findById(INVESTMENTS, assetId);
    if (!asset) return { ok: false, message: 'Asset not found.' };
    const currentHolding = gameState.portfolio[asset.id];
    if (asset.maxOwned && currentHolding && currentHolding.units >= asset.maxOwned) {
        return { ok: false, message: 'Ownership limit reached.' };
    }
    if (gameState.cash < asset.price) {
        addEvent(`Not enough cash to buy ${asset.title}.`);
        render();
        return { ok: false, message: 'Not enough cash.' };
    }

    gameState.cash -= asset.price;
    if (!gameState.portfolio[asset.id]) {
        gameState.portfolio[asset.id] = { units: 0, value: 0, costBasis: 0 };
    }
    gameState.portfolio[asset.id].units += 1;
    gameState.portfolio[asset.id].value += asset.price;
    gameState.portfolio[asset.id].costBasis += asset.price;

    recalculateDerivedValues();
    addEvent(`Bought investment: ${asset.title}.`);
    render();
    return { ok: true, message: `Bought ${asset.title}.` };
}

function sellInvestment(assetId) {
    const asset = findById(INVESTMENTS, assetId);
    const holding = gameState.portfolio[assetId];
    if (!asset || !holding || holding.units <= 0) {
        return { ok: false, message: 'No holding to sell.' };
    }

    const unitValue = Math.round(holding.value / holding.units);
    gameState.cash += unitValue;
    holding.units -= 1;
    holding.value -= unitValue;
    holding.costBasis = Math.max(0, holding.costBasis - asset.price);

    if (holding.units <= 0) {
        delete gameState.portfolio[assetId];
    }

    recalculateDerivedValues();
    addEvent(`Sold investment: ${asset.title} for ${formatMoney(unitValue)}.`);
    render();
    return { ok: true, message: `Sold ${asset.title}.` };
}

function buyItem(itemId) {
    const item = findById(ITEMS, itemId);
    if (!item) return { ok: false, message: 'Item not found.' };
    if (!item.exclusiveCategory && gameState.ownedItems.includes(item.id)) {
        return { ok: false, message: 'Item already owned.' };
    }
    if (gameState.cash < item.cost) {
        addEvent(`Not enough cash to buy ${item.title}.`);
        render();
        return { ok: false, message: 'Not enough cash.' };
    }

    if (item.exclusiveCategory) {
        gameState.ownedItems = gameState.ownedItems.filter((ownedItemId) => {
            const ownedItem = findById(ITEMS, ownedItemId);
            return !ownedItem || ownedItem.category !== item.category;
        });
    }

    gameState.cash -= item.cost;
    gameState.ownedItems.push(item.id);
    applyItemImmediateEffects(item);
    recalculateDerivedValues();
    addEvent(`Bought item: ${item.title}.`);
    render();
    return { ok: true, message: `Bought ${item.title}.` };
}

function applyItemImmediateEffects(item) {
    if (item.health) gameState.health = clamp(gameState.health + item.health, 0, 100);
    if (item.happiness) gameState.happiness = clamp(gameState.happiness + item.happiness, 0, 100);
    if (item.reputation) gameState.reputation = clamp(gameState.reputation + item.reputation, 0, 100);
    ['professional', 'business', 'finance', 'social', 'discipline'].forEach((skill) => {
        if (item[skill]) {
            gameState.skills[skill] = clamp((gameState.skills[skill] || 0) + item[skill], 0, 100);
        }
    });
}

function startBusiness(businessId) {
    const business = findById(BUSINESSES, businessId);
    if (!business) return { ok: false, message: 'Business not found.' };
    if (gameState.activeBusinesses.some((activeBusiness) => activeBusiness.id === business.id)) {
        return { ok: false, message: 'Business already active.' };
    }
    if (gameState.cash < business.startupCost) {
        addEvent(`Not enough cash to start ${business.title}.`);
        render();
        return { ok: false, message: 'Not enough cash.' };
    }

    gameState.cash -= business.startupCost;
    gameState.activeBusinesses.push({ id: business.id, startedDay: gameState.daysElapsed });
    gameState.energy = clamp(gameState.energy - business.stress, 0, 100);
    recalculateDerivedValues();
    addEvent(`Started business: ${business.title}.`);
    render();
    return { ok: true, message: `Started ${business.title}.` };
}

function openMiniMart() {
    if (!gameState.miniMart.isCreated) {
        gameState.activeBusinessPanel = 'business_category';
        showStatus('Choose a shop category first.');
        render();
        return { ok: true, message: 'Choose a shop category first.' };
    }

    gameState.activeBusinessPanel = 'mini_mart_detail';
    showStatus('Opened Mini Mart dashboard.');
    render();
    return { ok: true, message: 'Opened Mini Mart dashboard.' };
}

function closeBusinessPanel() {
    gameState.activeBusinessPanel = 'business_home';
    showStatus('Returned to business dashboard.');
    render();
    return { ok: true, message: 'Returned to business dashboard.' };
}

function miniMartPlaceholder() {
    return { ok: false, message: 'Mini Mart logic coming later.' };
}

function openBusinessCategory() {
    gameState.activeBusinessPanel = 'business_category';
    showStatus('Choose a new business category.');
    render();
    return { ok: true, message: 'Choose a new business category.' };
}

function selectBusinessCategory(categoryId) {
    gameState.selectedBusinessCategory = categoryId || 'mini_mart';
    gameState.activeBusinessPanel = 'business_shop_type';
    showStatus('Choose the type of shop.');
    render();
    return { ok: true, message: 'Choose the type of shop.' };
}

function selectShopType(shopTypeId) {
    gameState.selectedShopTypeId = shopTypeId;
    gameState.activeBusinessPanel = 'business_name';
    showStatus('Enter shop name.');
    render();
    return { ok: true, message: 'Enter shop name.' };
}

function confirmMiniMartBusiness() {
    const shopType = getShopType();
    const input = document.getElementById('mini-mart-name-input');
    const name = input && input.value.trim() ? input.value.trim() : 'Mini Mart';

    if (gameState.cash < shopType.openingCost) {
        showStatus('Not enough cash.');
        return { ok: false, message: 'Not enough cash.' };
    }

    gameState.cash -= shopType.openingCost;
    gameState.miniMart = {
        isCreated: true,
        name,
        shopTypeId: shopType.id,
        openingCost: shopType.openingCost,
        stage: shopType.stage,
        category: shopType.category,
        earningsAllTime: 0,
        capitalization: shopType.capitalization,
        incomePerHour: shopType.incomePerHour
    };

    if (!gameState.activeBusinesses.some((activeBusiness) => activeBusiness.id === 'mini_mart')) {
        gameState.activeBusinesses.push({ id: 'mini_mart', startedDay: gameState.daysElapsed });
    }

    recalculateDerivedValues();
    gameState.activeBusinessPanel = 'mini_mart_detail';
    showStatus(`Started ${name}.`);
    render();
    return { ok: true, message: `Started ${name}.` };
}

function processActiveContracts() {
    if (!gameState.activeContracts.length) return;

    gameState.activeContracts.forEach((contract) => {
        contract.remainingDays -= 1;
    });

    const completedContracts = gameState.activeContracts.filter((contract) => contract.remainingDays <= 0);
    gameState.activeContracts = gameState.activeContracts.filter((contract) => contract.remainingDays > 0);

    completedContracts.forEach((contract) => {
        gameState.cash += contract.reward;
        gameState.reputation = clamp(gameState.reputation + contract.reputationGain, 0, 100);
        gameState.skills[contract.skill] = clamp((gameState.skills[contract.skill] || 0) + contract.skillGain, 0, 100);
        addEvent(`Completed freelance contract: ${contract.title} for ${formatMoney(contract.reward)}.`);
        gameState.statusMessage = `Completed ${contract.title}: ${formatMoney(contract.reward)} earned.`;
    });

    if (completedContracts.length) {
        recalculateDerivedValues();
    }
}

function applyMonthlyInvestmentReturns() {
    Object.entries(gameState.portfolio).forEach(([assetId, holding]) => {
        const asset = findById(INVESTMENTS, assetId);
        if (!asset) return;

        const cycle = ((gameState.year * 12 + gameState.month) % 6) - 2;
        const deterministicSwing = asset.volatility * cycle;
        const returnRate = asset.monthlyReturnRate + deterministicSwing;
        holding.value = Math.max(0, Math.round(holding.value * (1 + returnRate)));
    });
}

function applyMonthlyBusinessSkill() {
    gameState.activeBusinesses.forEach((activeBusiness) => {
        const business = findById(BUSINESSES, activeBusiness.id);
        if (!business) return;

        gameState.skills[business.skill] = clamp((gameState.skills[business.skill] || 0) + business.skillGain, 0, 100);
        gameState.energy = clamp(gameState.energy - business.stress * 0.1, 0, 100);
    });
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

function getRowIconClass(type) {
    if (type === 'investment' || type === 'business') return 'gold';
    if (type === 'freelance' || type === 'housing') return 'blue';
    return 'green';
}

function getRowIcon(type) {
    const icons = {
        job: 'briefcase',
        freelance: 'code',
        investment: 'trending-up',
        housing: 'home',
        tool: 'smartphone',
        insurance: 'shield-check',
        lifestyle: 'sparkles',
        business: 'rocket',
        contract: 'timer'
    };
    return icons[type] || 'circle-dollar-sign';
}

function renderActionButton(action, id, label, isActive = false) {
    const activeClass = isActive ? ' active' : '';
    return `<button class="action-btn${activeClass}" type="button" data-action="${action}" data-id="${id}">${label}</button>`;
}

function renderStatPills(stats) {
    if (!stats || !stats.length) return '';
    const pills = stats.map((stat) => {
        const highlightClass = stat.highlight ? ' highlight' : '';
        return `
            <div class="stat-pill${highlightClass}">
                <span class="label">${escapeHTML(stat.label)}</span>
                <span class="value">${escapeHTML(stat.value)}</span>
            </div>
        `;
    }).join('');
    return `<div class="stat-grid">${pills}</div>`;
}

function renderListRow({ type, title, subtitle, stats, value, actionHTML, rowAction, rowId }) {
    const rowActionAttrs = rowAction ? ` data-action="${rowAction}" data-id="${rowId || ''}"` : '';
    return `
        <div class="glass-card list-row"${rowActionAttrs}>
            <div class="row-icon ${getRowIconClass(type)}"><i data-lucide="${getRowIcon(type)}"></i></div>
            <div class="row-copy">
                <h4>${escapeHTML(title)}</h4>
                ${subtitle ? `<p class="row-subtitle">${escapeHTML(subtitle)}</p>` : ''}
                ${renderStatPills(stats)}
            </div>
            ${value ? `<div class="row-value">${value}</div>` : ''}
            ${actionHTML || ''}
        </div>
    `;
}

function renderJobs() {
    const html = JOBS.map((job) => {
        const isCurrent = gameState.currentJobId === job.id;
        const canApply = canMeetRequirements(job.requirements);
        const hourlyRate = Math.round(job.salary / 160);
        const stats = [
            { label: 'Monthly', value: formatMoney(job.salary), highlight: true },
            { label: 'Hourly', value: `${formatMoney(hourlyRate)}/hr` },
            { label: 'Stress', value: job.stress }
        ];
        if (job.requirements && Object.keys(job.requirements).length > 0) {
            stats.push({ label: 'Req', value: formatRequirements(job.requirements) });
        }

        const label = isCurrent ? 'CURRENT' : canApply ? 'APPLY' : 'LOCKED';
        return renderListRow({
            type: 'job',
            title: job.title,
            stats,
            value: '',
            actionHTML: renderActionButton('applyJob', job.id, label, isCurrent)
        });
    }).join('');

    setHTML(elements.mainJobsList, html);
}

function renderFreelanceBoard() {
    const html = FREELANCE_JOBS.map((contract) => {
        const isActive = gameState.activeContracts.some((activeContract) => activeContract.id === contract.id);
        const canAccept = canMeetRequirements(contract.requirements) && gameState.energy >= contract.energyCost;
        const stats = [
            { label: 'Reward', value: formatMoney(contract.reward), highlight: true },
            { label: 'Time', value: `${contract.durationDays}d` },
            { label: 'Energy', value: contract.energyCost },
            { label: 'Skill', value: contract.skill }
        ];
        const label = isActive ? 'ACTIVE' : canAccept ? 'ACCEPT' : 'LOCKED';
        return renderListRow({
            type: 'freelance',
            title: contract.title,
            stats,
            value: '',
            actionHTML: renderActionButton('acceptContract', contract.id, label, isActive)
        });
    }).join('');

    setHTML(elements.freelanceList, html);
}

function renderActiveContracts() {
    if (!gameState.activeContracts.length) {
        setHTML(elements.activeContractsList, '<div class="empty-state">No active contracts</div>');
        return;
    }

    const html = gameState.activeContracts.map((contract) => {
        return renderListRow({
            type: 'contract',
            title: contract.title,
            stats: [
                { label: 'Reward', value: formatMoney(contract.reward), highlight: true },
                { label: 'Due in', value: `${contract.remainingDays}d` },
                { label: 'Exp', value: `+${contract.skill}` }
            ],
            value: `<span class="gold-text">${contract.remainingDays}d</span>`,
            actionHTML: ''
        });
    }).join('');

    setHTML(elements.activeContractsList, html);
}

function renderInvestments() {
    const assetTiles = INVESTMENTS.filter((asset) => asset.id !== 'rental_property').map((asset) => {
        const holding = gameState.portfolio[asset.id];
        const units = holding ? holding.units : 0;
        const value = holding ? holding.value : 0;
        const ownedText = units > 0 ? `${units} owned | ${formatMoney(value)}` : `Buy ${formatMoney(asset.price)}`;
        return `
            <div class="glass-card tile investment-tile">
                <i data-lucide="${asset.id === 'crypto' ? 'coins' : 'trending-up'}"></i>
                <h4>${escapeHTML(asset.title)}</h4>
                <p>${escapeHTML(ownedText)}</p>
                <div class="tile-actions">
                    ${renderActionButton('buyInvestment', asset.id, 'BUY')}
                    ${units > 0 ? renderActionButton('sellInvestment', asset.id, 'SELL') : ''}
                </div>
            </div>
        `;
    }).join('');

    const realEstate = INVESTMENTS.filter((asset) => asset.id === 'rental_property').map((asset) => {
        const holding = gameState.portfolio[asset.id];
        const units = holding ? holding.units : 0;
        const value = holding ? holding.value : 0;
        return renderListRow({
            type: 'investment',
            title: asset.title,
            stats: [
                { label: 'Price', value: formatMoney(asset.price) },
                { label: 'Rent', value: `${formatMoney(asset.price * asset.passiveIncomeRate)}/mo`, highlight: true },
                { label: 'Owned', value: units }
            ],
            value: units > 0 ? formatMoney(value) : '',
            actionHTML: `${renderActionButton('buyInvestment', asset.id, units > 0 ? 'OWNED' : 'BUY', units > 0)}${units > 0 ? renderActionButton('sellInvestment', asset.id, 'SELL') : ''}`
        });
    }).join('');

    setHTML(elements.investmentList, assetTiles);
    setHTML(elements.realEstateList, realEstate);
}

function renderItems() {
    const renderItemGroup = (category, element, type) => {
        const html = ITEMS.filter((item) => item.category === category).map((item) => {
            const owned = gameState.ownedItems.includes(item.id);
            const stats = [
                { label: 'Cost', value: formatMoney(item.cost), highlight: !owned },
                { label: 'Monthly', value: item.monthlyCost ? formatMoney(item.monthlyCost) : '0' }
            ];

            const effectStats = ['health', 'happiness', 'reputation', 'professional', 'social']
                .filter((key) => item[key])
                .map((key) => ({ label: key.substring(0, 3), value: `${item[key] > 0 ? '+' : ''}${item[key]}` }));

            stats.push(...effectStats);

            return renderListRow({
                type,
                title: item.title,
                stats,
                value: owned ? '<span class="gold-text">OWNED</span>' : '',
                actionHTML: renderActionButton('buyItem', item.id, owned && item.exclusiveCategory ? 'ACTIVE' : owned ? 'OWNED' : 'BUY', owned)
            });
        }).join('');
        setHTML(element, html || '<div class="empty-state">No items</div>');
    };

    renderItemGroup('housing', elements.housingList, 'housing');
    renderItemGroup('tool', elements.toolsList, 'tool');
    renderItemGroup('insurance', elements.insuranceList, 'insurance');
    renderItemGroup('lifestyle', elements.lifestyleList, 'lifestyle');
}

function renderBusinessBackButton(targetAction = 'closeBusinessPanel') {
    return `
        <button class="business-back-btn" type="button" data-action="${targetAction}">
            <i data-lucide="arrow-left"></i>
        </button>
    `;
}

function renderBusinessHome() {
    const companyCount = gameState.miniMart.isCreated ? 1 : 0;
    const incomePerHour = getTotalBusinessIncomePerHour();
    const companyCard = gameState.miniMart.isCreated ? `
        <div class="business-company-card" data-action="openMiniMart">
            <div class="business-category-icon shop"><i data-lucide="shopping-basket"></i></div>
            <div class="business-company-main">
                <h3>${escapeHTML(gameState.miniMart.name)}</h3>
                <p>Shop</p>
                <div class="business-company-meta">
                    <span><i data-lucide="bar-chart-3"></i>${gameState.miniMart.stage} of 10</span>
                    <span><i data-lucide="clock"></i>0 h. 18 min.</span>
                </div>
                <strong>${formatMoney(gameState.miniMart.incomePerHour)} <span>per hour</span></strong>
            </div>
            <div class="business-chevron"><i data-lucide="chevron-right"></i></div>
        </div>
    ` : '<div class="empty-state">No companies yet. Start with a Mini Mart.</div>';

    setHTML(elements.businessOverview, `
        <div class="business-flow-screen">
            <div class="business-inline-toast">${escapeHTML(gameState.statusMessage)}</div>
            <h2 class="business-screen-title">Business</h2>
            <div class="business-income-card glass-card">
                <strong>${formatMoney(incomePerHour)}</strong>
                <span>Total income per hour</span>
                <div class="business-boost-row">
                    <i data-lucide="badge-dollar-sign"></i>
                    <span>Raise income bonus coming later</span>
                </div>
            </div>
            <div class="business-action-grid">
                <button class="business-primary-btn" type="button" data-action="openBusinessCategory">Start a business</button>
                <button class="business-secondary-btn" type="button" data-action="miniMartPlaceholder">Business mergers</button>
            </div>
            <div class="business-section-heading">
                <h3>My companies</h3>
                <span>${companyCount}/10</span>
            </div>
            ${companyCard}
        </div>
    `);
}

function renderBusinessCategory() {
    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            <div class="business-inline-toast">${escapeHTML(gameState.statusMessage)}</div>
            ${renderBusinessBackButton('closeBusinessPanel')}
            <h2 class="business-screen-title">Choose a new business category</h2>
            <div class="business-category-grid">
                <div class="business-category-card" data-action="selectBusinessCategory" data-id="mini_mart">
                    <div class="business-category-icon shop"><i data-lucide="shopping-basket"></i></div>
                    <h3>Shop</h3>
                    <p>From ${formatMoney(SHOP_TYPES[0].openingCost)}</p>
                </div>
            </div>
        </div>
    `);
}

function renderBusinessShopType() {
    const rows = SHOP_TYPES.map((shopType) => `
        <div class="business-type-card" data-action="selectShopType" data-id="${shopType.id}">
            <div class="business-type-icon"><i data-lucide="${shopType.stage === 1 ? 'circle-dollar-sign' : 'badge-dollar-sign'}"></i></div>
            <div>
                <h3>${escapeHTML(shopType.title)}</h3>
                <p>Opening costs ${formatMoney(shopType.openingCost)}</p>
            </div>
        </div>
    `).join('');

    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            <div class="business-inline-toast">${escapeHTML(gameState.statusMessage)}</div>
            ${renderBusinessBackButton('openBusinessCategory')}
            <h2 class="business-screen-title">Choose the type of shop</h2>
            <div class="business-type-list">${rows}</div>
        </div>
    `);
}

function renderBusinessName() {
    const shopType = getShopType();
    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            <div class="business-inline-toast">${escapeHTML(gameState.statusMessage)}</div>
            ${renderBusinessBackButton('selectBusinessCategory')}
            <h2 class="business-screen-title">Enter shop name</h2>
            <label class="business-name-field">
                <span><i data-lucide="dice-5"></i></span>
                <input id="mini-mart-name-input" type="text" value="${escapeHTML(gameState.miniMart.name || 'Mini Mart')}" maxlength="28">
                <i data-lucide="pencil"></i>
            </label>
            <div class="business-opening-cost">
                <span>Opening costs</span>
                <strong>${formatMoney(shopType.openingCost)}</strong>
            </div>
            <button class="business-primary-btn wide" type="button" data-action="confirmMiniMartBusiness">Start a business</button>
        </div>
    `);
}

function renderMiniMartDetail() {
    const miniMart = gameState.miniMart;
    const taxPerHour = miniMart.incomePerHour * 0.05;
    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            <div class="business-inline-toast">${escapeHTML(gameState.statusMessage)}</div>
            <div class="business-detail-top">
                ${renderBusinessBackButton('closeBusinessPanel')}
                <button class="business-icon-btn" type="button" data-action="miniMartPlaceholder"><i data-lucide="pencil"></i></button>
            </div>
            <div class="business-detail-brand">
                <div class="business-category-icon shop"><i data-lucide="shopping-basket"></i></div>
                <h2>${escapeHTML(miniMart.name)}</h2>
            </div>
            <div class="business-metric-card glass-card large">
                <span>Earnings all time</span>
                <strong>${formatMoney(miniMart.earningsAllTime)}</strong>
            </div>
            <div class="business-metric-card glass-card">
                <span>Capitalization</span>
                <strong>${formatMoney(miniMart.capitalization)}</strong>
            </div>
            <div class="business-metric-card glass-card">
                <span>Income per hour</span>
                <strong>${formatMoney(miniMart.incomePerHour)}</strong>
            </div>
            <div class="business-divider"></div>
            <h3 class="business-subtitle">Tax information</h3>
            <div class="business-metric-card glass-card">
                <span>Tax per hour</span>
                <strong>${formatMoney(taxPerHour)}</strong>
            </div>
            <p class="business-close-note">At the closing of the business you will be refunded 30% of the capitalization.</p>
            <button class="business-danger-outline" type="button" data-action="miniMartPlaceholder">Close the business (+30%)</button>
            <button class="business-danger-fill" type="button" data-action="miniMartPlaceholder">Close the business (+100%)</button>
        </div>
    `);
}

function renderBusinessFlow() {
    const panel = gameState.activeBusinessPanel || 'business_home';
    const isHome = panel === 'business_home';

    if (elements.businessOverview) {
        elements.businessOverview.classList.toggle('hidden', !isHome);
    }
    if (elements.miniMartPanel) {
        elements.miniMartPanel.classList.toggle('active', !isHome);
    }

    if (isHome) {
        renderBusinessHome();
        setHTML(elements.miniMartPanel, '');
        return;
    }

    setHTML(elements.businessOverview, '');
    if (panel === 'business_category') renderBusinessCategory();
    if (panel === 'business_shop_type') renderBusinessShopType();
    if (panel === 'business_name') renderBusinessName();
    if (panel === 'mini_mart_detail') renderMiniMartDetail();
}

function renderSkills() {
    const html = Object.entries(gameState.skills).map(([skill, value]) => {
        const percent = clamp(value * 10, 0, 100);
        return `
            <div class="skill-item">
                <span>${escapeHTML(skill)}</span>
                <strong>${value.toFixed(1)}</strong>
                <div class="skill-bar"><div style="width: ${percent}%"></div></div>
            </div>
        `;
    }).join('');

    setHTML(elements.skillGrid, html);
}

function renderDynamicSections() {
    renderJobs();
    renderFreelanceBoard();
    renderActiveContracts();
    renderInvestments();
    renderItems();
    renderBusinessFlow();
    renderSkills();
}

function render() {
    recalculateDerivedValues();

    const currentJob = getCurrentJob();
    const hourlyRate = currentJob ? Math.round(currentJob.salary / 160) : 0;

    if (elements.balance) elements.balance.textContent = formatMoney(gameState.cash);
    if (elements.healthFill) elements.healthFill.style.width = `${gameState.health}%`;
    if (elements.happinessFill) elements.happinessFill.style.width = `${gameState.happiness}%`;
    if (elements.energyFill) elements.energyFill.style.width = `${gameState.energy}%`;
    if (elements.reputationFill) elements.reputationFill.style.width = `${gameState.reputation}%`;

    if (elements.healthValue) elements.healthValue.textContent = Math.round(gameState.health);
    if (elements.happinessValue) elements.happinessValue.textContent = Math.round(gameState.happiness);
    if (elements.energyValue) elements.energyValue.textContent = Math.round(gameState.energy);
    if (elements.reputationValue) elements.reputationValue.textContent = Math.round(gameState.reputation);

    if (elements.timeLabel) {
        elements.timeLabel.textContent = `Age ${gameState.age} - Y${gameState.year} M${gameState.month} D${gameState.day}`;
    }

    if (elements.cashflowLabel) {
        elements.cashflowLabel.textContent = `${formatSignedMoney(gameState.monthlyCashflow)}/mo`;
    }

    if (elements.profileSummary) {
        elements.profileSummary.textContent = `Age ${gameState.age} | Rep ${Math.round(gameState.reputation)} | Debt ${formatMoney(gameState.debt)} | Net Worth ${formatMoney(gameState.netWorth)}`;
    }

    setText(elements.earningsRate, `${formatMoney(hourlyRate)}/hr`);
    setText(elements.portfolioValue, formatMoney(getPortfolioValue()));
    setText(elements.totalExpenses, formatMoney(gameState.monthlyExpenses));
    setText(elements.businessProfit, `${formatSignedMoney(gameState.businessProfit)}/mo`);
    setText(elements.retirementPercent, `${Math.round(gameState.retirementProgress)}%`);
    setText(elements.earningsSub, `${currentJob ? currentJob.title : 'Unemployed'} | ${gameState.activeContracts.length} active contracts`);
    setText(elements.investingSub, `Passive Income: ${formatMoney(gameState.passiveIncome)}/mo`);
    setText(elements.itemsSub, `${gameState.ownedItems.length} owned | Item costs ${formatMoney(getItemMonthlyCost())}/mo`);
    setText(elements.businessSub, `${gameState.activeBusinesses.length} active businesses`);
    setText(elements.endingProjection, getRetirementProjection());
    setText(elements.statusToast, gameState.statusMessage);
    setWidth(elements.retirementFill, gameState.retirementProgress);
    renderDynamicSections();

    updateSpeedButtons();

    window.dispatchEvent(new CustomEvent('richlifesim:update', {
        detail: getGameSnapshot()
    }));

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
            if (elements.appContainer) {
                elements.appContainer.classList.toggle('business-fullscreen', targetView === 'business');
            }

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

function setupActionControls() {
    document.addEventListener('click', (event) => {
        const actionElement = event.target.closest('[data-action]');
        if (!actionElement) return;

        const action = actionElement.dataset.action;
        const id = actionElement.dataset.id;
        const actions = {
            applyJob,
            'apply-job': applyJob,
            acceptContract,
            'accept-contract': acceptContract,
            buyInvestment,
            'buy-investment': buyInvestment,
            sellInvestment,
            'sell-investment': sellInvestment,
            buyItem,
            'buy-item': buyItem,
            startBusiness,
            'start-business': startBusiness,
            openMiniMart,
            'open-mini-mart': openMiniMart,
            closeBusinessPanel,
            'close-business-panel': closeBusinessPanel,
            openBusinessCategory,
            'open-business-category': openBusinessCategory,
            selectBusinessCategory,
            'select-business-category': selectBusinessCategory,
            selectShopType,
            'select-shop-type': selectShopType,
            confirmMiniMartBusiness,
            'confirm-mini-mart-business': confirmMiniMartBusiness,
            miniMartPlaceholder,
            'mini-mart-placeholder': miniMartPlaceholder
        };

        if (actions[action]) {
            const result = actions[action](id);
            if (result && result.message) {
                showStatus(result.message);
                actionElement.dataset.lastResult = result.message;
                render();
            }
        }
    });
}

function exposeGameApi() {
    window.RichLifeSim = {
        state: gameState,
        data: {
            jobs: JOBS,
            freelanceJobs: FREELANCE_JOBS,
            investments: INVESTMENTS,
            items: ITEMS,
            businesses: BUSINESSES
        },
        actions: {
            applyJob,
            acceptContract,
            buyInvestment,
            sellInvestment,
            buyItem,
            startBusiness,
            openMiniMart,
            closeBusinessPanel,
            openBusinessCategory,
            selectBusinessCategory,
            selectShopType,
            confirmMiniMartBusiness,
            miniMartPlaceholder
        },
        getSnapshot: getGameSnapshot,
        recalculateDerivedValues,
        render
    };
}

function init() {
    cacheElements();
    setupNavigation();
    setupSpeedControls();
    setupComingSoonButtons();
    setupActionControls();
    exposeGameApi();
    recalculateDerivedValues();
    addEvent('Realtime simulation initialized.');
    render();
    requestAnimationFrame(gameLoop);
}

init();
