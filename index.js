let city = document.querySelector("#SearchFiled");
let search = document.querySelector("#search");
let detaials = document.querySelector("#detaials");
let clear = document.querySelector("#clear");
let cityname = document.getElementById("city");
let temparature = document.getElementById("temparature");
let HumidityPer= document.getElementById("HumidityPer");
let WindSpeed= document.getElementById("WindSpeed");
let wheather = document.getElementById("wheather");
clear.addEventListener("click",()=>{
  city.value = "";
})

search.addEventListener("click",()=>{
  let x = fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=9aa9c4ae7892e722adc67ef71558cfda&units=metric`);
  x.then((response)=>{
    return response.json();
  }).then((result)=>{
    //console.log(result);
    let {name,main:{temp,humidity},wind:{speed},weather:[{main}]}= result;
    cityname.innerHTML = `${name}`; 
    temparature.innerHTML = `${temp}`;
    HumidityPer.innerHTML = `${humidity}`;
    WindSpeed.innerHTML = `${(speed*3.6).toFixed(2)}`;
    switch (main) {
    case "Clear":
      wheather.innerHTML='<i class="fas fa-sun fa-3x"></i>';        
      break;
    case "Clouds":
      wheather.innerHTML= '<i class="fas fa-cloud fa-3x""></i>';       
      break;
    case "Rain":
      wheather.innerHTML= '<i class="fas fa-cloud-showers-heavy fa-3x""></i>'; 
      break;
    case "Drizzle":
      wheather.innerHTML= '<i class="fas fa-cloud-rain fa-3x""></i>';  
      break;
    case "Thunderstorm":
      wheather.innerHTML= '<i class="fas fa-bolt fa-3x""></i>';       
      break;
    case "Snow":
      wheather.innerHTML= '<i class="fas fa-snowflake fa-3x""></i>';   
      break;
    case "Mist":
    case "Fog":
    case "Haze":
      wheather.innerHTML= '<i class="fas fa-smog fa-3x""></i>';       
      break;
    default:
      returnwheather.innerHTML= '<i class="fas fa-question fa-3x""></i>';    
  }
  }) 
})

