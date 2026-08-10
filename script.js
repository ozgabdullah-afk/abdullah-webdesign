function zeigeNachricht() {
    document.getElementById("kontakt").scrollIntoView({
        behavior: "smooth"
    });
}


function menuOeffnen() {
    const menu = document.getElementById("navLinks");

    menu.classList.toggle("aktiv");
}