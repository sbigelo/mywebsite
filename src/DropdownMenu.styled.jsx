import styled from 'styled-components';

export const Dropdown = styled.div`
  width: 7rem;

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
  }
`;
