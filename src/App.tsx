
import './App.css'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BookOnline from "./components/BookOnline";
import { Services } from './Services';
import {Meet} from './Meet';
import Visit from './Visit';
import Testimonials from './Testimonials';
import  Contact  from './Contact';
import Footer from "./components/Footer";

function App() {
  
const [bookOnlineOpen, setBookOnlineOpen] = useState(false);
  return (
    <div>
     <Navbar onBookOnlineClick={() => setBookOnlineOpen(true)} />
      <BookOnline open={bookOnlineOpen} setOpen={setBookOnlineOpen} />

    <Hero/>
    <Services/>
    <Meet/>
    <Visit/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    
    
    
    </div>
  )
}

export default App

/* 
Lien figma
https://www.figma.com/design/KBWELp9j3hlmvG2geRZjSS/Dental-Landing-Page-%E2%80%93-Free-Figma-Template-for-Dentists---Clinics--Community-?node-id=32-46&p=f&t=66qeSoH9rnPUrtJK-0
 */