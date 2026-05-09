document.addEventListener("DOMContentLoaded", function () {
  let input = document.querySelector("#input");
  let search = document.querySelector("#search");
  let country = document.querySelector("#country");
  let celci = document.querySelector("#deg");
  let weather = document.querySelector("#weather");
  let databox = document.querySelector(".data");
  let khali = document.querySelector("#khali");

  async function GetData() {
    let url = `https://api.weatherapi.com/v1/current.json?key=686274fbea9343169e0104955260805&q=${input.value}`;

    let fetcurl = await fetch(url).then((Response) => {
      return Response.json();
    });
    return fetcurl;
  }

  function renderData(data) {
    country.innerHTML = `${data.location.country}`;
    celci.innerHTML = `${data.current.temp_c}  °C`;
    weather.innerHTML = "Cloud : " + `${data.current.cloud}`;
  }

  // perform according to the click search button.

  search.addEventListener("click", async function () {
    let inputValue = input.value;
    if (inputValue == "") {
      khali.innerHTML = "Enter your country";
      console.log("Error hai");
      khali.style.display = "block";
    }
    let data = await GetData();
    console.log(data);
    renderData(data);
    databox.style.visibility = "visible";

    // input value validation

    khali.style.display = "none";
  });
});
