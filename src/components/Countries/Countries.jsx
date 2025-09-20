import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const countryData = use(countriesPromise);
    const country = countryData.countries;

    const [visitedCountres, setVisitedCountries] = useState([]);
    
    const handlevisitedCountries = (country) => {
        // console.log('handle visited countries clicked', country);
        const newVisitedCountries = [...visitedCountres,country];
        setVisitedCountries(newVisitedCountries)
        
    }
    
    const [visitedFlags, setVisitedFlags] = useState([]);
       const handleVisitedFlags = (flag) => {
        
            const newVisitedFlags = [...visitedFlags,flag];
            setVisitedFlags(newVisitedFlags);
            
        }
    
    return (
        <div>
            <h2>The countries : {country.length}</h2>
            <h3>Total Country visited:{visitedCountres.length}</h3>
            <h3>Total visited flags : {visitedFlags.length}</h3>
            <ol>
                {
                    visitedCountres.map((country, index) => <li key = {index}> {country.name.common}</li>)
                }
            </ol>
            <div className='visited-flags-container'>
                {
                    visitedFlags.map((flag, index) => <img key = {index} src={flag}></img>)
                }
            </div>

           <div className='countries'>
             {
                country.map(country => <Country 
                    key = {country.ccn3.ccn3} 
                    country = {country}
                      handlevisitedCountries= {handlevisitedCountries}
                      handleVisitedFlags={handleVisitedFlags}
                      ></Country>)
            }
           </div>
        </div>
    );
};

export default Countries;