# Intégration des parchemins V12 — tableau de bord

Branche de préparation : `feature/parchemins-v12-dashboard`.

## Assets V12 à ajouter
Extraire `KOP_asset_illustre_V12_typographie.zip`, puis copier :
- `assets/rouleau_haut.png` → `assets/kop-v12/rouleau_haut.png`
- `assets/rouleau_bas.png` → `assets/kop-v12/rouleau_bas.png`
- `assets/papier.png` → `assets/kop-v12/papier.png`

Ces trois PNG sont les éléments de référence V12 ; ne pas les remplacer par les SVG précédents.

## Portée de l'intégration
- Boutons simples du tableau de bord : fixes, navigation directe.
- Catégories HTML `details.nav-group` : déroulement, sous-onglets conservés.
- Ne pas modifier les sous-onglets dans les pages ni la logique JavaScript ou les sauvegardes.
- Vérifier les dimensions et l'animation sur ordinateur et mobile avant fusion dans `main`.

## Statut
La feuille `assets/kop-dashboard-v12.css` et son lien dans `index.html` sont sur la branche de travail.
Les PNG V12 ne sont pas encore transférés dans le dépôt ; l'habillage de cette branche n'est pas la V12 illustrée définitive.
