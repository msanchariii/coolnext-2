"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button, ArrowButton } from "./Button";
import { cn } from "@/lib/utils";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const navigationLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <>
            {/* Main Header */}
            <div className="bg-white fixed top-4 lg:top-12 left-1/2 z-50 transform -translate-x-1/2 flex justify-between container md:max-w-4xl lg:max-w-5xl xl:max-w-7xl w-[95%] lg:w-full items-center rounded-full py-3 lg:py-4 px-4 lg:px-12 shadow-lg ring-1 ring-neutral-200/50 backdrop-blur-sm">
                
                {/* Logo */}
                <div className="flex items-center">
                    <h1 className="text-xl lg:text-2xl font-semibold text-neutral-900">
                        Hirezy
                    </h1>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex gap-6 font-medium">
                    {navigationLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-neutral-700 hover:text-primary-600 transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-primary-50"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Desktop Action Buttons */}
                <div className="hidden lg:flex gap-3">
                    <ArrowButton 
                        variant="secondary"
                        size="md"
                        arrowStyle="transparent"
                    >
                        Get Started
                    </ArrowButton>
                    <ArrowButton 
                        variant="primary"
                        size="md"
                        arrowStyle="inverse"
                    >
                        Request Demo
                    </ArrowButton>
                </div>

                {/* Mobile Hamburger */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleMenu}
                    className="lg:hidden"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                >
                    {isMenuOpen ? (
                        <X className="w-6 h-6" />
                    ) : (
                        <Menu className="w-6 h-6" />
                    )}
                </Button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden">
                    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 w-[92%] mx-auto bg-white rounded-2xl shadow-xl border border-neutral-200 z-50 p-6 animate-slide-up">
                        
                        {/* Mobile Navigation */}
                        <nav className="flex flex-col gap-2 mb-6">
                            {navigationLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-neutral-700 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 py-3 px-4 rounded-lg font-medium"
                                    onClick={toggleMenu}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </nav>

                        {/* Mobile Action Buttons */}
                        <div className="flex flex-col gap-3 pt-4 border-t border-neutral-200">
                            <ArrowButton 
                                variant="secondary"
                                size="md"
                                fullWidth
                                arrowStyle="transparent"
                                onClick={toggleMenu}
                            >
                                Get Started
                            </ArrowButton>
                            <ArrowButton 
                                variant="primary"
                                size="md"
                                fullWidth
                                arrowStyle="inverse"
                                onClick={toggleMenu}
                            >
                                Request Demo
                            </ArrowButton>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
