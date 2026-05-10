const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-8">Page Not Found</p>
      <Link
        to="/"
        className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
