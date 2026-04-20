import React from 'react'
// Keep both imports available for when you add auth logic later
import UserNavbar from '../Components/UserNavbar' 
import Hero from '../Components/Hero'
import TopRatedTalent from '../Components/TopRatedTalent'
import Categories from '../Components/categories'
import HowItWorks from '../Components/HowItWorks'
import CTASection from '../Components/CTASection'
import Footer from '../Components/Footer';

const Home = () => {
  // Logic Tip: Later you can use: const isTalent = user.role === 'talent'
  // For now, we are forcing the Talent view as requested.
  

  return (
    <div className="w-full overflow-x-hidden bg-white">
    
      {/* 2. Main Landing Content */}
      <main>
        <Hero />
        <Categories />
        <TopRatedTalent />
        <HowItWorks />
        <CTASection />
      </main>

      {/* 3. Standard Footer */}
      {/* <Footer /> */}
    </div>
  )
}

export default Home

