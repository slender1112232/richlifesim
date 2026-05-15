const DAY_LENGTH_MS = 1000;
const DAYS_PER_MONTH = 30;
const MONTHS_PER_YEAR = 12;
const MAX_LOG_ENTRIES = 8;
const CLICKER_VALUE_MULTIPLIER = 1.45;
const CLICKER_COST_MULTIPLIER = 2.0;

const TIER_NAMES = [
    "Scavenger",
    "Odd-Jobber",
    "Gig Worker",
    "Freelancer",
    "Professional",
    "Specialist",
    "Consultant",
    "Expert",
    "Executive",
    "Director",
    "Partner",
    "Tycoon",
    "Magnate",
    "Titan",
    "Visionary",
    "Global Power",
    "World Leader",
    "Economic Force",
    "History Maker",
    "Legend"
];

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
    { id: 'local_shop', title: 'Shop', openingCost: 400, stage: 1, category: 'Retail', capitalization: 400, incomePerHour: 10, requires: null },
    { id: 'taxi_company', title: 'Taxi company', openingCost: 2500, stage: 1, category: 'Transport', capitalization: 2500, incomePerHour: 25, requires: null },
    { id: 'shipping_company', title: 'Shipping company', openingCost: 15000, stage: 1, category: 'Logistics', capitalization: 15000, incomePerHour: 90, requires: null },
    { id: 'factory', title: 'Factory', openingCost: 80000, stage: 1, category: 'Production', capitalization: 80000, incomePerHour: 250, requires: null },
    { id: 'construction_company', title: 'Construction Company', openingCost: 200000, stage: 1, category: 'Construction', capitalization: 200000, incomePerHour: 600, requires: null },
    { id: 'car_dealership', title: 'Car dealership', openingCost: 500000, stage: 1, category: 'Automotive', capitalization: 500000, incomePerHour: 1200, requires: null },
    { id: 'it_company', title: 'IT company', openingCost: 1000000, stage: 1, category: 'Technology', capitalization: 1000000, incomePerHour: 2500, requires: null },
    { id: 'bank', title: 'Bank', openingCost: 20000000, stage: 1, category: 'Finance', capitalization: 20000000, incomePerHour: 10000, requires: null },

    // Mergers
    { id: 'small_chain', title: 'Small chain of shops', openingCost: 50000, stage: 1, category: 'Retail Chain', capitalization: 50000, incomePerHour: 800, requires: 'local_shop' },
    { id: 'large_chain', title: 'Large chain of shops', openingCost: 5000000, stage: 1, category: 'Retail Empire', capitalization: 5000000, incomePerHour: 50000, requires: 'small_chain' }
];

const MINI_MART_STAGES = [
    { stage: 1, title: 'Street Stall', incomeMult: 1.0, costMult: 0 },
    { stage: 2, title: 'Corner Shop', incomeMult: 1.4, costMult: 1.0 },
    { stage: 3, title: 'Community Mart', incomeMult: 2.0, costMult: 2.5 },
    { stage: 4, title: 'Standard Mini Mart', incomeMult: 3.0, costMult: 6.0 },
    { stage: 5, title: 'Premium Boutique', incomeMult: 4.5, costMult: 14.0 },
    { stage: 6, title: 'Superette', incomeMult: 6.5, costMult: 32.0 },
    { stage: 7, title: 'Flagship Store', incomeMult: 9.0, costMult: 75.0 },
    { stage: 8, title: 'Regional Hub', incomeMult: 12.0, costMult: 170.0 },
    { stage: 9, title: 'Metropolitan Mart', incomeMult: 16.0, costMult: 380.0 },
    { stage: 10, title: 'Empire Hypermarket', incomeMult: 22.0, costMult: 850.0 }
];

const SMALL_CHAIN_STAGES = [
    { stage: 1, title: 'Local Network', incomeMult: 1.0, costMult: 0 },
    { stage: 2, title: 'District Chain', incomeMult: 1.3, costMult: 1.2 },
    { stage: 3, title: 'Citywide Presence', incomeMult: 1.8, costMult: 3.0 },
    { stage: 4, title: 'Regional Expansion', incomeMult: 2.5, costMult: 7.0 },
    { stage: 5, title: 'Multi-City Brand', incomeMult: 3.5, costMult: 16.0 },
    { stage: 6, title: 'State Monopoly', incomeMult: 5.0, costMult: 36.0 },
    { stage: 7, title: 'National Leader', incomeMult: 7.0, costMult: 80.0 },
    { stage: 8, title: 'National Empire', incomeMult: 10.0, costMult: 180.0 },
    { stage: 9, title: 'Continental Giant', incomeMult: 14.0, costMult: 420.0 },
    { stage: 10, title: 'Global Franchise', incomeMult: 18.0, costMult: 900.0 }
];

const LARGE_CHAIN_STAGES = [
    { stage: 1, title: 'National Anchor', incomeMult: 1.0, costMult: 0 },
    { stage: 2, title: 'Continental Coverage', incomeMult: 1.25, costMult: 1.5 },
    { stage: 3, title: 'Global Logistics Hub', incomeMult: 1.6, costMult: 4.0 },
    { stage: 4, title: 'International Icon', incomeMult: 2.1, costMult: 10.0 },
    { stage: 5, title: 'Worldwide Presence', incomeMult: 2.8, costMult: 25.0 },
    { stage: 6, title: 'Global Disruptor', incomeMult: 3.8, costMult: 60.0 },
    { stage: 7, title: 'Market Hegemon', incomeMult: 5.2, costMult: 150.0 },
    { stage: 8, title: 'Economic Force', incomeMult: 7.0, costMult: 350.0 },
    { stage: 9, title: 'World Titan', incomeMult: 10.0, costMult: 700.0 },
    { stage: 10, title: 'Supreme Tycoon Empire', incomeMult: 15.0, costMult: 1000.0 }
];

const gameState = {
    age: 18,
    year: 1,
    month: 1,
    day: 1,
    daysElapsed: 0,
    cash: 500,
    debt: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    monthlyCashflow: 0,
    isPaused: false,
    speed: 1,
    dayAccumulator: 0,
    tapLevel: 1,
    tapValue: 1,
    upgradeCost: 75,
    isAutoClicking: false,
    eventLog: [],
    warnings: [],
    needsUIRender: true,
    skills: { discipline: 0, social: 0, professional: 0, business: 0 }
};

gameState.currentJobId = null;
gameState.activeContracts = [];
gameState.portfolio = {};
gameState.ownedItems = ['family_home'];
gameState.activeBusinesses = [];
gameState.netWorth = 500;
gameState.passiveIncome = 0;
gameState.businessProfit = 0;
gameState.businessTax = 0;
gameState.retirementProgress = 0;
gameState.activeBusinessPanel = 'home';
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
gameState.businessInventory = {
    local_shop: 0,
    small_chain: 0
};

const elements = {};
let lastFrameTime = performance.now();
let lastBusinessDetailRefresh = 0;
let autoClickInterval = null;
let lastClickerStatsRefresh = 0;

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function formatMoney(value) {
    const numericValue = Number.isFinite(value) ? value : 0;
    const rounded = Math.round(numericValue);
    const absValue = Math.abs(numericValue);
    const sign = numericValue < 0 ? '-' : '';
    const units = [
        { threshold: 1_000_000_000_000, suffix: 'T' },
        { threshold: 1_000_000_000, suffix: 'B' },
        { threshold: 1_000_000, suffix: 'M' },
        { threshold: 1_000, suffix: 'K' }
    ];
    const unit = absValue >= 10_000 ? units.find((entry) => absValue >= entry.threshold) : null;

    if (!unit) {
        const formatted = absValue < 100 && !Number.isInteger(absValue)
            ? absValue.toFixed(2).replace(/\.0+$|(\.\d*[1-9])0+$/, '$1')
            : Math.round(absValue).toLocaleString();
        return `${sign}$${formatted}`;
    }

    const scaled = absValue / unit.threshold;
    const formatted = scaled >= 100 ? scaled.toFixed(0) : scaled >= 10 ? scaled.toFixed(1) : scaled.toFixed(2);
    return `${sign}$${formatted.replace(/\.0+$|(\.\d*[1-9])0+$/, '$1')}${unit.suffix}`;
}

function formatSignedMoney(value) {
    const sign = value >= 0 ? '+' : '-';
    return `${sign}${formatMoney(Math.abs(value))}`;
}

function formatDuration(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return '0s';
    if (seconds < 60) return `${Math.ceil(seconds)}s`;

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.ceil(seconds % 60);
    if (minutes < 60) return `${minutes}m ${remainingSeconds}s`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (hours < 24) return `${hours}h ${remainingMinutes}m`;

    return `${(seconds / 86400).toFixed(1)}d`;
}

function getBusinessBreakEvenInfo(biz) {
    const capitalInvested = biz.capitalization || 0;
    const earned = biz.earningsAllTime || 0;
    const profit = earned - capitalInvested;
    const remaining = Math.max(0, capitalInvested - earned);
    const roiPercent = capitalInvested > 0 ? (earned / capitalInvested) * 100 : 0;
    const taxRate = getBusinessTaxRate(getTotalBusinessIncomePerHour());
    const netIncomePerSecond = (biz.incomePerHour || 0) * (1 - taxRate);
    const paybackSeconds = remaining > 0 && netIncomePerSecond > 0 ? remaining / netIncomePerSecond : 0;

    return {
        capitalInvested,
        earned,
        profit,
        remaining,
        roiPercent,
        paybackSeconds,
        isProfitable: earned >= capitalInvested
    };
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
    return Object.entries(requirements).every(([skill, val]) => (gameState.skills[skill] || 0) >= val);
}

function formatRequirements(requirements = {}) {
    const entries = Object.entries(requirements);
    if (!entries.length) return 'No requirement';

    return entries
        .map(([skill, requiredValue]) => `${skill} ${requiredValue}`)
        .join(', ');
}

function formatMissingRequirements(requirements = {}) {
    return Object.entries(requirements)
        .filter(([skill, val]) => (gameState.skills[skill] || 0) < val)
        .map(([skill, val]) => `${skill} ${val}`)
        .join(', ');
}

function getShopType(shopTypeId = gameState.selectedShopTypeId) {
    return SHOP_TYPES.find((shopType) => shopType.id === shopTypeId) || SHOP_TYPES[0];
}

function getShopStages(shopTypeId) {
    if (shopTypeId === 'small_chain') return SMALL_CHAIN_STAGES;
    if (shopTypeId === 'large_chain') return LARGE_CHAIN_STAGES;
    return MINI_MART_STAGES;
}

function createActiveBusiness(shopType, overrides = {}) {
    return {
        id: overrides.id || `biz_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        isCreated: true,
        name: overrides.name || shopType.title,
        shopTypeId: shopType.id,
        openingCost: shopType.openingCost,
        stage: shopType.stage,
        category: shopType.category,
        earningsAllTime: overrides.earningsAllTime || 0,
        capitalization: shopType.capitalization,
        incomePerHour: shopType.incomePerHour,
        startedDay: gameState.daysElapsed
    };
}

function getTotalBusinessIncomePerHour() {
    let total = 0;
    gameState.activeBusinesses.forEach(biz => {
        total += biz.incomePerHour || 0;
    });
    return total;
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

function getBusinessLiquidationValue() {
    return gameState.activeBusinesses.reduce((total, biz) => total + Math.round((biz.capitalization || 0) * 0.7), 0);
}

function getBusinessTotals() {
    let revenue = 0;
    gameState.activeBusinesses.forEach(biz => {
        revenue += biz.incomePerHour || 0;
    });
    return { revenue, burn: 0, profit: revenue };
}

function calculatePassiveIncome() {
    const investmentIncome = Object.entries(gameState.portfolio).reduce((total, [assetId, holding]) => {
        const asset = findById(INVESTMENTS, assetId);
        return total + (asset ? holding.value * asset.passiveIncomeRate : 0);
    }, 0);

    const businessTotals = getBusinessTotals();
    return Math.round(investmentIncome + Math.max(0, businessTotals.profit));
}

function calculateBusinessTax(profit) {
    return Math.round(profit * getBusinessTaxRate(profit));
}

function getBusinessTaxRate(profit) {
    if (profit <= 0) return 0;
    if (profit < 5000) return 0.05;
    if (profit < 50000) return 0.15;
    return 0.30;
}

function recalculateDerivedValues() {
    const currentJob = getCurrentJob();
    const jobIncome = currentJob ? currentJob.salary : 0;
    const businessTotals = getBusinessTotals();

    const businessGrossProfit = businessTotals.profit;
    gameState.businessTax = calculateBusinessTax(businessGrossProfit);
    gameState.businessProfit = Math.max(0, businessGrossProfit - gameState.businessTax);

    gameState.passiveIncome = calculatePassiveIncome();
    gameState.monthlyIncome = Math.round(jobIncome + gameState.passiveIncome - gameState.businessTax);
    gameState.monthlyExpenses = 0;
    gameState.netWorth = Math.round(gameState.cash + getPortfolioValue() + getBusinessLiquidationValue() - gameState.debt);
    gameState.monthlyCashflow = gameState.monthlyIncome;
    gameState.retirementProgress = 0;
}

function getGameSnapshot() {
    const currentJob = getCurrentJob();
    const businessTotals = getBusinessTotals();

    return {
        time: {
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
    elements.cashflowLabel = document.getElementById('cashflow-label');
    elements.earningsRate = document.getElementById('earnings-rate');
    elements.portfolioValue = document.getElementById('portfolio-value');
    elements.totalExpenses = document.getElementById('total-expenses');
    elements.businessProfit = document.getElementById('business-profit');
    elements.earningsSub = document.getElementById('earnings-sub');
    elements.investingSub = document.getElementById('investing-sub');
    elements.itemsSub = document.getElementById('items-sub');
    elements.businessSub = document.getElementById('business-sub');
    elements.clickZone = document.getElementById('click-zone');
    elements.mainJobsList = document.getElementById('main-jobs-list');
    elements.freelanceList = document.getElementById('freelance-list');
    elements.activeContractsList = document.getElementById('active-contracts-list');
    elements.investmentList = document.getElementById('investment-list');
    elements.realEstateList = document.getElementById('real-estate-list');
    elements.businessHomePanel = document.getElementById('business-home-panel');
    elements.businessListPanel = document.getElementById('business-list-panel');
    elements.businessConfirmPanel = document.getElementById('business-confirm-panel');
    elements.businessSellConfirmPanel = document.getElementById('business-sell-confirm-panel');
    elements.miniMartPanel = document.getElementById('mini-mart-panel');
    elements.upgradeFill = document.getElementById('upgrade-fill');
    elements.upgradeBtn = document.getElementById('upgrade-btn');
    elements.upgradeBtnText = document.getElementById('upgrade-btn-text');
    elements.upgradeCostInline = document.getElementById('upgrade-cost-inline');
    elements.autoClickBtn = document.getElementById('auto-click-btn');
    elements.autoClickBtnText = document.getElementById('auto-click-btn-text');

    // Profile stat tiles
    elements.profileRank = document.getElementById('profile-rank');
    elements.statTierLevel = document.getElementById('stat-tier-level');
    elements.statTapValue = document.getElementById('stat-tap-value');

    // Hero card
    elements.heroLabel = document.getElementById('hero-label');
    elements.heroValue = document.getElementById('hero-value');
    elements.heroSubline = document.getElementById('hero-subline');
}

function updateWarnings() {
    const warnings = [];

    if (gameState.debt > Math.max(gameState.cash + gameState.monthlyIncome, 1)) {
        warnings.push({ type: 'debt', label: 'Debt Spiral' });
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
    recalculateDerivedValues();
    addEvent(`Started main job: ${job.title}.`);
    gameState.needsUIRender = true;
    render();
    return { ok: true, message: `Started ${job.title}.` };
}

function acceptContract(contractId) {
    const contract = findById(FREELANCE_JOBS, contractId);
    if (!contract) return { ok: false, message: 'Contract not found.' };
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
        addEvent(`Not enough cash to buy ${asset.title}.`, 'warning');
        gameState.needsUIRender = true;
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
    return { ok: false, message: 'Feature coming soon.' };
}

function startBusiness(businessId) {
    return { ok: false, message: 'Use Start a business from Management.' };
}

function openMiniMart() {
    if (gameState.activeBusinesses.length === 0) {
        return openStartBusinessList();
    }

    const firstBusiness = gameState.activeBusinesses.find((biz) => biz.shopTypeId);
    if (firstBusiness) {
        return openMiniMartDetail(firstBusiness.id);
    }

    gameState.activeBusinessPanel = 'home';
    gameState.needsUIRender = true;
    render();
    return { ok: true, message: 'Opened business dashboard.' };
}

function closeBusinessPanel() {
    gameState.activeBusinessPanel = 'home';
    return { ok: true, message: 'Returned to business dashboard.' };
}

function openStartBusinessList() {
    gameState.activeBusinessPanel = 'start_list';
    gameState.needsUIRender = true;
    render();
    return { ok: true };
}

function openMergeBusinessList() {
    gameState.activeBusinessPanel = 'merge_list';
    gameState.needsUIRender = true;
    render();
    return { ok: true };
}

function openMiniMartDetail(id) {
    if (id) {
        gameState.selectedBusinessId = id;
    }
    gameState.activeBusinessPanel = 'detail';
    gameState.needsUIRender = true;
    render();
    return { ok: true };
}

function selectBusinessForPurchase(shopTypeId) {
    gameState.selectedShopTypeId = shopTypeId;
    gameState.activeBusinessPanel = 'confirm';
    gameState.needsUIRender = true;
    render();
    return { ok: true };
}

function cancelBusinessPurchase() {
    // Go back to whichever list we were in (start or merge)
    const shopType = getShopType(gameState.selectedShopTypeId);
    gameState.activeBusinessPanel = shopType.requires ? 'merge_list' : 'start_list';
    gameState.needsUIRender = true;
    render();
    return { ok: true };
}

function archiveBusiness() {
    const bizIndex = gameState.activeBusinesses.findIndex(b => b.id === gameState.selectedBusinessId);
    if (bizIndex === -1) return { ok: false, message: 'No active business to archive.' };

    const biz = gameState.activeBusinesses[bizIndex];
    if (biz.stage < 10) return { ok: false, message: 'Only Level 10 businesses can be archived.' };

    gameState.businessInventory[biz.shopTypeId] = (gameState.businessInventory[biz.shopTypeId] || 0) + 1;
    addEvent(`Archived ${biz.name}. You now have ${gameState.businessInventory[biz.shopTypeId]} Level 10 ${getShopType(biz.shopTypeId).category}s.`);

    gameState.activeBusinesses.splice(bizIndex, 1);
    gameState.selectedBusinessId = null;
    gameState.activeBusinessPanel = 'home';

    recalculateDerivedValues();
    gameState.needsUIRender = true;
    render();

    return { ok: true, message: 'Business archived successfully.' };
}

function sellBusiness() {
    const bizIndex = gameState.activeBusinesses.findIndex(b => b.id === gameState.selectedBusinessId);
    if (bizIndex === -1) return { ok: false, message: 'No active business to sell.' };

    const biz = gameState.activeBusinesses[bizIndex];
    const sellValue = Math.round(biz.capitalization * 0.7);

    gameState.cash += sellValue;
    addEvent(`Sold ${biz.name} for ${formatMoney(sellValue)} (70% of valuation).`, 'success');

    gameState.activeBusinesses.splice(bizIndex, 1);
    gameState.selectedBusinessId = null;

    gameState.activeBusinessPanel = 'home';
    recalculateDerivedValues();
    gameState.needsUIRender = true;
    render();

    return { ok: true, message: `Sold business for ${formatMoney(sellValue)}.` };
}

function openSellConfirmation() {
    gameState.activeBusinessPanel = 'sell_confirm';
    gameState.needsUIRender = true;
    render();
    return { ok: true };
}

function confirmMiniMartBusiness() {
    const shopType = getShopType();
    const input = document.getElementById('mini-mart-name-input');
    const name = input && input.value.trim() ? input.value.trim() : 'Mini Mart';

    // Check merge requirements
    if (shopType.requires && gameState.businessInventory[shopType.requires] < 3) {
        return { ok: false, message: `Need 3 Level 10 ${getShopType(shopType.requires).category}s to merge.` };
    }

    if (gameState.cash < shopType.openingCost) {
        return { ok: false, message: 'Not enough cash.' };
    }

    gameState.cash -= shopType.openingCost;

    // Consume requirements if it's a merge
    if (shopType.requires) {
        gameState.businessInventory[shopType.requires] -= 3;
        addEvent(`Merged 3 ${getShopType(shopType.requires).category}s into ${name}!`);
    }

    const newBusiness = createActiveBusiness(shopType, { name });
    gameState.miniMart = { ...newBusiness };
    gameState.activeBusinesses.push(newBusiness);
    gameState.selectedBusinessId = newBusiness.id;

    recalculateDerivedValues();
    gameState.activeBusinessPanel = 'detail';
    gameState.needsUIRender = true;
    render();
    return { ok: true, message: `Started ${name}.` };
}

function upgradeMiniMart() {
    const biz = gameState.activeBusinesses.find(b => b.id === gameState.selectedBusinessId);
    if (!biz) return { ok: false, message: 'No business selected.' };
    if (biz.stage >= 10) return { ok: false, message: 'Max level reached.' };

    const shopType = getShopType(biz.shopTypeId);
    const stages = getShopStages(biz.shopTypeId);
    const nextStage = stages[biz.stage];
    const upgradeCost = Math.round(biz.openingCost * nextStage.costMult);

    if (gameState.cash < upgradeCost) {
        addEvent(`Need ${formatMoney(upgradeCost)} to upgrade ${biz.name}.`);
        gameState.needsUIRender = true;
        render();
        return { ok: false, message: `Need ${formatMoney(upgradeCost)} to upgrade.` };
    }

    gameState.cash -= upgradeCost;
    biz.stage++;
    biz.incomePerHour = Math.round(shopType.incomePerHour * nextStage.incomeMult);
    biz.capitalization += upgradeCost;

    addEvent(`Upgraded ${biz.name} to ${nextStage.title}!`);
    recalculateDerivedValues();
    gameState.needsUIRender = true;
    render();

    if (window.navigator.vibrate) {
        window.navigator.vibrate([40, 60, 40]);
    }

    return { ok: true, message: `Upgraded to Stage ${biz.stage}.` };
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

function renderActionButton(action, id, label, isActive = false, isDisabled = false) {
    const activeClass = isActive ? ' active' : '';
    const disabledAttr = isDisabled ? ' disabled' : '';
    return `<button class="action-btn${activeClass}" type="button" data-action="${action}" data-id="${id}"${disabledAttr}>${label}</button>`;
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
        const canAccept = canMeetRequirements(contract.requirements);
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
    setHTML(elements.investmentList, assetTiles);
}

function renderRealEstate() {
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

    setHTML(elements.realEstateList, realEstate);
}

function renderItems() {
}

function renderBusinessBackButton(targetAction = 'closeBusinessPanel') {
    return `
        <button class="business-back-btn" type="button" data-action="${targetAction}">
            <i data-lucide="arrow-left"></i>
        </button>
    `;
}

function quickStartBusiness(shopTypeId) {
    const shopType = getShopType(shopTypeId);

    // Check merge requirements
    if (shopType.requires && gameState.businessInventory[shopType.requires] < 3) {
        return { ok: false, message: `Need 3 Level 10 ${getShopType(shopType.requires).category}s to merge.` };
    }

    if (gameState.cash < shopType.openingCost) {
        return { ok: false, message: 'Not enough cash.' };
    }

    if (gameState.activeBusinesses.length >= 10) {
        return { ok: false, message: 'Maximum business limit reached (10).' };
    }

    gameState.cash -= shopType.openingCost;

    // Consume requirements if it's a merge
    if (shopType.requires) {
        gameState.businessInventory[shopType.requires] -= 3;
        addEvent(`Merged 3 ${getShopType(shopType.requires).category}s into a new ${shopType.title}!`);
    }

    const newBusiness = createActiveBusiness(shopType);

    gameState.activeBusinesses.push(newBusiness);
    gameState.selectedBusinessId = newBusiness.id;
    gameState.activeBusinessPanel = 'home';
    recalculateDerivedValues();
    gameState.needsUIRender = true;
    render();
    return { ok: true, message: `Started ${shopType.title}.` };
}

function renderBusinessFlow() {
    const panel = gameState.activeBusinessPanel || 'home';

    if (elements.appContainer) {
        if (panel === 'home') {
            elements.appContainer.classList.remove('hide-nav', 'business-fullscreen');
        } else {
            elements.appContainer.classList.add('hide-nav', 'business-fullscreen');
        }
    }

    if (elements.businessHomePanel) elements.businessHomePanel.style.display = panel === 'home' ? 'block' : 'none';
    if (elements.businessListPanel) elements.businessListPanel.style.display = (panel === 'start_list' || panel === 'merge_list') ? 'block' : 'none';
    if (elements.businessConfirmPanel) elements.businessConfirmPanel.style.display = panel === 'confirm' ? 'block' : 'none';
    if (elements.businessSellConfirmPanel) elements.businessSellConfirmPanel.style.display = panel === 'sell_confirm' ? 'block' : 'none';
    if (elements.miniMartPanel) elements.miniMartPanel.style.display = panel === 'detail' ? 'block' : 'none';

    if (panel === 'home') {
        const validBusinesses = gameState.activeBusinesses.filter((biz) => biz && biz.shopTypeId);
        const incomePerHour = getTotalBusinessIncomePerHour();
        const companyCount = validBusinesses.length;

        const companyCards = validBusinesses.length > 0 ? validBusinesses.map(biz => {
            let icon = 'shopping-basket';
            let iconBg = '#22c55e';
            if (biz.shopTypeId.includes('taxi')) { icon = 'car-front'; iconBg = '#eab308'; }
            else if (biz.shopTypeId.includes('ship')) { icon = 'truck'; iconBg = '#f97316'; }
            else if (biz.shopTypeId.includes('factory')) { icon = 'factory'; iconBg = '#3b82f6'; }
            else if (biz.shopTypeId.includes('construct')) { icon = 'hammer'; iconBg = '#ef4444'; }
            else if (biz.shopTypeId.includes('car')) { icon = 'car'; iconBg = '#334155'; }
            else if (biz.shopTypeId.includes('it_')) { icon = 'monitor'; iconBg = '#6366f1'; }
            else if (biz.shopTypeId.includes('bank')) { icon = 'landmark'; iconBg = '#94a3b8'; }

            const stages = getShopStages(biz.shopTypeId);
            let canUpgrade = false;
            if (biz.stage < 10) {
                const nextStage = stages[biz.stage];
                const upgradeCost = Math.round(biz.openingCost * nextStage.costMult);
                canUpgrade = gameState.cash >= upgradeCost;
            }

            return `
                <div class="glass-card list-row" data-action="openMiniMartDetail" data-id="${biz.id}" style="margin-top: 12px; cursor: pointer; display: flex; align-items: center; gap: 16px; padding: 16px;">
                    <div class="row-icon" style="width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: ${iconBg}; color: white; position: relative;">
                        <i data-lucide="${icon}" style="width: 24px; height: 24px;"></i>
                        ${canUpgrade ? '<div class="upgrade-indicator" style="position: absolute; top: 0; right: 0; width: 12px; height: 12px; background: #ef4444; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(239, 68, 68, 0.4);"></div>' : ''}
                    </div>
                    <div class="row-copy" style="flex-grow: 1;">
                        <h4 style="font-size: 16px; margin-bottom: 2px;">${escapeHTML(biz.name)}</h4>
                        <p class="row-subtitle" style="font-size: 13px; margin: 0;">${escapeHTML(biz.category)}</p>
                        <div style="display: flex; gap: 12px; margin-top: 8px; font-size: 12px; color: var(--text-secondary); font-weight: 600;">
                            <span style="display: flex; align-items: center; gap: 4px;"><i data-lucide="bar-chart-3" style="width: 14px; height: 14px;"></i> ${biz.stage} of 10</span>
                        </div>
                        <div style="margin-top: 8px; font-size: 15px; font-weight: 800; color: var(--text-primary);">
                            ${formatMoney(biz.incomePerHour)} <span style="font-size: 12px; font-weight: 600; color: var(--text-secondary);">per sec</span>
                        </div>
                    </div>
                    <div style="color: var(--text-muted); padding-left: 8px;">
                        <i data-lucide="chevron-right" style="width: 24px; height: 24px;"></i>
                    </div>
                </div>
            `;
        }).join('') : `
            <div class="empty-state" style="margin-top: 12px;">No companies yet. Start a business!</div>
        `;

        setHTML(elements.businessHomePanel, `
            <h2 style="font-family: 'Outfit', sans-serif; font-size: 28px; font-weight: 800; margin: 20px 0 16px 4px; color: var(--text-primary);">Business</h2>
            
            <div class="hero-card glass-card" style="text-align: left; padding: 24px; margin-bottom: 16px; background: #f8fafc; border: none; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                <div style="font-family: 'Outfit', sans-serif; font-size: 40px; font-weight: 800; color: var(--text-primary);">${formatMoney(incomePerHour)}</div>
                <div style="color: var(--brand-primary); font-size: 13px; font-weight: 600; margin-top: 4px;">Total income per second</div>
            </div>

            <div style="display: flex; gap: 12px; margin-bottom: 32px;">
                <button class="action-btn" style="flex: 1; padding: 14px; font-size: 14px; font-weight: 600; border-radius: 16px; background: #3b82f6; color: white; border: none; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);" data-action="openStartBusinessList">Start a business</button>
                <button class="action-btn" style="flex: 1; padding: 14px; font-size: 14px; font-weight: 600; border-radius: 16px; background: #f1f5f9; color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.1); box-shadow: none;" data-action="openMergeBusinessList">Business mergers</button>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; padding: 0 4px;">
                <h3 style="font-size: 18px; font-weight: 800; color: var(--text-primary); margin: 0;">My companies</h3>
                <span style="color: var(--text-muted); font-weight: 600; font-size: 14px;">${companyCount}/10</span>
            </div>

            ${companyCards}
        `);
    } else if (panel === 'start_list' || panel === 'merge_list') {
        const isMerge = panel === 'merge_list';
        const title = isMerge ? 'Business mergers' : 'Choose a new business category';

        const filteredShops = SHOP_TYPES.filter(shopType => isMerge ? shopType.requires !== null : shopType.requires === null);

        const listHtml = filteredShops.map((shopType) => {
            const isLocked = shopType.requires && gameState.businessInventory[shopType.requires] < 3;
            const reqCount = shopType.requires ? gameState.businessInventory[shopType.requires] : 0;
            const hasEnoughCash = gameState.cash >= shopType.openingCost;

            const canAfford = hasEnoughCash && !isLocked;
            const opacity = canAfford ? 1 : 0.6;
            const cursor = canAfford ? 'pointer' : 'not-allowed';

            // Icon logic based on id
            let icon = 'building-2';
            let iconBg = '#3b82f6';
            if (shopType.id.includes('shop')) { icon = 'shopping-basket'; iconBg = '#22c55e'; }
            else if (shopType.id.includes('chain')) { icon = 'network'; iconBg = '#f59e0b'; }
            else if (shopType.id.includes('taxi')) { icon = 'car-front'; iconBg = '#eab308'; }
            else if (shopType.id.includes('ship')) { icon = 'truck'; iconBg = '#f97316'; }
            else if (shopType.id.includes('factory')) { icon = 'factory'; iconBg = '#3b82f6'; }
            else if (shopType.id.includes('construct')) { icon = 'hammer'; iconBg = '#ef4444'; }
            else if (shopType.id.includes('car')) { icon = 'car'; iconBg = '#334155'; }
            else if (shopType.id.includes('it_')) { icon = 'monitor'; iconBg = '#6366f1'; }
            else if (shopType.id.includes('bank')) { icon = 'landmark'; iconBg = '#94a3b8'; }

            return `
                <div class="glass-card" data-action="${canAfford ? 'selectBusinessForPurchase' : ''}" data-id="${shopType.id}" style="display: flex; flex-direction: column; justify-content: space-between; padding: 16px; border-radius: 16px; cursor: ${cursor}; opacity: ${opacity}; height: 140px; text-align: left; background: #f8fafc; border: 1px solid rgba(0,0,0,0.05); transition: transform 0.2s;">
                    <div style="width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: ${iconBg}; color: white; flex-shrink: 0;">
                        <i data-lucide="${icon}" style="width: 20px; height: 20px;"></i>
                    </div>
                    
                    <div>
                        <h4 style="font-size: 15px; font-weight: 800; color: var(--text-primary); margin-bottom: 2px; line-height: 1.2;">${escapeHTML(shopType.title)}</h4>
                        <p style="font-size: 11px; font-weight: 700; color: ${isLocked ? '#ef4444' : 'var(--text-muted)'}; margin: 0; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${isLocked ? `Need 3x ${getShopType(shopType.requires).title} (Lvl 10)` : `Available for ${formatMoney(shopType.openingCost)}`}
                        </p>
                    </div>
                </div>
            `;
        }).join('');

        setHTML(elements.businessListPanel, `
            <div style="display: flex; align-items: center; gap: 12px; margin: 16px 0 20px 0;">
                <button class="action-btn" data-action="closeBusinessPanel" style="padding: 8px; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border: none; background: #f1f5f9; cursor: pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                    <i data-lucide="arrow-left" style="width: 20px; height: 20px; color: #1e293b;"></i>
                </button>
                <h2 style="font-family: 'Outfit', sans-serif; font-size: 24px; font-weight: 800; color: var(--text-primary); margin: 0; line-height: 1.2;">${title}</h2>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding-bottom: 24px;">
                ${listHtml || '<div class="empty-state" style="grid-column: span 2;">Nothing available here yet.</div>'}
            </div>
        `);
    } else if (panel === 'confirm') {
        const shopType = getShopType(gameState.selectedShopTypeId);
        const canAfford = gameState.cash >= shopType.openingCost;

        // Icon logic same as list
        let icon = 'building-2';
        let iconBg = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
        if (shopType.id.includes('shop')) { icon = 'shopping-basket'; iconBg = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'; }
        else if (shopType.id.includes('taxi')) { icon = 'car-front'; iconBg = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'; }
        else if (shopType.id.includes('ship')) { icon = 'truck'; iconBg = 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'; }
        else if (shopType.id.includes('factory')) { icon = 'factory'; iconBg = 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'; }
        else if (shopType.id.includes('construct')) { icon = 'hammer'; iconBg = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'; }
        else if (shopType.id.includes('car')) { icon = 'car'; iconBg = 'linear-gradient(135deg, #475569 0%, #1e293b 100%)'; }
        else if (shopType.id.includes('it_')) { icon = 'monitor'; iconBg = 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)'; }
        else if (shopType.id.includes('bank')) { icon = 'landmark'; iconBg = 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'; }

        setHTML(elements.businessConfirmPanel, `
            <div style="display: flex; align-items: center; gap: 12px; margin: 16px 0 20px 0;">
                <button class="action-btn" data-action="cancelBusinessPurchase" style="padding: 8px; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border: none; background: #f1f5f9; cursor: pointer;">
                    <i data-lucide="arrow-left" style="width: 20px; height: 20px; color: #1e293b;"></i>
                </button>
                <h2 style="font-family: 'Outfit', sans-serif; font-size: 24px; font-weight: 800; color: var(--text-primary); margin: 0; line-height: 1.2;">Review Investment</h2>
            </div>

            <div style="background: white; border-radius: 24px; padding: 32px 24px; border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align: center;">
                <div style="width: 80px; height: 80px; border-radius: 24px; display: flex; align-items: center; justify-content: center; background: ${iconBg}; color: white; margin: 0 auto 24px auto; box-shadow: 0 12px 20px rgba(0,0,0,0.1);">
                    <i data-lucide="${icon}" style="width: 40px; height: 40px;"></i>
                </div>
                
                <h3 style="font-size: 24px; font-weight: 800; color: var(--text-primary); margin: 0 0 8px 0;">${escapeHTML(shopType.title)}</h3>
                <p style="font-size: 14px; font-weight: 600; color: var(--text-muted); margin: 0 0 32px 0;">New Business Acquisition</p>

                <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 32px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #f8fafc; border-radius: 16px;">
                        <span style="font-size: 14px; font-weight: 600; color: var(--text-secondary);">Acquisition Fee</span>
                        <strong style="font-size: 16px; font-weight: 800; color: var(--text-primary);">${formatMoney(shopType.openingCost)}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #f8fafc; border-radius: 16px; border: 1px solid ${canAfford ? 'transparent' : 'rgba(239, 68, 68, 0.2)'};">
                        <span style="font-size: 14px; font-weight: 600; color: var(--text-secondary);">Available Balance</span>
                        <strong style="font-size: 16px; font-weight: 800; color: ${canAfford ? '#22c55e' : '#ef4444'};">${formatMoney(gameState.cash)}</strong>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 12px;">
                    <button class="business-primary-btn wide" data-action="quickStartBusiness" data-id="${shopType.id}" ${canAfford ? '' : 'disabled'} style="height: 56px; font-size: 16px; border-radius: 18px; ${canAfford ? 'background: #1e293b;' : 'background: #94a3b8;'}">
                        ${canAfford ? 'Confirm Acquisition' : 'Insufficient Funds'}
                    </button>
                    
                    <button class="action-btn" data-action="cancelBusinessPurchase" style="height: 56px; background: transparent; color: var(--text-muted); font-size: 15px; font-weight: 700; border: none; cursor: pointer;">
                        Maybe Later
                    </button>
                </div>
            </div>

            <div style="margin-top: 24px; padding: 20px; background: rgba(59, 130, 246, 0.05); border-radius: 16px; border: 1px dashed rgba(59, 130, 246, 0.2); display: flex; gap: 12px; align-items: flex-start;">
                <i data-lucide="info" style="width: 20px; height: 20px; color: #3b82f6; flex-shrink: 0;"></i>
                <p style="font-size: 12px; font-weight: 600; color: #475569; margin: 0; line-height: 1.5; text-align: left;">
                    Buying a new business will grant you immediate daily revenue. You can liquidate it later for 70% of its total valuation if you change your mind.
                </p>
            </div>
        `);
    } else if (panel === 'detail' || panel === 'sell_confirm') {
        const biz = gameState.activeBusinesses.find(b => b.id === gameState.selectedBusinessId);

        if (!biz) {
            gameState.activeBusinessPanel = 'home';
            gameState.needsUIRender = true;
            return;
        }

        if (panel === 'detail') {
            const stages = getShopStages(biz.shopTypeId);
            const shopType = getShopType(biz.shopTypeId);

            let upgradeHTML = '';
            if (biz.stage < 10) {
                const nextStage = stages[biz.stage];
                const upgradeCost = Math.round(biz.openingCost * nextStage.costMult);
                const canUpgrade = gameState.cash >= upgradeCost;
                const currentIncomeMult = stages[biz.stage - 1].incomeMult;
                const incomeGain = Math.round(shopType.incomePerHour * (nextStage.incomeMult - currentIncomeMult));

                upgradeHTML = `
                    <div class="glass-card" style="padding: 24px; border: 1px solid rgba(59, 130, 246, 0.1); background: rgba(59, 130, 246, 0.02); margin-top: 16px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                            <div>
                                <span style="display: block; font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Next Evolution</span>
                                <h4 style="font-size: 18px; font-weight: 800; color: var(--text-primary); margin: 0;">${escapeHTML(nextStage.title)}</h4>
                            </div>
                            <div style="text-align: right;">
                                <span style="display: block; font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Boost</span>
                                <strong style="font-size: 16px; font-weight: 800; color: #22c55e;">+${formatMoney(incomeGain)}/s</strong>
                            </div>
                        </div>
                        
                        <button class="business-primary-btn wide" type="button" data-action="upgradeMiniMart" ${canUpgrade ? '' : 'disabled'} style="height: 52px; font-size: 15px; border-radius: 14px; background: ${canUpgrade ? 'var(--text-primary)' : '#cbd5e1'};">
                            Upgrade for ${formatMoney(upgradeCost)}
                        </button>
                        
                        ${!canUpgrade ? `<p style="text-align: center; font-size: 12px; font-weight: 600; color: #ef4444; margin-top: 10px;">Need ${formatMoney(upgradeCost - gameState.cash)} more</p>` : ''}
                    </div>
                `;
            } else {
                upgradeHTML = `
                    <div class="business-upgrade-card glass-card gold-border" style="margin-top: 16px;">
                        <div class="upgrade-header">
                            <span>Max Level Reached</span>
                            <strong>Archive to Merge</strong>
                        </div>
                        <p class="archive-note" style="margin-top: 8px; margin-bottom: 12px; font-size: 13px; color: var(--text-secondary);">Archive to unlock higher tier businesses.</p>
                        <button class="business-primary-btn wide gold-btn" type="button" data-action="archiveBusiness">
                            Archive Business
                        </button>
                    </div>
                `;
            }

            const progressPercent = (biz.stage / 10) * 100;

            let icon = 'building-2';
            let iconBg = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
            if (biz.shopTypeId.includes('shop')) { icon = 'shopping-basket'; iconBg = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'; }
            else if (biz.shopTypeId.includes('taxi')) { icon = 'car-front'; iconBg = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'; }
            else if (biz.shopTypeId.includes('ship')) { icon = 'truck'; iconBg = 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'; }
            else if (biz.shopTypeId.includes('factory')) { icon = 'factory'; iconBg = 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'; }
            else if (biz.shopTypeId.includes('construct')) { icon = 'hammer'; iconBg = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'; }
            else if (biz.shopTypeId.includes('car')) { icon = 'car'; iconBg = 'linear-gradient(135deg, #475569 0%, #1e293b 100%)'; }
            else if (biz.shopTypeId.includes('it_')) { icon = 'monitor'; iconBg = 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)'; }
            else if (biz.shopTypeId.includes('bank')) { icon = 'landmark'; iconBg = 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'; }

            const breakEven = getBusinessBreakEvenInfo(biz);
            const roiColor = breakEven.isProfitable ? '#16a34a' : '#d97706';
            const roiBg = breakEven.isProfitable ? '#f0fdf4' : '#fffbeb';
            const roiBorder = breakEven.isProfitable ? 'rgba(22, 163, 74, 0.18)' : 'rgba(217, 119, 6, 0.18)';
            const roiStatus = breakEven.isProfitable ? 'Profitable' : 'Not yet';
            const roiHeadline = breakEven.isProfitable
                ? `${formatSignedMoney(breakEven.profit)} profit`
                : `${formatMoney(breakEven.remaining)} to break even`;
            const roiEta = breakEven.isProfitable ? 'Paid back' : `ETA ${formatDuration(breakEven.paybackSeconds)}`;

            setHTML(elements.miniMartPanel, `
                <div style="display: flex; align-items: center; gap: 12px; margin: 16px 0 20px 0;">
                    <button class="action-btn" data-action="closeBusinessPanel" style="padding: 8px; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border: none; background: #f1f5f9; cursor: pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                        <i data-lucide="arrow-left" style="width: 20px; height: 20px; color: #1e293b;"></i>
                    </button>
                    <h2 style="font-family: 'Outfit', sans-serif; font-size: 24px; font-weight: 800; color: var(--text-primary); margin: 0; line-height: 1.2;">Management</h2>
                </div>

                <div class="glass-card" style="padding: 24px; margin-bottom: 20px; position: relative; overflow: hidden; border: none; background: #f8fafc;">
                    <div style="position: absolute; top: -20px; right: -20px; width: 120px; height: 120px; background: ${iconBg}; opacity: 0.05; border-radius: 50%;"></div>
                    
                    <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 24px;">
                        <div style="width: 64px; height: 64px; border-radius: 20px; display: flex; align-items: center; justify-content: center; background: ${iconBg}; color: white; box-shadow: 0 8px 16px rgba(0,0,0,0.1);">
                            <i data-lucide="${icon}" style="width: 32px; height: 32px;"></i>
                        </div>
                        <div>
                            <h2 style="font-size: 22px; font-weight: 800; color: var(--text-primary); margin: 0;">${escapeHTML(biz.name)}</h2>
                            <p style="font-size: 14px; font-weight: 600; color: var(--text-muted); margin: 4px 0 0 0;">${escapeHTML(biz.category)}</p>
                        </div>
                    </div>

                    <div style="margin-bottom: 8px; display: flex; justify-content: space-between; align-items: baseline;">
                        <span style="font-size: 13px; font-weight: 700; color: var(--text-primary);">Evolution Stage</span>
                        <span style="font-size: 13px; font-weight: 800; color: var(--brand-primary);">${biz.stage}/10</span>
                    </div>
                    <div style="height: 8px; background: rgba(0,0,0,0.05); border-radius: 4px; overflow: hidden; margin-bottom: 4px;">
                        <div style="height: 100%; width: ${progressPercent}%; background: ${iconBg}; border-radius: 4px; transition: width 0.5s ease;"></div>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 20px;">
                    <div class="glass-card" style="padding: 16px; display: flex; flex-direction: column; gap: 4px; background: white; border: 1px solid rgba(0,0,0,0.03);">
                        <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px;">Valuation</span>
                        <strong style="font-size: 17px; font-weight: 800; color: var(--text-primary);">${formatMoney(biz.capitalization)}</strong>
                    </div>
                    <div class="glass-card" style="padding: 16px; display: flex; flex-direction: column; gap: 4px; background: white; border: 1px solid rgba(0,0,0,0.03);">
                        <span style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px;">Revenue / sec</span>
                        <strong style="font-size: 17px; font-weight: 800; color: var(--brand-primary);">${formatMoney(biz.incomePerHour)}</strong>
                    </div>
                </div>

                <div class="glass-card" style="padding: 18px; margin-bottom: 20px; background: ${roiBg}; border: 1px solid ${roiBorder};">
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 10px;">
                        <span style="font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.6px;">Break-even</span>
                        <span style="font-size: 11px; font-weight: 800; color: ${roiColor}; text-transform: uppercase; letter-spacing: 0.6px;">${roiStatus}</span>
                    </div>
                    <strong style="display: block; font-size: 22px; font-weight: 900; color: ${roiColor}; line-height: 1.1;">${roiHeadline}</strong>
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; font-size: 12px; font-weight: 700; color: var(--text-secondary);">
                        <span>Earned ${formatMoney(breakEven.earned)} / ${formatMoney(breakEven.capitalInvested)} invested</span>
                        <span>${roiEta}</span>
                    </div>
                    <div style="height: 6px; background: rgba(0,0,0,0.08); border-radius: 999px; overflow: hidden; margin-top: 12px;">
                        <div style="height: 100%; width: ${Math.min(100, breakEven.roiPercent)}%; background: ${roiColor}; border-radius: 999px;"></div>
                    </div>
                </div>

                ${upgradeHTML}

                <div style="margin-top: 32px; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 24px;">
                    <button class="action-btn" data-action="openSellConfirmation" style="width: 100%; padding: 16px; border-radius: 16px; background: #fff5f5; color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.1); font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i data-lucide="trash-2" style="width: 18px; height: 18px;"></i>
                        Sell Business (Return ${formatMoney(Math.round(biz.capitalization * 0.7))})
                    </button>
                </div>
            `);
        } else if (panel === 'sell_confirm') {
            const sellValue = Math.round(biz.capitalization * 0.7);

            setHTML(elements.businessSellConfirmPanel, `
                <div style="display: flex; align-items: center; gap: 12px; margin: 16px 0 20px 0;">
                    <button class="action-btn" data-action="openMiniMartDetail" style="padding: 8px; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border: none; background: #f1f5f9; cursor: pointer;">
                        <i data-lucide="arrow-left" style="width: 20px; height: 20px; color: #1e293b;"></i>
                    </button>
                    <h2 style="font-family: 'Outfit', sans-serif; font-size: 24px; font-weight: 800; color: var(--text-primary); margin: 0;">Liquidate Business</h2>
                </div>

                <div style="background: white; border-radius: 24px; padding: 32px 24px; border: 1px solid rgba(239, 68, 68, 0.1); box-shadow: 0 10px 30px rgba(239, 68, 68, 0.05); text-align: center;">
                    <div style="width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #fee2e2; color: #ef4444; margin: 0 auto 24px auto;">
                        <i data-lucide="alert-triangle" style="width: 40px; height: 40px;"></i>
                    </div>
                    
                    <h3 style="font-size: 22px; font-weight: 800; color: var(--text-primary); margin: 0 0 12px 0;">Are you sure?</h3>
                    <p style="font-size: 15px; color: var(--text-secondary); line-height: 1.6; margin: 0 0 32px 0;">
                        You are about to sell <strong>${escapeHTML(biz.name)}</strong>. This action cannot be undone.
                    </p>

                    <div style="background: #f8fafc; border-radius: 16px; padding: 20px; margin-bottom: 32px; text-align: left;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                            <span style="font-size: 14px; color: var(--text-muted);">Current Valuation</span>
                            <strong style="font-size: 14px; color: var(--text-primary);">${formatMoney(biz.capitalization)}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; padding-top: 12px; border-top: 1px solid rgba(0,0,0,0.05);">
                            <span style="font-size: 14px; font-weight: 700; color: var(--text-primary);">Liquidation Value (70%)</span>
                            <strong style="font-size: 18px; font-weight: 800; color: #ef4444;">${formatMoney(sellValue)}</strong>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <button class="action-btn" data-action="sellBusiness" style="height: 56px; background: #ef4444; color: white; border-radius: 18px; font-size: 16px; font-weight: 700; border: none; cursor: pointer; box-shadow: 0 8px 16px rgba(239, 68, 68, 0.2);">
                            Confirm Sale
                        </button>
                        
                        <button class="action-btn" data-action="openMiniMartDetail" style="height: 56px; background: transparent; color: var(--text-muted); font-size: 15px; font-weight: 700; border: none; cursor: pointer;">
                            Cancel & Keep Business
                        </button>
                    </div>
                </div>
            `);
        }
    }
}

function renderDynamicSections() {
    renderJobs();
    renderFreelanceBoard();
    renderActiveContracts();
    renderInvestments();
    renderRealEstate();
    renderItems();
    renderBusinessFlow();
}

function getActiveView() {
    const activeViewEl = document.querySelector('.view.active');
    return activeViewEl ? activeViewEl.id.replace('view-', '') : 'profile';
}

function renderMoneyAndClickerStats() {
    recalculateDerivedValues();

    const currentJob = getCurrentJob();
    const hourlyRate = currentJob ? Math.round(currentJob.salary / 160) : 0;

    if (elements.balance) elements.balance.textContent = formatMoney(gameState.cash);
    if (elements.cashflowLabel) {
        const jobIncomePerSec = hourlyRate;
        const businessGrossPerSec = getTotalBusinessIncomePerHour();
        const taxPerSec = calculateBusinessTax(businessGrossPerSec);
        const businessNetPerSec = Math.max(0, businessGrossPerSec - taxPerSec);
        const totalNetPerSec = jobIncomePerSec + businessNetPerSec;

        elements.cashflowLabel.textContent = `+${formatMoney(totalNetPerSec)}/s`;
        if (elements.businessProfit) {
            elements.businessProfit.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                    <span>Business Profit:</span>
                    <span style="color: var(--brand-primary);">${formatMoney(businessNetPerSec)}/s</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; font-size: 11px; opacity: 0.7; margin-top: 4px;">
                    <span>Gross ${formatMoney(businessGrossPerSec)}/s | Tax (${Math.round(getBusinessTaxRate(businessGrossPerSec) * 100)}%):</span>
                    <span style="color: #ef4444;">-${formatMoney(taxPerSec)}/s</span>
                </div>
            `;
        }
    }

    const headerInfo = {
        'earnings': { heroLabel: 'Active Income', heroValue: `${formatMoney(hourlyRate)}/hr` },
        'investing': { heroLabel: 'Portfolio Value', heroValue: formatMoney(getPortfolioValue()) },
        'profile': { heroLabel: 'Available Cash', heroValue: formatMoney(gameState.cash) },
        'business': { heroLabel: 'Business Profit', heroValue: `${formatMoney(gameState.businessProfit)}/s` },
        'items': { heroLabel: 'Shop', heroValue: 'No Bills' }
    };

    const activeView = getActiveView();
    const info = headerInfo[activeView] || headerInfo['profile'];

    const activeSection = document.getElementById(`view-${activeView}`);
    if (activeSection) {
        const hLabel = activeSection.querySelector('.hero-label');
        const hValue = activeSection.querySelector('.hero-value');
        const hSubline = activeSection.querySelector('.cashflow-indicator');

        setText(hLabel, info.heroLabel);
        setText(hValue, info.heroValue);

        const businessGrossPerSec = getTotalBusinessIncomePerHour();
        const totalNetPerSec = hourlyRate + Math.max(0, businessGrossPerSec - calculateBusinessTax(businessGrossPerSec));
        setText(hSubline, `+${formatMoney(totalNetPerSec)}/s`);
    }

    if (elements.clickZone) {
        const progress = Math.min(100, (gameState.cash / gameState.upgradeCost) * 100);
        if (elements.upgradeFill) elements.upgradeFill.style.width = `${progress}%`;

        const tierName = TIER_NAMES[gameState.tapLevel - 1] || "Elite";
        setText(elements.profileRank, tierName);
        setText(elements.statTierLevel, gameState.tapLevel);
        setText(elements.statTapValue, formatMoney(gameState.tapValue));
        if (elements.upgradeCostInline) elements.upgradeCostInline.textContent = formatMoney(gameState.upgradeCost);

        const canUpgrade = gameState.cash >= gameState.upgradeCost;
        if (elements.upgradeBtnText) {
            elements.upgradeBtnText.textContent = canUpgrade ? `Upgrade - ${formatMoney(gameState.upgradeCost)}` : `Need ${formatMoney(gameState.upgradeCost)}`;
        }

        if (elements.upgradeBtn) {
            elements.upgradeBtn.disabled = !canUpgrade;
        }

        updateAutoClickButton();
    }
}

function updateBusinessUpgradeAvailability() {
    if (gameState.activeBusinessPanel !== 'detail') return;

    const biz = gameState.activeBusinesses.find(b => b.id === gameState.selectedBusinessId);
    if (!biz || biz.stage >= 10) return;

    const stages = getShopStages(biz.shopTypeId);
    const nextStage = stages[biz.stage];
    if (!nextStage) return;

    const upgradeCost = Math.round(biz.openingCost * nextStage.costMult);
    const upgradeButton = elements.miniMartPanel ? elements.miniMartPanel.querySelector('[data-action="upgradeMiniMart"]') : null;
    if (upgradeButton) {
        upgradeButton.disabled = gameState.cash < upgradeCost;
        upgradeButton.style.background = gameState.cash >= upgradeCost ? 'var(--text-primary)' : '#cbd5e1';
    }
}

function render() {
    renderMoneyAndClickerStats();

    if (gameState.needsUIRender) {

        renderDynamicSections();

        if (window.lucide) {
            window.lucide.createIcons();
        }

        gameState.needsUIRender = false;
    }

    window.dispatchEvent(new CustomEvent('richlifesim:update', {
        detail: getGameSnapshot()
    }));
}

function gameLoop(currentTime) {
    const delta = currentTime - lastFrameTime;
    lastFrameTime = currentTime;

    if (!gameState.isPaused) {
        const currentJob = getCurrentJob();
        const hourlyRate = currentJob ? Math.round(currentJob.salary / 160) : 0;
        const businessGrossPerSec = getTotalBusinessIncomePerHour();
        const businessTaxRate = getBusinessTaxRate(businessGrossPerSec);
        const businessNetPerSec = Math.max(0, businessGrossPerSec - calculateBusinessTax(businessGrossPerSec));
        const totalNetPerSec = hourlyRate + businessNetPerSec;

        if (totalNetPerSec > 0) {
            gameState.cash += (totalNetPerSec * delta) / 1000;
            gameState.activeBusinesses.forEach((biz) => {
                if (!biz.earningsAllTime) biz.earningsAllTime = 0;
                biz.earningsAllTime += ((biz.incomePerHour || 0) * (1 - businessTaxRate) * delta) / 1000;
            });

            if (gameState.activeBusinessPanel === 'detail' && currentTime - lastBusinessDetailRefresh >= 1000) {
                lastBusinessDetailRefresh = currentTime;
                gameState.needsUIRender = true;
            }
        }

        gameState.dayAccumulator += delta * gameState.speed;
        let didProcessTick = false;

        while (gameState.dayAccumulator >= DAY_LENGTH_MS) {
            gameState.dayAccumulator -= DAY_LENGTH_MS;
            processDailyTick();
            didProcessTick = true;
        }

        // Always render if we have passive income to show balance increasing
        if (didProcessTick) {
            gameState.needsUIRender = true;
        }

        if (didProcessTick || totalNetPerSec > 0) {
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

        render();
    });
    });
}


function applyClickEarnings(event, options = {}) {
    const { isAuto = false } = options;
    const amount = gameState.tapValue;
    gameState.cash += amount;

    if (event) {
        createFloatingText(event.clientX, event.clientY, `+${formatMoney(amount)}`);
    }

    const now = performance.now();
    if (!isAuto || now - lastClickerStatsRefresh >= 250) {
        lastClickerStatsRefresh = now;
        renderMoneyAndClickerStats();
        updateBusinessUpgradeAvailability();
    }
}

function updateAutoClickButton() {
    if (!elements.autoClickBtn) return;
    elements.autoClickBtn.classList.toggle('active', gameState.isAutoClicking);
    if (elements.autoClickBtnText) {
        elements.autoClickBtnText.textContent = gameState.isAutoClicking ? 'Stop Auto Click' : 'Auto Click';
    }
}

function stopAutoClick() {
    if (autoClickInterval) {
        clearInterval(autoClickInterval);
        autoClickInterval = null;
    }
    gameState.isAutoClicking = false;
    updateAutoClickButton();
}

function toggleAutoClick() {
    if (gameState.isAutoClicking) {
        stopAutoClick();
        return;
    }

    gameState.isAutoClicking = true;
    updateAutoClickButton();
    autoClickInterval = setInterval(() => {
        applyClickEarnings(null, { isAuto: true });
    }, 100);
}

function setupClicker() {
    if (!elements.clickZone) return;

    elements.clickZone.addEventListener('click', (e) => {
        applyClickEarnings(e);

        if (window.navigator.vibrate) {
            window.navigator.vibrate(10);
        }
    });

    if (elements.upgradeBtn) {
        elements.upgradeBtn.addEventListener('click', () => {
            if (gameState.cash >= gameState.upgradeCost) {
                gameState.cash -= gameState.upgradeCost;
                gameState.tapLevel++;
                gameState.tapValue = Number((gameState.tapValue * CLICKER_VALUE_MULTIPLIER).toFixed(2));
                gameState.upgradeCost = Math.round(gameState.upgradeCost * CLICKER_COST_MULTIPLIER);

                const nextTier = TIER_NAMES[gameState.tapLevel - 1] || "Elite";
                addEvent(`Clicker upgraded to ${nextTier}!`);
                gameState.needsUIRender = true;
                render();

                if (window.navigator.vibrate) {
                    window.navigator.vibrate([30, 50, 30]);
                }
            }
        });
    }

    if (elements.autoClickBtn) {
        elements.autoClickBtn.addEventListener('click', () => {
            toggleAutoClick();
        });
    }
}

function createFloatingText(x, y, text) {
    const el = document.createElement('div');
    el.className = 'floating-cash';
    el.textContent = text;

    // Adjust position relative to the viewport since we use position: fixed
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    document.body.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, 800);
}

function setupComingSoonButtons() {
    document.querySelectorAll('[data-coming-soon]').forEach((button) => {
        button.addEventListener('click', () => {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 100);

            addEvent(button.dataset.comingSoon);
            gameState.needsUIRender = true;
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
            openStartBusinessList,
            'open-start-business-list': openStartBusinessList,
            openMergeBusinessList,
            'open-merge-business-list': openMergeBusinessList,
            openMiniMartDetail,
            'open-mini-mart-detail': openMiniMartDetail,
            closeBusinessPanel,
            'close-business-panel': closeBusinessPanel,
            confirmMiniMartBusiness,
            'confirm-mini-mart-business': confirmMiniMartBusiness,
            upgradeMiniMart,
            'upgrade-mini-mart': upgradeMiniMart,
            archiveBusiness,
            'archive-business': archiveBusiness,
            sellBusiness,
            'sell-business': sellBusiness,
            openSellConfirmation,
            'open-sell-confirmation': openSellConfirmation,
            quickStartBusiness,
            'quick-start-business': quickStartBusiness,
            selectBusinessForPurchase,
            'select-business-for-purchase': selectBusinessForPurchase,
            cancelBusinessPurchase,
            'cancel-business-purchase': cancelBusinessPurchase
        };

        if (actionElement.hasAttribute('disabled') || actionElement.classList.contains('disabled')) {
            return;
        }

        if (actions[action]) {
            event.preventDefault();
            const result = actions[action](id);

            // Always render and update UI after an action
            gameState.needsUIRender = true;
            recalculateDerivedValues();
            render();

            if (result && result.message) {
                addEvent(result.message, result.ok ? 'success' : 'warning');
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
            openStartBusinessList,
            openMergeBusinessList,
            openMiniMartDetail,
            closeBusinessPanel,
            confirmMiniMartBusiness
        },
        getSnapshot: getGameSnapshot,
        recalculateDerivedValues,
        render
    };
}

function init() {
    cacheElements();
    lucide.createIcons();
    setupNavigation();
    setupActionControls();
    setupComingSoonButtons();
    setupClicker();
    exposeGameApi();
    recalculateDerivedValues();
    addEvent('Realtime simulation initialized.');
    render();
    requestAnimationFrame(gameLoop);
}

init();
console.log('Rich Life Simulator - Balanced Economy v2.0 Loaded');
