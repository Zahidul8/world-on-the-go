import React, { useState } from 'react';
import './Country.css'

const Country = ({country,handlevisitedCountries,handleVisitedFlags}) => {
    // console.log(country);

    const [visited, setVisited] = useState(false)
    const handleVisited = () =>{
      
    
       visited? setVisited(false) : setVisited(true);

       handlevisitedCountries(country);
        

    }
    
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name:{country.name.common} </h3>
            <p>{country.population?.population}</p>
            <p>{country.capital.capital}</p>
            <p>{country.region.region}</p>
            <p>{country.area.area} {country.area.area > 300000? 'Big country' : "Small country"}</p>

            <button onClick={handleVisited}>{visited? "Visited" : "Not Visited"} </button>
            <button onClick={() => {handleVisitedFlags(country?.flags?.flags?.png)}}>Add visited flag</button>
        </div>
    );
};

export default Country;