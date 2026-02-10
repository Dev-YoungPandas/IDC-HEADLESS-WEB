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

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!pageData) return <div>No data found</div>;

  return (
    <div className="dan-max-page">
      <h1>{pageData.title}</h1>
      
      {/* Photographer Name */}
      {pageData.dan.photographerName && (
        <h2 className="photographer-name">
          {pageData.dan.photographerName}
        </h2>
      )}

      {/* Center Image */}
      {pageData.dan.centerImage && (
        <div className="center-image">
          <img
            src={pageData.dan.centerImage.sourceUrl}
            alt={pageData.dan.centerImage.altText || pageData.dan.photographerName}
            width={pageData.dan.centerImage.mediaDetails.width}
            height={pageData.dan.centerImage.mediaDetails.height}
          />
        </div>
      )}

      {/* Front Page Headings */}
      <div className="headings-section">
        {pageData.dan.frontPageHeading1 && (
          <h3>{pageData.dan.frontPageHeading1}</h3>
        )}
        {pageData.dan.frontPageHeading2 && (
          <h4>{pageData.dan.frontPageHeading2}</h4>
        )}
        {pageData.dan.frontPageHeading3 && (
          <h4>{pageData.dan.frontPageHeading3}</h4>
        )}
        {pageData.dan.frontPageHeading4 && (
          <p className="location">{pageData.dan.frontPageHeading4}</p>
        )}
      </div>
    </div>
  );
};

export default DanMaxPage;







// Hero text animation with traffic light pattern
(function() {
  function setupAnimation() {
    var tl = gsap.timeline();
    tl.fromTo(".camilla-text", 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.4 }
    );
  }
  
  // Use the traffic light pattern for compatibility
  if (window.animationOrder && window.animationOrder.domReady) {
    setTimeout(setupAnimation, 200); // Using 200ms delay for hero elements
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(setupAnimation, 200);
    });
  }
})();