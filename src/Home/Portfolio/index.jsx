import lawn from '../../Images/LawnMowing.jpg';
import { Heading, Project, Preview, Details, Title, Description, Visit } from './Portfolio.styled';

const Portfolio = () => {
  return (
    <section id="portfolio">
      <Heading>Portfolio</Heading>
      <Project to="/lawncare">
        <Preview src={lawn} alt="" />
        <Details>
          <Title>Sean’s Lawn Care</Title>
          <Description>
            A lawn care website with customer reviews, team profiles, and a quote request form.
          </Description>
        </Details>
        <Visit>View project <span aria-hidden="true">↗</span></Visit>
      </Project>
    </section>
  );
};

export default Portfolio;
