import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, selectCategories, selectLoading, selectError } from '../../redux/categorySlice';
import { useNavigate } from 'react-router-dom';
import Spinner from '../auth/Spinner';

const Categories = ({ showHeading = true }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const categories = useSelector(selectCategories);
    const loading = useSelector(selectLoading);
    const error = useSelector(selectError);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    const handleCategoryClick = (category) => {
        navigate(`/category/${category}`);
    };

    if (loading) return <Spinner />;
    if (error) return <p className="text-red-500">Error: {error}</p>;

    return (
        <div>
            {showHeading && (
                <h2 className="mb-8 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Browse our categories
                </h2>
            )}
            {categories.length === 0 ? (
                <p className="text-gray-500 mb-10">No categories available yet.</p>
            ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {categories.map((category) => (
                        <button
                            key={category._id}
                            type="button"
                            onClick={() => handleCategoryClick(category.name)}
                            className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center transition hover:-translate-y-1 hover:border-brand-teal/40 hover:shadow-lg hover:shadow-brand-teal/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                        >
                            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-4 ring-slate-100 transition group-hover:ring-brand-teal/20 sm:h-24 sm:w-24">
                                <img
                                    src={category.imageURL}
                                    alt={category.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                />
                            </div>
                            <span className="mt-3 line-clamp-2 text-sm font-semibold text-slate-700 transition group-hover:text-brand-teal">
                                {category.name}
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Categories;
