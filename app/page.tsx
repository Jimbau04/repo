// app/page.tsx
import LandingPage from '@/components/LandingPage/LandingPage';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';


export default function Home() {
  return (
    <>
      <Navbar />
      <LandingPage />
      <Footer />
    </>
  );
}
    