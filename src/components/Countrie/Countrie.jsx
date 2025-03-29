import React, { useState } from 'react';
import './Countrie.css'

const Countrie = ({countrie, handeVisitedCountries, handleVisitedFlag}) => {
  // console.log(handeVisitedCountries)

  const [visited, setVisited] = useState(false);  

  const handeVisited=()=> {
    // if(visited===true){
    //   setVisited(false)
    // }
    // else{
    //   setVisited(true);
    // }
    setVisited(!visited);
    handeVisitedCountries(countrie);
  }
 
  return (
    <div className={` country ${visited &&  'country-visited'}`}>

      <h3>Name :{countrie.name.common} </h3>

      <img src={countrie?.flags?.png} alt="" />

      <p> Independent : {countrie.independent ? 'Free' : 'Not Free'}</p>

      <p> Population : {countrie.population}</p>

      <button
       className={visited ? 'btn-visited' : 'btn-Not-Visited'} 
       onClick={ handeVisited } >
        {visited ? 'Visited' : ' Not Visited'}
       </button>

       <button
       onClick={()=> handleVisitedFlag(countrie.flags.png)}
       >Add Visited Flag</button>
    </div>
  );
};

export default Countrie;