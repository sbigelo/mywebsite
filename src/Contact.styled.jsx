import styled, { keyframes } from 'styled-components';
import ContactBackgroundImage from './Images/ContactUsLawn.png';

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`;

export const ContactInfoContainer = styled.div`
  display: flex;
  gap: 7rem;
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
  padding-left: 2rem;
  min-height: 45rem;

  h1 {
    color: #055440;
    border-bottom: 1px solid gray;
  }

  h2 {
    margin: 1rem 0 1rem 1rem;
    font-size: 1.3rem;
  }
`;

export const ContactRightBox = styled.div`
  width: 50%;

  h1 {
    color: #055440;
  }
`;

export const ContactBox = styled.div`
  display: flex;

  img {
    width: 2rem;
    height: 2rem;
    align-self: center;
    padding-right: 0.5rem;
  }
`;

export const GoogleMapIframe = styled.iframe`
  width: 90%;
  border: 0;
`;

export const GoogleMapWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f5f5f5;
`;

export const SpinnerWrapper = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
`;

export const LoadingSpinner = styled.div`
  width: 45px;
  height: 45px;
  border: 4px solid #d9e5e1;
  border-top-color: #055440;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export const FirstAndLastName = styled.div`
  padding-left: 1rem;
  display: flex;

  div,
  input {
    width: 90%;
  }

  input {
    height: 2.813rem;
    border: 1px solid #c1c1c1;
    font-size: 1.2rem;
  }
`;

export const Name = styled.div`
  h3 {
    margin-top: 0.2rem;
    color: gray;
    font-size: 0.9rem;
  }
`;

export const PhoneAndEmail = styled.div`
  display: flex;
  padding-left: 1rem;
`;

export const PhoneAndEmailWrapper = styled.div`
  width: 90%;

  h3 {
    margin-bottom: 1rem;
  }

  input {
    width: 90%;
    height: 2.813rem;
    border: 1px solid #c1c1c1;
    font-size: 1.2rem;
  }
`;

export const Message = styled.div`
  padding: 0.5rem 0 2rem 1rem;

  textarea {
    width: 95%;
    height: 9rem;
    border: 1px solid #c1c1c1;
    resize: none;
    font-size: 1.2rem;
  }

  h3 {
    margin-bottom: 1rem;
  }
`;

export const SubmitButton = styled.button`
  background: #055440;
  border: none;
  color: white;
  height: 2rem;
  border-radius: 2rem;
  width: 7rem;
  font-size: 1rem;
  margin-left: 1rem;

  &:hover {
    cursor: pointer;
    background: #043126;
  }
`;
