'use client';

const LoadingProcess = ({ width = 25, height = 25 }) => {
  return (
    <svg
      className={`animate-spin h-[${height}px] w-[${width}px] m-auto`}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="#ffffff"
      stroke="#ffffff"
    >
      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
      <g
        id="SVGRepo_tracerCarrier"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></g>
      <g id="SVGRepo_iconCarrier">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.917 7A6.002 6.002 0 0 0 2.083 7H1.071a7.002 7.002 0 0 1 13.858 0h-1.012z"
        ></path>
      </g>
    </svg>
  );
};

export default LoadingProcess;
