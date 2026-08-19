# 🛍️ GUIDE COMPLET D'UTILISATION - ABou Shop

Bienvenue dans votre nouvelle boutique en ligne **ABou Shop** !
Ce site a été conçu pour être **ultra simple, rapide et facile à gérer depuis votre téléphone ou un ordinateur**, même si vous n'avez jamais fait de programmation.

---

## 📌 RÉSUMÉ DES 2 FICHIERS IMPORTANTS

Vous n'avez besoin de connaître que **2 fichiers** pour tout gérer :

1. **`src/config.ts`** : Contient le numéro WhatsApp, le nom de la boutique et les textes généraux.
2. **`src/data/products.ts`** : Contient tous vos produits (noms, prix, photos, descriptions, promotions).
3. **`public/images/products/`** : Le dossier où vous déposez vos photos de produits.

---

## 🚀 COMMENT AJOUTER VOTRE PREMIER PRODUIT (EN 9 ÉTAPES)

Voici la méthode pas à pas avec un exemple concret :

### 📱 ÉTAPE 1 : Prendre la photo
1. Prenez la photo de votre article avec votre téléphone (en bonne lumière).
2. Renommez la photo simplement, par exemple : `support-telephone.jpg` (sans espace ni accent).

### 📁 ÉTAPE 2 : Placer la photo dans le dossier
Déposez votre photo dans le dossier :
```
public/images/products/support-telephone.jpg
```

### 📝 ÉTAPE 3 : Ouvrir le fichier des produits
Ouvrez le fichier :
```
src/data/products.ts
```

### 📋 ÉTAPE 4 : Copier le modèle ci-dessous
Copiez ce modèle et collez-le à l'intérieur de la liste `INITIAL_PRODUCTS = [...]` :

```typescript
{
  id: "support-telephone-magnetique",
  nom: "Support Téléphone Magnétique Voiture 360°",
  prix: 12500,
  ancienPrix: 17500, // Optionnel : mettez un prix plus élevé pour afficher une réduction
  imagePrincipale: "/images/products/support-telephone.jpg",
  images: [
    "/images/products/support-telephone.jpg"
  ],
  description: "Support pratique et ultra robuste pour maintenir votre téléphone en toute sécurité en voiture. Aimant néodyme N52 puissant.",
  avantages: [
    "Aimant ultra puissant qui ne lâche jamais",
    "Rotation à 360 degrés pour GPS",
    "Installation en 5 secondes sur grille",
    "Compatible tous téléphones"
  ],
  caracteristiques: {
    "Matériau": "Aluminium anodisé + Silicone",
    "Force": "Aimants N52",
    "Couleur": "Noir mat"
  },
  disponibilite: "En stock", // "En stock" | "Sur commande" | "Rupture de stock"
  badgeNouveau: true, // true pour afficher le badge "Nouveau"
  badgePromo: true, // true pour afficher le badge "Promo"
  categorie: "Accessoires Auto",
  note: 4.9,
  avisNombre: 24,
},
```

### ✏️ ÉTAPES 5 À 7 : Personnaliser les informations
- **Changer le nom** : modifiez la ligne `nom: "..."`
- **Changer le prix** : modifiez `prix: 12500` (valeur en chiffres FCFA sans point ni virgule)
- **Changer la photo** : mettez le nom exact de votre image dans `imagePrincipale: "/images/products/mon-image.jpg"`
- **Changer la description et les avantages** selon votre produit.

### 💾 ÉTAPE 8 : Enregistrer le fichier
Sauvegardez vos modifications.

### 🌐 ÉTAPE 9 : Publier
Le site se met à jour immédiatement ! Le produit apparaît instantanément dans la grille, dans les filtres de recherche et possède sa propre fiche détaillée avec commande directe sur WhatsApp.

---

## 🛠️ GUIDE DES MODIFICATIONS FRÉQUENTES

### 1. 📱 Comment changer mon numéro WhatsApp ?
1. Ouvrez le fichier `src/config.ts`.
2. À la ligne 12, modifiez la variable `WHATSAPP_NUMBER` :
```typescript
export const WHATSAPP_NUMBER = "221771234567"; // Mettez votre numéro avec l'indicatif sans le '+'
```
*(Exemple Sénégal : `221771234567`, Côte d'Ivoire : `2250712345678`, Cameroun : `237612345678`, etc.)*

---

### 2. 🏷️ Comment changer le Nom de la boutique ?
1. Ouvrez `src/config.ts`.
2. Modifiez la ligne `nomBoutique: "ABou Shop"` avec le nom de votre choix.

---

### 3. 🖼️ Comment changer le Logo ?
- Vous pouvez placer votre image de logo dans `public/logo.png` ou changer le texte du logo dans `src/config.ts`.

---

### 4. 💰 Comment modifier le prix d'un produit ?
1. Ouvrez `src/data/products.ts`.
2. Cherchez le produit concerné.
3. Modifiez la valeur de `prix: 15000`.

---

### 5. 🔥 Comment mettre un produit en Promotion ?
Pour qu'un produit affiche automatiquement le badge promotionnel (ex: `-25%`) et le prix barré :
1. Définissez `badgePromo: true`
2. Ajoutez la ligne `ancienPrix: 20000` (avec l'ancien prix plus élevé que le prix actuel).

---

### 6. 🗑️ Comment supprimer un produit ?
1. Ouvrez `src/data/products.ts`.
2. Supprimez simplement le bloc `{ ... }` du produit de la liste.
3. Enregistrez.

---

### 7. 📸 Comment ajouter ou supprimer une photo ?
- **Pour ajouter une photo** : placez le fichier dans `public/images/products/` et indiquez son nom dans `imagePrincipale` ou `images`.
- **Pour supprimer une photo** : supprimez le fichier du dossier `public/images/products/` ou changez le nom dans `src/data/products.ts`.

---

## 💬 FONCTIONNEMENT DU MESSAGE WHATSAPP AUTOMATIQUE

Dès qu'un client clique sur **"Commander sur WhatsApp"**, le lien génère automatiquement un message personnalisé pré-rempli :

```
Bonjour ABou Shop 👋

Je suis intéressé par :
[NOM DU PRODUIT]

Prix :
[PRIX] FCFA

Je voudrais passer une commande.
```

Le client n'a plus qu'à appuyer sur **Envoyer** sur son téléphone !

---

## ✨ ASTUCE BONUS : LE GUIDE INTÉGRÉ DANS L'APPLICATION
Cliquez sur le bouton **"Guide Gestion"** en haut à droite sur le site pour ouvrir le générateur visuel de produits et tester instantanément des ajouts sur votre téléphone !
