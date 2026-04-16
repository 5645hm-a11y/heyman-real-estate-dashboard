'use client';

import { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = async () => {
    // לוגיקת חיפוש נכסים באמצעות AI תתווסף כאן בהמשך
    console.log('Searching for:', searchQuery);
    // דוגמה לתוצאות:
    setSearchResults([
      { id: 1, address: 'רחוב הרצל 1, תל אביב', area: 120, status: 'מאושר', price: '3,500,000 ש"ח' },
      { id: 2, address: 'רחוב רוטשילד 10, ראשון לציון', area: 90, status: 'בבדיקה', price: '2,100,000 ש"ח' },
    ]);
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">ברוך הבא, מתווך!</h2>

      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-4">חיפוש דירות</h3>
        <div className="flex space-x-4 mb-4 rtl:space-x-reverse">
          <input
            type="text"
            className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="הכנס פרטי דירה לחיפוש (למשל, עיר, רחוב)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors duration-200"
            onClick={handleSearch}
          >
            חפש
          </button>
        </div>

        {searchResults.length > 0 && (
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-gray-700 mb-4">תוצאות חיפוש:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((property) => (
                <div key={property.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <p className="text-lg font-medium text-gray-900">{property.address}</p>
                  <p className="text-gray-600">שטח: {property.area} מ"ר</p>
                  <p className="text-gray-600">סטטוס: {property.status}</p>
                  <p className="text-gray-600">מחיר: {property.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* כאן יתווספו רכיבים נוספים כמו סטטיסטיקות, כרטיסי נכסים אחרונים וכו' */}
    </div>
  );
}
