import React from "react";
import { FaArrowRight, FaSpinner } from "react-icons/fa";
import { cn } from "@/lib/utils";

// Button Variants Configuration
const buttonVariants = {
    variant: {
        primary: "btn-primary",
        secondary: "btn-secondary",
        outline: "btn-outline",
        ghost: "btn-ghost",
        destructive:
            "button-base bg-error text-white hover:bg-error-600 focus:ring-error-500",
        link: "text-primary-600 hover:text-primary-700 underline-offset-4 hover:underline focus:ring-primary-500",
    },
    size: {
        sm: "px-3 py-2 text-sm h-9",
        md: "px-4 py-2 text-sm h-10",
        lg: "px-6 py-3 text-base h-12",
        xl: "px-8 py-4 text-lg h-14",
        icon: "p-2 h-10 w-10",
    },
    fullWidth: {
        true: "w-full",
        false: "w-auto",
    },
};

/**
 * Utility function to combine class names (similar to clsx/cn)
 * You can replace this with your preferred class name utility
 */
function combineClasses(...classes) {
    return classes.filter(Boolean).join(" ");
}

/**
 * Base Button Component
 *
 * @param {Object} props - Button props
 * @param {string} props.variant - Button style variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
 * @param {string} props.size - Button size: 'sm' | 'md' | 'lg' | 'xl' | 'icon'
 * @param {boolean} props.fullWidth - Makes button full width
 * @param {boolean} props.disabled - Disables the button
 * @param {boolean} props.loading - Shows loading spinner
 * @param {React.ReactNode} props.leftIcon - Icon to show on the left
 * @param {React.ReactNode} props.rightIcon - Icon to show on the right
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children - Button content
 * @param {Function} props.onClick - Click handler
 * @param {string} props.type - Button type: 'button' | 'submit' | 'reset'
 */
export const Button = ({
    variant = "primary",
    size = "md",
    fullWidth = false,
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    className = "",
    children,
    onClick,
    type = "button",
    ...props
}) => {
    const baseClasses = combineClasses(
        buttonVariants.variant[variant],
        buttonVariants.size[size],
        buttonVariants.fullWidth[fullWidth],
        disabled && "opacity-50 cursor-not-allowed",
        loading && "cursor-wait",
        className
    );

    return (
        <button
            type={type}
            className={baseClasses}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <FaSpinner className="animate-spin mr-2 h-4 w-4" />}
            {!loading && leftIcon && <span className="mr-2">{leftIcon}</span>}
            {children}
            {!loading && rightIcon && <span className="ml-2">{rightIcon}</span>}
        </button>
    );
};

/**
 * Arrow Button Component (Legacy Support & Enhanced)
 * Maintains backward compatibility while adding new features
 */
export const ArrowButton = ({
    variant = "primary",
    size = "md",
    arrowStyle = "default",
    children,
    className = "",
    ...props
}) => {
    const arrowIcon = (
        <div
            className={combineClasses(
                "rounded-full p-1 transition-transform group-hover:translate-x-1",
                arrowStyle === "default" && "bg-black text-white",
                arrowStyle === "inverse" && "bg-white text-black",
                arrowStyle === "accent" && "bg-accent-orange text-white",
                arrowStyle === "transparent" && "bg-transparent text-current"
            )}
        >
            <FaArrowRight className="h-4 w-4" />
        </div>
    );

    return (
        <Button
            variant={variant}
            size={size}
            rightIcon={arrowIcon}
            className={combineClasses(
                "group rounded-full text-lg py-3 px-6 flex justify-between",
                className
            )}
            {...props}
        >
            {children}
        </Button>
    );
};

/**
 * Icon Button Component
 * For buttons that only contain an icon
 */
export const IconButton = ({
    icon,
    "aria-label": ariaLabel,
    variant = "ghost",
    size = "icon",
    ...props
}) => {
    return (
        <Button variant={variant} size={size} aria-label={ariaLabel} {...props}>
            {icon}
        </Button>
    );
};

/**
 * Button Group Component
 * For grouping related buttons together
 */
export const ButtonGroup = ({
    children,
    className = "",
    orientation = "horizontal",
    ...props
}) => {
    return (
        <div
            className={combineClasses(
                "inline-flex",
                orientation === "horizontal" ? "flex-row" : "flex-col",
                orientation === "horizontal"
                    ? "[&>*]:rounded-none [&>*:first-child]:rounded-l-lg [&>*:last-child]:rounded-r-lg [&>*:not(:first-child)]:border-l-0"
                    : "[&>*]:rounded-none [&>*:first-child]:rounded-t-lg [&>*:last-child]:rounded-b-lg [&>*:not(:first-child)]:border-t-0",
                className
            )}
            role="group"
            {...props}
        >
            {children}
        </div>
    );
};

/**
 * Social Button Component
 * For social media login/sharing buttons
 */
export const SocialButton = ({
    platform,
    icon,
    children,
    variant = "outline",
    ...props
}) => {
    const platformStyles = {
        google: "hover:bg-red-50 hover:border-red-300",
        facebook: "hover:bg-blue-50 hover:border-blue-300",
        twitter: "hover:bg-sky-50 hover:border-sky-300",
        linkedin: "hover:bg-blue-50 hover:border-blue-300",
        github: "hover:bg-gray-50 hover:border-gray-300",
    };

    return (
        <Button
            variant={variant}
            leftIcon={icon}
            className={combineClasses(
                "justify-start",
                platformStyles[platform]
            )}
            {...props}
        >
            {children}
        </Button>
    );
};

/**
 * CTA (Call to Action) Button
 * Enhanced button for important actions
 */
export const CTAButton = ({
    children,
    variant = "primary",
    size = "lg",
    pulse = false,
    gradient = false,
    className = "",
    ...props
}) => {
    return (
        <Button
            variant={variant}
            size={size}
            className={combineClasses(
                gradient &&
                    "bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700",
                pulse && "animate-pulse",
                "font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all",
                className
            )}
            {...props}
        >
            {children}
        </Button>
    );
};

/**
 * Loading Button
 * Button with built-in loading state management
 */
export const LoadingButton = ({
    children,
    isLoading,
    loadingText = "Loading...",
    ...props
}) => {
    return (
        <Button loading={isLoading} disabled={isLoading} {...props}>
            {isLoading ? loadingText : children}
        </Button>
    );
};

// Export all components
export default Button;
