import Nav from './components/Nav';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhyJoinSection from './components/WhyJoinSection';
import TimelineSection from './components/TimelineSection';
import CriteriaSection from './components/CriteriaSection';
import PrizesSection from './components/PrizesSection';
import RulesSection from './components/RulesSection';
import RegisterSection from './components/RegisterSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BrickDivider from './components/BrickDivider';
import CursorTrail from './components/CursorTrail';

export default function App() {
  return (
    <>
      <CursorTrail />
      <Nav />
      <main>
        <HeroSection />
        <BrickDivider />
        <AboutSection />
        <BrickDivider />
        <WhyJoinSection />
        <BrickDivider />
        <TimelineSection />
        <BrickDivider />
        <CriteriaSection />
        <BrickDivider />
        <PrizesSection />
        <BrickDivider />
        <RulesSection />
        <BrickDivider />
        <RegisterSection />
        <BrickDivider />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
