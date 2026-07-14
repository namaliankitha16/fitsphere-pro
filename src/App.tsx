import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import Membership from './pages/Membership';
import Facilities from './pages/Facilities';
import FacilityDetail from './pages/FacilityDetail';
import Trainers from './pages/Trainers';
import Classes from './pages/Classes';
import BMICalculator from './pages/BMICalculator';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Register from './pages/Register';
import Payment from './pages/Payment';
import BranchDetail from './pages/BranchDetail';

function App() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/facilities/:slug" element={<FacilityDetail />} />
            <Route path="/trainers" element={<Trainers />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/bmi" element={<BMICalculator />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/branch/:id" element={<BranchDetail />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
