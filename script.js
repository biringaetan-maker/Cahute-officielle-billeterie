
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>La Cahute Officielle</title>

<style>
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: Arial, sans-serif;
}

body {
    background: #11111b;
    color: #f5f0e5;
}

header {
    background: #1d1b2c;
    padding: 17px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2px solid #c5a45b;
    position: sticky;
    top: 0;
    z-index: 10;
}

.logo {
    color: #d7b76b;
    font-size: 19px;
    font-weight: bold;
}

header button {
    background: #c5a45b;
    color: #17131b;
    border: 0;
    padding: 10px;
    border-radius: 8px;
    font-weight: bold;
}

nav {
    display: flex;
    overflow-x: auto;
    background: #242236;
    border-bottom: 1px solid #49445c;
}

nav button {
    flex: 1;
    min-width: 90px;
    padding: 15px 8px;
    border: 0;
    color: white;
    background: transparent;
    font-weight: bold;
}

nav button.active {
    color: #e4c47d;
    border-bottom: 3px solid #d1ad5f;
}

.page {
    display: none;
    padding: 22px 16px 45px;
    max-width: 850px;
    margin: auto;
    animation: fade .3s;
}

.page.active {
    display: block;
}

@keyframes fade {
    from {opacity:0; transform:translateY(8px);}
    to {opacity:1; transform:translateY(0);}
}

h1 {
    color: #e2c47d;
    margin-bottom: 15px;
    font-size: 29px;
}

h2 {
    color: #e2c47d;
    margin-bottom: 12px;
}

h3 {
    margin-bottom: 10px;
    color: #e2c47d;
}

p {
    line-height: 1.7;
    color: #d1ccda;
    margin-bottom: 12px;
}

.hero {
    background: linear-gradient(135deg,#302849,#171521);
    border: 1px solid #b39450;
    border-radius: 17px;
    padding: 35px 20px;
    text-align: center;
    margin-bottom: 22px;
}

.hero .big {
    font-size: 65px;
    margin-bottom: 15px;
}

.hero h1 {
    font-size: 34px;
}

.card {
    background: #201f30;
    border: 1px solid #49445b;
    border-radius: 13px;
    padding: 19px;
    margin: 15px 0;
}

button {
    cursor: pointer;
}

.mainbtn {
    background: #c5a45b;
    color: #17131b;
    border: none;
    padding: 13px 19px;
    border-radius: 8px;
    font-weight: bold;
    margin: 8px 4px 8px 0;
}

.secondary {
    background: #39344f;
    color: white;
    border: 1px solid #6c6385;
    padding: 12px;
    border-radius: 8px;
    margin: 5px;
}

input {
    width: 100%;
    padding: 13px;
    margin: 7px 0 15px;
    background: #11111b;
    border: 1px solid #5b536d;
    border-radius: 8px;
    color: white;
    font-size: 16px;
}

label {
    display: block;
    margin-top: 12px;
    color: #e2c47d;
}

.price {
    color: #e2c47d;
    font-weight: bold;
    font-size: 20px;
}

.counter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 17px 0;
}

.counter button {
    background: #39344f;
    color: white;
    border: 1px solid #756b8c;
    border-radius: 8px;
    padding: 10px 16px;
}

.counter span {
    font-size: 20px;
    font-weight: bold;
}

.result {
    color: #b6e6a9;
    margin-top: 10px;
}

.error {
    color: #ff9a9a;
}

hr {
    border: 0;
    border-top: 1px solid #49445b;
    margin: 17px 0;
}

#receipt {
    background: #fffdf5;
    color: #17131b;
    border-radius: 12px;
    padding: 23px;
    margin-top: 20px;
    display: none;
}

#receipt h2, #receipt p {
    color: #17131b;
}

#receipt .barcode {
    text-align: center;
    font-family: monospace;
    font-size: 25px;
    letter-spacing: 3px;
    margin: 20px 0;
    overflow-wrap: anywhere;
}

footer {
    background: #1d1b2c;
    text-align: center;
    padding: 20px;
    border-top: 1px solid #c5a45b;
    color: #b6afc0;
    font-size: 12px;
}

.notice {
    font-size: 12px;
    color: #b4a9c5;
    margin-top: 15px;
}
</style>
</head>

<body>

<header>
    <div class="logo">🏛️ LA CAHUTE OFFICIELLE</div>
    <button onclick="showPage('connexion')">Se connecter</button>
</header>

<nav>
    <button class="active" onclick="showPage('accueil',this)">Accueil</button>
    <button onclick="showPage('billetterie',this)">Billetterie</button>
    <button onclick="showPage('histoire',this)">Histoire</button>
    <button onclick="showPage('reouverture',this)">Réouverture</button>
</nav>

<!-- ACCUEIL -->

<section id="accueil" class="page active">

    <div class="hero">
        <div class="big">🏛️</div>
        <h1>La Cahute Officielle</h1>
        <p>500 ans d'histoire, de mystères et de factures impayées.</p>
        <button class="mainbtn" onclick="showPage('billetterie')">
            ACHETER UN BILLET
        </button>
    </div>

    <div class="card">
        <h2>Bienvenue au musée !</h2>
        <p>
        Après une longue période de fermeture, le musée
        de la Cahute rouvre enfin ses portes.
        Venez découvrir cinq siècles d'histoire exceptionnelle.
        </p>
    </div>

    <div class="card">
        <h3>🎟️ Billetterie ouverte</h3>
        <p>Réservez vos billets dès maintenant !</p>
        <button class="mainbtn" onclick="showPage('billetterie')">
            Réserver
        </button>
    </div>

    <div class="card">
        <h3>✨ Une nouvelle ère commence</h3>
        <p>Découvrez les nouveautés de notre grande réouverture.</p>
        <button class="secondary" onclick="showPage('reouverture')">
            En savoir plus
        </button>
    </div>

</section>

<!-- BILLETTERIE -->

<section id="billetterie" class="page">

    <h1>🎟️ Billetterie</h1>
    <p>Choisissez le nombre de visiteurs.</p>

    <div class="card">
        <h3>Tarifs officiels</h3>
        <p>Adulte : <span class="price">12,50 €</span></p>
        <p>Enfant de 5 à 9 ans : <span class="price">9 €</span></p>
        <p>Enfant de moins de 5 ans : <span class="price">GRATUIT</span></p>
    </div>

    <div class="card">
        <h3>Nombre de visiteurs</h3>

        <div class="counter">
            <div>Adultes</div>
            <div>
                <button onclick="changeCount('adultes',-1)">−</button>
                <span id="adultes">1</span>
                <button onclick="changeCount('adultes',1)">+</button>
            </div>
        </div>

        <div class="counter">
            <div>Enfants (5-9 ans)</div>
            <div>
                <button onclick="changeCount('enfants',-1)">−</button>
                <span id="enfants">0</span>
                <button onclick="changeCount('enfants',1)">+</button>
            </div>
        </div>

        <div class="counter">
            <div>Enfants (-5 ans)</div>
            <div>
                <button onclick="changeCount('petits',-1)">−</button>
                <span id="petits">0</span>
                <button onclick="changeCount('petits',1)">+</button>
            </div>
        </div>
    </div>

    <div class="card">
        <h3>🎁 Codes promotionnels</h3>
        <p>Vous pouvez utiliser plusieurs codes différents.</p>

        <input id="promoInput" placeholder="Entrez votre code">

        <button class="mainbtn" onclick="applyPromo()">
            Appliquer le code
        </button>

        <p id="promoMessage"></p>
        <p id="promoList">Aucun code utilisé.</p>
    </div>

    <div class="card">
        <h3>Récapitulatif</h3>
        <p>Prix initial : <span id="initial">12,50 €</span></p>
        <p>Réduction : <span id="reduction">0 €</span></p>
        <hr>
        <h2>Total : <span id="total">12,50 €</span></h2>

        <button class="mainbtn" onclick="goPayment()">
            CONTINUER
        </button>
    </div>

    <p class="notice">
        Billetterie fictive destinée à une démonstration.
        Aucun paiement réel n'est effectué.
    </p>

</section>

<!-- HISTOIRE -->

<section id="histoire" class="page">

    <h1>📜 Notre histoire</h1>

    <div class="hero">
        <div class="big">👑</div>
        <h2>500 ans d'histoire</h2>
        <p>Depuis 1526, la Cahute traverse les siècles.</p>
    </div>

    <div class="card">
        <h3>1526 - La fondation</h3>
        <p>
        Le musée aurait été fondé par un mystérieux
        propriétaire qui voulait conserver ses objets
        les plus précieux dans une cahute.
        </p>
    </div>

    <div class="card">
        <h3>Louis XI et le mystère royal</h3>
        <p>
        Selon une légende totalement invérifiée,
        Louis XI aurait visité les lieux.
        Il aurait laissé une chaise, toujours exposée
        dans notre collection.
        </p>
    </div>

    <div class="card">
        <h3>Napoléon et la Cahute</h3>
        <p>
        Napoléon aurait envisagé de transformer
        le musée en quartier général.
        Le projet aurait été abandonné après
        une dispute concernant le prix du café.
        </p>
    </div>

    <div class="card">
        <h3>1900 - L'âge d'or</h3>
        <p>
        Le musée devient une destination incontournable.
        Des visiteurs viennent de toute la région
        pour admirer la collection.
        </p>
    </div>

    <div class="card">
        <h3>2026 - La renaissance</h3>
        <p>
        Après des années difficiles, la Cahute
        prépare son grand retour.
        Une nouvelle page de son histoire commence !
        </p>
    </div>

    <p class="notice">
        Histoire entièrement fictive et humoristique.
    </p>

</section>

<!-- REOUVERTURE -->

<section id="reouverture" class="page">

    <h1>🔓 La grande réouverture</h1>

    <div class="hero">
        <div class="big">🎉</div>
        <h2>NOUS SOMMES DE RETOUR !</h2>
        <p>La Cahute ouvre à nouveau ses portes !</p>
    </div>

    <div class="card">
        <h3>Pourquoi avions-nous fermé ?</h3>

        <p>💸 <b>Des factures impayées :</b><br>
        Les factures d'électricité, d'eau et de chauffage
        avaient atteint des sommets historiques.</p>

        <p>🛡️ <b>Le gardien Bib's :</b><br>
        Notre gardien demandait une augmentation
        toujours plus importante. Les négociations
        ont duré plusieurs mois.</p>

        <p>🏕️ <b>Miguel le squatteur :</b><br>
        Un certain Miguel avait décidé de s'installer
        dans une salle du musée. Il refusait de quitter
        les lieux et avait même installé son canapé.</p>
    </div>

    <div class="card">
        <h2>✨ Les nouveautés de 2026</h2>

        <p>🎮 Une salle interactive avec des jeux historiques.</p>
        <p>☕ Un café royal à l'entrée du musée.</p>
        <p>👑 Une nouvelle exposition consacrée aux rois de France.</p>
        <p>📸 Un espace photo avec des costumes historiques.</p>
        <p>🎧 Des audioguides racontés par une voix mystérieuse.</p>
        <p>🏆 Un concours pour trouver le plus ancien objet du musée.</p>
    </div>

    <div class="card">
        <h2>Un nouveau départ !</h2>
        <p>
        Bib's reprend son poste, Miguel fait désormais
        partie de notre histoire et les factures sont
        officiellement sous surveillance !
        </p>
        <button class="mainbtn" onclick="showPage('billetterie')">
            VISITER LE MUSÉE
        </button>
    </div>

</section>

<!-- CONNEXION -->

<section id="connexion" class="page">

    <h1>👤 Mon compte</h1>

    <div class="card">
        <h3>Créer une connexion fictive</h3>

        <label>Prénom</label>
        <input id="loginPrenom" placeholder="Votre prénom">

        <label>Adresse email de démonstration</label>
        <input id="loginEmail" type="email"
        placeholder="exemple@example.invalid">

        <button class="mainbtn" onclick="login()">
            Se connecter
        </button>

        <p id="loginMessage"></p>
    </div>

    <div class="card">
        <h3>🎁 Avantage membre</h3>
        <p>
        Une réduction de 5 % sur la boutique fictive
        est offerte aux membres connectés.
        </p>
        <p>Cette réduction ne s'applique pas aux billets.</p>
        <p id="accountStatus">Vous n'êtes pas connecté.</p>
    </div>

</section>

<!-- PAIEMENT FICTIF -->

<section id="paiement" class="page">

    <h1>💳 Confirmation fictive</h1>

    <div class="card">
        <h3>Récapitulatif de la commande</h3>
        <p id="paymentSummary"></p>
    </div>

    <div class="card">
        <h3>Informations du visiteur</h3>

        <label>Prénom</label>
        <input id="prenom" placeholder="Votre prénom">

        <label>Nom</label>
        <input id="nom" placeholder="Votre nom">

        <label>Fausse adresse email</label>
        <input id="email" type="email"
        placeholder="visiteur@example.invalid">

        <label>Code de démonstration à 5 chiffres</label>
        <input id="demoCode" type="password"
        inputmode="numeric" maxlength="5"
        placeholder="Code fictif : 12345">

        <button class="mainbtn" onclick="pay()">
            CONFIRMER LA SIMULATION
        </button>

        <p id="paymentMessage"></p>
        <p class="notice">
            Code de test : 12345. N'entrez aucune donnée bancaire
            ou information personnelle réelle.
        </p>
    </div>

</section>

<!-- BILLET -->

<section id="billet" class="page">

    <h1>🎉 Votre billet !</h1>

    <div id="receipt">

        <h2>🏛️ LA CAHUTE OFFICIELLE</h2>
        <hr>

        <h3>BILLET D'ENTRÉE</h3>

        <p id="ticketName"></p>
        <p id="ticketEmail"></p>
        <hr>
        <p id="ticketPeople"></p>
        <p id="ticketDiscount"></p>

        <h2 id="ticketPrice"></h2>

        <div class="barcode" id="barcode"></div>

        <p style="text-align:center">
            BILLET FICTIF - NON VALABLE POUR UNE ENTRÉE RÉELLE
        </p>

    </div>

    <button class="mainbtn" onclick="window.print()">
        Imprimer le billet
    </button>

    <button class="secondary" onclick="showPage('accueil')">
        Retour à l'accueil
    </button>

</section>

<footer>
    LA CAHUTE OFFICIELLE © 2026
    <br><br>
    Musée fictif - Site de démonstration humoristique
</footer>

<script>

// NAVIGATION ENTRE LES INTERFACES

function showPage(id, button) {
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });

    document.getElementById(id).classList.add('active');

    document.querySelectorAll('nav button').forEach(b => {
        b.classList.remove('active');
    });

    if (button) button.classList.add('active');

    if(id === 'billetterie') updateTotal();
    if(id === 'paiement') updatePaymentSummary();

    window.scrollTo(0,0);
}

// COMPTEURS

let counts = {
    adultes: 1,
    enfants: 0,
    petits: 0
};

function changeCount(type, value) {
    counts[type] = Math.max(0, counts[type] + value);
    document.getElementById(type).textContent = counts[type];
    updateTotal();
}

// CODES PROMO

const promoCodes = {
    "miguel": 10,
    "big": 20,
    "bib's": 50
};

let appliedCodes = [];
let discount = 0;

function getStorageKey() {
    return "cahute_codes_" +
    (localStorage.getItem("cahuteEmail") || "visiteur");
}

function getUsedCodes() {
    return JSON.parse(localStorage.getItem(getStorageKey()) || "[]");
}

function applyPromo() {
    const input = document.getElementById("promoInput");
    const code = input.value.trim().toLowerCase();
    const message = document.getElementById("promoMessage");

    if(!promoCodes.hasOwnProperty(code)) {
        message.textContent = "Code inconnu.";
        message.className = "error";
        return;
    }

    if(appliedCodes.includes(code)) {
        message.textContent = "Ce code est déjà utilisé dans cette commande.";
        message.className = "error";
        return;
    }

    if(getUsedCodes().includes(code)) {
        message.textContent = "Ce code a déjà été utilisé par ce compte.";
        message.className = "error";
        return;
    }

    appliedCodes.push(code);

    let used = getUsedCodes();
    used.push(code);
    localStorage.setItem(getStorageKey(), JSON.stringify(used));

    discount = Math.min(80, appliedCodes.reduce(
        (sum, c) => sum + promoCodes[c], 0
    ));

    message.textContent = "Code accepté : -" +
    promoCodes[code] + " % !";
    message.className = "result";

    document.getElementById("promoList").textContent =
    "Codes appliqués : " + appliedCodes.join(", ");

    input.value = "";
    updateTotal();
}

// CALCUL DES PRIX

function getInitialPrice() {
    return counts.adultes * 12.50 +
           counts.enfants * 9;
}

function getFinalPrice() {
    return getInitialPrice() * (1 - discount / 100);
}

function money(number) {
    return number.toFixed(2).replace(".", ",") + " €";
}

function updateTotal() {
    let initial = getInitialPrice();
    let final = getFinalPrice();

    document.getElementById("initial").textContent =
    money(initial);

    document.getElementById("reduction").textContent =
    "-" + money(initial-final);

    document.getElementById("total").textContent =
    money(final);
}

// CONNEXION FICTIVE

function login() {
    let prenom = document.getElementById("loginPrenom").value.trim();
    let email = document.getElementById("loginEmail").value.trim();

    if(!prenom || !email || !email.includes("@")) {
        document.getElementById("loginMessage").textContent =
        "Veuillez remplir les deux champs correctement.";
        return;
    }

    localStorage.setItem("cahutePrenom", prenom);
    localStorage.setItem("cahuteEmail", email);

    document.getElementById("loginMessage").textContent =
    "Bienvenue " + prenom + " ! Connexion fictive réussie.";

    document.getElementById("accountStatus").textContent =
    "Connecté en tant que " + prenom +
    " - réduction boutique de 5 %.";

}

// PAIEMENT DE DEMONSTRATION

function goPayment() {
    if(counts.adultes + counts.enfants + counts.petits === 0) {
        alert("Choisissez au moins un visiteur.");
        return;
    }

    showPage('paiement');
}

function updatePaymentSummary() {
    document.getElementById("paymentSummary").textContent =
    counts.adultes + " adulte(s), " +
    counts.enfants + " enfant(s) de 5 à 9 ans, " +
    counts.petits + " enfant(s) de moins de 5 ans. Total : " +
    money(getFinalPrice());
}

function pay() {
    let prenom = document.getElementById("prenom").value.trim();
    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let code = document.getElementById("demoCode").value.trim();

    let message = document.getElementById("paymentMessage");

    if(!prenom || !nom || !email.includes("@")) {
        message.textContent = "Veuillez compléter les informations fictives.";
        message.className = "error";
        return;
    }

    if(!/^\d{5}$/.test(code) || code !== "12345") {
        message.textContent = "Code de démonstration incorrect. Essayez 12345.";
        message.className = "error";
        return;
    }

    // CREATION DU BILLET FICTIF

    document.getElementById("ticketName").textContent =
    "Visiteur : " + prenom + " " + nom;

    document.getElementById("ticketEmail").textContent =
    "Email fictif : " + email;

    document.getElementById("ticketPeople").textContent =
    "Adultes : " + counts.adultes +
    " | Enfants 5-9 ans : " + counts.enfants +
    " | Enfants -5 ans : " + counts.petits;

    document.getElementById("ticketDiscount").textContent =
    "Réduction : " + discount + "%";

    document.getElementById("ticketPrice").textContent =
    "Total simulé : " + money(getFinalPrice());

    let fakeNumber = "CAHUTE-" +
    Math.floor(10000000 + Math.random() * 90000000);

    document.getElementById("barcode").textContent =
    "▌▌ ▌▌▌ ▌ ▌▌▌▌ ▌▌ " + fakeNumber;

    document.getElementById("receipt").style.display = "block";

    message.textContent = "Simulation réussie ! Voici votre billet.";
    message.className = "result";

    showPage('billet');
}

</script>

</body>
</html>
