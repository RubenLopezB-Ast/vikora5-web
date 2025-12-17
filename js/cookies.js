function aceptarCookies() {
    localStorage.setItem("cookiesAceptadas", "true");
    document.getElementById("cookies-banner").style.display = "none";
}

window.onload = () => {
    if (!localStorage.getItem("cookiesAceptadas")) {
        document.getElementById("cookies-banner").style.display = "block";
    }
};
