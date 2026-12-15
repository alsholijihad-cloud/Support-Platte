function checkCode() {

    let zahl = document.getElementById("code").value;
    let message = document.getElementById("message");

    if (zahl === "8") {

        message.textContent = "Nicht alles was von außen leer wirkt ist bedeutungslos manchmal verbirgt sich im inneren mehr als jemals vermuten würde";

    } else {

        let antworten = [
            "Falsch du Bastard!",
            "Bro ist zu slow",
            "Alles te gut"
        ];

        let zufall = Math.floor(Math.random() * antworten.length);

        message.textContent = antworten[zufall];

    }
}
document.getElementById("code").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkCode();
    }
});
