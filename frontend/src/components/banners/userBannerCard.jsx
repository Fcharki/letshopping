import React from 'react';

const BannerCard = ({ banner }) => {
  return (
    <div className="bg-white mt-2 w-full h-auto transition-shadow duration-200 mx-2 sm:mx-4">
      <a href={banner.link} target="_blank" rel="noopener noreferrer">
        {banner.imageUrl ? (
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="w-full h-32 sm:h-48 object-cover"
          />
        ) : (
          <div className="flex h-32 w-full items-center justify-center bg-gradient-to-br from-indigo-600 to-indigo-400 px-6 text-center sm:h-48">
            <div>
              <p className="text-lg font-semibold text-white">{banner.title}</p>
              {banner.description && (
                <p className="mt-1 text-sm text-indigo-100">{banner.description}</p>
              )}
            </div>
          </div>
        )}
      </a>
    </div>
  );
};

export default BannerCard;
