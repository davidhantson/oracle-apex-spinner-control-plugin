/**
 * apex-utils.js
 * Central abstraction layer for APEX dependencies.
 * Handles fallbacks if APEX is not loaded (e.g., during local unit testing or outside APEX context).
 */

// 1. Safe reference to the global scope (supports window and globalThis)
const root = (typeof globalThis !== 'undefined') ? globalThis : window;

// 2. Safe reference to the APEX namespace (or an empty object if missing)
const apex = root.apex || {};

// 3. jQuery export with fallback logic
//    Prioritize apex.jQuery, then fall back to window.jQuery, or null if neither exists.
export const $ = apex.jQuery || root.jQuery || null;

// 4. Utility exports using Optional Chaining (?.) for safety
//    If apex.util is missing, we provide a simple fallback function to prevent crashes during imports.

export const debounce = apex.util?.debounce || function(f) { return f; };
export const throttle = apex.util?.throttle || function(f) { return f; };
export const escapeHTML = apex.util?.escapeHTML || function(s) { return s; };

// 5. Widget and Item exports
//    We export an empty object or dummy function so imports don't fail in non-APEX environments.
export const widget = apex.widget || {};
export const item = apex.item || function() { 
    return { getValue: () => "", setValue: () => {} }; 
};
export const util = apex.util || {};