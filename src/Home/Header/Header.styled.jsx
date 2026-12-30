import styled from 'styled-components';
import { row } from '../Home.styled';

export const Bar = styled.header`
  ${row}
  padding-block: 26px;
  border-bottom: var(--rule);
`;

export const Monogram = styled.a`
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -.08em;
`;

export const Navigation = styled.nav`
  ${row}
  gap: 34px;
  font-weight: 500;

  a:hover {
    color: var(--accent);
  }

  @media (max-width: 720px) {
    gap: 20px;
  }
`;
