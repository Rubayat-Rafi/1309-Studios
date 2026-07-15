import { Link } from "react-router";
import { useSeo } from "../../hooks/useSeo";

const NotFound = () => {
  useSeo({ title: "Page Not Found" });
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <p className="text-5xl font-medium text-neutral-900">404</p>
      <h1 className="mt-4 text-xl font-medium text-neutral-900">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-neutral-500">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block bg-neutral-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
