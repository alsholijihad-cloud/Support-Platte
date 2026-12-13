function checkCode() {

    let zahl = document.getElementById("code").value;

    let message = document.getElementById("message");

    if (zahl === "5831947260") {

        message.textContent = "Nicht alles was von aussen leer wirkt ist beduetungslos manchmal verbirgt sich im inneren mehr als jemals vermuten wuerde!";

    } else {

        message.textContent = "Falsch du Bastard!";

    }

}