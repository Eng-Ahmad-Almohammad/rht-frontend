const FormErrorField = ({ error, className }) => {
  if (!error) return null;
  const flattenedErrors = Array.isArray(error) ? error.flat() : [error];

  return (
    <>
      {flattenedErrors.map((err, i) => (
        <div
          key={`error-${i}`}
          className={`text-red-500 text-sm mt-px mb-1 w-full ${className || ''}`}
        >
          {err}
        </div>
      ))}
    </>
  );
};

export default FormErrorField;
