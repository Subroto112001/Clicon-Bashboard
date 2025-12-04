// SkeletonList.js
import React from "react";

const SkeletonItem = ({ columnStyles }) => (
  <div className="flex items-center p-2.5 border-b border-gray-300 gap-[30px] animate-pulse">
    <div className={columnStyles.title}>
      <div className="bg-gray-300 w-full h-4 rounded"></div>
    </div>

    <div className={columnStyles.image}>
      <div className="bg-gray-300 w-20 h-15 rounded"></div>
    </div>

    <div className={columnStyles.link}>
      <div className="bg-gray-300 w-24 h-4 rounded"></div>
    </div>

    <div className={columnStyles.description}>
      <div className="bg-gray-300 w-40 h-4 rounded"></div>
    </div>

    <div className={columnStyles.priority}>
      <div className="bg-gray-300 w-20 h-4 rounded"></div>
    </div>

    <div className={columnStyles.createdAt}>
      <div className="bg-gray-300 w-24 h-4 rounded"></div>
    </div>

    <div className={columnStyles.actions}>
      <div className="bg-gray-300 w-20 h-6 rounded"></div>
      <div className="bg-gray-300 w-20 h-6 rounded ml-2"></div>
    </div>
  </div>
);

const BannerListSkeleton = ({ columnStyles, count = 10 }) => {
  return (
    <div>
      {new Array(count).fill(null).map((_, index) => (
        <SkeletonItem key={index} columnStyles={columnStyles} />
      ))}
    </div>
  );
};

export default BannerListSkeleton;
