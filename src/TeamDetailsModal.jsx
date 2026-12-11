import { useRef } from 'react';
import {
  ReadMoreButton,
  CloseButton,
  OurTeamModalContainer,
  OurTeamDialog,
  OurTeamModalWrapper,
  OurTeamModalDescription,
  OurTeamModalName,
} from './App.styles';
import EmptyProfile from './Images/EmptyProfile.png'

const TeamDetailsModal = ({name, title, description}) => {
  const dialogRef = useRef(null);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <OurTeamModalContainer>
      <ReadMoreButton onClick={openModal}>Read More</ReadMoreButton>

      <OurTeamDialog ref={dialogRef} onClick={handleBackdropClick}>
        <OurTeamModalWrapper>
          <div>
            <img src={EmptyProfile} alt="empty-profile" />
          </div>
          <div>
            <OurTeamModalName>{name}</OurTeamModalName>
            <h2>{title}</h2>
            <OurTeamModalDescription>{description}</OurTeamModalDescription>
          </div>
        </OurTeamModalWrapper>
        <CloseButton onClick={closeModal}>Close</CloseButton>
      </OurTeamDialog>
    </OurTeamModalContainer>
  );
};

export default TeamDetailsModal;
