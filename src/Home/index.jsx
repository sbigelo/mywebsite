import { useEffect } from 'react';
import Header from './Header';
import Intro from './Intro';
import Portfolio from './Portfolio';
import { Page, Footer } from './Home.styled';

const Home = () => {
  useEffect(() => {
    const viewport = document.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1';
    document.head.append(viewport);
    const previous = document.title;
    document.title = 'Sean Bigelow | Portfolio';
    return () => {
      viewport.remove();
      document.title = previous;
    };
  }, []);

  return (
    <Page id="home">
      <Header />
      <main>
        <Intro />
        <Portfolio />
      </main>
      <Footer>© {new Date().getFullYear()} Sean Bigelow</Footer>
    </Page>
  );
};

export default Home;
