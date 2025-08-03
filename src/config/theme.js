/**
 * Theme Configuration
 * Central configuration for design tokens, colors, and theming
 * 
 * Usage:
 * - Import theme object for JavaScript access to design tokens
 * - Update colors here to instantly change the entire app theme
 * - All colors are automatically available in Tailwind classes
 */

export const theme = {
    // Brand Identity
    brand: {
        name: "Hirezy",
        tagline: "Streamline Your HR Today",
        logo: "/assets/logo.svg", // Add your logo path
    },

    // Color System - Primary Brand Colors
    colors: {
        primary: {
            50: "#f0f9ff",   // Lightest blue
            100: "#e0f2fe",
            200: "#bae6fd", 
            300: "#7dd3fc",
            400: "#38bdf8",
            500: "#0ea5e9",  // Main primary color
            600: "#0284c7",  // Primary hover/active
            700: "#0369a1",
            800: "#075985",
            900: "#0c4a6e",  // Darkest blue
        },
        
        secondary: {
            50: "#faf5ff",   // Lightest purple
            100: "#f3e8ff",
            200: "#e9d5ff",
            300: "#d8b4fe", 
            400: "#c084fc",
            500: "#a855f7",  // Main secondary color
            600: "#9333ea",  // Secondary hover/active
            700: "#7c3aed",
            800: "#6b21a8",
            900: "#581c87",  // Darkest purple
        },

        // Accent Colors for highlights and CTAs
        accent: {
            orange: {
                50: "#fff7ed",
                500: "#fa6932", // Main orange
                600: "#ea580c", // Orange hover
            },
            teal: {
                50: "#f0fdfa",
                500: "#69d1d4", // Main teal
                600: "#35797a", // Teal hover
            },
            golden: {
                50: "#fff4ce",
                500: "#f59e0b", // Main golden
            },
        },

        // Status Colors
        success: {
            50: "#f0fdf4",
            500: "#22c55e",
            600: "#16a34a",
        },
        warning: {
            50: "#fffbeb", 
            500: "#f59e0b",
            600: "#d97706",
        },
        error: {
            50: "#fef2f2",
            500: "#ef4444", 
            600: "#dc2626",
        },

        // Neutral Colors
        neutral: {
            50: "#f9fafb",
            100: "#f3f4f6",
            200: "#e5e7eb",
            300: "#d1d5db", 
            400: "#9ca3af",
            500: "#6b7280",
            600: "#4b5563",
            700: "#374151",
            800: "#1f2937",
            900: "#111827",
        },
    },

    // Typography Scale
    typography: {
        fontFamily: {
            primary: "var(--font-poppins)", // Main font family
            mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        },
        fontSize: {
            xs: "0.75rem",    // 12px
            sm: "0.875rem",   // 14px
            base: "1rem",     // 16px
            lg: "1.125rem",   // 18px
            xl: "1.25rem",    // 20px
            "2xl": "1.5rem",  // 24px
            "3xl": "1.875rem", // 30px
            "4xl": "2.25rem", // 36px
            "5xl": "3rem",    // 48px
            "6xl": "3.75rem", // 60px
        },
        fontWeight: {
            light: "300",
            normal: "400", 
            medium: "500",
            semibold: "600",
            bold: "700",
            extrabold: "800",
        },
    },

    // Spacing Scale (based on 4px grid)
    spacing: {
        xs: "0.25rem",  // 4px
        sm: "0.5rem",   // 8px
        md: "1rem",     // 16px
        lg: "1.5rem",   // 24px
        xl: "2rem",     // 32px
        "2xl": "3rem",  // 48px
        "3xl": "4rem",  // 64px
        "4xl": "5rem",  // 80px
        "5xl": "6rem",  // 96px
    },

    // Border Radius Scale
    borderRadius: {
        none: "0",
        sm: "0.25rem",   // 4px
        md: "0.5rem",    // 8px
        lg: "0.75rem",   // 12px
        xl: "1rem",      // 16px
        "2xl": "1.5rem", // 24px
        full: "9999px",
    },

    // Component Variants
    components: {
        button: {
            sizes: {
                sm: "px-3 py-2 text-sm h-9",
                md: "px-4 py-2 text-sm h-10",
                lg: "px-6 py-3 text-base h-12", 
                xl: "px-8 py-4 text-lg h-14",
            },
            variants: {
                primary: "bg-primary-600 hover:bg-primary-700 text-white",
                secondary: "bg-secondary-100 hover:bg-secondary-200 text-secondary-900",
                outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50",
                ghost: "text-neutral-700 hover:bg-neutral-100",
            },
        },
        card: {
            variants: {
                default: "bg-white border border-neutral-200 shadow-sm",
                elevated: "bg-white border border-neutral-200 shadow-lg hover:shadow-xl",
                bordered: "bg-white border-2 border-neutral-200",
            },
        },
    },

    // Breakpoints (matches Tailwind defaults)
    breakpoints: {
        sm: "640px",
        md: "768px", 
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
    },

    // Animation & Transitions
    animation: {
        duration: {
            fast: "150ms",
            normal: "300ms", 
            slow: "500ms",
        },
        easing: {
            ease: "cubic-bezier(0.4, 0, 0.2, 1)",
            easeIn: "cubic-bezier(0.4, 0, 1, 1)",
            easeOut: "cubic-bezier(0, 0, 0.2, 1)",
            easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
        },
    },

    // Shadow System
    shadows: {
        sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
        lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
        xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
        "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    },
};

/**
 * Quick Theme Presets
 * Predefined color schemes for easy theme switching
 */
export const themePresets = {
    // Default Blue & Purple Theme
    default: {
        primary: theme.colors.primary,
        secondary: theme.colors.secondary,
        accent: theme.colors.accent.orange,
    },

    // Green & Blue Theme
    nature: {
        primary: {
            500: "#10b981", // Green
            600: "#059669",
            50: "#ecfdf5",
        },
        secondary: theme.colors.primary,
        accent: theme.colors.accent.teal,
    },

    // Orange & Red Theme  
    sunset: {
        primary: {
            500: "#f97316", // Orange
            600: "#ea580c", 
            50: "#fff7ed",
        },
        secondary: {
            500: "#ef4444", // Red
            600: "#dc2626",
            50: "#fef2f2",
        },
        accent: theme.colors.accent.golden,
    },

    // Purple & Pink Theme
    cosmic: {
        primary: theme.colors.secondary,
        secondary: {
            500: "#ec4899", // Pink
            600: "#db2777",
            50: "#fdf2f8",
        },
        accent: theme.colors.accent.teal,
    },
};

/**
 * Helper Functions
 */

// Get color value by path (e.g., "primary.500")
export function getColor(path) {
    return path.split('.').reduce((obj, key) => obj?.[key], theme.colors);
}

// Check if dark mode should be applied
export function isDarkMode() {
    if (typeof window === 'undefined') return false;
    return document.documentElement.getAttribute('data-theme') === 'dark';
}

// Toggle dark mode
export function toggleDarkMode() {
    if (typeof window === 'undefined') return;
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    html.setAttribute('data-theme', currentTheme === 'dark' ? 'light' : 'dark');
}

// Apply theme preset
export function applyThemePreset(presetName) {
    if (typeof window === 'undefined') return;
    const preset = themePresets[presetName];
    if (!preset) return;
    
    // Update CSS custom properties
    const root = document.documentElement;
    Object.entries(preset.primary).forEach(([key, value]) => {
        root.style.setProperty(`--primary-${key}`, value);
    });
    // Apply secondary and accent colors similarly...
}

export default theme; 