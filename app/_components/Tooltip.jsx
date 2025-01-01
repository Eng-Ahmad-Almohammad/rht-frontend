import React from 'react';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import Image from 'next/image';

const Tooltip = ({ id, place, content }) => {
  const renderContent = Array.isArray(content) ? (
    <ul style={{ margin: 0, padding: 0, listStyleType: 'none' }}>
      {content.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  ) : (
    <span>{content}</span>
  );

  return (
    <>
      <ReactTooltip id={id} place={place} content={renderContent} />
      <Image
        className="cursor-pointer"
        data-tooltip-id={id}
        src="/info.png"
        width={20}
        height={20}
        alt="info"
      />
    </>
  );
};

export default Tooltip;
