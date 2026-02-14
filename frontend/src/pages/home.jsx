import Hero from '../components/hero';
import About from '../components/about';
import Contact from '../components/contact';

const Home = () => {
  return (
    <>
      <Hero />
      {/* These sections now have IDs so the navbar can find them */}
      <section id="about">
        <About />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  );
};

export default Home;