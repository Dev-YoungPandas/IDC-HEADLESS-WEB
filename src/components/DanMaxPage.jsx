import React, { useState, useEffect } from 'react';

const DanMaxPage = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDanPage = async () => {
      const query = `
        query GetDanPage {
          pageBy(uri: "/dan-max/") {
            id
            title
            slug
            date
            dan {
              photographerName
              centerImage {
                id
                sourceUrl
                altText
                mediaDetails {
                  width
                  height
                }
              }
              frontPageHeading1
              frontPageHeading2
              frontPageHeading3
              frontPageHeading4
            }
          }
        }
      `;

      try {
        const response = await fetch('https://idc.co.nz/headless/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query })
        });

        const { data } = await response.json();
        setPageData(data.pageBy);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchDanPage();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-red-900">
        <div className="text-center text-white">
          <h2 className="text-3xl font-bold mb-4">⚠️ Error</h2>
          <p className="text-xl">{error}</p>
        </div>
      </div>
    );
  }

  // No Data State
  if (!pageData || !pageData.dan) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-gray-800">
        <p className="text-white text-xl">No data found</p>
      </div>
    );
  }

  const { dan } = pageData;

  return (
    <div className='w-full'>
      {/* Hero Section */}
      <div className='w-full h-[100vh] relative overflow-hidden'>
        {/* Background Image */}
        {dan.centerImage && (
          <img 
            className='w-full h-full top-0 z-10 absolute object-cover' 
            src={dan.centerImage.sourceUrl}
            alt={dan.centerImage.altText || dan.photographerName}
          />
        )}

        {/* Content Overlay */}
        <div className='z-20 flex flex-col justify-between relative top-[10vmax] w-full h-[42vmax]'>
          {/* Photographer Name */}
          <h1 className='text-[6vmax] ml-[3vmax] mix-blend-difference font-bold uppercase text-white relative'>
            {dan.photographerName || 'Dan Max'}
          </h1>

          {/* Bottom Headings */}
          <div className='w-full px-[2vw] flex items-center justify-between h-[10vh]'>
            <h3 className='text-[1.2vw] uppercase text-white'>
              {dan.frontPageHeading1 || 'Explore Dan Work'}
            </h3>

            <h3 className='text-[1.2vw] uppercase text-white'>
              {dan.frontPageHeading2 || 'People & LifeStyle'}
            </h3>

            <h3 className='text-[1.2vw] uppercase text-white'>
              {dan.frontPageHeading3 || 'Photographer & Director'}
            </h3>

            <h3 className='text-[1.2vw] uppercase text-white'>
              {dan.frontPageHeading4 || 'New Zealand'}
            </h3>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className='w-full h-[100vh] bg-green-300 flex items-center justify-center'>
        <div className='text-center'>
          <h2 className='text-5xl font-bold mb-4'>{dan.frontPageHeading1}</h2>
          <p className='text-2xl'>{dan.frontPageHeading2}</p>
        </div>
      </div>

      {/* Section 3 */}
      <div className='w-full h-[100vh] bg-blue-300 flex items-center justify-center'>
        <div className='text-center'>
          <h2 className='text-5xl font-bold mb-4'>{dan.frontPageHeading3}</h2>
          <p className='text-2xl'>📍 {dan.frontPageHeading4}</p>
        </div>
      </div>
    </div>
  );
};

export default DanMaxPage;