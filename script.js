// --- App Configuration ---
const APP_TITLE = "Fluid";
const GEMINI_MODEL = "gemini-2.5-flash-preview-09-2025";
// --- GEMINI_API_KEY REMOVED ---

// --- SVG Icons ---
const ICONS = {
    home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    dashboard: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
    flame: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    badge: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.78l1.4 1.4a1 1 0 0 0 1.4 0l1.4-1.4a4 4 0 0 1 4.78 4.78l-1.4 1.4a1 1 0 0 0 0 1.4l1.4 1.4a4 4 0 0 1-4.78 4.78l-1.4-1.4a1 1 0 0 0-1.4 0l-1.4 1.4a4 4 0 0 1-4.78-4.78l1.4-1.4a1 1 0 0 0 0-1.4z"/></svg>`,
    plus: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    chevronLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    send: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="m22 2-11 11"/></svg>`,
    phone: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
    bookOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    target: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    wind: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
    sparkle: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 2.6a1 1 0 0 0-1.8 0l-1 2.2a1 1 0 0 1-.8.8l-2.2 1a1 1 0 0 0 0 1.8l2.2 1a1 1 0 0 1 .8.8l1 2.2a1 1 0 0 0 1.8 0l1-2.2a1 1 0 0 1 .8-.8l2.2-1a1 1 0 0 0 0-1.8l-2.2-1a1 1 0 0 1-.8-.8z"/><path d="m21 11-1-2-2-1 2-1 1-2 1 2 2 1-2 1z"/></svg>`,
    pen: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
};

// --- Data Constants ---
const DEFAULT_USER_DATA = {
    name: null,
    streak: 0,
    lastCheckIn: null, // ISO string
    badges: [],
    goals: [],
    moodHistory: [],
    journalEntries: [],
};
const MOODS = [
    { emoji: '🤯', text: 'Overwhelmed', id: 'overwhelmed' },
    { emoji: '😠', text: 'Frustrated', id: 'frustrated' },
    { emoji: '😥', text: 'Sad / Low', id: 'sad' },
    { emoji: '😐', text: 'Just... meh', id: 'meh' },
    { emoji: '😊', text: 'Good / Calm', id: 'positive' },
];
const CONTEXT_TAGS = ['School', 'Social Media', 'Friends/Family', 'Future', 'Nothing Specific', 'Other'];
const BADGE_MAP = {
    mindful_novice: { icon: ICONS.badge, title: 'Mindful Novice', desc: '3-day check-in streak!' },
    mindful_adept: { icon: ICONS.badge, title: 'Mindful Adept', desc: '7-day check-in streak!' },
    goal_setter: { icon: ICONS.target, title: 'Goal Setter', desc: 'Set your first SMART goal!' },
    journalist: { icon: ICONS.pen, title: 'Journalist', desc: 'Wrote first journal entry!' },
};
const THEMES = {
    default: { bg: 'from-blue-100 to-indigo-100', btn: 'bg-blue-600 hover:bg-blue-700', text: 'text-blue-600', textSec: 'text-blue-800', bgSec: 'bg-blue-100', ring: 'focus:ring-blue-500', border: 'hover:border-blue-300', ringColor: 'ring-blue-500' },
    positive: { bg: 'from-green-100 to-yellow-100', btn: 'bg-green-600 hover:bg-green-700', text: 'text-green-600', textSec: 'text-green-800', bgSec: 'bg-green-100', ring: 'focus:ring-green-500', border: 'hover:border-green-300', ringColor: 'ring-green-500' },
    meh: { bg: 'from-gray-100 to-gray-200', btn: 'bg-gray-600 hover:bg-gray-700', text: 'text-gray-600', textSec: 'text-gray-800', bgSec: 'bg-gray-100', ring: 'focus:ring-gray-500', border: 'hover:border-gray-300', ringColor: 'ring-gray-500' },
    sad: { bg: 'from-teal-100 to-cyan-100', btn: 'bg-teal-600 hover:bg-teal-700', text: 'text-teal-600', textSec: 'text-teal-800', bgSec: 'bg-teal-100', ring: 'focus:ring-teal-500', border: 'hover:border-teal-300', ringColor: 'ring-teal-500' },
    overwhelmed: { bg: 'from-purple-100 to-indigo-200', btn: 'bg-purple-600 hover:bg-purple-700', text: 'text-purple-600', textSec: 'text-purple-800', bgSec: 'bg-purple-100', ring: 'focus:ring-purple-500', border: 'hover:border-purple-300', ringColor: 'ring-purple-500' },
    frustrated: { bg: 'from-red-100 to-orange-100', btn: 'bg-red-600 hover:bg-red-700', text: 'text-red-600', textSec: 'text-red-800', bgSec: 'bg-red-100', ring: 'focus:ring-red-500', border: 'hover:border-red-300', ringColor: 'ring-red-500' },
};

// --- Global App State ---
let db, auth;
let appState = {
    dbReady: false,
    authReady: false,
    userId: null,
    userData: null,
    currentPage: 'loading', // loading, onboarding, home, dashboard, crisis, chat, positive
    currentMoodPayload: null, // { mood, context } for chat
    theme: THEMES.default,
    appError: null,
    newlyEarnedBadge: null
};

// --- DOM Elements ---
const appRoot = document.getElementById('app-root');

// --- State Management ---
/**
 * Safely updates the global state and triggers a re-render.
 * @param {Partial<appState>} newState - The partial state to update.
 */
function setState(newState) {
    Object.assign(appState, newState);
    renderApp();
}

/**
 * Saves data to Firestore and triggers a local state update via the listener.
 * @param {Partial<DEFAULT_USER_DATA>} newUserDataPartial - Partial user data to save.
 */
async function saveUserData(newUserDataPartial) {
    if (!appState.dbReady || !appState.userId) {
        console.error("Attempted to save data before DB/user was ready.");
        return;
    }
    const appId = await getAppId();
    // FIX: Use v8 compat syntax (db.collection.doc...)
    const dataDocRef = db.collection('artifacts').doc(appId).collection('users').doc(appState.userId).collection('wellhub').doc('data');
    const currentData = appState.userData || DEFAULT_USER_DATA;
    const newData = { ...currentData, ...newUserDataPartial };
    
    try {
        // Use .set() with { merge: true } for upsert (Correct v8 syntax)
        await dataDocRef.set(newData, { merge: true });
    } catch (e) {
        console.error("Error saving user data:", e);
        setState({ appError: "Could not save progress." });
    }
}

// --- Date Utilities ---
const isSameDay = (d1, d2) => d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
const isYesterday = (date) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return isSameDay(date, yesterday);
};

// --- Gemini API Call Utilities ---
const exponentialBackoff = async (asyncFn, maxRetries = 5, baseDelay = 1000) => {
    let attempt = 0;
    while (attempt < maxRetries) {
        try {
            return await asyncFn();
        } catch (error) {
            attempt++;
            if (attempt >= maxRetries) throw error;
            const delay = baseDelay * (2 ** attempt) + Math.random() * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};

/**
 * REFACTORED: Calls our NEW backend endpoint, which then securely calls the Gemini API.
 */
const callGeminiAPI = async (payload) => {
    // The new API URL is our OWN backend server
    const apiUrl = `/api/gemini`;
    
    const fetchWithBackoff = () => fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload) // Send the same payload
    }).then(res => {
        if (!res.ok) throw new Error(`API Error: ${res.status}`);
        return res.json();
    });

    try {
        const result = await exponentialBackoff(fetchWithBackoff);
        console.log('Full response from SERVER:', JSON.stringify(result, null, 2));
        
        // The server will pass back the text from the Gemini API
        const text = result.text; // Our server returns { text: "..." }
        
        if (text) {
            return text;
        } else {
            throw new Error("Invalid response structure from server.");
        }
    } catch (error) {
        console.error("Error calling backend:", error);
        throw new Error("Failed to get response from AI assistant.");
    }
};

// --- Theme Management ---
function getTheme(moodHistory) {
    if (!moodHistory || moodHistory.length === 0) return THEMES.default;
    const lastMoodId = MOODS.find(m => m.emoji === moodHistory[0].mood)?.id;
    return THEMES[lastMoodId] || THEMES.default;
}

function applyTheme(theme) {
    appState.theme = theme;
    const bgClass = `bg-gradient-to-b ${theme.bg}`;
    // Remove old theme classes
    const classesToRemove = Object.values(THEMES).map(t => t.bg).join(' ').split(' ');
    appRoot.classList.remove(...classesToRemove, 'bg-gradient-to-b');
    // Add new theme classes
    appRoot.classList.add('bg-gradient-to-b', ...bgClass.split(' '));
}

// --- Main Render Function ---
/**
 * Clears the app root and renders the current page based on appState.
 */
function renderApp() {
    // Ensure theme is applied
    applyTheme(appState.theme);

    // Clear the app root
    appRoot.innerHTML = '';
    
    switch (appState.currentPage) {
        case 'loading':
            appRoot.innerHTML = renderLoadingSpinner();
            break;
        case 'onboarding':
            appRoot.innerHTML = renderOnboardingScreen();
            break;
        case 'home':
            appRoot.innerHTML = renderHomeScreen() + renderBottomNavBar();
            break;
        case 'dashboard':
            appRoot.innerHTML = renderDashboardScreen() + renderBottomNavBar();
            break;
        case 'crisis':
            appRoot.innerHTML = renderCrisisScreen() + renderBottomNavBar();
            break;
        case 'chat':
            appRoot.innerHTML = renderAiChatbot() + renderBottomNavBar();
            break;
        case 'positive':
            appRoot.innerHTML = renderPositiveScreen() + renderBottomNavBar();
            break;
        case 'breathing':
            appRoot.innerHTML = renderBreathingScreen() + renderBottomNavBar();
            break;
        case 'error':
            appRoot.innerHTML = renderErrorScreen(appState.appError);
            break;
        default:
            appRoot.innerHTML = `<h2>Page not found: ${appState.currentPage}</h2>`;
    }
    const newPageElement = appRoot.firstElementChild;
if (newPageElement) {
    newPageElement.classList.add('animate-page-fade-in');
}

    // After rendering, attach all event listeners for the current page
    attachEventListeners(appState.currentPage);
}
    // If there's a new badge, render the modal on top of the page
    if (appState.newlyEarnedBadge) {
        appRoot.innerHTML += renderBadgeModal(appState.newlyEarnedBadge);

        // Add listener to close the modal
        const closeBtn = document.getElementById('badge-modal-close');
        if (closeBtn) {
            closeBtn.onclick = () => {
                // Hide the modal and clear the state
                document.getElementById('badge-modal').remove();
                setState({ newlyEarnedBadge: null });
            };
        }
    }
    // --- END OF BLOCK ---
// --- Render Functions (HTML String Generators) ---

function renderLoadingSpinner(color = 'border-gray-600') {
    return `<div class="flex items-center justify-center h-full">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 ${color}"></div>
            </div>`;
}

function renderErrorScreen(errorMsg) {
    return `<div class="flex items-center justify-center min-h-screen bg-red-100 font-inter p-4">
                <div class="text-center text-red-700">
                    <h2 class="text-2xl font-bold mb-2">Something went wrong</h2>
                    <p>${errorMsg}</p>
                    <p class="mt-4 text-sm">Please refresh the page.</p>
                </div>
            </div>`;
}

function renderOnboardingScreen() {
    const theme = appState.theme;
    return `
        <div class="flex flex-col items-center justify-center min-h-screen p-6">
            <div class="w-full max-w-sm text-center bg-white p-8 rounded-3xl shadow-2xl animate-slide-in-up">
                <div class="text-5xl mb-4 ${theme.text}">${ICONS.sparkles}</div>
                <h1 class="text-3xl font-bold text-gray-800 mb-2">Welcome to ${APP_TITLE}</h1>
                <p class="text-gray-600 mb-6">Your AI emotional fitness companion.</p>
                <form id="onboarding-form">
                    <label for="name" class="block text-md font-medium text-gray-700 mb-2">
                        What should we call you?
                    </label>
                    <input
                        type="text"
                        id="name-input"
                        class="w-full px-4 py-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 ${theme.ring}"
                        placeholder="E.g., Rohan"
                    />
                    <button
                        type="submit"
                        id="onboarding-submit"
                        class="w-full text-white font-bold py-3 px-4 rounded-2xl shadow-lg transition-colors duration-200 mt-6 ${theme.btn}"
                        disabled
                    >
                        Let's Go
                    </button>
                </form>
            </div>
        </div>
    `;
}

function renderBottomNavBar() {
    const theme = appState.theme;
    const navItems = [
        { name: 'home', label: 'Check-in', icon: ICONS.home },
        { name: 'dashboard', label: 'Progress', icon: ICONS.dashboard },
    ];
    
    return `
        <nav class="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] rounded-t-3xl">
            <div class="flex justify-around items-center h-20">
                ${navItems.map(item => {
                    const isActive = appState.currentPage === item.name;
                    return `
                        <button
                            class="nav-button flex flex-col items-center justify-center w-full h-full text-sm font-medium transition-all duration-200 ${isActive ? theme.text : 'text-gray-500 hover:text-gray-700'}"
                            data-page="${item.name}"
                        >
                            <span class="transition-transform duration-200 ${isActive ? 'scale-110' : ''}">
                                ${item.icon}
                            </span>
                            <span class="mt-1">${item.label}</span>
                        </button>
                    `;
                }).join('')}
            </div>
        </nav>
    `;
}

function renderHomeScreen() {
    const { theme } = appState;
    const getGreeting = () => {
        const hour = new Date().getHours();
        console.log("Current hour according to browser:", hour); // <--
        if (hour < 12) return "Good morning";
        if (hour < 18) return "Good afternoon";
        return "Good evening";
    };
    
    return `
        <main class="flex-1 overflow-y-auto pb-20 h-screen custom-scrollbar">
            <div class="max-w-lg mx-auto p-6 pt-10">
                <h1 class="text-3xl font-bold text-gray-800">${getGreeting()}, ${appState.userData?.name || ''}</h1>
                
                <div id="mood-step-1" class="mt-6 animate-fade-in">
                    <h2 class="text-xl text-gray-600 mb-6">How are you feeling right now?</h2>
                    <div class="flex flex-wrap gap-3 mb-6">
                        <button
                            class="nav-button flex-1 px-5 py-3 bg-white bg-opacity-60 text-gray-700 font-medium rounded-full shadow-sm hover:bg-opacity-100 transition-all duration-200"
                            data-page="breathing"
                        >
                            ${ICONS.wind} <span class="ml-2">Breathing Exercise</span>
                        </button>
                    </div>
                    <div class="grid grid-cols-1 gap-4">
                        ${MOODS.map(mood => `
                            <button
                                class="mood-select-btn flex items-center text-left p-5 bg-white rounded-3xl shadow-md border border-gray-100 transition-all duration-200 transform hover:scale-105 ${theme.border} hover:shadow-lg"
                                data-mood-emoji="${mood.emoji}"
                            >
                                <span class="text-5xl mr-5">${mood.emoji}</span>
                                <span class="text-xl font-medium text-gray-700">${mood.text}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
                
                <div id="mood-step-2" class="mt-6 animate-fade-in hidden">
                    <div class="flex items-center mb-6">
                        <button id="mood-back-btn" class="p-2 rounded-full hover:bg-gray-200 mr-2 text-gray-600">
                            ${ICONS.chevronLeft}
                        </button>
                        <h2 class="text-xl text-gray-600">What's the main thing on your mind?</h2>
                    </div>
                    <div class="flex flex-wrap gap-3">
                        ${CONTEXT_TAGS.map(context => `
                            <button
                                class="context-select-btn px-5 py-3 ${theme.bgSec} ${theme.textSec} font-medium rounded-full shadow-sm hover:bg-opacity-80 transition-colors duration-200"
                                data-context="${context}"
                            >
                                ${context}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        </main>
    `;
}

function renderCrisisScreen() {
    return `
        <main class="flex-1 overflow-y-auto pb-20 h-screen custom-scrollbar">
            <div class="p-6 pt-10 min-h-[calc(100vh-80px)] flex flex-col justify-center animate-fade-in">
                <div id="crisis-content" class="text-center bg-white p-8 rounded-3xl shadow-xl border-2 border-red-200">
                    <div id="crisis-initial">
                        <div class="text-red-500 text-6xl mb-4">🚨</div>
                        <h1 class="text-2xl font-bold text-gray-800 mb-4">It sounds like you're having a really tough time.</h1>
                        <p class="text-gray-600 mb-8">Your feelings are valid. If you're in crisis, please reach out for immediate support.</p>
                        <div class="space-y-4">
                            <button
                                id="crisis-help-now"
                                class="w-full bg-red-600 text-white font-bold py-4 px-4 rounded-2xl shadow-lg hover:bg-red-700 transition-colors duration-200"
                            >
                                Yes, I need help now
                            </button>
                            <button
                                id="crisis-vent"
                                class="nav-button w-full bg-gray-200 text-gray-800 font-bold py-4 px-4 rounded-2xl hover:bg-gray-300 transition-colors duration-200"
                                data-page="chat"
                            >
                                No, I just need to vent
                            </button>
                            <button
                                class="nav-button mt-4 text-sm text-gray-500 hover:underline"
                                data-page="home"
                            >
                                Go back to Home
                            </button>
                        </div>
                    </div>
                    
                    <div id="crisis-helplines" class="animate-fade-in text-left hidden">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">Immediate Help Resources</h2>
                        <p class="text-gray-600 mb-4">Please contact one of these 24/7 helplines:</p>
                        <div class="space-y-3">
                            <a href="tel:111" class="flex items-center p-4 bg-gray-100 rounded-2xl">
                                <span class="mr-3 text-red-600">${ICONS.phone}</span>
                                <span class="font-medium text-gray-800">Crisis Hotline:</span>
                                <span class="ml-auto font-bold text-gray-800">111-222-333</span>
                            </a>
                            <a href="tel:444" class="flex items-center p-4 bg-gray-100 rounded-2xl">
                                <span class="mr-3 text-red-600">${ICONS.phone}</span>
                                <span class="font-medium text-gray-800">Support Line:</span>
                                <span class="ml-auto font-bold text-gray-800">444-555-666</span>
                            </a>
                        </div>
                        <button
                            id="crisis-back"
                            class="mt-6 ${appState.theme.text} hover:underline font-medium"
                        >
                            Back
                        </button>
                    </div>
                </div>
            </div>
        </main>
    `;
}
// --- ADD THIS NEW RENDER FUNCTION ---
function renderBadgeModal(badgeId) {
    const badge = BADGE_MAP[badgeId];
    if (!badge) return '';

    const { theme } = appState;

    return `
    <div id="badge-modal" class="badge-modal-overlay">
        <div class="badge-modal-card">
            <div class="text-8xl text-yellow-500 mb-4">${badge.icon}</div>
            <h2 class="text-3xl font-bold text-gray-800 mb-2">Badge Unlocked!</h2>
            <h3 class="text-2xl font-medium text-gray-700">${badge.title}</h3>
            <p class="text-gray-500 mt-2 mb-8">${badge.desc}</p>
            <button
                id="badge-modal-close"
                class="w-full text-white font-bold py-3 px-4 rounded-full shadow-lg transition-colors duration-200 ${theme.btn} animate-click-bounce"
            >
                Awesome!
            </button>
        </div>
    </div>
    `;
}
// --- END OF NEW FUNCTION ---
function renderPositiveScreen() {
    const { theme } = appState;
    const suggestions = [
        { title: "2-min Gratitude Journal", desc: "Write down 3 good things, big or small.", icon: ICONS.bookOpen, color: 'text-green-500', page: 'dashboard' },
        { title: "Set a New Wellness Goal", desc: "Head to your dashboard and set a new SMART goal.", icon: ICONS.target, color: 'text-blue-500', page: 'dashboard' },
        { title: "Mindful Walk Challenge", desc: "Take a 5-min walk and just notice your surroundings.", icon: ICONS.wind, color: 'text-purple-500', page: null },
    ];

    return `
        <main class="flex-1 overflow-y-auto pb-20 h-screen custom-scrollbar">
            <div class="p-6 pt-10 animate-fade-in">
                <div class="flex items-center mb-6">
                    <button class="nav-button p-2 rounded-full hover:bg-gray-200 mr-2 text-gray-600" data-page="home">
                        ${ICONS.chevronLeft}
                    </button>
                    <h1 class="text-2xl font-bold text-gray-800">That's great!</h1>
                </div>
                <p class="text-xl text-gray-600 mb-6">Let's build on that positive momentum. Here are a few ideas:</p>
                
                <div class="space-y-4">
                    ${suggestions.map(sugg => `
                        <button
                            class="positive-sugg-btn flex items-start text-left w-full p-5 bg-white rounded-3xl shadow-md border border-gray-100 transition-all duration-200 ${theme.border} hover:shadow-lg"
                            data-page="${sugg.page || ''}"
                        >
                            <span class="text-4xl mr-5 ${sugg.color}">${sugg.icon}</span>
                            <div>
                                <h3 class="text-lg font-bold text-gray-800">${sugg.title}</h3>
                                <p class="text-gray-600">${sugg.desc}</p>
                            </div>
                        </button>
                    `).join('')}
                </div>
            </div>
        </main>
    `;
}
// --- ADD THIS ENTIRE NEW FUNCTION ---
function renderBreathingScreen() {
    const { theme } = appState;
    return `
        <main class="flex flex-col h-screen pb-20">
            <div class="p-6 pt-10 flex items-center bg-white bg-opacity-30">
                <button class="nav-button p-2 rounded-full hover:bg-gray-200 mr-2 text-gray-600" data-page="home">
                    ${ICONS.chevronLeft}
                </button>
                <div class="flex items-center">
                    <span class="p-3 rounded-full ${theme.bgSec} ${theme.text} mr-3">${ICONS.wind}</span>
                    <div>
                        <h1 class="text-xl font-bold text-gray-800">Box Breathing</h1>
                        <p class="text-sm text-gray-600">Sync your breath with the guide.</p>
                    </div>
                </div>
            </div>
            
            <div class="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div 
                    id="breathe-visual" 
                    class="w-48 h-48 ${theme.btn} rounded-full flex items-center justify-center shadow-2xl animate-pulse-breathe"
                >
                    <span id="breathe-text" class="text-3xl font-bold text-white transition-all duration-1000">
                        Inhale
                    </span>
                </div>
                <p class="mt-8 text-xl text-gray-700">Follow the prompts and breathe deeply.</p>
            </div>
        </main>
    `;
}
// --- END OF NEW FUNCTION ---
function renderDashboardScreen() {
    const { userData, theme } = appState;
    if (!userData) return renderLoadingSpinner(); // Handle case where data isn't loaded
    
    // Streak Section
    const streakSection = `
        <section>
            <h2 class="text-2xl font-bold text-gray-800 mb-4">Your Streak</h2>
            <div class="flex items-center justify-center bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                <div class="text-7xl text-orange-500 mr-5">${ICONS.flame}</div>
                <div>
                    <div class="text-5xl font-bold text-gray-800">${userData.streak || 0}</div>
                    <div class="text-xl text-gray-600">Day Streak!</div>
                </div>
            </div>
        </section>
    `;
    
    // Badges Section
    const badges = userData.badges || [];
    const badgesSection = `
        <section>
            <h2 class="text-2xl font-bold text-gray-800 mb-4">Badges Unlocked</h2>
            ${badges.length > 0 ? `
                <div class="grid grid-cols-3 gap-4">
                    ${badges.map(badgeId => {
                        const badge = BADGE_MAP[badgeId];
                        return badge ? `
                            <div class="flex flex-col items-center text-center p-4 bg-white rounded-3xl shadow-md border border-gray-100">
                                <span class="text-5xl text-yellow-500">${badge.icon}</span>
                                <span class="mt-2 font-bold text-gray-700">${badge.title}</span>
                                <span class="text-xs text-gray-500">${badge.desc}</span>
                            </div>
                        ` : '';
                    }).join('')}
                </div>
            ` : `
                <p class="text-gray-500 text-center py-4">Keep checking in to earn badges!</p>
            `}
        </section>
    `;

    return `
        <main class="flex-1 overflow-y-auto pb-20 h-screen custom-scrollbar">
            <div class="max-w-lg mx-auto p-6 pt-10 animate-fade-in space-y-8">
                <h1 class="text-3xl font-bold text-gray-800">Your Progress</h1>
                
                ${streakSection}
                
                ${badgesSection}
                <section>
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">Your Moods (Last 7 Days)</h2>
                    <div class="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
                        <canvas id="mood-chart"></canvas>
                    </div>
                </section>
                <section>
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">Gratitude Journal</h2>
                    ${renderGratitudeJournal()}
                </section>
                
                <section>
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">SMART Goals</h2>
                    ${renderSmartGoalTracker()}
                </section>
                
                <section>
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">Mood Calendar</h2>
                    ${renderMoodCalendar(new Date())}
                </section>
            </div>
        </main>
    `;
}

function renderGratitudeJournal() {
    const { journalEntries } = appState.userData;
    const { theme } = appState;
    return `
        <div id="journal-widget" class="bg-white p-6 rounded-3xl shadow-md border border-gray-100">
            <form id="journal-form" class="flex gap-2 mb-4">
                <input
                    type="text"
                    id="journal-input"
                    placeholder="What are you grateful for today?"
                    class="flex-1 px-4 py-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 ${theme.ring}"
                />
                <button
                    type="submit"
                    class="p-3 text-white rounded-2xl shadow-lg transition-colors duration-200 ${theme.btn} disabled:bg-gray-400"
                >
                    ${ICONS.plus}
                </button>
            </form>
            
            ${journalEntries.length > 0 ? `
                <div class="mb-4">
                    <button
                        id="journal-ai-summary-btn"
                        ${journalEntries.length < 3 ? 'disabled' : ''}
                        class="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-xl ${theme.bgSec} ${theme.textSec} hover:bg-opacity-80 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        ${ICONS.sparkles}
                        Get AI Summary (${journalEntries.length}/3+ entries)
                    </button>
                </div>
            ` : ''}

            <div id="journal-ai-summary-output" class="hidden p-4 rounded-2xl ${theme.bgSec} text-gray-700 mb-4 animate-fade-in">
                </div>
            
            <div id="journal-list" class="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                ${journalEntries.length === 0 ? `
                    <p class="text-gray-500 text-center py-2">No entries yet. Add one above!</p>
                ` : journalEntries.map(entry => `
                    <div class="flex items-start p-4 bg-gray-50 rounded-2xl">
                        <span class="mr-3 mt-1 ${theme.text}">${ICONS.pen}</span>
                        <p class="text-gray-700">${escapeHTML(entry.text)}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderSmartGoalTracker() {
    const { goals } = appState.userData;
    const { theme } = appState;
    return `
        <div id="goals-widget" class="bg-white p-6 rounded-3xl shadow-md border border-gray-100">
            <form id="goal-form" class="flex gap-2 mb-4">
                <input
                    type="text"
                    id="goal-input"
                    placeholder="Set a new wellness goal..."
                    class="flex-1 px-4 py-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 ${theme.ring}"
                />
                <button
                    type="submit"
                    id="goal-add-btn"
                    class="p-3 text-white rounded-2xl shadow-lg transition-colors duration-200 ${theme.btn} disabled:bg-gray-400"
                    disabled
                >
                    ${ICONS.plus}
                </button>
            </form>
            
            <div id="goal-ai-btn-container" class="hidden mb-4">
                </div>
            
            <div id="goal-ai-suggestions" class="hidden space-y-2 mb-4 animate-fade-in">
                </div>
            
            <div id="goal-list" class="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                ${goals.length === 0 ? `
                    <p class="text-gray-500 text-center py-2">No goals set yet. Add one above!</p>
                ` : goals.map(goal => `
                    <div
                        class="goal-item flex items-center p-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors duration-150"
                        data-goal-id="${goal.id}"
                    >
                        <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${goal.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}">
                            ${goal.completed ? `<span class="text-white">${ICONS.check}</span>` : ''}
                        </div>
                        <p class="text-gray-700 ${goal.completed ? 'line-through text-gray-500' : ''}">
                            ${escapeHTML(goal.text)}
                        </p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderMoodCalendar(date) {
    const { moodHistory } = appState.userData;
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    
    const month = date.getMonth();
    const year = date.getFullYear();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    let calendarHtml = `
        <div class="bg-white p-6 rounded-3xl shadow-md border border-gray-100">
            <div class="flex items-center justify-between mb-4">
                <button id="cal-prev" class="p-2 rounded-full hover:bg-gray-100" disabled>
                    ${ICONS.chevronLeft}
                </button>
                <h3 class="text-lg font-bold text-gray-800">${monthNames[month]} ${year}</h3>
                <button id="cal-next" class="p-2 rounded-full hover:bg-gray-100" disabled>
                    ${ICONS.chevronRight}
                </button>
            </div>
            <div class="grid grid-cols-7 gap-1 text-center">
                ${daysOfWeek.map(day => `<div class="text-xs font-bold text-gray-500">${day}</div>`).join('')}
                
                ${Array(firstDay).fill(0).map(() => `<div></div>`).join('')}
                
                ${[...Array(daysInMonth).keys()].map(i => {
                    const day = i + 1;
                    const cellDate = new Date(year, month, day);
                    const moodEntry = moodHistory.find(entry => isSameDay(new Date(entry.date), cellDate));
                    
                    if (moodEntry) {
                        return `<div class="w-10 h-10 flex items-center justify-center rounded-full text-2xl">${moodEntry.mood}</div>`;
                    } else {
                        return `<div class="w-10 h-10 flex items-center justify-center text-gray-400">${day}</div>`;
                    }
                }).join('')}
            </div>
        </div>
    `;
    return calendarHtml;
}

function renderAiChatbot() {
    const { theme } = appState;
    return `
        <main class="flex flex-col h-screen pb-20">
            <div class="p-6 pt-10 flex items-center border-b border-gray-200 bg-white">
                <button class="nav-button p-2 rounded-full hover:bg-gray-200 mr-2 text-gray-600" data-page="home">
                    ${ICONS.chevronLeft}
                </button>
                <div class="flex items-center">
                    <span class="p-3 rounded-full ${theme.bgSec} ${theme.text} mr-3">${ICONS.sparkles}</span>
                    <div>
                        <h1 class="text-xl font-bold text-gray-800">${APP_TITLE} AI</h1>
                        <p class="text-sm text-gray-500">Your personal wellness assistant</p>
                    </div>
                </div>
            </div>
            
            <div id="chat-messages" class="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
                </div>
            
            <div class="p-4 bg-white border-t border-gray-200">
                <form id="chat-form" class="flex items-center gap-3">
                    <input
                        type="text"
                        id="chat-input"
                        placeholder="Type your message..."
                        autocomplete="off"
                        class="flex-1 w-full px-5 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 ${theme.ring}"
                    />
                    <button
                        type="submit"
                        id="chat-submit-btn"
                        class="w-12 h-12 flex items-center justify-center text-white rounded-full shadow-lg transition-colors duration-200 ${theme.btn} disabled:bg-gray-400"
                        disabled
                    >
                        ${ICONS.send}
                    </button>
                </form>
            </div>
        </main>
    `;
}

function renderChatMessage(message, role, isLoading = false) {
    const { theme } = appState;
    const isUser = role === 'user';
    
    if (isLoading) {
        return `
            <div id="loading-bubble" class="flex justify-start max-w-xs">
                <div class="p-4 rounded-3xl ${theme.bgSec}">
                    <div class="flex space-x-1">
                        <div class="w-2 h-2 bg-gray-500 rounded-full bounce-1"></div>
                        <div class="w-2 h-2 bg-gray-500 rounded-full bounce-2"></div>
                        <div class="w-2 h-2 bg-gray-500 rounded-full bounce-3"></div>
                    </div>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in">
            <div class="p-4 rounded-3xl max-w-sm md:max-w-md ${isUser ? `${theme.btn} text-white` : 'bg-white border border-gray-100 text-gray-700 shadow-sm'}">
                <p class="whitespace-pre-wrap">${escapeHTML(message)}</p>
            </div>
        </div>
    `;
}


// --- Event Handlers ---
// --- ADD THIS ENTIRE NEW FUNCTION ---
/**
 * Renders the mood chart on the dashboard.
 */
function renderMoodChart() {
    const ctx = document.getElementById('mood-chart');
    if (!ctx) return; // Exit if canvas not found

    const moodHistory = appState.userData.moodHistory || [];
    
    // 1. Prepare the data
    const last7Days = [];
    const moodCounts = {};
    const moodEmojis = MOODS.map(m => m.emoji);
    
    // Initialize mood counts
    moodEmojis.forEach(emoji => {
        moodCounts[emoji] = 0;
    });

    // Get today and 7 days ago
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    // 2. Count moods from the last 7 days
    moodHistory.forEach(entry => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);

        if (entryDate >= sevenDaysAgo && entryDate <= today) {
            if (moodCounts[entry.mood] !== undefined) {
                moodCounts[entry.mood]++;
            }
        }
    });

    // 3. Create the chart
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: moodEmojis, // Emojis as labels
            datasets: [{
                label: 'Mood Count',
                data: Object.values(moodCounts), // The counts for each mood
                backgroundColor: [
                    'rgba(147, 51, 234, 0.2)', // Overwhelmed (purple)
                    'rgba(239, 68, 68, 0.2)',  // Frustrated (red)
                    'rgba(13, 148, 136, 0.2)', // Sad (teal)
                    'rgba(107, 114, 128, 0.2)',// Meh (gray)
                    'rgba(34, 197, 94, 0.2)'   // Good (green)
                ],
                borderColor: [
                    'rgba(147, 51, 234, 1)',
                    'rgba(239, 68, 68, 1)',
                    'rgba(13, 148, 136, 1)',
                    'rgba(107, 114, 128, 1)',
                    'rgba(34, 197, 94, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false // Hide the legend
                },
                tooltip: {
                    // Custom tooltip to show mood text
                    callbacks: {
                        label: function(context) {
                            const moodEmoji = context.label;
                            const mood = MOODS.find(m => m.emoji === moodEmoji);
                            return `${mood.text}: ${context.raw} days`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1 // Only show whole numbers
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 24 // Make emojis bigger
                        }
                    }
                }
            }
        }
    });
}
// --- END OF NEW FUNCTION ---
function attachEventListeners(page) {
    // Global: Nav buttons
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.onclick = (e) => setState({ currentPage: e.currentTarget.dataset.page });
    });

    if (page === 'onboarding') {
        const form = document.getElementById('onboarding-form');
        const input = document.getElementById('name-input');
        const submitBtn = document.getElementById('onboarding-submit');
        
        input.onkeyup = () => {
            submitBtn.disabled = input.value.trim().length === 0;
        };
        form.onsubmit = (e) => {
            e.preventDefault();
            handleOnboardingSubmit(input.value.trim());
        };
    }
    
    if (page === 'home') {
        document.querySelectorAll('.mood-select-btn').forEach(btn => {
            btn.onclick = (e) => handleMoodSelection(e.currentTarget.dataset.moodEmoji);
        });
        const backBtn = document.getElementById('mood-back-btn');
        if (backBtn) {
            backBtn.onclick = () => {
                document.getElementById('mood-step-1').classList.remove('hidden');
                document.getElementById('mood-step-2').classList.add('hidden');
            };
        }
        document.querySelectorAll('.context-select-btn').forEach(btn => {
            btn.onclick = (e) => handleContextSelection(e.currentTarget.dataset.context);
        });
    }
    
    if (page === 'crisis') {
        document.getElementById('crisis-help-now').onclick = () => {
            document.getElementById('crisis-initial').classList.add('hidden');
            document.getElementById('crisis-helplines').classList.remove('hidden');
        };
        document.getElementById('crisis-back').onclick = () => {
            document.getElementById('crisis-initial').classList.remove('hidden');
            document.getElementById('crisis-helplines').classList.add('hidden');
        };
        // The "vent" and "home" buttons are handled by the global .nav-button listener
    }

    if (page === 'positive') {
        document.querySelectorAll('.positive-sugg-btn').forEach(btn => {
            const page = btn.dataset.page;
            if (page) {
                btn.onclick = () => setState({ currentPage: page });
            } else {
                // For non-nav suggestions, just provide feedback
                btn.onclick = () => {
                    btn.classList.add('ring-2', appState.theme.ringColor);
                    setTimeout(() => btn.classList.remove('ring-2', appState.theme.ringColor), 1000);
                };
            }
        });
    }
    if (page === 'breathing') {
    const textEl = document.getElementById('breathe-text');
    if (textEl) {
        // This function updates the text every 4 seconds to match the 16s animation
        const breathePrompts = ['Inhale', 'Hold', 'Exhale', 'Hold'];
        let index = 0;

        // Set initial state
        textEl.innerText = breathePrompts[index];
        textEl.style.opacity = 1;

        // Change text every 4 seconds
        setInterval(() => {
            index = (index + 1) % 4; // Cycle 0, 1, 2, 3

            // Fade out
            textEl.style.opacity = 0;

            // Wait for fade out, then change text and fade in
            setTimeout(() => {
                textEl.innerText = breathePrompts[index];
                textEl.style.opacity = 1;
            }, 1000); // 1s fade
        }, 4000); // 4s per step
    }
}
// --- END OF NEW BLOCK ---
    if (page === 'dashboard') {
        renderMoodChart();
        // Journal
        document.getElementById('journal-form').onsubmit = handleJournalSubmit;
        const summaryBtn = document.getElementById('journal-ai-summary-btn');
        if (summaryBtn) {
            summaryBtn.onclick = handleJournalSummary;
        }
        
        // Goals
        const goalInput = document.getElementById('goal-input');
        const goalAddBtn = document.getElementById('goal-add-btn');
        goalInput.onkeyup = () => {
            const hasText = goalInput.value.trim().length > 0;
            goalAddBtn.disabled = !hasText;
            document.getElementById('goal-ai-btn-container').innerHTML = hasText ? renderGoalAiButton() : '';
            // Re-attach AI button listener
            const aiBtn = document.getElementById('goal-ai-refine-btn');
            if (aiBtn) aiBtn.onclick = handleGoalAiRefine;
        };
        document.getElementById('goal-form').onsubmit = (e) => {
            e.preventDefault();
            handleSmartGoalSubmit(goalInput.value.trim());
        };
        document.querySelectorAll('.goal-item').forEach(item => {
            item.onclick = (e) => handleGoalToggle(e.currentTarget.dataset.goalId);
        });
    }
    
    if (page === 'chat') {
        const form = document.getElementById('chat-form');
        const input = document.getElementById('chat-input');
        const submitBtn = document.getElementById('chat-submit-btn');
        
        input.onkeyup = () => {
            submitBtn.disabled = input.value.trim().length === 0;
        };
        form.onsubmit = (e) => {
            e.preventDefault();
            handleAiChatSubmit(input.value.trim());
        };
        
        // If this is the first time loading the chat, send the initial prompt
        if (appState.currentMoodPayload) {
            handleAiChatSubmit(null); // Pass null to trigger initial prompt
        }
    }
}

async function handleOnboardingSubmit(name) {
    await saveUserData({ name });
    // The listener will automatically change the page to 'home'
}

async function handleJournalSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('journal-input');
    const input = inputEl.value.trim();
    if (!input) return;
    
    // Use the global firebase.firestore.Timestamp (Correct v8 syntax)
    const newEntry = { text: input, date: firebase.firestore.Timestamp.now() };
    const newEntries = [newEntry, ...appState.userData.journalEntries];
    
    // Give user a badge for first entry
    let newBadges = [...appState.userData.badges];
    if (!newBadges.includes('journalist')) {
        newBadges.push('journalist');
    }
    
    inputEl.value = '';
    await saveUserData({ journalEntries: newEntries, badges: newBadges });
}

async function handleMoodSelection(moodEmoji) {
    const moodId = MOODS.find(m => m.emoji === moodEmoji)?.id;
    
    if (moodId === 'positive') {
        // Positive flow, skip context
        setState({ currentPage: 'positive' });
        return; // Don't save yet, just navigate
    }
    
    appState.currentMoodPayload = { mood: moodEmoji };
    
    // Animate to step 2
    document.getElementById('mood-step-1').classList.add('hidden');
    document.getElementById('mood-step-2').classList.remove('hidden');
}

async function handleContextSelection(context) {
    if (!appState.currentMoodPayload) return; // Should not happen
    
    appState.currentMoodPayload.context = context;
    const { mood, context: ctx } = appState.currentMoodPayload;

    // Check for crisis
    if (mood === '😥' && (ctx === 'Future' || ctx === 'Nothing Specific')) {
        setState({ currentPage: 'crisis' });
        return;
    }

    // --- Update User Data ---
    const today = new Date();
    const lastCheckIn = appState.userData.lastCheckIn ? new Date(appState.userData.lastCheckIn) : null;
    let newStreak = appState.userData.streak;
    let newBadges = [...appState.userData.badges];

    if (!lastCheckIn || !isSameDay(today, lastCheckIn)) {
        if (lastCheckIn && isYesterday(lastCheckIn)) {
            newStreak++; // Increment streak
        } else {
            newStreak = 1; // Reset streak
        }
        
        // Check for streak badges
        if (newStreak === 3 && !newBadges.includes('mindful_novice')) newBadges.push('mindful_novice');
        if (newStreak === 7 && !newBadges.includes('mindful_adept')) newBadges.push('mindful_adept');
    }
    
    const newMoodEntry = { mood, context, date: today.toISOString() };
    const newHistory = [newMoodEntry, ...appState.userData.moodHistory];

    let earnedBadgeId = null;
if (newStreak === 3 && !appState.userData.badges.includes('mindful_novice')) earnedBadgeId = 'mindful_novice';
if (newStreak === 7 && !appState.userData.badges.includes('mindful_adept')) earnedBadgeId = 'mindful_adept';

await saveUserData({
    streak: newStreak,
    lastCheckIn: today.toISOString(),
    moodHistory: newHistory,
    badges: newBadges
});

// Navigate to chat AND show modal if one was earned
setState({ 
    currentPage: 'chat',
    newlyEarnedBadge: earnedBadgeId 
});
return; // Return early to prevent double setState

    // Navigate to chat
    setState({ currentPage: 'chat' });
}

function renderGoalAiButton() {
    const { theme } = appState;
    return `
        <button
            type="button"
            id="goal-ai-refine-btn"
            class="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-xl ${theme.bgSec} ${theme.textSec} hover:bg-opacity-80 transition-all duration-200"
        >
            ${ICONS.sparkles} Make it a SMART Goal
        </button>
    `;
}

async function handleSmartGoalSubmit(text, isAiSuggestion = false) {
    const inputEl = document.getElementById('goal-input');
    
    const newGoal = {
        id: db.collection('_').doc().id, // Generate a unique ID (Correct v8 syntax)
        text: text,
        completed: false,
        createdAt: firebase.firestore.Timestamp.now() // Use global timestamp (Correct v8 syntax)
    };
    
    const newGoals = [newGoal, ...appState.userData.goals];
    
    // Give user a badge for first goal
    let newBadges = [...appState.userData.badges];
    if (!newBadges.includes('goal_setter')) {
        newBadges.push('goal_setter');
    }

    if (!isAiSuggestion) {
        inputEl.value = '';
        inputEl.dispatchEvent(new Event('keyup')); // Trigger keyup to reset AI button
        document.getElementById('goal-ai-suggestions').innerHTML = '';
        document.getElementById('goal-ai-suggestions').classList.add('hidden');
    }
    
    await saveUserData({ goals: newGoals, badges: newBadges });
}

async function handleGoalToggle(goalId) {
    const newGoals = appState.userData.goals.map(goal => {
        if (goal.id === goalId) {
            return { ...goal, completed: !goal.completed };
        }
        return goal;
    });
    await saveUserData({ goals: newGoals });
}

async function handleJournalSummary() {
    const btn = document.getElementById('journal-ai-summary-btn');
    const outputEl = document.getElementById('journal-ai-summary-output');
    
    btn.disabled = true;
    btn.innerHTML = renderLoadingSpinner(appState.theme.text);
    outputEl.classList.add('hidden');

    try {
        const history = appState.userData.journalEntries
            .slice(0, 10) // Get last 10
            .map(e => `- ${e.text}`)
            .join('\n');
            
        const prompt = `
            Analyze these recent gratitude journal entries.
            Identify 1-2 recurring themes.
            Return a short, positive summary (2-3 sentences).
            Speak in the second person ("You often mention...").
            
            Entries:
            ${history}
        `;
        
        const payload = { contents: [{ parts: [{ text: prompt }] }] };
        const summary = await callGeminiAPI(payload);
        
        outputEl.innerText = summary;
        outputEl.classList.remove('hidden');
    } catch (error) {
        console.error(error);
        outputEl.innerText = "Sorry, couldn't get summary.";
        outputEl.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.sparkles} Get AI Summary (${appState.userData.journalEntries.length}/3+ entries)`;
    }
}

async function handleAiChatSubmit(message) {
    const chatMessagesEl = document.getElementById('chat-messages');
    const inputEl = document.getElementById('chat-input');
    const submitBtn = document.getElementById('chat-submit-btn');

    let history = [];
    let prompt;

    if (message === null && appState.currentMoodPayload) {
        // This is the initial prompt
        const { mood, context } = appState.currentMoodPayload;

        // --- NEW: Build the AI's "Long-Term Memory" ---
        const journalSummary = (appState.userData.journalEntries || [])
            .slice(0, 3) // Get last 3 entries
            .map(e => `- ${e.text.replace('[AI Chat]', '(Past chat)')}`) // Format them
            .join('\n');
            
        const goalSummary = (appState.userData.goals || [])
            .filter(g => !g.completed) // Get active goals
            .map(g => `- ${g.text}`)
            .join('\n');

        // Create the new prompt with memory included
        prompt = `
            You are WellHub, a friendly and empathetic wellness AI.
            Here is some context about the user you are talking to:
            
            Their recent journal entries (which may include past chats):
            ${journalSummary || "None"}
            
            Their active goals:
            ${goalSummary || "None"}

            The user just checked in. They are feeling "${mood}" about "${context}".
            Start the conversation.
            1. Validate their feeling.
            2. Ask a gentle, open-ended question to help them explore it.
            3. If relevant, gently connect your question to their past goals or journal entries.
            Keep your first message brief (2-3 sentences).
        `;
        // --- END OF NEW MEMORY CODE ---

        appState.currentMoodPayload = null; // Clear payload
    } else {
        // This is a follow-up message
        if (!message) return;
        prompt = message;
        // Add user message to UI
        chatMessagesEl.innerHTML += renderChatMessage(message, 'user');
        inputEl.value = '';
        submitBtn.disabled = true;
        
        // Construct history from UI
        history = Array.from(chatMessagesEl.children).map(node => {
            const isUser = node.classList.contains('justify-end');
            return {
                role: isUser ? 'user' : 'model',
                parts: [{ text: node.querySelector('p').innerText }]
            };
        });
        // Remove the last "user" message, as it's the current prompt
        if(history.length > 0) history.pop(); 
    }
    
    // Add loading bubble
    chatMessagesEl.innerHTML += renderChatMessage(null, 'model', true);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

    try {
        const payload = {
            contents: [
                ...history,
                { role: 'user', parts: [{ text: prompt }] }
            ],
            // Optional: Add safety settings or generation config here
        };
        
        const responseText = await callGeminiAPI(payload);
        
        // Remove loading bubble
        const loadingBubble = document.getElementById('loading-bubble');
        if (loadingBubble) loadingBubble.remove();
        // Add AI response
        chatMessagesEl.innerHTML += renderChatMessage(responseText, 'model');
        
        // Save mood-related chats to journal for memory
       // --- NEW FIX: Save to journal in its own try/catch ---
        
        // --- END OF NEW FIX ---
        
        } catch (error) {
            console.error("AI Chat Error:", error);
            const loadingBubbleCatch = document.getElementById('loading-bubble');
            if (loadingBubbleCatch) loadingBubbleCatch.remove();
            const errorText = `[DEBUG] Error: ${error.message}`;
            chatMessagesEl.innerHTML += renderChatMessage(errorText, 'model');
        } finally {
    // FIX: Wait for the next animation frame to scroll
        requestAnimationFrame(() => {
            if (chatMessagesEl) {
                chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
            }
    });
}
}

async function handleGoalAiRefine() {
    const inputEl = document.getElementById('goal-input');
    const btn = document.getElementById('goal-ai-refine-btn');
    const suggestionsEl = document.getElementById('goal-ai-suggestions');
    const goalText = inputEl.value.trim();
    if (!goalText) return;

    btn.disabled = true;
    btn.innerHTML = renderLoadingSpinner(appState.theme.text);
    suggestionsEl.classList.add('hidden');
    suggestionsEl.innerHTML = '';
    
    try {
        const prompt = `
            A user entered this wellness goal: "${goalText}".
            Refine this into 3 concise, actionable SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound).
            Return ONLY a JSON array of strings, like:
            ["Goal 1", "Goal 2", "Goal 3"]
        `;
        
        const payload = { contents: [{ parts: [{ text: prompt }] }] };
        const responseText = await callGeminiAPI(payload);
        
        // Clean the response text before parsing
        let cleanedText = responseText.trim();
        if (cleanedText.startsWith('```json')) {
            cleanedText = cleanedText.substring(7, cleanedText.length - 3).trim();
        } else if (cleanedText.startsWith('```')) {
            cleanedText = cleanedText.substring(3, cleanedText.length - 3).trim();
        }

        const suggestions = JSON.parse(cleanedText);
        const { theme } = appState;
        
        suggestionsEl.innerHTML = `
            <p class="text-sm font-medium text-gray-600 mb-2">Suggestions:</p>
            ${suggestions.map(sugg => `
                <button
                    class="ai-suggestion-btn w-full text-left px-4 py-3 ${theme.bgSec} ${theme.textSec} rounded-xl hover:bg-opacity-80"
                    data-goal-text="${escapeHTML(sugg)}"
                >
                    ${escapeHTML(sugg)}
                </button>
            `).join('')}
        `;
        
        suggestionsEl.classList.remove('hidden');
        
        // Add event listeners to new buttons
        document.querySelectorAll('.ai-suggestion-btn').forEach(btn => {
            btn.onclick = (e) => {
                const text = e.currentTarget.dataset.goalText;
                handleSmartGoalSubmit(text, true); // true = isAiSuggestion
                suggestionsEl.innerHTML = ''; // Clear suggestions
                suggestionsEl.classList.add('hidden');
                inputEl.value = ''; // Clear input
                inputEl.dispatchEvent(new Event('keyup')); // Reset main add button
            };
        });
        
    } catch (error) {
        console.error(error);
        suggestionsEl.innerHTML = `<p class="text-red-500 text-sm">Sorry, couldn't refine that goal.</p>`;
        suggestionsEl.classList.remove('hidden');
    } finally {
        btn.disabled = false;
        btn.innerHTML = `${ICONS.sparkles} Make it a SMART Goal`;
    }
}


// --- Utility Functions ---
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        }[m];
    });
}

// Global store for config
let firebaseConfigCache = null;

async function getFirebaseConfig() {
    if (firebaseConfigCache) {
        return firebaseConfigCache;
    }
    try {
        const response = await fetch('/api/config');
        if (!response.ok) {
            throw new Error('Could not load app configuration.');
        }
        const config = await response.json();
        firebaseConfigCache = config.firebaseConfig;
        return firebaseConfigCache;
    } catch (error) {
        console.error("Config Fetch Error:", error);
        setState({ appError: "Failed to load app configuration.", currentPage: 'error' });
        throw error; // Propagate error
    }
}

async function getAppId() {
    const config = await getFirebaseConfig();
    return config.appId || "default";
}

// --- App Initialization (REFACTORED) ---
// FIX: This version uses the v8 compat syntax (firebase.auth(), db.collection())
async function initializeAppCore() {
    try {
        // 1. Fetch config from our secure backend
        const config = await getFirebaseConfig();

        // 2. Initialize Firebase (GLOBAL object 'firebase' is available)
        const firebaseApp = firebase.initializeApp(config);
        auth = firebase.auth(); // Get the auth service
        db = firebase.firestore(); // Get the firestore service
        
        // Enable offline persistence
        try {
            await db.enablePersistence(); // Correct v8 syntax
        } catch (err) {
            if (err.code == 'failed-precondition') {
                console.warn("Firestore: Multiple tabs open, persistence failed.");
            } else if (err.code == 'unimplemented') {
                console.warn("Firestore: Persistence is not available in this browser.");
            }
        }
        
        setState({ dbReady: true });
        
        // 4. Set up Auth listener
        auth.onAuthStateChanged(async (user) => { // Correct v8 syntax
            if (user) {
                // User is signed in.
                setState({ authReady: true, userId: user.uid });
                
                // Start listening to user data
                const appId = await getAppId();
                // Correct v8 syntax
                const dataDocRef = db.collection('artifacts').doc(appId).collection('users').doc(user.uid).collection('wellhub').doc('data');
                
                dataDocRef.onSnapshot((doc) => { // Correct v8 syntax
                    let newPage = appState.currentPage;
                    let newTheme = appState.theme;
                    let newUserData = null;
                    
                    if (doc.exists) { // Correct v8 property
                        newUserData = doc.data();
                        newTheme = getTheme(newUserData.moodHistory);
                        if (newPage === 'loading' || newPage === 'onboarding') {
                            newPage = 'home';
                        }
                    } else {
                        newUserData = DEFAULT_USER_DATA;
                        newTheme = THEMES.default;
                        newPage = 'onboarding';
                    }
                    
                    setState({
                        userData: newUserData,
                        theme: newTheme,
                        currentPage: newPage
                    });
                    
                }, (error) => {
                    console.error("Error listening to user data:", error);
                    setState({ appError: "Could not load user data.", currentPage: 'error' });
                });

            } else {
                // User is signed out. Sign them in anonymously.
                try {
                    await auth.signInAnonymously(); // Correct v8 syntax
                } catch (error) {
                    console.error("Anonymous Sign-in Error:", error);
                    setState({ appError: "Failed to start a session.", currentPage: 'error' });
                }
            }
        });

    } catch (error) {
        console.error("Firebase Init Error:", error);
        setState({ appError: "Failed to initialize application.", currentPage: 'error' });
    }
}

// --- Start the App ---
renderApp(); // Show initial loading spinner
initializeAppCore(); // Start auth and data loading