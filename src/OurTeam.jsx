import EmptyProfile from './EmptyProfile.png'
import { EmptyProfileImage, OurTeamBox } from './App.styles'

const OurTeam = ({ name, title, description }) => {
  return (
    <OurTeamBox>
    <EmptyProfileImage src={EmptyProfile} alt="empty-profile" />
      <h1>{name}</h1>
      <h2>{title}</h2>
      <p>{description}</p>
    </OurTeamBox>
  );
};

export default OurTeam;
