import { Suspense } from 'react';
import './App.css'
import Countries from './components/Countries/Countries';

const countriesPromeise = fetch('https://restcountries.com/v3.1/all')
.then(res => res.json());

function App() {
 

  return (
    <>
     
      <Suspense fallback={<h3>Nadir Vai going</h3>}>
      <Countries countriesPromeise={countriesPromeise}></Countries>
      </Suspense>
     
    </>
  )
}

export default App
