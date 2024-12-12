const Button = ({ onClick, children, ...props }) => {
  return (
    <button
      {...props}
      onClick={onClick}
      className="text-center bg-primary-darkGreen min-w-24 text-white p-3 my-4 mx-2 rounded-md hover:bg-primary-hoverDarkGreen disabled:bg-secondary-gray"
    >
      {children}
    </button>
  );
};

export default Button;
