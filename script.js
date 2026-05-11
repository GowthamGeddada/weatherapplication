async function getData(e){
    e.preventDefault();

    let loadingElem=document.getElementById("loading");

    let inputElem=document.getElementById("text-input");
    let city=inputElem.value.trim();
    if(city==""){
        alert("please enter city name");
        return;
    }

    loadingElem.style.display="block";

    let api1=`https://api.weatherapi.com/v1/current.json?key=bbb8af3246ea43ebb8195737260205&q=${city}`
    let api2=`https://api.weatherapi.com/v1/forecast.json?key=bbb8af3246ea43ebb8195737260205&q=${city}&days=3`
    try{
        let res1=await fetch(api1);
        let data1=await res1.json();
        let res2=await fetch(api2);
        let data2=await res2.json();
        console.log(data1);
        console.log(data2);
        display(data1,data2);
    }
    catch(err){
        alert("please enter a valid city name");
    }
    finally{
        loadingElem.style.display="none";
        inputElem.value=""
    }
}

function display(data1,data2){
    let htmlcode1=`
            <div class="col-8">
                <div class="d-flex flex-column flex-md-row gap-1">
                    <h1 class="m-0 mb-0">${data1.location.name}</h1>
                    <div class="mt-0 mt-sm-2 mt-lg-3 mt-xl-3 pt-xl-1"><p>${data1.location.region},${data1.location.country}</p></div>
                </div>
                <p class="m-0 mt-2">${data1.current.condition.text}</p>
                <h1>${data1.current.temp_c}<sup>o</sup>C</h1>
                <p class="m-0 font-color">Feels Like <b>${data1.current.feelslike_c}<sup>o</sup>C</b></p>
                <p class="font-color">Chance of Rain <b>${data1.current.chance_of_rain}%</b></p>
            </div>
            <div class="col-4 d-flex justify-content-center align-items-center icon">
                <img src="https:${data1.current.condition.icon}" alt="weather icon">
            </div> 
    `
    let hour = data2.forecast.forecastday[0].hour;
    let todayforecast=`
            <div class="p-3 tdf">
                <h5 class="font-color fw-bold">TODAY'S FORECAST</h5>
                <div class="d-flex flex-wrap column-gap-2 row-gap-4 align-items-center justify-content-evenly mt-5 mb-3" id="">
                    <div class="d-flex flex-column align-items-center justify-content-center gap-3">
                        <h5 class="font-color fw-bold">6 AM</h5>
                        <img src="https:${hour[6].condition.icon}" class="tdf-icon-size">
                        <h5>${hour[6].temp_c}°C</h5>
                    </div>
                    <div class="d-flex flex-column align-items-center justify-content-center gap-3">
                        <h5 class="font-color fw-bold">9 AM</h5>
                        <img src="https:${hour[9].condition.icon}" class="tdf-icon-size">
                        <h5>${hour[9].temp_c}°C</h5>
                    </div>
                    <div class="d-flex flex-column align-items-center justify-content-center gap-3">
                        <h5 class="font-color fw-bold">12 PM</h5>
                        <img src="https:${hour[12].condition.icon}" class="tdf-icon-size">
                        <h5>${hour[12].temp_c}°C</h5>
                    </div>
                    <div class="d-flex flex-column align-items-center justify-content-center gap-3">
                        <h5 class="font-color fw-bold">3 PM</h5>
                        <img src="https:${hour[15].condition.icon}" class="tdf-icon-size">
                        <h5>${hour[15].temp_c}°C</h5>
                    </div>
                    <div class="d-flex flex-column align-items-center justify-content-center gap-3">
                        <h5 class="font-color fw-bold">6 PM</h5>
                        <img src="https:${hour[18].condition.icon}" class="tdf-icon-size">
                        <h5>${hour[18].temp_c}°C</h5>
                    </div>
                    <div class="d-flex flex-column align-items-center justify-content-center gap-3">
                        <h5 class="font-color fw-bold">9 PM</h5>
                        <img src="https:${hour[21].condition.icon}" class="tdf-icon-size">
                        <h5>${hour[21].temp_c}°C</h5>
                    </div>
                </div>
            </div>
    `;

    let day1 = data2.forecast.forecastday[0];
    let day2 = data2.forecast.forecastday[1];
    let day3 = data2.forecast.forecastday[2];
    let weekforecast=`
            <div class="p-3 wf">
                <h5 class="font-color fw-bold">3-DAY FORECAST</h5>
                <div class="d-flex flex-column h-100 pt-3">
                    <div class="d-flex justify-content-between align-items-center m-2 forecast-row">
                        <p class="w-30 text-md-start font-color pt-3"><b>Today</b></p>
                        <div class="d-flex align-items-center gap-2 w-30 forecast-middle">
                            <img src="https:${day1.day.condition.icon}" alt="icon" class="wf-icon-size">
                            <p class="m-0 text-center flex-grow-1">${day1.day.condition.text}</p>
                        </div>
                        <p class="w-30 text-end m-0">${day1.day.maxtemp_c}°<span class="text-end m-0 font-color p-size"> / ${day1.day.mintemp_c}°</span></p>
                    </div>
                    <div class="d-flex justify-content-between align-items-center m-2 forecast-row">
                        <p class="w-30 text-md-start font-color pt-3"><b>Tomorrow</b></p>
                        <div class="d-flex align-items-center gap-2 w-30 forecast-middle">
                            <img src="https:${day2.day.condition.icon}" alt="icon" class="wf-icon-size">
                            <p class="m-0 text-center flex-grow-1">${day2.day.condition.text}</p>
                        </div>
                        <p class="w-30 text-end m-0">${day2.day.maxtemp_c}°<span class="text-end m-0 font-color p-size"> / ${day2.day.mintemp_c}°</span></p>
                    </div>
                    <div class="d-flex justify-content-between align-items-center m-2 forecast-row">
                        <p class="w-30 text-md-start font-color pt-3"><b>${new Date(day3.date).toLocaleDateString("en-US",{weekday:"short"})}</b></p>
                        <div class="d-flex align-items-center gap-2 w-30 forecast-middle">
                            <img src="https:${day3.day.condition.icon}" alt="icon" class="wf-icon-size">
                            <p class="m-0 text-center flex-grow-1">${day3.day.condition.text}</p>
                        </div>
                        <p class="w-30 text-end m-0">${day3.day.maxtemp_c}°<span class="text-end m-0 font-color p-size"> / ${day3.day.mintemp_c}°</span></p>
                    </div>
                </div>
            </div>
    `;

    let airconditions=`
            <div class="wc p-2 pt-3">
                <h5 class="font-color fw-bold ps-2">AIR CONDITIONS</h5>
                <div class="row p-2 pt-3 ps-3">
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-temperature-half font-color"></i>
                            <h6 class="font-color"><b>Real Feel</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.feelslike_c}</h5>
                            <h6><sup>o</sup>C</h6>
                        </div>
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-wind font-color"></i>
                            <h6 class="font-color"><b>Wind Speed</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.wind_kph}</h5>
                            <h6> km/h ${data1.current.wind_dir}</h6>
                        </div>                       
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-droplet font-color"></i>
                            <h6 class="font-color"><b>Chance of Rain</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.chance_of_rain}</h5>
                            <h6>%</h6>
                        </div>
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-sun font-color"></i>
                            <h6 class="font-color"><b>UV Index</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.uv}</h5>
                        </div>
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-water font-color"></i>
                            <h6 class="font-color"><b>Humidity</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.humidity}</h5>
                            <h6>%</h6>
                        </div>
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-cloud-rain font-color"></i>
                            <h6 class="font-color"><b>Precipitation</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.precip_mm}</h5>
                            <h6>mm</h6>
                        </div>
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-solid fa-droplet font-color"></i>
                            <h6 class="font-color"><b>Dew Point</b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.dewpoint_c}</h5>
                            <h6>c</h6>
                        </div>
                    </div>
                    <div class="col-6 col-sm-6 col-lg-4 mb-4">
                        <div class="d-flex align-items-justify gap-2">
                            <i class="fa-regular fa-eye font-color"></i>
                            <h6 class="font-color"><b>Visibility </b></h6>
                        </div>
                        <div class="d-flex align-items-center ps-5">
                            <h5 class="pe-1">${data1.current.vis_km}</h5>
                            <h6>km</h6>
                        </div>
                    </div>
                </div>
            </div>

    `;

    document.getElementById("data1").innerHTML=htmlcode1;
    document.getElementById("tdf-block").innerHTML=todayforecast;
    document.getElementById("wf-block").innerHTML=weekforecast;
    document.getElementById("air-conditions").innerHTML=airconditions;

}