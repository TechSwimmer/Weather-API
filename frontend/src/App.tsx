import { useState } from 'react'
// const axios = require('axios');
import  axios  from 'axios'

const VITE_API_KEY = import.meta.env.VITE_OPEN_WEATHER_API as string;

import './App.css'

function App() {
  const [city, setCity] = useState('');

  const [temp, setTemp] = useState(0);
  const [wind, setWind] = useState({speed: 0, deg:0, gust:0});
  const [humidity, setHumdity] = useState(0);
  const [weather, setWeather] = useState({main:"", desc:"", icon:""});


  const [history, setHistory] = useState<string[]>([]);

  const fetchweatherWrtCity = async(city: string) => {
    console.log(city)
    try{
      console.log(VITE_API_KEY)
      const response = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${VITE_API_KEY}`);
      const lat = response.data[0].lat;
      const lon = response.data[0].lon;

      const finalResponse = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${VITE_API_KEY}&units=metric`);
      
      const temp = finalResponse.data.main.temp
      setTemp(temp);
      
      const humidity = finalResponse.data.main.humidity
      setHumdity(humidity);
     


      const wind = finalResponse.data.wind
      setWind(prev => ({
        ...prev,
        speed:wind.speed,
        deg:wind.deg,
        gust:wind.gust

      }))

      const weatherMain = finalResponse.data.weather[0].main;
      const weatherDesc = finalResponse.data.weather[0].description;
      const weatherIcon = finalResponse.data.weather[0].icon;


      setWeather(prev => ({
        ...prev,
        main:weatherMain,
        desc:weatherDesc,
        icon:weatherIcon
      }))
      saveToHistory();
    }
    catch(err) {
      console.error("Error fetching weather: ", err)
    }
  }

  const saveToHistory = async() =>  {
    try{
      const response = await axios.post('http://localhost:5000/history', {
     
        city: city
      
    });
    console.log('saved to history : ',response.data)
    setHistory((prev) => [...prev,city])
    }
    catch(err) {
      console.error('Error saving history : ', err)
    }
    

  }


  const loadHIstoryBasedcity = async(item) => {
    const response = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${item}&limit=5&appid=${VITE_API_KEY}`);
      const lat = response.data[0].lat;
      const lon = response.data[0].lon;

      const finalResponse = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${VITE_API_KEY}&units=metric`);
      
      const temp = finalResponse.data.main.temp
      setTemp(temp);
      
      const humidity = finalResponse.data.main.humidity
      setHumdity(humidity);
     


      const wind = finalResponse.data.wind
      setWind(prev => ({
        ...prev,
        speed:wind.speed,
        deg:wind.deg,
        gust:wind.gust

      }))

      const weatherMain = finalResponse.data.weather[0].main;
      const weatherDesc = finalResponse.data.weather[0].description;
      const weatherIcon = finalResponse.data.weather[0].icon;


      setWeather(prev => ({
        ...prev,
        main:weatherMain,
        desc:weatherDesc,
        icon:weatherIcon
      }))
      setCity(item);
      
  } 

  return (
    <>
    <div className='search-bar' style={{display:'flex', flexDirection:'column'}}>
      <label>
        <strong>City Name{" "}:  {" "}</strong>
        <input type='text' placeholder='type a city' onChange={(e) => {setCity(e.target.value)}} style={{height:'20px', padding:'5px', borderRadius:'5px'}}></input>
      </label>
      <button type='button' style={{border:'1px solid grey'}} onClick={() => {fetchweatherWrtCity(city)}}>Search</button>
    </div>
    <div className='display' style={{backgroundColor:'lightgrey', borderRadius:'10px'}}>
      <div className='city'>
        <h3>{`${city}`}</h3>
      </div>
      <div className='city-info' style={{width:'100vh'}}>
        <p>Temperature :{`${temp}`} ° C</p>
        
        <p>Humidity :{`${humidity}`} % </p>
        <div className='wind' style={{display:'flex', justifyContent:'space-around'}}>
          <p><strong>Wind speed : </strong> {`${wind.speed}`} m/s</p>
          <p><strong>Wind deg : </strong> {`${wind.deg}`} °</p>
          <p><strong>Wind gust : </strong> {`${wind.gust}`} m/s</p>
        </div>
        <div className='weather' style={{display:'flex' , justifyContent:'space-around'}}>
          <p className='main'><strong>Weather : </strong>{`${weather.main}`}</p><p className='desc'><strong>Description :</strong> {`${weather.desc}`}</p><p className='icon'><strong>Icons :</strong> {`${weather.desc}`}</p>
        </div>
      </div>
    </div>
    <div className='history'>
      <h4>HIstory</h4>
     {history && history.map((item) => {
      return (<button type='button' onClick={() => {loadHIstoryBasedcity(item)}} key={item}>{item}</button>)
     })}
    </div>
    </>
  )
}

export default App
