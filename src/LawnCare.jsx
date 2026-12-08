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
} from './App.styles';
// import NavButtons from './NavButtons';
import Reviews from './Reviews';
import DropdownMenus from './DropdownMenus';
import LawnLogo from './LawnLogo.png'

const LawnCare = () => {
  const [selectedNav, setSelectedNav] = useState('home');

  // const cardHeaders = [
  //   { title: 'Reviews', id: 'reviews' },
  //   { title: 'F.A.Q.', id: 'faq' },
  // ];

  const reviewHeaders = [
    {
      review:
        'My lawn is much more greener and more lush than before we started using TruGreen! I love how they leave feedback and tips on how to improve my lawn!',
      name: 'Justin P',
    },
    {
      review:
        'My grass look great since we did the aeration and seeding! I gave your number to my neighbor',
      name: 'Jessica H',
    },
    {
      review:
        'My trees and shrubs never looked better. The curbside appeal of my home has dramatically improved which increases the value of my home, should I ever consider selling.',
      name: 'Paul H',
    },
  ];

  // const handleClick = (i) => {
  //   setSelectedBox(i);
  //   scrollToDiv(i);
  // };

  // const scrollToDiv = (i) => {
  //   const scrollDown = document.getElementById(`scroll-${i}`);
  //   scrollDown.scrollIntoView({
  //     behavior: 'smooth',
  //   });
  // };

  return (
    <>
      <NavBarContainer>
        <img src={LawnLogo} alt="lawn-logo" />
          <Title onClick={() => setSelectedNav('home')}>Sean's Lawn Care</Title>
        <NavWrap>
          <DropdownMenus selectedNav={selectedNav} setSelectedNav={setSelectedNav}/>
          {/* {cardHeaders.map((header, i) => (
              <NavButtons
                key={Math.random()}
                header={header.title}
                id={header.id}
                i={i}
                selectedBox={selectedBox}
                handleClick={handleClick}
                scrollToDiv={scrollToDiv}
              />
            ))} */}
        </NavWrap>
      </NavBarContainer>
      {selectedNav === "home" && <>
         <Container id="scroll-2">
        <HomeContentContainer>
          <QuoteHeader id="scroll-1" style={{ marginTop: 0 }}>
            Get your quote today!
          </QuoteHeader>
          <p>Sign up today and recieve a 35% discount!</p>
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
      </>}
   
    </>
  );
};

export default LawnCare;
