import { useRef } from 'react';
import { QuoteButton, CloseButton, ContactUsContainer } from './App.styles';

const ContactUsModal = () => {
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
    <ContactUsContainer>
      <QuoteButton onClick={openModal}>Contact Us</QuoteButton>

      <dialog
        ref={dialogRef}
        style={{ borderRadius: '8px', padding: '20px', border: '1px solid #ccc' }}
        onClick={handleBackdropClick}
      >
        <h2>Call to get your personalized quote</h2>
        <h3>(555) 555-8675</h3>
        <CloseButton onClick={closeModal}>Close</CloseButton>
      </dialog>
    </ContactUsContainer>
  );
}

export default ContactUsModal;
