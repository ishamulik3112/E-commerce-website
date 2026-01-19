import React from 'react'
import { Hero } from '../Componenets/Hero/Hero'
import { Popular } from '../Componenets/Popular/Popular'
import { Offers } from '../Componenets/Offers/Offers'
import { NewCollection } from '../Componenets/NewCollection/NewCollection'
import { NewsLetter } from '../Componenets/NewsLetter/NewsLetter'

export const Shop = () => {
  return (
    <div>
        <Hero/>
        <Popular/>
        <Offers/>
        <NewCollection/>
        <NewsLetter/>
    </div>
  )
}
