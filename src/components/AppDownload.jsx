import React from 'react';
import { Smartphone, MessageCircle, Calendar, Users } from 'lucide-react';

const AppDownload = () => {
  return (
    <section className="bg-gradient-to-r from-green-50 to-blue-50 py-16 px-4 rounded-3xl mb-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Download Amrutam Ayurveda App Now
              </h2>
              <p className="text-gray-600 text-lg">
                The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mimicking the website, the app has added benefits
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Access To Prescriptions</h4>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Smartphone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Track Health Efficiently</h4>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Direct Chat With Doctors</h4>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">In-App Reminders For Consultations</h4>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="transition-transform hover:scale-105">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/270px-Google_Play_Store_badge_EN.svg.png" 
                  alt="Get it on Google Play" 
                  className="h-14"
                />
              </a>
              <a href="#" className="transition-transform hover:scale-105">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/270px-Download_on_the_App_Store_Badge.svg.png" 
                  alt="Download on the App Store" 
                  className="h-14"
                />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.pexels.com/photos/4065906/pexels-photo-4065906.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="App Screenshot" 
                className="w-64 h-auto mx-auto rounded-3xl shadow-2xl"
              />
            </div>
            
            {/* Floating engagement stats */}
            <div className="absolute top-8 -left-4 bg-white rounded-2xl p-4 shadow-lg z-20">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">5m 33s</div>
                <div className="text-sm text-gray-600">Engagement Time</div>
              </div>
            </div>

            <div className="absolute bottom-8 -right-4 bg-white rounded-2xl p-4 shadow-lg z-20">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gray-400 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gray-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-800">10K+</div>
                  <div className="text-xs text-gray-600">Downloads</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;