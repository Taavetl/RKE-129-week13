fetch("../cv.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("nimi").textContent =
      data.eesnimi + " " + data.perekonnanimi;

    document.getElementById("amet").textContent = data.amet;
    document.getElementById("haridus").textContent = data.haridus;
    document.getElementById("kogemus").textContent = data.kogemus;
    document.getElementById("email").textContent = data.email;

    const keeledList = document.getElementById("keeled");
    keeledList.innerHTML = "";

    data.keeled.forEach(keel => {
      const li = document.createElement("li");
      li.textContent = keel;
      keeledList.appendChild(li);
    });
  })
  .catch(error => console.error("JSON laadimise viga:", error));


  