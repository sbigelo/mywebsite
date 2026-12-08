import { useState } from 'react';
import { Dropdown, DropdownContent } from './DropdownMenu.styled.jsx';

const DropdownMenus = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div>
      <Dropdown onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        About
      </Dropdown>

      {isHovered && (
        <DropdownContent
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <p>Our Story</p>
          <p>Mission</p>
        </DropdownContent>
      )}
    </div>
  );
};

export default DropdownMenus;
