import React, { useState } from 'react';
import { Search, ChevronRight, Star, Plus, Fullscreen } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryIcons from '../components/CategoryIcons';
import AppDownload from '../components/AppDownload';

const StorePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    {
      id: 1,
      name: 'Amrutam Kuntal Care Hair Spa | Do - it yourself Hair Treatment',
      price: 649.00,
      originalPrice: 299,
      rating: 4.8,
      reviews: 102,
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Hair'
    },
    {
      id: 2,
      name: 'Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair',
      price: 649.00,
      originalPrice: 299,
      rating: 4.7,
      reviews: 89,
      image: 'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Hair'
    },
    {
      id: 3,
      name: 'Amrutam Nari Sandarya Malt | Complete Care For Women\'s Health And Beauty',
      price: 649.00,
      originalPrice: 299,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.pexels.com/photos/6069404/pexels-photo-6069404.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Immunity'
    }
  ];

  const filteredProducts = products.filter(product => 
    (selectedCategory === 'All' || product.category === selectedCategory) &&
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
<div>   
  {/* Hero Section */}
  <div
    className="text-center mb-12 bg-no-repeat bg-cover bg-center w-full h-[202px] flex flex-col justify-center"
    style={{
      backgroundImage: `url("/fafabcd397a2d3d69044abe58667a7071be14aef.png")`, // Replace with actual path
      width: Fullscreen,
      height: "202px",
    }}
  >
    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">Store</h1>

    {/* Search Bar */}
    <div className="w-[560px] mx-auto relative mb-8">
  {/* Search Icon (Left) */}
  <button className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors">
    <Search className="w-4 h-4 text-gray-600" />
  </button>

  {/* Search Input */}
  <input
    type="text"
    placeholder="Search for Kuntal Care"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full pl-12 pr-12 py-3 rounded-md border border-[#F0F0F0] bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-sm"
  />

  {/* Image on Right Inside Input */}
  <img
    src="/Frame 1000006326.png"
    alt="search"
    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
  />
</div>
</div>



        {/* Category Icons */}
        <div className ="mt-10">
        <CategoryIcons selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory}  />
        </div>

      
       {/* Summer Collection */}

       <section className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 mb-16">
         <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Summer Collection</h2>
             <button className="flex items-center text-green-600 hover:text-green-700 font-medium transition-colors">
                View All <ChevronRight className="w-4 h-4 ml-1" />
             </button>
          </div>

       <div className="w-full max-w-7xl mx-auto min-h-[24rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
         ))}
        </div>
       </section>

        {/* Duplicate Section for demonstration */}
        <section className="mb-16 px-4 lg:px-8 max-w-7xl mx-auto">
  <div className="flex items-center justify-between mb-8">
    <h2 className="text-2xl font-bold text-gray-800">Popular Products</h2>
    <button className="flex items-center text-green-600 hover:text-green-700 font-medium transition-colors">
      View All <ChevronRight className="w-4 h-4 ml-1" />
    </button>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
    {filteredProducts.map(product => (
      <ProductCard key={`popular-${product.id}`} product={product} />
    ))}
  </div>
</section>

   

      {/* App Download Section */}
      <AppDownload />
    </div>
  );
};

export default StorePage;