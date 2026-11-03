import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBanners } from '../../redux/bannerSlice';
import BannerCard from './userBannerCard';
import Spinner from '../auth/Spinner';

const BannerList = () => {
  const dispatch = useDispatch();
  const { banners, loading, error } = useSelector((state) => state.banners);

  useEffect(() => {
    dispatch(fetchBanners());
  }, [dispatch]);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-500">{error}</p>;

  if (!banners || banners.length === 0) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        No deals available yet.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {banners.map((banner) => (
        <BannerCard key={banner._id} banner={banner} />
      ))}
    </div>
  );
};

export default BannerList;
