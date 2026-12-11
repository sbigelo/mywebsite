import EmptyProfile from './Images/EmptyProfile.png'
import { EmptyProfileImage, OurTeamBox, OurTeamDescription } from './App.styles'
import TeamDetailsModal from './TeamDetailsModal'

const OurTeam = ({ name, title, description }) => {
  return (
    <OurTeamBox>
      <EmptyProfileImage src={EmptyProfile} alt="empty-profile" />
      <h1>{name}</h1>
      <h2>{title}</h2>
      <OurTeamDescription>{description}</OurTeamDescription>
      <TeamDetailsModal name={name} title={title} description={description} />
    </OurTeamBox>
  );
};

export default OurTeam;
