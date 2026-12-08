import styled from 'styled-components';

export const Dropdown = styled.div`
  width: 7rem;
  display: flex;
  gap: 0.4rem;

  &:hover {
    cursor: pointer;
  }

  h1 {
    font-size: 1.2rem;
  }

  img {
    width: 0.65rem;
    height: 0.65rem;
    align-self: center;
  }
`;

export const DropdownContent = styled.div`
  position: absolute;
  background: white;
  padding-top: 1rem;
  transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;

  p {
    margin: 0;
    padding: 1rem 0 1rem 1rem;
    width: 7rem;
    transition: all 0.5s ease;
  }

  p:hover {
    color: white;
    background: #055440;
    cursor: pointer;
  }
`;
