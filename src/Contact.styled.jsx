import styled from 'styled-components';
import ContactBackgroundImage from './Images/ContactUsLawn.png';

export const ContactInfoContainer = styled.div`
  display: flex;
`;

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

export const ContactLeftBox = styled.div`
  width: 50%;

  h1 {
    color: #055440;
  }
`;

export const ContactRightBox = styled.div`
  width: 50%;

  h1 {
    color: #055440;
  }
`;

export const FirstAndLastName = styled.div`
  display: flex;
`;
