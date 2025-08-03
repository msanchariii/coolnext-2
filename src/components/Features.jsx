import Image from "next/image";
import React from "react";
import { Section, SectionHeader, FeatureSection } from "./ui/Section";
import { FeatureCard } from "./ui/Card";

const features = [
    {
        img: "/assets/feature1.png",
        title: "Best Quality Development",
        desc: "We includes well designed components which always gives the best user experience and development workflow.",
    },
    {
        img: "/assets/feature2.png",
        title: "On-Time Tracker",
        desc: "Advanced time tracking and monitoring system to keep your projects on schedule and under budget.",
    },
    {
        img: "/assets/feature3.png",
        title: "Business & Finance App",
        desc: "Comprehensive business tools and financial management features to streamline your operations.",
    },
];

const Features = () => {
    return (
        <FeatureSection
            variant="secondary"
            id="features"
            columns={3}
            padding="xl"
            className="max-w-none"
        >
            <SectionHeader
                badge="Features"
                className="md:col-span-3"
                title={
                    <>
                        Why choose{" "}
                        <span className="text-primary-600">our app</span>
                    </>
                }
                description="Discover powerful features designed to transform your workflow and boost productivity with our cutting-edge solutions."
            />
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6"> */}
            {/* Feature Cards Grid - handled by FeatureSection layout */}
            {features.map((feature, index) => (
                <FeatureCard
                    key={index}
                    icon={
                        <div className="relative w-full aspect-square">
                            <Image
                                src={feature.img}
                                alt={feature.title}
                                fill
                                className="rounded-xl object-cover"
                            />
                        </div>
                    }
                    title={feature.title}
                    description={feature.desc}
                    variant="elevated"
                    className="group hover:scale-105 w-full  transition-transform duration-300 col-span-1"
                />
            ))}
            {/* </div> */}
        </FeatureSection>
    );
};

export default Features;
