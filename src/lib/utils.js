/**
 * Utility function to combine class names
 * Similar to clsx/cn libraries but lightweight
 */
export function cn(...classes) {
    return classes
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Create variants for components
 * Utility for building component variant systems
 */
export function createVariants(base, variants) {
    return function(props = {}) {
        let result = base;
        
        Object.keys(variants).forEach(key => {
            const value = props[key];
            if (value && variants[key][value]) {
                result += ' ' + variants[key][value];
            }
        });
        
        if (props.className) {
            result += ' ' + props.className;
        }
        
        return result.trim();
    };
}

/**
 * Debounce function for performance optimization
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Format numbers with commas
 */
export function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
}

/**
 * Check if an element is in viewport
 */
export function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Generate random ID
 */
export function generateId(prefix = 'id') {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

export default { cn, createVariants, debounce, formatNumber, truncateText, isInViewport, generateId }; 