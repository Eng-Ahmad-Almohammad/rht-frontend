const FormErrorField = ({ error, className }) => {
  if (!error) return null;
  return error.flat().map((err, i) => {
    return (
      <div
        key={`error-${i}`}
        className={`text-red-500 text-sm mt-px mb-1 w-full ${className}`}
      >
        {err}
      </div>
    );
  });
};

export default FormErrorField;
