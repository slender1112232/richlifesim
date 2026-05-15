const DAY_LENGTH_MS = 1000;
const DAYS_PER_MONTH = 30;
const MONTHS_PER_YEAR = 12;
const MAX_LOG_ENTRIES = 8;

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
    { id: 'local_shop', title: 'Local shop', openingCost: 3000, stage: 1, category: 'Local shop', capitalization: 3000, incomePerHour: 20, requires: null },
    { id: 'small_chain', title: 'A small chain of shops', openingCost: 500000, stage: 1, category: 'Small chain', capitalization: 500000, incomePerHour: 1500, requires: 'local_shop' },
    { id: 'large_chain', title: 'Large chain of shops', openingCost: 5000000000, stage: 1, category: 'Large chain', capitalization: 5000000000, incomePerHour: 1000000, requires: 'small_chain' }
];

const MINI_MART_STAGES = [
    { stage: 1, title: 'Street Stall', incomeMult: 1.0, costMult: 0 },
    { stage: 2, title: 'Corner Shop', incomeMult: 2.0, costMult: 3.0 },
    { stage: 3, title: 'Community Mart', incomeMult: 3.5, costMult: 10.0 },
    { stage: 4, title: 'Standard Mini Mart', incomeMult: 6.0, costMult: 30.0 },
    { stage: 5, title: 'Premium Boutique', incomeMult: 10.0, costMult: 100.0 },
    { stage: 6, title: 'Superette', incomeMult: 15.0, costMult: 300.0 },
    { stage: 7, title: 'Flagship Store', incomeMult: 22.5, costMult: 800.0 },
    { stage: 8, title: 'Regional Hub', incomeMult: 32.5, costMult: 2500.0 },
    { stage: 9, title: 'Metropolitan Mart', incomeMult: 45.0, costMult: 6000.0 },
    { stage: 10, title: 'Empire Hypermarket', incomeMult: 62.5, costMult: 15000.0 }
];

const SMALL_CHAIN_STAGES = [
    { stage: 1, title: 'Local Network', incomeMult: 1.0, costMult: 0 },
    { stage: 2, title: 'District Chain', incomeMult: 2.0, costMult: 5.0 },
    { stage: 3, title: 'Citywide Presence', incomeMult: 4.0, costMult: 20.0 },
    { stage: 4, title: 'Regional Expansion', incomeMult: 8.0, costMult: 80.0 },
    { stage: 5, title: 'Multi-City Brand', incomeMult: 13.5, costMult: 250.0 },
    { stage: 6, title: 'State Monopoly', incomeMult: 20.0, costMult: 800.0 },
    { stage: 7, title: 'National Leader', incomeMult: 30.0, costMult: 2500.0 },
    { stage: 8, title: 'National Empire', incomeMult: 43.5, costMult: 8000.0 },
    { stage: 9, title: 'Continental Giant', incomeMult: 60.0, costMult: 20000.0 },
    { stage: 10, title: 'Global Franchise', incomeMult: 83.5, costMult: 50000.0 }
];

const LARGE_CHAIN_STAGES = [
    { stage: 1, title: 'National Anchor', incomeMult: 1.0, costMult: 0 },
    { stage: 2, title: 'Continental Coverage', incomeMult: 2.5, costMult: 10.0 },
    { stage: 3, title: 'Global Logistics Hub', incomeMult: 6.0, costMult: 50.0 },
    { stage: 4, title: 'International Icon', incomeMult: 15.0, costMult: 250.0 },
    { stage: 5, title: 'Worldwide Presence', incomeMult: 30.0, costMult: 800.0 },
    { stage: 6, title: 'Global Disruptor', incomeMult: 50.0, costMult: 3000.0 },
    { stage: 7, title: 'Market Hegemon', incomeMult: 75.0, costMult: 10000.0 },
    { stage: 8, title: 'Economic Force', incomeMult: 110.0, costMult: 30000.0 },
    { stage: 9, title: 'World Titan', incomeMult: 160.0, costMult: 80000.0 },
    { stage: 10, title: 'Supreme Tycoon Empire', incomeMult: 250.0, costMult: 200000.0 }
];

const gameState = {
    age: 18,
    year: 1,
    month: 1,
    day: 1,
    daysElapsed: 0,
    cash: 50000,
    debt: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    monthlyCashflow: 0,
    isPaused: false,
    speed: 1,
    dayAccumulator: 0,
    tapLevel: 1,
    tapValue: 1,
    upgradeCost: 250,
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
gameState.netWorth = 50000;
gameState.passiveIncome = 0;
gameState.businessProfit = 0;
gameState.retirementProgress = 0;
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
gameState.businessInventory = {
    local_shop: 0,
    small_chain: 0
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

function getTotalBusinessIncomePerHour() {
    if (gameState.miniMart.isCreated) {
        return gameState.miniMart.incomePerHour;
    }
    return Math.max(0, gameState.businessProfit / 160);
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
    gameState.monthlyExpenses = Math.round(itemExpenses + Math.max(0, businessTotals.burn - businessTotals.revenue));
    gameState.netWorth = Math.round(gameState.cash + getPortfolioValue() - gameState.debt);
    gameState.monthlyCashflow = gameState.monthlyIncome - gameState.monthlyExpenses;
    gameState.retirementProgress = clamp((gameState.passiveIncome / Math.max(gameState.monthlyExpenses * 1.2, 1)) * 100, 0, 100);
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
    elements.businessOverview = document.getElementById('business-overview');
    elements.businessList = document.getElementById('business-list');
    elements.miniMartPanel = document.getElementById('mini-mart-panel');
    elements.upgradeFill = document.getElementById('upgrade-fill');
    elements.upgradeBtn = document.getElementById('upgrade-btn');
    elements.upgradeBtnText = document.getElementById('upgrade-btn-text');
    elements.upgradeCostInline = document.getElementById('upgrade-cost-inline');
    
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

    if (gameState.cash < gameState.monthlyExpenses) {
        warnings.push({ type: 'cash', label: 'Cash Crisis' });
    }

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

    if (gameState.cash < gameState.monthlyExpenses) {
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

    gameState.cash -= gameState.monthlyExpenses;
    addEvent(`Monthly bills paid: ${formatMoney(gameState.monthlyExpenses)}.`);

    if (gameState.cash < 0) {
        const deficit = Math.abs(gameState.cash);
        gameState.debt += deficit;
        gameState.cash = 0;
        addEvent(`Deficit converted into debt: ${formatMoney(deficit)}.`);
    }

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
    const business = findById(BUSINESSES, businessId);
    if (!business) return { ok: false, message: 'Business not found.' };
    if (gameState.activeBusinesses.some((activeBusiness) => activeBusiness.id === business.id)) {
        return { ok: false, message: 'Business already active.' };
    }
    if (gameState.cash < business.startupCost) {
        addEvent(`Not enough cash to start ${business.title}.`, 'warning');
        gameState.needsUIRender = true;
        render();
        return { ok: false, message: 'Not enough cash.' };
    }

    gameState.cash -= business.startupCost;
    gameState.activeBusinesses.push({ id: business.id, startedDay: gameState.daysElapsed });
    recalculateDerivedValues();
    addEvent(`Started business: ${business.title}.`);
    gameState.needsUIRender = true;
    render();
    return { ok: true, message: `Started ${business.title}.` };
}

function openMiniMart() {
    if (!gameState.miniMart.isCreated) {
        gameState.activeBusinessPanel = 'business_category';
        return { ok: true, message: 'Choose a shop category first.' };
    }

    gameState.activeBusinessPanel = 'mini_mart_detail';
    return { ok: true, message: 'Opened Mini Mart dashboard.' };
}

function closeBusinessPanel() {
    gameState.activeBusinessPanel = 'business_home';
    return { ok: true, message: 'Returned to business dashboard.' };
}

function miniMartPlaceholder() {
    return { ok: false, message: 'Mini Mart logic coming later.' };
}

function openBusinessCategory() {
    gameState.activeBusinessPanel = 'business_category';
    return { ok: true, message: 'Choose a new business category.' };
}

function selectBusinessCategory(categoryId) {
    gameState.selectedBusinessCategory = categoryId || 'mini_mart';
    gameState.activeBusinessPanel = 'business_shop_type';
    return { ok: true, message: 'Choose the type of shop.' };
}

function selectShopType(shopTypeId) {
    gameState.selectedShopTypeId = shopTypeId;
    gameState.activeBusinessPanel = 'business_name';
    return { ok: true, message: 'Enter shop name.' };
}

function archiveBusiness() {
    const miniMart = gameState.miniMart;
    if (miniMart.stage < 10) return { ok: false, message: 'Only Level 10 businesses can be archived.' };
    
    gameState.businessInventory[miniMart.shopTypeId]++;
    addEvent(`Archived ${miniMart.name}. You now have ${gameState.businessInventory[miniMart.shopTypeId]} Level 10 ${getShopType(miniMart.shopTypeId).category}s.`);
    
    miniMart.isCreated = false;
    miniMart.stage = 0;
    miniMart.incomePerHour = 0;
    
    gameState.activeBusinesses = gameState.activeBusinesses.filter(b => b.id !== 'mini_mart');
    
    recalculateDerivedValues();
    gameState.needsUIRender = true;
    render();
    
    return { ok: true, message: 'Business archived successfully.' };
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
    gameState.needsUIRender = true;
    render();
    return { ok: true, message: `Started ${name}.` };
}

function upgradeMiniMart() {
    const miniMart = gameState.miniMart;
    if (miniMart.stage >= 10) return { ok: false, message: 'Max level reached.' };

    const shopType = getShopType(miniMart.shopTypeId);
    const stages = getShopStages(miniMart.shopTypeId);
    const nextStage = stages[miniMart.stage];
    const upgradeCost = Math.round(miniMart.openingCost * nextStage.costMult);

    if (gameState.cash < upgradeCost) {
        addEvent(`Need ${formatMoney(upgradeCost)} to upgrade ${miniMart.name}.`);
        gameState.needsUIRender = true;
        render();
        return { ok: false, message: `Need ${formatMoney(upgradeCost)} to upgrade.` };
    }

    gameState.cash -= upgradeCost;
    miniMart.stage++;
    miniMart.incomePerHour = Math.round(shopType.incomePerHour * nextStage.incomeMult);
    miniMart.capitalization += upgradeCost;

    addEvent(`Upgraded ${miniMart.name} to ${nextStage.title}!`);
    recalculateDerivedValues();
    gameState.needsUIRender = true;
    render();

    if (window.navigator.vibrate) {
        window.navigator.vibrate([40, 60, 40]);
    }

    return { ok: true, message: `Upgraded to Stage ${miniMart.stage}.` };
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
        <div class="biz-company-card glass-card" data-action="openMiniMart">
            <div class="biz-company-header">
                <div class="biz-company-icon"><i data-lucide="shopping-basket"></i></div>
                <div>
                    <h3>${escapeHTML(gameState.miniMart.name)}</h3>
                    <span class="biz-company-type">Shop</span>
                </div>
                <div class="biz-chevron"><i data-lucide="chevron-right"></i></div>
            </div>

            <div class="stat-tiles-row" style="margin-top:16px; margin-bottom: 0;">
                <div class="stat-tile">
                    <div class="stat-tile-icon"><i data-lucide="bar-chart-3"></i></div>
                    <div class="stat-tile-content">
                        <div class="stat-tile-value">${gameState.miniMart.stage}</div>
                        <div class="stat-tile-label">Stage</div>
                    </div>
                </div>
                <div class="stat-tile wide">
                    <div class="stat-tile-icon"><i data-lucide="grid-2x2"></i></div>
                    <div class="stat-tile-content">
                        <div class="stat-tile-value">${escapeHTML(gameState.miniMart.category)}</div>
                        <div class="stat-tile-label">Category</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="biz-invest-card glass-card">
            <div class="biz-invest-icon"><i data-lucide="store"></i></div>
            <h4>Opening of new sales outlets</h4>
            <div class="biz-invest-row">
                <span>Income per second</span>
                <strong>${formatMoney(gameState.miniMart.incomePerHour)}</strong>
            </div>
            <div class="biz-invest-row accent">
                <span><i data-lucide="arrow-up" style="width:14px;height:14px;display:inline;vertical-align:-2px;"></i> Expected profit growth</span>
            </div>
        </div>
    ` : `
        <div class="biz-empty-state glass-card">
            <div class="biz-empty-icon"><i data-lucide="building-2"></i></div>
            <h4>Start Your Empire</h4>
            <p>Open your first business and start earning passive income.</p>
        </div>
    `;

    setHTML(elements.businessOverview, `
        <div class="biz-home">
            <div class="biz-income-hero glass-card">
                <span class="biz-income-label">Total income per second</span>
                <strong class="biz-income-value">${formatMoney(incomePerHour)}</strong>
            </div>

            <div class="biz-section-head">
                <h3>My Companies</h3>
                <span class="biz-count">${companyCount}/10</span>
            </div>

            ${companyCard}

            <button class="biz-open-btn" type="button" data-action="openBusinessCategory">
                <i data-lucide="plus-circle"></i>
                Open new outlets
            </button>
            <div class="biz-balance-line">Balance: <strong>${formatMoney(gameState.cash)}</strong></div>
        </div>
    `);
}

function renderBusinessCategory() {
    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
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
    const rows = SHOP_TYPES.map((shopType) => {
        const isLocked = shopType.requires && gameState.businessInventory[shopType.requires] < 3;
        const reqCount = shopType.requires ? gameState.businessInventory[shopType.requires] : 0;
        const hasEnoughCash = gameState.cash >= shopType.openingCost;
        const canAffordClass = (!isLocked && !hasEnoughCash) ? 'insufficient-funds' : '';
        
        return `
            <div class="business-type-card ${isLocked ? 'locked' : ''} ${canAffordClass}" data-action="${isLocked ? '' : 'selectShopType'}" data-id="${shopType.id}">
                <div class="business-type-icon">
                    <i data-lucide="${isLocked ? 'lock' : (shopType.requires ? 'merge' : 'circle-dollar-sign')}"></i>
                </div>
                <div>
                    <h3>${escapeHTML(shopType.title)}</h3>
                    <p class="${canAffordClass}">${isLocked ? `Need 3x Lv10 ${getShopType(shopType.requires).category} (${reqCount}/3)` : `Merge Cost: ${formatMoney(shopType.openingCost)}`}</p>
                </div>
            </div>
        `;
    }).join('');

    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            ${renderBusinessBackButton('openBusinessCategory')}
            <h2 class="business-screen-title">Choose the type of shop</h2>
            <div class="business-type-list">${rows}</div>
        </div>
    `);
}

function renderBusinessName() {
    const shopType = getShopType();
    const canAfford = gameState.cash >= shopType.openingCost;

    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            ${renderBusinessBackButton('selectBusinessCategory')}
            <h2 class="business-screen-title">Enter shop name</h2>
            <label class="business-name-field">
                <span><i data-lucide="dice-5"></i></span>
                <input id="mini-mart-name-input" type="text" value="${escapeHTML(gameState.miniMart.name || 'Mini Mart')}" maxlength="28">
                <i data-lucide="pencil"></i>
            </label>
            <div class="business-opening-cost ${canAfford ? '' : 'insufficient-funds'}">
                <span>Opening costs</span>
                <strong>${formatMoney(shopType.openingCost)}</strong>
            </div>
            <button class="business-primary-btn wide" type="button" data-action="confirmMiniMartBusiness" ${canAfford ? '' : 'disabled'}>
                ${canAfford ? 'Start a business' : 'Insufficient Funds'}
            </button>
        </div>
    `);
}

function renderMiniMartDetail() {
    const miniMart = gameState.miniMart;
    setHTML(elements.miniMartPanel, `
        <div class="business-flow-screen">
            <div class="business-detail-top">
                ${renderBusinessBackButton('closeBusinessPanel')}
                <button class="business-icon-btn" type="button" data-action="miniMartPlaceholder"><i data-lucide="pencil"></i></button>
            </div>
            
            <div class="business-detail-brand">
                <div class="business-category-icon shop"><i data-lucide="shopping-basket"></i></div>
                <h2>${escapeHTML(miniMart.name)}</h2>
                <p>Stage ${miniMart.stage} • ${miniMart.category}</p>
            </div>

            <div class="business-metric-card glass-card large">
                <span>Earnings all time</span>
                <strong>${formatMoney(miniMart.earningsAllTime)}</strong>
            </div>

            <div class="business-metric-grid">
                <div class="business-metric-card glass-card">
                    <span>Capitalization</span>
                    <strong>${formatMoney(miniMart.capitalization)}</strong>
                </div>
                <div class="business-metric-card glass-card">
                    <span>Income/s</span>
                    <strong>${formatMoney(miniMart.incomePerHour)}</strong>
                </div>
            </div>

            <div class="business-upgrade-section">
                ${miniMart.stage < 10 ? (() => {
                    const stages = getShopStages(miniMart.shopTypeId);
                    const nextStage = stages[miniMart.stage];
                    const shopType = getShopType(miniMart.shopTypeId);
                    const upgradeCost = Math.round(miniMart.openingCost * nextStage.costMult);
                    const canUpgrade = gameState.cash >= upgradeCost;
                    const currentIncomeMult = stages[miniMart.stage - 1].incomeMult;
                    const incomeGain = Math.round(shopType.incomePerHour * (nextStage.incomeMult - currentIncomeMult));

                    return `
                        <div class="business-upgrade-card glass-card">
                            <div class="upgrade-header">
                                <span>Next: ${nextStage.title}</span>
                                <strong>+${formatMoney(incomeGain)}/s</strong>
                            </div>
                            <button class="business-primary-btn wide" type="button" data-action="upgradeMiniMart" ${canUpgrade ? '' : 'disabled'}>
                                Upgrade for ${formatMoney(upgradeCost)}
                            </button>
                        </div>
                    `;
                })() : `
                    <div class="business-upgrade-card glass-card gold-border">
                        <div class="upgrade-header">
                            <span>Max Level Reached</span>
                            <strong>Archive to Merge</strong>
                        </div>
                        <p class="archive-note" style="margin-top: 8px; margin-bottom: 12px; font-size: 13px; color: var(--text-secondary);">Archive 3 Level 10 shops to unlock the next business tier.</p>
                        <button class="business-primary-btn wide gold-btn" type="button" data-action="archiveBusiness">
                            Archive Business
                        </button>
                    </div>
                `}
            </div>
            
            <div class="business-footer-actions">
                <button class="business-danger-outline" type="button" data-action="miniMartPlaceholder">Close</button>
            </div>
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
    if (elements.appContainer) {
        elements.appContainer.classList.toggle('hide-nav', !isHome);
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


function renderDynamicSections() {
    renderJobs();
    renderFreelanceBoard();
    renderActiveContracts();
    renderInvestments();
    renderItems();
    renderBusinessFlow();
}

function render() {
    recalculateDerivedValues();

    const currentJob = getCurrentJob();
    const hourlyRate = currentJob ? Math.round(currentJob.salary / 160) : 0;

    if (elements.balance) elements.balance.textContent = formatMoney(gameState.cash);
    if (elements.cashflowLabel) {
        const jobIncomePerSec = hourlyRate; 
        const businessNetPerSec = getTotalBusinessIncomePerHour();
        const totalNetPerSec = jobIncomePerSec + businessNetPerSec;
        elements.cashflowLabel.textContent = `+${formatMoney(totalNetPerSec)}/s`;
    }

    if (gameState.needsUIRender) {
        // Update Header & Hero Card based on view
        const activeView = document.querySelector('.view.active').id.replace('view-', '');
        
        const headerInfo = {
            'earnings': { heroLabel: 'Active Income', heroValue: `${formatMoney(hourlyRate)}/hr` },
            'investing': { heroLabel: 'Portfolio Value', heroValue: formatMoney(getPortfolioValue()) },
            'profile': { heroLabel: 'Available Cash', heroValue: formatMoney(gameState.cash) },
            'business': { heroLabel: 'Business Profit', heroValue: `${formatMoney(getTotalBusinessIncomePerHour())}/s` },
            'items': { heroLabel: 'Monthly Bills', heroValue: formatMoney(gameState.monthlyExpenses) }
        };

        const info = headerInfo[activeView] || headerInfo['profile'];

        const activeSection = document.getElementById(`view-${activeView}`);
        if (activeSection) {
            const hLabel = activeSection.querySelector('.hero-label');
            const hValue = activeSection.querySelector('.hero-value');
            const hSubline = activeSection.querySelector('.cashflow-indicator');

            setText(hLabel, info.heroLabel);
            setText(hValue, info.heroValue);
            
            const totalNetPerSec = hourlyRate + getTotalBusinessIncomePerHour();
            setText(hSubline, `+${formatMoney(totalNetPerSec)}/s`);
        }

        renderDynamicSections();

        if (elements.clickZone) {
            const progress = Math.min(100, (gameState.cash / gameState.upgradeCost) * 100);
            if (elements.upgradeFill) elements.upgradeFill.style.width = `${progress}%`;

            const tierName = TIER_NAMES[gameState.tapLevel - 1] || "Elite";
            
            // Update new profile elements
            setText(elements.profileRank, tierName);
            setText(elements.statTierLevel, gameState.tapLevel);
            setText(elements.statTapValue, formatMoney(gameState.tapValue));
            if (elements.upgradeCostInline) elements.upgradeCostInline.textContent = formatMoney(gameState.upgradeCost);

            if (elements.upgradeBtnText) {
                const canUpgrade = gameState.cash >= gameState.upgradeCost;
                elements.upgradeBtnText.textContent = canUpgrade ? `Upgrade — ${formatMoney(gameState.upgradeCost)}` : `Need ${formatMoney(gameState.upgradeCost)}`;
            }

            if (elements.upgradeBtn) {
                elements.upgradeBtn.disabled = gameState.cash < gameState.upgradeCost;
            }
        }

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
        const businessNetPerSec = getTotalBusinessIncomePerHour();
        const totalNetPerSec = hourlyRate + businessNetPerSec;

        if (totalNetPerSec > 0) {
            gameState.cash += (totalNetPerSec * delta) / 1000;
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

            gameState.needsUIRender = true;
            render();
        });
    });
}


function setupClicker() {
    if (!elements.clickZone) return;

    elements.clickZone.addEventListener('click', (e) => {
        const amount = gameState.tapValue;
        gameState.cash += amount;

        // Visual feedback
        createFloatingText(e.clientX, e.clientY, `+$${amount}`);

        if (window.navigator.vibrate) {
            window.navigator.vibrate(10);
        }

        gameState.needsUIRender = true;
        render();
    });

    if (elements.upgradeBtn) {
        elements.upgradeBtn.addEventListener('click', () => {
            if (gameState.cash >= gameState.upgradeCost) {
                gameState.cash -= gameState.upgradeCost;
                gameState.tapLevel++;
                gameState.tapValue = Math.round(gameState.tapValue * 1.6);
                gameState.upgradeCost = Math.round(gameState.upgradeCost * 2.8);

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
}

function createFloatingText(x, y, text) {
    const el = document.createElement('div');
    el.className = 'floating-cash';
    el.textContent = text;

    // Adjust position relative to the container
    const rect = elements.clickZone.getBoundingClientRect();
    el.style.left = `${x - rect.left}px`;
    el.style.top = `${y - rect.top}px`;

    elements.clickZone.appendChild(el);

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
            upgradeMiniMart,
            'upgrade-mini-mart': upgradeMiniMart,
            miniMartPlaceholder,
            'mini-mart-placeholder': miniMartPlaceholder,
            archiveBusiness,
            'archive-business': archiveBusiness
        };

        if (actions[action]) {
            event.preventDefault();
            const result = actions[action](id);
            
            // Always render and update UI after an action
            gameState.needsUIRender = true;
            recalculateDerivedValues();
            render();
            
            if (result && result.message && action !== 'upgradeMiniMart') {
                // Optional: show feedback for non-upgrade actions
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
