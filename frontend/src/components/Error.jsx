const Error = ({ message = 'Something went wrong. Please try again.' }) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="text-red-600 text-6xl mb-4">⚠️</div>
        <p className="text-gray-800 text-lg font-medium">{message}</p>
      </div>
    </div>
  );
};

export default Error;
