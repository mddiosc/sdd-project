import { type FC } from 'react';

interface SkeletonProps {
  className?: string;
}

const Skeleton: FC<SkeletonProps> = ({ className = 'h-4 w-full' }) => {
  return (
    <output
      className={`bg-gray-200 dark:bg-gray-700 rounded animate-pulse ${className} block`}
      aria-label="Loading content..."
    />
  );
};

export default Skeleton;
