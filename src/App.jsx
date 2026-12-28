import Aurora from './components/Aurora';
import CertificateList from './components/certificateList';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ProjectList from './components/ProjectList';
import Skill from './components/Skill';

function App() {
  return (
    <div className='relative min-h-screen bg-background text-foreground transition-colors duration-300'>
      <div className='fixed inset-0 z-0 pointer-events-none'>
        <Aurora
          colorStops={["#a87f05","#005144","#a87f05"]}
          amplitude={1.4}
          blend={0.61}
          height={0.45}
          speed={2}
          glow={0.35}
          scale={0.9}
          brightness={0.75}
          layers={3}
          direction="top"
          opacity={0.6}
          mouseInteraction
          intro
          lightMode={false}
      />
      </div>
      {/* occupy full width but max width can be 3xl and auto settle to center */}
      <div className='relative z-10 w-full max-w-3xl mx-auto px-6 py-20'>
        <Hero />
        <Skill />
        <Education />
        <Experience />
        <ProjectList />
        <CertificateList />
        <Footer />
      </div>
  </div>
  );
}

export default App;