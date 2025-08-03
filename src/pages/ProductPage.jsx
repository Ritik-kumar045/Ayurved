import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Plus, Minus, ShoppingCart, Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import AppDownload from '../components/AppDownload';

const ProductPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data
  const product = {
    id: 1,
    name: 'Amrutam Kuntal Care Hair Spa | Do - it yourself Hair Treatment',
    price: 649.00,
    originalPrice: 899,
    rating: 4.8,
    reviews: 102,
    images: [
      'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/6069404/pexels-photo-6069404.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    description: 'Amrutam Kuntal Care Hair Spa is a natural spa treatment that nourishes, strengthens, and revitalizes your hair. Made with traditional Ayurvedic ingredients, this DIY hair treatment helps improve hair health and promotes growth.',
    keyIngredients: [
      { name: 'Bhringraj', description: 'Promotes hair growth and prevents premature graying' },
      { name: 'Fenugreek', description: 'Strengthens hair follicles and adds shine' },
      { name: 'Hibiscus', description: 'Natural conditioner that prevents hair fall' },
      { name: 'Coconut Oil', description: 'Deep moisturization and nourishment' }
    ],
    howToUse: [
      'Apply the hair spa mixture to damp hair and scalp',
      'Massage gently for 5-10 minutes',
      'Leave on for 30-45 minutes',
      'Rinse thoroughly with lukewarm water',
      'Use 2-3 times per week for best results'
    ]
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Amrutam Kuntal Care Herbal Shampoo',
      price: 649.00,
      originalPrice: 299,
      rating: 4.7,
      reviews: 89,
      image: 'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Hair'
    },
    {
      id: 3,
      name: 'Amrutam Nari Sandarya Malt',
      price: 649.00,
      originalPrice: 299,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.pexels.com/photos/6069404/pexels-photo-6069404.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Immunity'
    },
    {
      id: 4,
      name: 'Amrutam Hair Care Oil',
      price: 549.00,
      originalPrice: 299,
      rating: 4.6,
      reviews: 78,
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Hair'
    }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Priya Singh',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Excellent product! My hair feels so much healthier and stronger after using this spa treatment. Highly recommend!'
    },
    {
      id: 2,
      name: 'Rahul Sharma',
      rating: 4,
      date: '1 month ago',
      comment: 'Good quality product with natural ingredients. Noticed improvement in hair texture after regular use.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back Button */}
      <Link 
        to="/" 
        className="inline-flex items-center text-gray-600 hover:text-green-600 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index 
                    ? 'border-green-600' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <img 
                  src={image} 
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <span className="ml-2 font-medium">{product.rating}</span>
                <span className="text-gray-500 ml-2">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-gray-800">₹{product.price.toFixed(2)}</span>
              <span className="text-xl text-gray-500 line-through">₹{product.originalPrice}</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
              </span>
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Product Description */}
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Key Ingredients */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Key Ingredients</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {product.keyIngredients.map((ingredient, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-2">{ingredient.name}</h3>
              <p className="text-gray-600 text-sm">{ingredient.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Use */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">How to Use</h2>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <ol className="space-y-3">
            {product.howToUse.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="bg-green-100 text-green-800 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-gray-700">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Reviews and Ratings</h2>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="font-medium">{product.rating}</span>
            <span className="text-gray-500">({product.reviews} reviews)</span>
          </div>
        </div>

        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-gray-800">{review.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < review.rating 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">People also bought</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* App Download */}
      <AppDownload />
    </div>
  );
};

export default ProductPage;