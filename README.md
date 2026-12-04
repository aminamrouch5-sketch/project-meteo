# 🌿 FloraDesk — Gestion de pépinière (Smart Farming)

Application web **Front-End** (HTML5, Tailwind CSS, JavaScript Vanilla) permettant de gérer l'inventaire d'une pépinière, de suivre les indicateurs clés du stock et de consulter la **météo de la ferme** selon la ville choisie.

Projet réalisé dans le cadre de la **soutenance croisée N-1 A1 — YouCode 2026-2027** (travail individuel, du 30/11/2026 au 04/12/2026).

---

## 📸 Captures d'écran

| Dashboard | Produits |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Produits](screenshots/produits.png) |

> Les captures sont à placer dans le dossier `screenshots/`.

---

## ✨ Fonctionnalités

### Dashboard
- **KPIs dynamiques** calculés avec `reduce` et `filter` :
  - nombre total de références (espèces en stock) ;
  - quantité globale d'unités en stock ;
  - valeur financière totale de l'inventaire (en DH).
- Mise à jour des KPIs **sans rechargement** après chaque ajout, modification ou suppression.

### Widget météo de la ferme (API publique)
- Sélection ou saisie d'une ville pour obtenir la météo actuelle via **Open-Meteo** (sans clé API).
- Affichage de la **température**, de la **vitesse du vent / des précipitations** et d'un **conseil d'entretien** adapté (ex. : « Forte chaleur : surveiller l'hydratation »).
- Gestion des états d'interface : **loader** pendant la requête et **message d'erreur clair** en cas d'échec réseau ou de ville introuvable (`try / catch`).

### Gestion de l'inventaire (CRUD complet)
- **Chargement** initial des plantes depuis le fichier local `data/plants.json` avec `fetch` et `async / await`.
- **Affichage** en grille responsive de cartes, sans rechargement de page.
- **Ajout** via un formulaire accessible, validé par **Regex**.
- **Modification** dans une fenêtre modale pré-remplie, avec mise à jour immédiate du state et du DOM.
- **Suppression** avec une **boîte de dialogue de confirmation** (annulation possible).
- **Badge « Stock critique »** affiché automatiquement sur la carte dès que `quantité <= 5`.

### Recherche, filtrage et tri
- Recherche textuelle dynamique par **nom commun ou scientifique**.
- Filtrage par **catégorie** (Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale).
- Tri par nom (A-Z / Z-A), par prix (croissant / décroissant) et par quantité en stock.
- **Empty state** (« Aucune plante trouvée ») lorsque l'inventaire est vide ou qu'aucun résultat ne correspond.

### Bonus
- **Persistance avec `localStorage`** : l'inventaire (et la dernière ville météo) est conservé après rechargement de la page.
- Déploiement en ligne (voir la section *Liens*).

---

## ✅ Validation des formulaires (Regex)

La validation s'effectue **en temps réel** et **à la soumission**. Chaque message d'erreur s'affiche sous le champ concerné et la soumission est bloquée tant qu'une erreur subsiste.

| Champ | Règle |
|---|---|
| Nom | Lettres (accents et espaces acceptés), 3 caractères minimum |
| Nom scientifique | Lettres (accents et espaces acceptés), 3 caractères minimum |
| Catégorie / Exposition / Arrosage | Une valeur doit être sélectionnée |
| Quantité | Nombre entier positif |
| Prix unitaire (DH) | Nombre positif (jusqu'à 2 décimales) |
| URL de l'image | Optionnelle |

---

## 🗂️ Modèle de données

Chaque plante du fichier `plants.json` possède les champs suivants :

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://..."
}
```

Le fichier contient **120 plantes** réparties en 5 catégories. Les plantes ajoutées via le formulaire reçoivent un identifiant unique.

---

## 🌦️ API utilisée : Open-Meteo

Aucune clé API n'est nécessaire. La météo est récupérée en deux étapes :

1. **Geocoding API** : convertit le nom de la ville en latitude / longitude.
2. **Forecast API** : renvoie la météo actuelle (température, vent, précipitations) pour ces coordonnées.

Documentation : <https://open-meteo.com/en/docs>

---

## 🛠️ Technologies

- **HTML5** sémantique (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **Tailwind CSS** (CDN) — design responsive
- **JavaScript Vanilla** (ES6+, DOM, `fetch`, `async / await`, `localStorage`, élément `<dialog>`)
- **Open-Meteo** (Geocoding + Forecast)
- **Git / GitHub** pour le versioning (commits conventionnels)
- **Jira** pour le suivi Agile (user stories et tâches de développement)

---

## ♿ Accessibilité et responsive

- Mise en page responsive testée à **375px, 768px et 1440px** (Flexbox et CSS Grid).
- Formulaires accessibles : balises `<label>` associées, attributs ARIA, navigation clavier (`Tab`).
- Messages d'erreur clairs et affichés sous les champs concernés.
- États d'interface gérés : **chargement**, **vide** et **erreur**.

---

## 📁 Structure du projet

```
meteo-project/
├── data/
│   └── plants.json
├── ... pages HTML (Dashboard, Produits)
├── ... scripts JavaScript
├── screenshots/
└── README.md
```

> Adapte cette arborescence aux noms réels de tes fichiers.

---

## 🚀 Lancement en local

1. Cloner le dépôt :
   ```bash
   git clone <URL_DU_DEPOT>
   cd meteo-project
   ```
2. Lancer un serveur local (obligatoire pour que `fetch("data/plants.json")` fonctionne) :
   - avec l'extension **Live Server** de VS Code (clic droit sur la page d'accueil → *Open with Live Server*) ;
   - ou avec Python :
     ```bash
     python3 -m http.server 5500
     ```
     puis ouvrir <http://localhost:5500>.
3. Une connexion Internet est nécessaire pour la météo, le CDN Tailwind CSS et les images.

> ⚠️ Ouvrir directement le fichier HTML (`file://`) empêche le chargement de `plants.json`.

---

## 🧪 Scénario de test

1. **Navigation** : responsive (375 / 768 / 1440 px) et navigation clavier (`Tab`).
2. **Validation Regex** : nom vide, prix négatif (`-20`) ou quantité invalide (`abc`) → soumission bloquée avec messages d'erreur.
3. **CRUD et stock critique** : création de *Menthe Verte* (15 DH, stock 8) → grille et KPIs mis à jour ; modification du stock à 4 → badge « Stock critique » ; suppression (annulation puis confirmation).
4. **API météo et erreurs** : changement de ville, ville introuvable, puis mode hors ligne → message d'erreur clair.
5. **Recherche, filtre et tri** : recherche sans résultat → empty state ; filtre par catégorie combiné à un tri.
6. **Persistance** : rechargement de la page → les modifications sont conservées.

---

## 📋 Gestion de projet

- **Jira** : user stories (US-01 à US-08) et tâches de développement (DEV-01 à DEV-15), avec leur statut à jour.
- **Git / GitHub** : commits réguliers et conventionnels (`feat:`, `fix:`, `style:`, `docs:`).

---

## 🔗 Liens


- 📋 Tableau Jira : <https://aminamrouch5.atlassian.net/jira/software/projects/PM/boards/36?filter=&groupBy=none>
- 🌐 Application déployée : `https://project-meteo-lt9ozi1at-hhhh-4cbb.vercel.app`

---

## 👤 Auteur

**Amine Amrouch** — Apprenant YouCode, promotion 2026-2027.
