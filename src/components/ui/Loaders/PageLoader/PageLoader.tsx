import clsx from "clsx";
import { Spinner } from "../Spinner/Spinner";
import { useUI } from "../../../../hooks/useUI";

interface PageLoaderProps {
  className?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ className }) => {
  const { loader } = useUI();

  if (!loader) return null;

  return (
    <div
      className={clsx(
        "absolute inset-0 z-20 flex items-center justify-center bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm",
        className
      )}
    >
      <Spinner TailwindBorderColor="border-blue-500" size="lg" />
    </div>
  );
};

PageLoader.displayName = "PageLoader";