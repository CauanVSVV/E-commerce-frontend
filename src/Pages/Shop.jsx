import React from 'react'
import Hero from '../Components/Hero/Hero'
import Popular from '../Components/Popular/Popular'
import Offers from '../Components/Offers/Offers'
import NewColletions from '../Components/NewCollections/NewColletions'
import NewLetter from '../Components/NewLetter/NewLetter'

const Shop = () => {
  return (
    <div>
        <Hero/>
        <Popular/>
        <Offers/>
        <NewColletions/>
        <NewLetter/>
    </div>
  )
}

export default Shop