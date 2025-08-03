import React from "react";
import { cn } from "@/lib/utils";

/**
 * Card Component System
 * Provides consistent card layouts with various styles and configurations
 */

const cardVariants = {
    variant: {
        default: "card-base",
        elevated: "card-elevated",
        bordered: "card-bordered",
        ghost: "bg-transparent shadow-none border-none",
        gradient:
            "bg-gradient-to-br from-primary-50 to-secondary-50 border-primary-200",
    },
    padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
        xl: "p-10",
    },
    size: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        full: "w-full",
    },
};

/**
 * Base Card Component
 */
export const Card = ({
    variant = "default",
    padding = "md",
    size = "full",
    className = "",
    children,
    ...props
}) => {
    return (
        <div
            className={cn(
                cardVariants.variant[variant],
                cardVariants.padding[padding],
                cardVariants.size[size],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

/**
 * Card Header Component
 */
export const CardHeader = ({ className = "", children, ...props }) => {
    return (
        <div
            className={cn("flex flex-col space-y-1.5 pb-4", className)}
            {...props}
        >
            {children}
        </div>
    );
};

/**
 * Card Title Component
 */
export const CardTitle = ({
    className = "",
    children,
    as: Component = "h3",
    ...props
}) => {
    return (
        <Component
            className={cn(
                "text-xl font-semibold leading-none tracking-tight",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
};

/**
 * Card Description Component
 */
export const CardDescription = ({ className = "", children, ...props }) => {
    return (
        <p className={cn("text-sm text-neutral-600", className)} {...props}>
            {children}
        </p>
    );
};

/**
 * Card Content Component
 */
export const CardContent = ({ className = "", children, ...props }) => {
    return (
        <div className={cn("flex-1", className)} {...props}>
            {children}
        </div>
    );
};

/**
 * Card Footer Component
 */
export const CardFooter = ({ className = "", children, ...props }) => {
    return (
        <div className={cn("flex items-center pt-4", className)} {...props}>
            {children}
        </div>
    );
};

/**
 * Feature Card Component
 * Pre-built card for feature sections
 */
export const FeatureCard = ({
    icon,
    title,
    description,
    action,
    variant = "elevated",
    className = "",
    ...props
}) => {
    return (
        <Card
            variant={variant}
            className={cn(
                "text-center hover:shadow-lg transition-shadow",
                className
            )}
            {...props}
        >
            {icon && (
                <CardHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                        {icon}
                    </div>
                </CardHeader>
            )}
            <CardContent>
                {title && <CardTitle className="mb-2">{title}</CardTitle>}
                {description && (
                    <CardDescription>{description}</CardDescription>
                )}
            </CardContent>
            {action && (
                <CardFooter className="justify-center">{action}</CardFooter>
            )}
        </Card>
    );
};

/**
 * Stats Card Component
 * For displaying statistics and metrics
 */
export const StatsCard = ({
    title,
    value,
    change,
    trend,
    icon,
    className = "",
    ...props
}) => {
    const trendColor =
        trend === "up"
            ? "text-success"
            : trend === "down"
            ? "text-error"
            : "text-neutral-500";

    return (
        <Card variant="elevated" className={cn("", className)} {...props}>
            <CardContent className="flex items-center justify-between">
                <div>
                    <CardDescription className="text-xs uppercase tracking-wide">
                        {title}
                    </CardDescription>
                    <CardTitle className="text-2xl mt-1">{value}</CardTitle>
                    {change && (
                        <p className={cn("text-sm mt-1", trendColor)}>
                            {change}
                        </p>
                    )}
                </div>
                {icon && <div className="text-primary-500">{icon}</div>}
            </CardContent>
        </Card>
    );
};

/**
 * Pricing Card Component
 * Pre-built card for pricing plans
 */
export const PricingCard = ({
    title,
    price,
    period = "month",
    description,
    features = [],
    action,
    popular = false,
    className = "",
    ...props
}) => {
    return (
        <Card
            variant={popular ? "elevated" : "default"}
            className={cn(
                "relative text-center",
                popular && "ring-2 ring-primary-500 scale-105",
                className
            )}
            {...props}
        >
            {popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Popular
                    </span>
                </div>
            )}

            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && (
                    <CardDescription>{description}</CardDescription>
                )}
            </CardHeader>

            <CardContent>
                <div className="mb-6">
                    <span className="text-4xl font-bold">{price}</span>
                    {period && (
                        <span className="text-neutral-500 ml-1">/{period}</span>
                    )}
                </div>

                {features.length > 0 && (
                    <ul className="space-y-3 text-sm">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-center">
                                <svg
                                    className="w-4 h-4 text-success mr-3"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                {feature}
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>

            {action && (
                <CardFooter className="justify-center">{action}</CardFooter>
            )}
        </Card>
    );
};

/**
 * Testimonial Card Component
 */
export const TestimonialCard = ({
    quote,
    author,
    position,
    company,
    avatar,
    rating,
    className = "",
    ...props
}) => {
    return (
        <Card variant="elevated" className={cn("", className)} {...props}>
            <CardContent className="space-y-4">
                {rating && (
                    <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className={cn(
                                    "w-5 h-5",
                                    i < rating
                                        ? "text-accent-golden"
                                        : "text-neutral-300"
                                )}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                )}

                <blockquote className="text-neutral-700 italic">
                    "{quote}"
                </blockquote>

                <div className="flex items-center space-x-3">
                    {avatar && (
                        <div className="w-10 h-10 rounded-full overflow-hidden">
                            {typeof avatar === "string" ? (
                                <img
                                    src={avatar}
                                    alt={author}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                avatar
                            )}
                        </div>
                    )}
                    <div>
                        <div className="font-semibold text-sm">{author}</div>
                        {position && (
                            <div className="text-xs text-neutral-500">
                                {position} {company && `at ${company}`}
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default Card;
