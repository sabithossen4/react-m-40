import React, { useState } from 'react';
import { use } from 'react';
import Countrie from './../Countrie/Countrie';
import './Countries.css'

const Countries = ({countriesPromeise}) => {

    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlag , setVisitedFlag] = useState([]);

  const countries = use(countriesPromeise);
  // console.log(countries)

  const handleVisitedFlag = (flag) =>{
    const newVisitedFlag=[...visitedFlag, flag];
    setVisitedFlag(newVisitedFlag);
  }

  const handeVisitedCountries = (countrie) =>{
    // console.log('country visited clicked to be added' , countrie); 
    const newVisitedCountries=[...visitedCountries, countrie];
    setVisitedCountries(newVisitedCountries);
    // console.log(visitedCountries)
  }

  return (
    <div >
      <h2>My and You Traveling Countries : {countries.length} </h2>
      <h3> Traveling so fan : {visitedCountries.length}</h3>
        <div className='visited-flag'>
            {
              visitedFlag.map((flag, index) => <img key={index} src={flag}></img>)
            }
        </div>
        <ol>
           {
             visitedCountries.map(countrie => <li key={countrie.cca3}>   {countrie.name.common}</li>)
           }
        </ol>

      <div className='countries'>
      {
        countries.map(countrie => <Countrie 
          key={countrie.cca3} 
          handeVisitedCountries={handeVisitedCountries}
          handleVisitedFlag={handleVisitedFlag}
          countrie={countrie}></Countrie>)
      }
      </div>
    </div>
  );
};

export default Countries;