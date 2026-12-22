import React from 'react';
import HeroSection from "../components/Layout/HeroSection";
import FeaturedCollection from "../components/ui/FeaturedCollection";
import RecommendedStrip from "../components/ui/RecommendedStrip";
import EditorialSection from "../components/ui/EditorialSection";
import BrandStory from "../components/ui/BrandStory";

const HomePage = () => {
    return (
        <div>
            <HeroSection />
            <RecommendedStrip />
            <FeaturedCollection />

            <EditorialSection />
            <BrandStory />
        </div>
    );
};

export default HomePage;
