import React, { useEffect } from "react";
import './Weather.css';
import  find from '../assets/search-icon.png';
import cloude from '../assets/cloude.png';
import drizzle from '../assets/drizzle.png';
import humidity from '../assets/humidity.png';
import rainy from '../assets/rainy.png';
import snow from '../assets/snow.png';
import sun from '../assets/sun.png';
import wind from '../assets/wind.png';


const Weather = () =>{

  const search = async (city)=>{
    try {
      const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}`
      const response = await fetch(url);
      const data = await response.json();
      
      console.log(data);
      
    } catch (error) {
      // console.log("this is errr");
      
    }

    useEffect(()=>{
    search("London");
  },[])

  }
    return(
      <div className="wehther">
        <div className="seacrh-bar">
          <input type="text" placeholder="seacrch"/>
           <img src={find} alt=""/> 
        </div>
        <img src={sun} alt="" className="waether-icon" />
        <p className="temperature">16°C</p>
        <p className="loction">London</p>

        <div className="waether-data">
          <div className="col">
          <img src={humidity} alt="" />
          </div>
          <p className="humidity">91%</p>
          <span>humidity</span>
        </div>
         <div className="waether-data">
          <div className="col">
          <img src={wind} alt="" />
          </div>
          <p>3.6km/h</p>
          <span>wind speed</span>
        </div>
      </div>
      
    )
}
  export default Weather;