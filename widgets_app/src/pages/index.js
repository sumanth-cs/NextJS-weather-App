import Header from '@/components/Header'
import SearchBar from '@/components/SearchBar'
import Weather from '@/components/Weather'
import Head from 'next/head'
import React, { useState, useEffect } from "react";


export default function Home() {
  return (
    <>
      <Head>
        <title>widgets</title>
      </Head>
      <div className="home">
        <div className="container">
          <Header/>
          <SearchBar/>
          <Weather/>
        </div>
      </div>
    </>
  )
}