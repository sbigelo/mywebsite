import styled, { keyframes } from 'styled-components';
import HomeLawn from './Images/LawnMowing.jpg';
import OurStoryLawn from './Images/OurStoryLawn.png';
import OurTeamBackyard from './Images/OurTeamBackyard.png';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Container = styled.div`
  width: 100%;
  background: silver;
`;

export const Title = styled.h1`
  font-size: 25px;
  color: #055440;
  margin: 10px;
  align-content: center;

  &:hover {
    cursor: pointer;
  }
`;

export const NavBarContainer = styled.div`
  width: 100%;
  display: flex;
  position: fixed;
  background: white;
  height: 5rem;
  z-index: 2;
  justify-content: space-between;
`;

export const AboutButton = styled.div`
  border-radius: 50%;
  border: 7px solid black;
  color: white;
  background: black;
  align-content: center;
  align-self: center;
  &:hover {
    cursor: pointer;
  }
`;

export const ButtonsContainer = styled.div`
  display: flex;
`;

export const HomeContentContainer = styled.div`
  padding: 250px 0 0 4rem;
  position: relative;
  background-image: url(${HomeLawn});
  background-repeat: no-repeat;
  height: 25rem;
  background-size: cover;

  p {
    color: white;
  }
`;

export const NavWrap = styled.div`
  align-self: center;
  display: flex;
`;

export const ContactNav = styled.h1`
  font-size: 1.2rem;
  padding-right: 1rem;

  &:hover {
    cursor: pointer;
  }
`;

export const ReviewsContainer = styled.div`
  background-color: white;
`;

export const ReviewBox = styled.div`
  padding: 10px;
  max-width: 80%;
  margin: 0 0 10rem 0;
`;

export const ReviewsTitle = styled.h1`
  font-size: 2rem;
  display: flex;
  justify-content: center;
  margin-top: 0;
  padding: 50px 0 50px 0;
  color: #055440;
  animation: ${fadeInUp} 0.8s ease-out forwards;
`;

export const ReviewsWrap = styled.div`
  display: flex;
  justify-content: space-evenly;

  cursor: grab;
  user-select: none;
  touch-action: pan-y;

  &:active {
    cursor: grabbing;
  }
`;

export const ReviewName = styled.p`
  color: #898989;
  font-weight: 600;
  justify-self: end;
`;

export const QuoteHeader = styled.h1`
  color: white;
`;

export const QuoteButton = styled.button`
  background: #055440;
  border: none;
  color: white;
  height: 2rem;
  border-radius: 2rem;
  width: 7rem;

  &:hover {
    cursor: pointer;
    color: #055440;
    background: white;
  }
`;

export const TitleAndImage = styled.div`
  display: flex;

  img {
    width: 10rem;
  }
`;

export const CloseButton = styled.button`
  border: #055440 1px solid;
  background: white;
  border-radius: 2rem;
  display: flex;
  justify-self: end;
`;

export const ContactUsContainer = styled.div`
  h2,
  h3 {
    color: #055440;
  }
`;

export const OurStoryContainer = styled.div`
  background-image: url(${OurStoryLawn});
  height: 40rem;
  background-size: cover;
  padding-left: 3rem;

  h1 {
    padding-top: 25rem;
    color: white;
    font-weight: bold;
    margin-top: 0;
  }

  h2 {
    color: white;
  }
`;

export const OurStoryText = styled.div`
  padding-left: 3rem;
`;

export const OurStoryHeader = styled.h1`
  color: #055440;
  animation: ${fadeInUp} 0.8s ease-out forwards;
`;

export const OurStorySubHeader = styled.h2`
  font-size: 1rem;
  line-height: 1.5rem;
`;

export const OurStoryStairsImage = styled.img`
  width: 30rem;
  padding-right: 3rem;
`;

export const OurStoryBox = styled.div`
  display: flex;
  padding: 10rem 0 10rem 0;
  gap: 4rem;
`;

export const ReviewsBall = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  cursor: pointer;

  background-color: ${({ $isActive }) => ($isActive ? '#2e7d32' : '#cccccc')};

  transition: background-color 0.8s ease;
`;

export const ReviewsBallsWrapper = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  padding-bottom: 1rem;
`;

export const ReviewTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: 300;
  border-left: solid #01926d 4px;
  padding-left: 0.75rem;
`;

export const OurTeamTitle = styled.div`
  background-image: url(${OurTeamBackyard});
  height: 40rem;
  background-size: cover;
  padding-left: 3rem;

  h1 {
    padding-top: 25rem;
    color: white;
    font-weight: bold;
    margin-top: 0;
  }
`;

export const OurTeamBox = styled.div`
  padding-top: 6rem;

  h1,
  h2 {
    justify-self: center;
  }
`;

export const OurTeamDescription = styled.p`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  max-width: 21rem;
  justify-self: center;
`;

export const OurTeamDialog = styled.dialog`
  max-width: 80%;
  border-radius: 0.5rem;
  padding: 20px;
  border: 1px solid #ccc;
`;

export const OurTeamModalWrapper = styled.div`
  display: flex;
`;

export const EmptyProfileImage = styled.img`
  max-width: 14rem;
  display: flex;
  justify-self: center;
`;

export const OurTeamContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  width: 100%;

  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export const OurTeamModalDescription = styled.p`
padding: 1rem 2rem;
`;

export const OurTeamModalName = styled.h1`
  color: #055440;;
`;

export const ReadMoreButton = styled.button`
  background: #055440;
  border: none;
  color: white;
  height: 2rem;
  border-radius: 2rem;
  width: 7rem;

  &:hover {
    cursor: pointer;
    color: #055440;
    background: white;
  }
`;

export const OurTeamModalContainer = styled.div`
  justify-self: center;

  img {
    max-width: 20rem;
  }
`;
