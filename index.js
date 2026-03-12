const Wheather_From = document.querySelector(".Wheather_From");
const cityinput = document.querySelector(".cityinput")
const card = document.querySelector(".card")
const apikey = "af79d34fc9edc8257ca7336f1f6d1291";

Wheather_From.addEventListener("submit",async event =>{

     event.preventDefault();
    
     const city = cityinput.value;

     if(city)
     {
        try{
             const WheatherData = await getWheatherData(city);
             displaywheatherinfo(WheatherData);
        }
        catch(error)
        {
           console.error(error);
           displayerror(error)
           
        }

     }
     else
     {
        displayerror("Please Enter the city");
     }

});

async function getWheatherData(city)
{
     const apiUrl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
     const response = await fetch(apiUrl);

     console.log(response)
     if(!response.ok)
     {
        throw new Error("Could not fetch wheather data")
     }

     return await response.json();


}

function displaywheatherinfo(data){
   const {name: city, 
          main :{temp, humidity},
          weather:[{description, id}]} = data;


    card.textContent = "";
    card.style.display = "flex";
    

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const WheatherEmoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent =`Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    WheatherEmoji.textContent = getWheatherEmoji(id);


    cityDisplay.classList.add("cityDisplay")
    tempDisplay.classList.add("tempDisplay")
    humidityDisplay.classList.add("humidityDisplay")
    descDisplay.classList.add("descDisplay")
    WheatherEmoji.classList.add("heatherEmoij")


    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(WheatherEmoji);

}

function getWheatherEmoji(Wheatherid){  

    switch(true){
        case(Wheatherid >= 200 && Wheatherid < 300):
             return "⛈️";
        case(Wheatherid >= 300 && Wheatherid < 400):
             return "🌧️";
        case(Wheatherid >= 500 && Wheatherid < 600):
             return "🌧️";
        case(Wheatherid >= 600 && Wheatherid < 700):
             return "❄️";
        case(Wheatherid >= 700 && Wheatherid < 800):
             return "🌫️";
        case(Wheatherid === 800):
             return "☀️";
        case(Wheatherid >= 801 && Wheatherid < 810):
             return "☁️";
        default:
            return "❓";
    }
}

function displayerror(message){


    const errordisplay = document.createElement("p");
    errordisplay.textContent = message;
    errordisplay.classList.add("errordisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errordisplay);

}