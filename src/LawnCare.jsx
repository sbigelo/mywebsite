import React, { useState, useRef, useEffect } from 'react';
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
  OurStoryText,
  OurStoryHeader,
  OurStorySubHeader,
  OurStoryStairsImage,
  OurStoryBox,
  ReviewsBall,
  ReviewsBallsWrapper,
  ContactNav,
  OurTeamContainer,
  OurTeamTitle,
} from './App.styles';
import {
  ContactInfoContainer,
  ContactBackground,
  ContactLeftBox,
  ContactRightBox,
  FirstAndLastName,
  Name,
  PhoneAndEmail,
  PhoneAndEmailWrapper,
  Message,
  SubmitButton,
  ContactBox,
} from './Contact.styled';
// import NavButtons from './NavButtons';
import Reviews from './Reviews';
import DropdownMenus from './DropdownMenus';
import LawnLogo from './Images/LawnLogo.png';
import ContactUsModal from './ContactUsModal';
import OurStoryStairs from './Images/OurStoryStairs.png';
import { reviewHeaders } from './Data/ReviewsData';
import { teamData } from './Data/OurTeamData';
import OurTeam from './OurTeam';
import PinDrop from './Images/PinDrop.png'
import Clock from './Images/Clock.png'
import Phone from './Images/Phone.png'
import GoogleMap from './GoogleMap'

const LawnCare = () => {
  const [selectedNav, setSelectedNav] = useState('home');
  const [selectedReviewNumber, setSelectedReviewNumber] = useState(0);

  const dragStart = useRef(null);

  const handleDragStart = (e) => {
    dragStart.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragEnd = (e) => {
    if (dragStart.current === null) return;

    const dragDistance = dragStart.current - e.clientX;

    if (dragDistance > 50) {
      setSelectedReviewNumber((prev) => (prev + 1) % reviewHeaders.length);
    } else if (dragDistance < -50) {
      setSelectedReviewNumber((prev) => (prev - 1 + reviewHeaders.length) % reviewHeaders.length);
    }

    dragStart.current = null;
  };

  const handleDragCancel = () => {
    dragStart.current = null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted")
  };

    useEffect(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [selectedNav]);

  return (
    <>
      <NavBarContainer>
        <TitleAndImage>
          <img src={LawnLogo} alt="lawn-logo" />
          <Title onClick={() => setSelectedNav('home')}>Sean's Lawn Care</Title>
        </TitleAndImage>
        <NavWrap>
          <DropdownMenus selectedNav={selectedNav} setSelectedNav={setSelectedNav} />
          <ContactNav onClick={() => setSelectedNav('contact')}>Contact</ContactNav>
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
          <ReviewsContainer>
            <ReviewsTitle>Testimonials</ReviewsTitle>
            <ReviewsBallsWrapper>
              {reviewHeaders.map((header) => (
                <ReviewsBall
                  key={header.reviewNumber}
                  onClick={() => setSelectedReviewNumber(header.reviewNumber)}
                  $isActive={selectedReviewNumber === header.reviewNumber}
                />
              ))}
            </ReviewsBallsWrapper>
            <ReviewsWrap
              onPointerDown={handleDragStart}
              onPointerUp={handleDragEnd}
              onPointerCancel={handleDragCancel}
            >
              <Reviews
                review={reviewHeaders[selectedReviewNumber].review}
                name={reviewHeaders[selectedReviewNumber].name}
              />
            </ReviewsWrap>
          </ReviewsContainer>
        </>
      )}
      {selectedNav === 'our story' && (
        <>
          <OurStoryContainer>
            <h1>Discover the difference</h1>
            <h2>For over 25 years we have looked after the most pristine landscapes.</h2>
          </OurStoryContainer>
          <OurStoryBox>
            <OurStoryText>
              <OurStoryHeader>Rooted in Quality, Growing with Care</OurStoryHeader>
              <OurStorySubHeader>
                Our passion for beautiful, healthy lawns drives everything we do. We believe a
                well-maintained outdoor space is more than just grass. It's a place to relax,
                gather, and create lasting memories. With a commitment to quality, reliability, and
                attention to detail, we provide personalized lawn care services designed to keep
                your property looking its best. From routine maintenance to seasonal cleanups, we
                treat every lawn as if it were our own. Our mission is simple: to make lawn care
                effortless while creating outdoor spaces you can be proud of.
              </OurStorySubHeader>
            </OurStoryText>
            <OurStoryStairsImage src={OurStoryStairs} alt="stairs" />
          </OurStoryBox>
        </>
      )}
      {selectedNav === 'our team' && (
        <>
          <OurTeamTitle>
            <h1>Meet The Talent Behind The Finest Landscapes</h1>
          </OurTeamTitle>
          <OurTeamContainer>
            {teamData.map((member) => {
              return (
                <OurTeam
                  key={member.name}
                  name={member.name}
                  title={member.title}
                  description={member.description}
                />
              );
            })}
          </OurTeamContainer>
        </>
      )}
      {selectedNav === 'contact' && (
        <>
          <ContactBackground>
            <h1>Contact Us To Transform Your Landscape</h1>
          </ContactBackground>
          <ContactInfoContainer>
            <ContactLeftBox>
              <h1>Fill This Out And We'll Roll Out The Grass</h1>
              <form onSubmit={handleSubmit}>
                <h2>Name</h2>
                <FirstAndLastName>
                  <Name>
                    <input name="first" type="text" defaultValue="" />
                    <h3>First</h3>
                  </Name>
                  <Name>
                    <input name="last" type="text" defaultValue="" />
                    <h3>Last</h3>
                  </Name>
                </FirstAndLastName>
                <PhoneAndEmail>
                  <PhoneAndEmailWrapper>
                    <h3>Phone</h3>
                    <input name="phone" type="text" defaultValue="" />
                  </PhoneAndEmailWrapper>
                  <PhoneAndEmailWrapper>
                    <h3>Email</h3>
                    <input name="email" type="text" defaultValue="" />
                  </PhoneAndEmailWrapper>
                </PhoneAndEmail>
                <Message>
                  <h3>Let us know how can help</h3>
                  <textarea name="message" type="text" defaultValue=""></textarea>
                </Message>
                <SubmitButton onSubmit={handleSubmit}>Submit</SubmitButton>
              </form>
            </ContactLeftBox>
            <ContactRightBox>
              <h1>Contact Information</h1>
              <ContactBox>
                <img src={PinDrop} alt="pin-drop" />
                <h2>123 Main Street, Chicago, IL 60185</h2>
              </ContactBox>
              <ContactBox>
                <img src={Clock} alt="clock" />
                <h2>Mon - Fri: 8AM – 4PM</h2>
              </ContactBox>
              <ContactBox>
                <img src={Phone} alt="phone" />
                <h2>(555) 555-8675</h2>
              </ContactBox>
              <GoogleMap />
            </ContactRightBox>
          </ContactInfoContainer>
        </>
      )}
    </>
  );
};

export default LawnCare;
