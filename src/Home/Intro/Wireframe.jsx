import { Graphic } from './Intro.styled';

const Wireframe = () => {
  return (
    <Graphic viewBox="0 0 400 320" aria-hidden="true">
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="0.9" fill="#ccc9bf" />
        </pattern>
      </defs>
      <path fill="url(#dots)" d="M0 0H400V320H0Z" />
      <path stroke="#88877f" d="M0 6h12M6 0v12M384 6h12M390 0v12M0 306h12M6 300v12M384 306h12M390 300v12" />
      <g transform="translate(198 156) rotate(-32)" fill="none" stroke="currentColor" strokeWidth="1.6">
        {Array.from({ length: 64 }, (_, i) => {
          const angle = i * Math.PI / 32;
          return (
            <ellipse key={i} cx={109 * Math.cos(angle)} cy={73 * Math.sin(angle)}
              rx="66" ry="53" transform={`rotate(${i * 5.625} ${109 * Math.cos(angle)} ${73 * Math.sin(angle)})`} />
          );
        })}
      </g>
    </Graphic>
  );
};

export default Wireframe;
