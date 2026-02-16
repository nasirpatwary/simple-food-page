import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";
const HomeLayout = ({ children }) => {
  return (
    <div>
      <header>
        <Navbar />
      </header>
      <main className="min-h-[calc(100vh-450px)]">
        {children}
        </main>
      <Footer />
    </div>
  );
};

export default HomeLayout;
