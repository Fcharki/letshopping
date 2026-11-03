import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const BannerCard = ({ banner }) => {
  const isExternal = /^https?:\/\//i.test(banner.link || '');
  const Wrapper = isExternal ? 'a' : Link;
  const wrapperProps = isExternal
    ? { href: banner.link, target: '_blank', rel: 'noopener noreferrer' }
    : { to: banner.link || '/products' };

  return (
    <Wrapper
      {...wrapperProps}
      className="group relative flex h-56 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100 sm:h-64"
    >
      {banner.imageUrl ? (
        <>
          <img
            src={banner.imageUrl}
            alt={banner.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_55%)]" />
      )}

      <div className="relative mt-auto w-full p-5">
        <p className="text-lg font-bold leading-tight text-white drop-shadow-sm">
          {banner.title}
        </p>
        {banner.description && (
          <p className="mt-1 line-clamp-2 text-sm text-indigo-50/90">
            {banner.description}
          </p>
        )}
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-white">
          Shop now
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Wrapper>
  );
};

export default BannerCard;
