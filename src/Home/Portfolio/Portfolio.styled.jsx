import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { row, responsiveRow, Text } from '../Home.styled';

export const Heading = styled.h2`
  font-size: 30px;
  letter-spacing: -.045em;
  margin: 0 0 22px;
`;

export const Visit = styled.span`
  ${row}
  font-weight: 500;
  gap: 12px;

  span {
    font-size: 23px;
  }
`;

export const Project = styled(Link)`
  gap: 3%;
  ${responsiveRow}
  border-block: var(--rule);
  padding-block: 26px;

  &:is(:hover, :focus-visible) ${Visit} {
    color: #bc3914;
  }
`;

export const Preview = styled.img`
  width: 22%;
  aspect-ratio: 1.85;
  object-fit: cover;
  border-radius: 10px;

  @media (max-width: 720px) {
    width: 100%;
  }
`;

export const Details = styled.div`
  flex: 1;
`;

export const Title = styled.h3`
  font-size: 25px;
  letter-spacing: -.04em;
  margin: 0 0 8px;
`;

export const Description = styled(Text)`
  max-width: 29em;
`;
