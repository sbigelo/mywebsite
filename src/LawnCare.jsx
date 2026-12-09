import React, {useState} from 'react';
import {
  Container,
  Title,
  NavBarContainer,
  HomeContentContainer,
  NavWrap,
  ReviewsContainer,
  ReviewsTitle,
  ReviewsWrap,
  QuoteHeader,
  TitleAndImage,
  OurStoryContainer,
} from './App.styles';
// import NavButtons from './NavButtons';
import Reviews from './Reviews';
import DropdownMenus from './DropdownMenus';
import LawnLogo from './LawnLogo.png'
import ContactUsModal from './ContactUsModal'


const LawnCare = () => {
  const [selectedNav, setSelectedNav] = useState('home');

  const reviewHeaders = [
    {
      review:
        'My lawn is much more greener and more lush than before we started using your lawn care! I love how they leave feedback and tips on how to improve my lawn!',
      name: 'Jeff P',
    },
    {
      review:
        'My grass look great since we did the aeration and seeding! I gave your number to my neighbor and he could not be happier.',
      name: 'Jessica H',
    },
    {
      review:
        'My trees and shrubs never looked better. The curbside appeal of my home has dramatically improved which increases the value of my home, should I ever consider selling.',
      name: 'Paul H',
    },
  ];

  // const scrollToDiv = (i) => {
  //   const scrollDown = document.getElementById(`scroll-${i}`);
  //   scrollDown.scrollIntoView({
  //     behavior: 'smooth',
  //   });
  // };

  return (
    <>
      <NavBarContainer>
        <TitleAndImage>
          <img src={LawnLogo} alt="lawn-logo" />
          <Title onClick={() => setSelectedNav('home')}>Sean's Lawn Care</Title>
        </TitleAndImage>
        <NavWrap>
          <DropdownMenus selectedNav={selectedNav} setSelectedNav={setSelectedNav} />
        </NavWrap>
      </NavBarContainer>
      {selectedNav === 'home' && (
        <>
          <Container>
            <HomeContentContainer>
              <QuoteHeader>Get your quote today!</QuoteHeader>
              <p>Sign up now and recieve a 35% discount</p>
              <ContactUsModal />
            </HomeContentContainer>
          </Container>
          <ReviewsContainer id="scroll-0">
            <ReviewsTitle>What people are saying</ReviewsTitle>
            <ReviewsWrap>
              {reviewHeaders.map((header, i) => (
                <Reviews key={Math.random()} review={header.review} name={header.name} i={i} />
              ))}
            </ReviewsWrap>
          </ReviewsContainer>
        </>
      )}
      {selectedNav === 'our story' && (
        <>
          <OurStoryContainer>
            <h1>Discover the difference</h1>
            <h2>
             For over 25 years we have looked after the most pristine landscapes.
            </h2>
          </OurStoryContainer>
        </>
      )}
    </>
  );
};

export default LawnCare;
