document.getElementById("burger").onclick = function () {
  let menu = document.getElementById("menu");
  if (menu.style.display == "block") {
    menu.style.display = "";
  } else {
    menu.style.display = "block";
  }
}

 function confirmer () {
  let nom = document.getElementById("nom").value;
  let tel = document.getElementById("number").value;
  let date = document.getElementById("date").value;
  let heure = document.getElementById("heure").value;
  let message = document.getElementById("message");

  let aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);

  message.style.color = "red";

  if (nom == "") {
    message.innerHTML = "Please enter your name.";
  } else if (isNaN(tel) || tel.length < 8) {
    message.innerHTML = "Please enter a valid phone number (no spaces).";
  } else if (date == "" || new Date(date + "T00:00") < aujourdhui) {
    message.innerHTML = "Please choose a valid date.";
  } else if (heure < "12:00" || heure > "23:00") {
    message.innerHTML = "Please choose a time between 12:00 and 23:00.";
  } else {
    message.style.color = "green";
    message.innerHTML = "Thank you! Your reservation has been successfully submitted. We look forward to welcoming you!";
  }
}
