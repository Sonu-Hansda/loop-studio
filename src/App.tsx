import BeforeAfterSlider from "./components/BeforeAfterSlider"
import Footer from "./components/Footer"
import HeroSection from "./components/HeroSection"
import JoinForm from "./components/JoinForm"
import VideoSection from "./components/VideoSection"

function App() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
      <HeroSection/>
      <VideoSection/>
      <BeforeAfterSlider/>
      <JoinForm/>
      <Footer/>
    </div>
  )
}

export default App
