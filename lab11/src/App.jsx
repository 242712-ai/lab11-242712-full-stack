import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import ProfileList from "./components/ProfileList";
import Footer from "./components/Footer";
import profiles from "./data/profiles";

// App only composes the components. It has no layout or styling of its own.
function App() {
  const handleContact = (name) => {
    alert(`Contacting ${name}`);
  };

  return (
    <>
      <Header />
      <AboutMe />
      <ProfileList profiles={profiles} mentorId={2} onContact={handleContact} />
      <Footer />
    </>
  );
}

export default App;
