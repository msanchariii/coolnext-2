import React from "react";
import { cn } from "@/lib/utils";

/**
 * Section Component System
 * Provides consistent section layouts, spacing, and backgrounds
 */

const sectionVariants = {
    variant: {
        default: "bg-white",
        primary: "bg-primary-50",
        secondary: "bg-secondary-50",
        accent: "bg-accent-teal-50",
        muted: "bg-neutral-50",
        dark: "bg-neutral-900 text-white",
        gradient:
            "bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-teal-50",
        transparent: "bg-transparent",
    },
    padding: {
        none: "py-0",
        sm: "py-8 sm:py-12",
        md: "py-12 sm:py-16 lg:py-20",
        lg: "py-16 sm:py-20 lg:py-24",
        xl: "py-20 sm:py-24 lg:py-32",
    },
    size: {
        contained: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        wide: "max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8",
        full: "w-full px-4 sm:px-6 lg:px-8",
        fullbleed: "w-full px-0",
    },
};

/**
 * Base Section Component
 */
export const Section = ({
    variant = "default",
    padding = "md",
    size = "contained",
    className = "",
    children,
    id,
    ...props
}) => {
    return (
        <section
            id={id}
            className={cn(
                sectionVariants.variant[variant],
                sectionVariants.padding[padding],
                className
            )}
            {...props}
        >
            <div className={cn(sectionVariants.size[size])}>{children}</div>
        </section>
    );
};

/**
 * Section Header Component
 * For consistent section titles and descriptions
 */
export const SectionHeader = ({
    badge,
    title,
    description,
    action,
    centered = true,
    className = "",
    ...props
}) => {
    return (
        <div
            className={cn(
                "space-y-4 mb-12 w-full",
                centered && "text-center max-w-3xl mx-auto",
                className
            )}
            {...props}
        >
            <h2 className="uppercase w-fit text-sm text-lavender-darkest p-1 rounded-full px-4 bg-linear-to-r from-lavender-dark to-transparent font-semibold tracking-wide">
                {/* Data Driven Coaching */}
            </h2>{" "}
            {badge && (
                <div
                    className={cn(
                        "inline-flex items-center py-1 px-4 rounded-full text-lavender-darkest   text-sm font-medium bg-linear-to-r from-lavender-dark to-transparent",
                        "uppercase",
                        centered && "mx-auto"
                    )}
                >
                    {badge}
                </div>
            )}
            {title && (
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
                    {title}
                </h2>
            )}
            {description && (
                <p className="text-lg text-neutral-600 text-pretty max-w-2xl mx-auto">
                    {description}
                </p>
            )}
            {action && (
                <div className={cn("mt-6", centered && "flex justify-center")}>
                    {action}
                </div>
            )}
        </div>
    );
};

/**
 * Hero Section Component
 * Specialized section for hero areas
 */
export const HeroSection = ({
    variant = "gradient",
    padding = "xl",
    size = "contained",
    centered = true,
    overlay = false,
    backgroundImage,
    className = "",
    children,
    ...props
}) => {
    return (
        <Section
            variant={backgroundImage ? "transparent" : variant}
            padding={padding}
            size={size}
            className={cn(
                "relative min-h-screen flex items-center",
                centered && "text-center",
                className
            )}
            {...props}
        >
            {/* Background Image */}
            {backgroundImage && (
                <div className="absolute inset-0 -z-10">
                    {typeof backgroundImage === "string" ? (
                        <img
                            src={backgroundImage}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        backgroundImage
                    )}
                </div>
            )}

            {/* Overlay */}
            {overlay && <div className="absolute inset-0 bg-black/50 -z-10" />}

            <div className="w-full">{children}</div>
        </Section>
    );
};

/**
 * Feature Section Component
 * For feature showcases with consistent layouts
 */
export const FeatureSection = ({
    variant = "default",
    layout = "grid",
    columns = 3,
    children,
    ...props
}) => {
    const gridCols = {
        1: "grid-cols-1",
        2: "grid-cols-1 md:grid-cols-2",
        3: "grid-cols-1 md:grid-cols-3",
        4: "grid-cols-1 md:grid-cols-4",
    };

    return (
        <Section variant={variant} {...props}>
            <div
                className={cn(
                    layout === "grid" && `grid gap-6 ${gridCols[columns]}`,
                    layout === "flex" && "flex flex-wrap gap-8 justify-center"
                )}
            >
                {children}
            </div>
        </Section>
    );
};

/**
 * CTA Section Component
 * For call-to-action areas
 */
export const CTASection = ({
    variant = "primary",
    title,
    description,
    primaryAction,
    secondaryAction,
    centered = true,
    ...props
}) => {
    return (
        <Section variant={variant} {...props}>
            <div className={cn("space-y-6", centered && "text-center")}>
                {title && (
                    <h2 className="text-3xl sm:text-4xl font-bold text-balance">
                        {title}
                    </h2>
                )}

                {description && (
                    <p className="text-lg text-current/80 max-w-2xl mx-auto">
                        {description}
                    </p>
                )}

                {(primaryAction || secondaryAction) && (
                    <div
                        className={cn(
                            "flex gap-4",
                            centered && "justify-center",
                            "flex-col sm:flex-row"
                        )}
                    >
                        {primaryAction}
                        {secondaryAction}
                    </div>
                )}
            </div>
        </Section>
    );
};

/**
 * Split Section Component
 * For two-column layouts with content and media
 */
export const SplitSection = ({
    content,
    media,
    reversed = false,
    mediaPosition = "right",
    variant = "default",
    ...props
}) => {
    const isReversed = reversed || mediaPosition === "left";

    return (
        <Section variant={variant} {...props}>
            <div
                className={cn(
                    "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                    isReversed && "lg:grid-flow-col-reverse"
                )}
            >
                <div className="space-y-6">{content}</div>
                <div
                    className={cn(
                        "flex justify-center",
                        isReversed ? "lg:justify-start" : "lg:justify-end"
                    )}
                >
                    {media}
                </div>
            </div>
        </Section>
    );
};

/**
 * Stats Section Component
 * For displaying statistics and metrics
 */
export const StatsSection = ({
    stats = [],
    variant = "muted",
    columns = 4,
    ...props
}) => {
    const gridCols = {
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-2 sm:grid-cols-4",
    };

    return (
        <Section variant={variant} {...props}>
            <div className={cn("grid gap-8", gridCols[columns])}>
                {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                        <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                            {stat.value}
                        </div>
                        <div className="text-sm text-neutral-600 font-medium">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Section;
