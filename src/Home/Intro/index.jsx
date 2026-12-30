import { Accent } from '../Home.styled';
import { Section, Greeting, Name, Bio } from './Intro.styled';
import Wireframe from './Wireframe';

const Intro = () => {
  return (
    <Section>
      <div>
        <Greeting>Hi, I'm</Greeting>
        <Name>Sean Bigelow<Accent>.</Accent></Name>
        <Bio>I build websites and web apps. This is where I share what I’m working on.</Bio>
      </div>
      <Wireframe />
    </Section>
  );
};

export default Intro;
