function checkCode() {

    let zahl = document.getElementById("code").value;

    let message = document.getElementById("message");

    if (zahl === "8") {

        message.textContent = "Nicht alles was von außen leer wirkt ist bedeutungslos manchmal verbirgt sich im inneren mehr als jemals vermuten würde";

    } else {

        message.textContent = "Falsch du Bastard!";
        message.textContent = "Bro ist zu slow";
        message.textContent = "Alles te gut";

    }

}
