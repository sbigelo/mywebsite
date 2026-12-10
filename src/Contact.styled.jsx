import styled from 'styled-components';
import ContactBackgroundImage from './Images/ContactUsLawn.png'

export const ContactFormContainer = styled.div``;

export const ContactInfoContainer = styled.div``;

export const ContactBackground = styled.div`
  padding: 250px 0 0 4rem;
  position: relative;
  background-image: url(${ContactBackgroundImage});
  background-repeat: no-repeat;
  height: 25rem;
  background-size: cover;

  h1 {
    font-size: 3rem;
    padding-top: 4rem;
    color: white;
    justify-self: center;
  }
`;