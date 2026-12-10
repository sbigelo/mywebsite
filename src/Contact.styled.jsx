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

  h2 {
    border-bottom: 1px solid gray;
    margin-bottom: 2rem;
    font-size: 1.4rem;
  }
`;

export const ContactRightBox = styled.div`
  width: 50%;

  h1 {
    color: #055440;
  }
`;

export const FirstAndLastName = styled.div`
  padding-left: 1rem;
  display: flex;

  div,
  input {
    width: 90%;
  }

  input {
    height: 45px;
    border: 1px solid #c1c1c1;
  }
`;

export const Name = styled.div`
  h3 {
    margin-top: 0.2rem;
    color: gray;
    font-size: 0.9rem;
  }
`;

