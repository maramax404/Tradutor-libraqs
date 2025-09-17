document.addEventListener("DOMContentLoaded", function() {
    // Inicializa o VLibras apenas quando a página estiver carregada
    new window.VLibras.Widget('https://vlibras.gov.br/app');
    
    const traduzirBtn = document.getElementById("traduzirBtn");
    const fraseInput = document.getElementById("fraseInput");
    const videoContainer = document.getElementById("videoContainer");

    traduzirBtn.addEventListener("click", function() {
        const frase = fraseInput.value.trim();

        if (frase !== "") {
            videoContainer.innerHTML = '';
            const traducaoDiv = document.createElement("div");
            traducaoDiv.id = "traducaoLibras";
            traducaoDiv.textContent = frase;
            traducaoDiv.classList.add("vw-text-active");
            videoContainer.appendChild(traducaoDiv);
            
            const vlibrasBtn = document.querySelector('.vw-access-button');
            if (vlibrasBtn) {
                vlibrasBtn.click();
            }
        } else {
            alert("Por favor, digite uma frase para traduzir.");
        }
    });
});