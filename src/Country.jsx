import React, { useEffect, useState } from 'react';
import './Country.css';
import { Link, useLocation } from 'react-router';

function Country() {
  const [countryData, setCountryData] = useState(null);
  const { state } = useLocation();

  // Fetch country info on component mount or when countryCode changes
  useEffect(() => {
    if (state?.countryCode) {
      getCountryInfo(state.countryCode);
    }
  }, [state?.countryCode]);

  async function getCountryInfo(countryCode) {
    try {
      const response = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
      if (!response.ok) throw new Error('Failed to fetch country data');
      const data = await response.json();
      setCountryData(data);
    } catch (error) {
      console.error(error);
      setCountryData(null);
    }
  }

  if (!countryData) return <p>Loading...</p>;

  return (
    <>
      <Link to="/" className="go-back-btn">← Go Back</Link>
      {countryData.map((country, index) => (
        <div key={index} className="countryContainer">
          <h1 className="title">{country.name.official}</h1>
          <div id="flag-container">
            <img src={country.flags.svg} alt={`${country.name.common} flag`} />
          </div>

          <div className="country-name">Country Name: {country.name.common}</div>

          <div className="capital">
            Country Capital: {country.capital?.map((city, i) => (
              <div key={i} className="capitalCity">{city}</div>
            ))}
          </div>

          <div className="region-container">
            <div className="region">Region: {country.region}</div>
            <div className="sub-region">Sub-Region: {country.subregion}</div>
          </div>

          <div className="population">Population: {country.population.toLocaleString()}</div>

          <div className="continent">
            Continent: {country.continents?.map((cont, i) => (
              <div key={i} className="continent">{cont}</div>
            ))}
          </div>

          <div className="location">
            Location: 
            <a href={country.maps.googleMaps} target="_blank" rel="noopener noreferrer" className="google-location">Google Maps</a>
            <a href={country.maps.openStreetMaps} target="_blank" rel="noopener noreferrer" className="openmaps-location">OpenStreet Maps</a>
          </div>

          <div className="coat-of-arms-container">
            {country.coatOfArms.png && <img className="coat-of-arms" src={country.coatOfArms.png} alt={`${country.name.common} coat of arms`} />}
          </div>

          {country.borders?.length > 0 && (
            <div className="borders">
              <div className="border-title">Borders</div>
              <div className="border-container">
                {country.borders.map((border, i) => (
                  <div key={i} className="border" onClick={() => getCountryInfo(border)}>{border}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
}

export default Country;
