import { useRef } from 'react';
import { ReadMoreButton, CloseButton, OurTeamModalContainer } from './App.styles';

const TeamDetailsModal = () => {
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

      <dialog
        ref={dialogRef}
        style={{ borderRadius: '8px', padding: '20px', border: '1px solid #ccc' }}
        onClick={handleBackdropClick}
      >
        <CloseButton onClick={closeModal}>Close</CloseButton>
        
      </dialog>
    </OurTeamModalContainer>
  );
};

export default TeamDetailsModal;
