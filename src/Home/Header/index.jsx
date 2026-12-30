import { Accent } from '../Home.styled';
import { Bar, Monogram, Navigation } from './Header.styled';

const Header = () => {
  return (
    <Bar>
      <Monogram href="#home" aria-label="Sean Bigelow home">
        SB<Accent>.</Accent>
      </Monogram>
      <Navigation aria-label="Main">
        <a href="#home">Home</a>
        <a href="#portfolio">Portfolio</a>
      </Navigation>
    </Bar>
  );
};

export default Header;
