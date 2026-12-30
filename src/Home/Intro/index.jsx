import { Accent } from '../Home.styled';
import { Section, Greeting, Name, Bio, Wireframe } from './Intro.styled';
import wireframe from '../../Images/Wireframe.png';

const Intro = () => {
  return (
    <Section>
      <div>
        <Greeting>Hi, I'm</Greeting>
        <Name>Sean Bigelow<Accent>.</Accent></Name>
        <Bio>I build websites and web apps. This is where I share what I’m working on.</Bio>
      </div>
      <Wireframe src={wireframe} alt="" width="1200" height="960" />
    </Section>
  );
};

export default Intro;
