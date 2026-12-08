import { useState } from 'react';
import { Dropdown, DropdownContent } from './DropdownMenu.styled.jsx';
import CarrotDownIcon from './carrotDownIcon.png'

const DropdownMenus = ({selectedNav, setSelectedNav}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div>
      <Dropdown onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <h1>About</h1> <img src={CarrotDownIcon} alt="carrot-down" />
      </Dropdown>

      {isHovered && (
        <DropdownContent
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <p onClick={() => setSelectedNav('our story')}>Our Story</p>
          <p onClick={() => setSelectedNav('mission')}>Mission</p>
        </DropdownContent>
      )}
    </div>
  );
};

export default DropdownMenus;
