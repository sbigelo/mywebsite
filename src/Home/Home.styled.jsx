import styled, { css } from 'styled-components';

export const row = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const responsiveRow = css`
  ${row}

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
  }
`;

export const Page = styled.div`
  --accent: #e64c21;
  --rule: 1px solid #d8d7cf;
  min-height: 100vh;
  background: #faf9f4;
  color: #20211e;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  padding-inline: max(6%, (100% - 1120px) / 2);

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export const Accent = styled.span`
  color: var(--accent);
`;

export const Text = styled.p`
  margin: 0;
  color: #60615b;
  line-height: 1.55;
`;

export const Footer = styled.footer`
  padding-block: 34px;
  font-size: 14px;
  color: #66675f;
`;
