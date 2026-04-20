import React from 'react';
import SearchSection from '../Components/user/FindTalentComponent/SearchSection';
import UserNavbar from '../Components/UserNavbar';
import FilterSidebar from '../Components/user/FindTalentComponent/FilterSidebar';
import TalentGrid from '../Components/user/FindTalentComponent/TalentGrid';

const FindTalentPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Reduced padding-top from pt-32 to pt-24. 
          Your Navbar is 74px, so pt-24 (96px) gives a clean 22px gap.
      */}
      <main className="pt-24 pb-20 px-4 md:px-8 lg:px-12">
        
        {/* Top Search Bar */}
        <div className="max-w-[1440px] mx-auto mb-8"> {/* Reduced mb-12 to mb-8 for tighter feel */}
          <SearchSection />
        </div>

        {/* Sidebar + Grid Layout Container */}
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left: Filter Sidebar */}
          <FilterSidebar />

          {/* Right: Talent Grid */}
          <div className="flex-1 w-full">
            <TalentGrid />
          </div>

        </div>
      </main>
    </div>
  );
};

export default FindTalentPage;
