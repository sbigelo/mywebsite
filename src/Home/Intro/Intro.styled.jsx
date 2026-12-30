import styled from 'styled-components';
import { responsiveRow, Text } from '../Home.styled';

export const Section = styled.section`
  ${responsiveRow}
  padding-block: clamp(48px, 6vw, 88px);
`;

export const Greeting = styled.p`
  font-size: 26px;
  margin: 0 0 6px;
  line-height: 1.55;
  letter-spacing: -.04em;
`;

export const Name = styled.h1`
  margin: 0;
  font-size: clamp(3rem, 7vw, 90px);
  letter-spacing: -.075em;
  line-height: 1.05;

  @media (max-width: 720px) {
    font-size: 12vw;
  }
`;

export const Bio = styled(Text)`
  font-size: clamp(18px, 1.6vw, 21px);
  max-width: 23em;
  margin-top: 22px;
`;

export const Graphic = styled.svg`
  width: 36%;
  color: var(--accent);

  @media (max-width: 720px) {
    width: min(76%, 290px);
    align-self: center;
  }
`;
