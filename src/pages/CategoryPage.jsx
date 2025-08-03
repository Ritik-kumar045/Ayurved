import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import AppDownload from '../components/AppDownload';

const CategoryPage = () => {
  const { ingredient } = useParams();

  // Mock data for Gokhru
  const ingredientData = {
    name: 'Gokhru',
    description: 'Also known as Tribulus, it\'s used to prevent infections and manage diabetes. It\'s known for its potential to boost testosterone levels and improve reproductive health.',
    image: 'https://images.pexels.com/photos/4198170/pexels-photo-4198170.jpeg?auto=compress&cs=tinysrgb&w=500',
    products: [
      {
        id: 1,
        name: 'Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair',
        price: 649.00,
        image: 'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        id: 2,
        name: 'Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair',
        price: 649.00,
        image: 'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        id: 3,
        name: 'Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair',
        price: 649.00,
        image: 'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        id: 4,
        name: 'Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural and Dynamic Hair',
        price: 649.00,
        image: 'https://images.pexels.com/photos/7262769/pexels-photo-7262769.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ]
  };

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
        {/* Ingredient Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <img 
              src={ingredientData.image} 
              alt={ingredientData.name}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{ingredientData.name}</h1>
            
            <p className="text-gray-600 leading-relaxed">
              {ingredientData.description}
            </p>
          </div>
        </div>

        {/* Products with this ingredient */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">
              Products with "{ingredientData.name}" as primary ingredient
            </h2>
          </div>

          <div className="space-y-4">
            {ingredientData.products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                
                <div className="flex-1">
                  <Link 
                    to={`/product/${product.id}`}
                    className="font-medium text-gray-800 hover:text-green-600 transition-colors block mb-2"
                  >
                    {product.name}
                  </Link>
                  <p className="text-lg font-bold text-gray-800">₹{product.price.toFixed(2)}</p>
                </div>

                <button className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* App Download */}
      <AppDownload />
    </div>
  );
};

export default CategoryPage;