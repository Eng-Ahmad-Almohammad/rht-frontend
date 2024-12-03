const LoginLayout = ({ children }) => {
  return (
    <div className="bg-primary-loginBg h-screen ">
      <div className="min-h-screen bg-gray-100">{children}</div>
    </div>
  );
};

export default LoginLayout;
