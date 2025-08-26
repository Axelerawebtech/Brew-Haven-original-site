import {Routes, Route} from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './pages/Home/Home.jsx'
import Footer from './components/Footer/Footer.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy.jsx'
import TermsAndCond from './pages/TermsAndCond/TermsAndCond.jsx'
import Business from './pages/Business/Business.jsx'
import Gallery from './pages/Gallery/Gallery.jsx'
import AboutUs from './pages/AboutUs/AboutUs.jsx'
import ContactUs from './pages/ContactUs/ContactUs.jsx'
import Blogs from './pages/Blogs/Blogs.jsx'
function App() {


  return (
    <>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/business' element={<Business />}/>
      <Route path='/gallery' element={<Gallery />}/>
      <Route path='/about-us' element={<AboutUs />}/>
      <Route path='/contact-us' element={<ContactUs />}/>
      <Route path='/blogs' element={<Blogs />}/>
      <Route path='/privacy-policy' element={<PrivacyPolicy />}/>
      <Route path='/terms-and-conditions' element={<TermsAndCond/>}/>
      </Routes>
     <Footer />
    </>
  )
}

export default App
