document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("navbar").innerHTML = `
        <div class="site-header-inner">
            <h1>En resa genom digitalisering och effektivisering inom Sektor Välfärd</h1>
            <nav aria-label="Huvudmeny">
                <ul>
                    <li><a href="index.html">Start</a></li>
                    <li><a href="projekt.html">Projekt</a></li>
                    <li><a href="tes.html">Tes</a></li>
                    <li><a href="pix.html">PIX</a></li>
                    <li><a href="matilda.html">Matilda</a></li>
                    <li><a href="treserva.html">Treserva-appen</a></li>
                    <li><a href="webben.html">Treserva i webben</a></li>
                    <li><a href="apn.html">APN</a></li>
                    <li><a href="freja.html">Freja OrganisationsID</a></li>
                    <li><a href="tal-till-text.html">Tal till text</a></li>
                    <li><a href="framtid.html">Framtiden</a></li>
                    <li><a href="riskb.html">Riskbedömning</a></li>
                    <li><a href="support.html">Supportärenden</a></li>
                </ul>
            </nav>
        </div>
    `;

    // Markera aktuell sida (tom sökväg motsvarar startsidan)
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("#navbar nav a").forEach(link => {
        if (link.getAttribute("href") === current) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Länk för att hoppa förbi menyn, syns vid tangentbordsfokus
    const main = document.querySelector("main");
    if (main) {
        main.id = main.id || "innehall";
        main.tabIndex = -1;
        const skip = document.createElement("a");
        skip.className = "skip-link";
        skip.href = "#" + main.id;
        skip.textContent = "Hoppa till innehållet";
        document.body.prepend(skip);
    }
});
