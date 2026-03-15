import Header from './components/navigation/Header'
import HeroSection from './sections/HeroSection'
import ContentSection from './components/stats/ContentSection'
import CenterSlider from './components/sliders/CenterSlider'
import Footer from './components/footer/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main>
        <HeroSection />
        <ContentSection />
        <CenterSlider />
      </main>
      <Footer />
    </div>
  )
}

export default App
