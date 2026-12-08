import { useRef } from 'react';
import {QuoteButton} from './App.styles'

const ContactUsModal = () => {
  const dialogRef = useRef(null);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <div>
      <QuoteButton onClick={openModal}>Open Modal</QuoteButton>

      <dialog
        ref={dialogRef}
        style={{ borderRadius: '8px', padding: '20px', border: '1px solid #ccc' }}
      >
        <h2>Simple React Modal</h2>
        <p>Press Escape or click the button below to close.</p>
        <button onClick={closeModal}>Close</button>
      </dialog>
    </div>
  );
}

export default ContactUsModal;
