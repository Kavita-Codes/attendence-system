import { Link } from "react-router-dom";
import Button from "../components/Button";

const NotFound = () => (
  <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
    <p className="text-4xl font-semibold text-green-600">404</p>
    <p className="text-slate-600 dark:text-slate-300">Page not found</p>
    <Link to="/">
      <Button>Back to dashboard</Button>
    </Link>
  </div>
);

export default NotFound;
