# PRD — OLIVIA (Marketplace de Mode de Luxe de Seconde Main)

| Champ | Valeur |
|---|---|
| Produit | **OLIVIA** — Marketplace C2C / B2C de mode de luxe de seconde main |
| Version du document | v1.0 (Initial) |
| Marché initial | France (langue : `fr`, devise : `EUR`) |
| Extension cible | Multi-pays et multi-devises (`EUR`, `GBP`, `USD`, langues : à définir) |
| Règle de chiffrage | Toute métrique, tarif, seuil ou durée non fourni(e) dans le cadrage est explicitement marqué(e) **« à définir »** |

---

## 1. Vision, Problème, Utilisateurs cibles et Personas

### 1.1 Vision
OLIVIA ambitionne de devenir la marketplace de référence de la mode de luxe de seconde main en permettant aux particuliers (C2C) et aux vendeurs professionnels (B2C) d'acheter et de vendre des pièces d'occasion authentifiées, dans une expérience éditoriale haut de gamme, fluide sur web et mobile, et portée par un contrôle physique rigoureux créant la confiance.

### 1.2 Problème à résoudre
- **Défiance liée à la contrefaçon** : les acheteurs de luxe d'occasion craignent de recevoir une pièce contrefaite ou non conforme à sa description.
- **Friction de mise en vente** : les particuliers manquent de temps et d'expertise pour catégoriser, décrire et valoriser leurs pièces.
- **Asymétrie d'information et de prix** : difficulté à évaluer l'état réel, les équivalences de tailles internationales (EU/FR/IT/US/International) et le juste prix de marché.
- **Complexité logistique et fiscale transfrontalière** : gestion du séquestre, de la TVA, des droits de douane, des litiges et des obligations réglementaires (KYC, AML, DAC7).

### 1.3 Utilisateurs cibles
1. **Acheteurs** : recherchent des pièces de luxe authentiques, rares ou vintage à un prix inférieur au neuf, avec paiement sécurisé et garanties.
2. **Vendeurs particuliers (C2C)** : souhaitent revendre des pièces de leur dressing simplement, en toute sécurité, avec aide à la mise en ligne et paiement garanti.
3. **Vendeurs professionnels (B2B2C / B2C)** : boutiques vintage, dépôt-ventes et revendeurs certifiés gérant un volume plus élevé d'annonces et ayant besoin d'outils adaptés.
4. **Experts d'authentification** : équipes internes opérant dans l'entrepôt, réalisant le contrôle d'authenticité, de qualité et de conformité à la description.
5. **Support client** : gère les questions, la médiation des litiges, les remboursements et le suivi post-vente.
6. **Merchandisers & Éditorial** : animent l'accueil, sélectionnent les *Coups de cœur*, pilotent les ventes de dressing de personnalités, les campagnes et les bannières.

### 1.4 Personas

| Persona | Profil & Contexte | Besoins principaux | Freins actuels |
|---|---|---|---|
| **Camille — Acheteuse avertie** | Utilisatrice mobile et web, intéressée par la maroquinerie et le prêt-à-porter de maisons iconiques | Filtres précis avec conversion des tailles, badge d'authenticité, alertes prix et nouveautés, négociation | Peur de la contrefaçon, frais cachés à la livraison ou à la douane |
| **Claire — Vendeuse particulière** | Souhaite monétiser des pièces peu portées sans y passer trop de temps | Smart Listing rapide, suggestion de prix fiable, bordereau prépayé, versement garanti | Processus de saisie trop long, peur d'un litige abusif |
| **Marc — Vendeur professionnel** | Gérant d'une boutique vintage multimarques | Gestion de catalogue en volume, suivi KYC/facturation, visibilité éditoriale, règles de commission claires | Outils manuels chronophages, manque de visibilité sur les délais d'authentification |
| **Inès — Experte d'authentification** | Spécialiste maroquinerie / horlogerie / prêt-à-porter à l'entrepôt | File priorisée, double contrôle traçable, aide visuelle/IA sans substitution au jugement humain | Informations produit incomplètes, cadence élevée (objectif : à définir) |
| **Thomas — Agent support** | Gère les réclamations acheteurs/vendeurs | Historique complet commande/paiement/authentification/livraison, actions de remboursement encadrées | Outils dispersés, manque de traçabilité sur l'état des colis |
| **Sophie — Merchandiser** | Équipe éditoriale et animation commerciale | Gestion autonome des bannières, carrousels, badges *Coup de cœur*, articles du journal | Dépendance aux équipes techniques pour publier une sélection |

---

## 2. Objectifs et KPIs

Tous les objectifs chiffrés, fenêtres de mesure et baselines sont **à définir** avant le lancement MVP.

| KPI | Définition | Cible | Fréquence de suivi |
|---|---|---|---|
| **GMV** (Gross Merchandise Value) | Volume brut total des transactions validées (hors remboursements / annulations — règle exacte : à définir) | à définir | à définir |
| **Take rate** | Revenus nets marketplace rapportés au GMV (commissions + frais acheteur/service hors taxes selon règle comptable) | à définir | à définir |
| **Taux de conversion** | Part des sessions (ou visites fiche produit) aboutissant à une commande payée | à définir | à définir |
| **Délai de mise en ligne** | Temps médian entre le début de création d'une annonce et sa publication effective (modération incluse) | à définir | à définir |
| **Taux de rejet à l'authentification** | Part des articles contrôlés dans le flux authentifié classés `Refusé` ou `Non conforme` | à définir | à définir |
| **NPS** (Net Promoter Score) | Mesure de satisfaction acheteurs et vendeurs post-transaction | à définir | à définir |
| **Taux de litiges** | Part des commandes livrées donnant lieu à l'ouverture d'un litige | à définir | à définir |
| **Taux de retours** | Part des commandes retournées après réception ou refus après authentification | à définir | à définir |

---

## 3. Parcours et fonctionnalités

### 3.1 Accueil
- Bannières promotionnelles configurables depuis le back-office.
- Sélecteur de préférence **Femme / Homme** (personnalisant les carrousels et recommandations ; option *Tous* possible).
- Carrousels dynamiques : **Nouveautés**, **En vogue**, **Coups de cœur**, **Pour vous**.
- Mise en avant des **Marques incontournables**.
- **Journal éditorial** (articles de mode, guides d'entretien, savoir-faire d'authentification).
- **Ventes de dressing de personnalités** (capsules thématiques dédiées).

### 3.2 Recherche et découverte
- Recherche textuelle **tolérante aux fautes** (suggestions et auto-complétion en cours de saisie).
- Filtres combinables :
  - marque,
  - catégorie (taxonomie interne multi-niveaux),
  - taille avec **conversions EU / FR / IT / US / International**,
  - fourchette de prix (dans la devise affichée),
  - état,
  - indicateur **vintage**,
  - pays du vendeur.
- Tri configurable (pertinence, nouveautés, prix croissant, prix décroissant, popularité — options exactes : à définir).
- Recommandations personnalisées et articles similaires.
- **Favoris** synchronisés entre web et mobile.
- **Alertes prix et nouveautés** sur une recherche sauvegardée ou un article favori.

### 3.3 Fiche produit
- Galerie photo haute définition avec zoom.
- Informations structurées : marque, catégorie, taille (et équivalence EU/FR/IT/US/International), état détaillé, description libre.
- Affichage du **prix actuel** et du **prix barré** (en cas de baisse de prix ou référence neuve si applicable).
- Pays d'expédition et indication du/des flux logistiques éligibles (direct / authentifié).
- Badges dédiés : **Vintage**, **Coup de cœur**, **Authentification disponible / incluse** (selon règles : à définir).
- **Profil du vendeur** : type (particulier / professionnel), pays, historique, note / évaluations, délai moyen d'expédition (format exact : à définir).
- Actions principales : **Acheter / Ajouter au panier**, **Faire une offre / Négocier**, **Ajouter aux favoris**.

### 3.4 Mise en vente
- **Smart Listing** : upload et scan des photos avec préremplissage assisté par IA (marque, catégorie, couleur, matière, état suggéré), **entièrement modifiable et soumis à validation humaine obligatoire du vendeur puis modération si nécessaire**.
- **Saisie manuelle** complète en alternative ou complément.
- Sauvegarde de **brouillons** reprenables ultérieurement.
- **Suggestion de prix** (fourchette indicative calculée à partir des données de marché internes ; algorithme exact et échantillon minimal : à définir).
- **Baisse de prix programmée** (règles de planification et fréquence : à définir).
- Rattachement à la **taxonomie interne des catégories** (attributs obligatoires dynamiques selon la catégorie).

### 3.5 Offres et négociation
- Envoi d'une **offre** par l'acheteur sur une fiche éligible (plancher/plafond en pourcentage du prix affiché : à définir).
- **Contre-offres** entre acheteur et vendeur (nombre maximal d'allers-retours : à définir).
- **Expiration automatique** des offres et contre-offres (durée de validité : à définir).
- Notification immédiate à chaque changement de statut (`En attente`, `Contre-offre`, `Acceptée`, `Refusée`, `Expirée`).
- Conversion directe d'une offre `Acceptée` en commande au prix convenu (délai de paiement avant expiration : à définir).

### 3.6 Achat (Panier & Checkout)
- Panier multi-articles compatible avec des flux logistiques distincts (direct / authentifié).
- Paiement **multi-moyens** (cartes bancaires, portefeuilles numériques, paiement fractionné éventuel — liste finale selon PSP : à définir).
- Application de **codes promo** (ex. **10 %** de remise de bienvenue — conditions d'éligibilité : à définir).
- **Offres de parrainage et d'accueil** (montants/pourcentages et plafonds : à définir).
- Calcul transparent de la **TVA et des droits de douane** selon le pays d'expédition du vendeur et le pays de livraison de l'acheteur.
- Sécurité **3-D Secure** et blocage des fonds en **séquestre** jusqu'à validation.

### 3.7 Authentification et logistique
Deux flux logistiques coexistent (critères d'éligibilité par montant, catégorie ou choix acheteur : à définir) :
1. **Expédition directe** : le vendeur expédie directement l'article à l'acheteur via le transporteur partenaire après génération du bordereau.
2. **Flux authentifié** :
   - Le vendeur expédie l'article à l'**entrepôt d'authentification**.
   - **Premier expert** : contrôle physique de l'**authenticité** et de la **qualité** (avec outils d'aide visuels/IA éventuels, décision humaine obligatoire).
   - **Second expert** : vérifie la **conformité** de l'article par rapport à la description, aux photos et à l'état déclaré.
   - Si validé, l'article est emballé et **expédié à l'acheteur sous 2 jours ouvrés**.
   - **Statuts de contrôle** : `Accepté`, `Refusé` (contrefaçon suspectée ou avérée), `Non conforme` (écart significatif avec la description, défauts non déclarés, taille erronée).
   - En cas de `Refusé` ou `Non conforme` : remboursement acheteur (et gestion retour/destruction ou blocage vendeur selon politique légale et CGU : à définir).

### 3.8 Après-vente
- **Suivi de colis** en temps réel (événements transporteur du dépôt à la livraison).
- Ouverture et gestion de **litiges** (délai de réclamation après livraison : à définir).
- **Remboursements** totaux ou partiels (selon décision support).
- **Versement du vendeur** libéré automatiquement depuis le séquestre après validation / échéance du délai de rétractation ou de contrôle acheteur (délai : à définir).
- **Évaluations** croisées (acheteur → vendeur, critère de qualité/rapidité/conformité).

### 3.9 Compte utilisateur
- Inscription et connexion sécurisées (e-mail/mot de passe, SSO social optionnel : à définir, MFA pour les comptes sensibles et back-office).
- **KYC vendeur** (vérification d'identité et justificatifs selon seuils légaux et statut particulier/pro : à définir).
- Gestion des **adresses** de livraison et d'expédition.
- Gestion des **moyens de paiement** (acheteur) et des **moyens de versement** (vendeur, IBAN/compte PSP).
- Préférences de **notifications** (push, e-mail, SMS — canaux et granularité : à définir).
- Choix de la **langue**, du **pays** et de la **devise** (FR / EUR par défaut).

### 3.10 Back-office
- **File d'authentification** : file de travail entrepôt priorisée, saisie du double contrôle (expert 1 et expert 2), photos de preuve, transition vers `Accepté`, `Refusé`, `Non conforme`.
- **Gestion des litiges et du support** : vue unifiée client/commande/paiement/logistique/authentification, décision de médiation, remboursement et gestes commerciaux tracés.
- **Merchandising et éditorial** : publication des bannières, programmation des carrousels, attribution du badge *Coup de cœur*, édition du journal et des ventes de dressing.
- **Modération** : validation/rejet des annonces signalées ou à risque (contrefaçon manifeste, contenu interdit, langage inapproprié).
- **Règles de commission** : paramétrage dynamique sans déploiement selon devise, tranche de prix, type de dépôt/vendeur et catégorie.
- **Promotions** : création et ciblage des codes promo, campagnes d'accueil et règles de parrainage.

---

## 4. Modèle économique

Tous les paramètres économiques sont **configurables dans le back-office** (historisés pour permettre la facturation et l'audit des commandes passées) et leurs valeurs chiffrées sont **à définir** :

| Composant tarifaire | Payeur | Mode de calcul | Valeur |
|---|---|---|---|
| **Commission vendeur** | Vendeur | Variable selon la **devise**, la **tranche de prix** et le **type de dépôt** (ex. particulier C2C, pro B2C, conciergerie/dépôt : à définir) | à définir |
| **Frais de traitement du paiement** | Vendeur et/ou Acheteur (répartition : à définir) | Pourcentage et/ou montant fixe selon moyen de paiement et devise | à définir |
| **Frais de service acheteur** | Acheteur | Variable selon tranche de prix, devise ou flux logistique (protection acheteur) | à définir |
| **Frais d'authentification** | Acheteur (ou déduits du versement vendeur au besoin, ex. annulation/rejet selon politique : à définir) | Montant fixe ou barème par catégorie/devise | à définir |
| **Frais de livraison & douanes** | Acheteur | Calculé selon couple pays vendeur/acheteur, transporteur, poids/volume et incoterm (DDP/DAP : à définir) | à définir |

---

## 5. Exigences non fonctionnelles

| Domaine | Exigences | Cibles / SLA |
|---|---|---|
| **Performance** | Temps de chargement SSR optimisé (Core Web Vitals), pagination/lazy-loading des galeries, cache distribué, recherche rapide | p95/p99 API, LCP, CLS, TTFB : **à définir** |
| **Disponibilité & Résilience** | Architecture haute disponibilité multi-AZ, tolérance aux pannes des PSP/transporteurs via files de reprise, sauvegardes et PRA | Taux de disponibilité (SLA), RPO, RTO : **à définir** |
| **Accessibilité (WCAG)** | Respect des contrastes, navigation clavier, textes alternatifs sur les visuels produit, sémantique ARIA, tailles tactiles mobiles | Niveau cible (ex. WCAG AA / AAA) : **à définir** |
| **SEO** | Rendu serveur (SSR) des pages publiques (accueil, marques, catégories, fiches produits, journal), balises méta/Open Graph, données structurées Schema.org (`Product`, `Offer`), sitemaps dynamiques, URLs canoniques | Objectifs indexation : **à définir** |
| **Conformité RGPD** | Minimisation des données, gestion du consentement cookies, portabilité, droit d'effacement/rectification, registre des traitements, chiffrement au repos et en transit | Durées de rétention par type de donnée : **à définir** |
| **DSA (Digital Services Act)** | Signalement de contenus illicites/contrefaits, traçabilité des vendeurs professionnels (KYBC), transparence des recommandations et de la modération, mécanisme de contestation | Délais de traitement des signalements : **à définir** |
| **Lutte anti-blanchiment (LCB-FT / AML)** | Vérification KYC/KYB via prestataire agréé, filtrage des listes de sanctions/PPE, surveillance des transactions atypiques | Seuils déclencheurs : **à définir** |
| **Fiscalité (DAC7, TVA)** | Collecte et déclaration annuelle des revenus vendeurs européens éligibles (DAC7), calcul et facturation de la TVA selon régime particulier/pro et territorialité, gestion douanière hors UE | Seuils réglementaires applicables & calendrier : **à définir** avec conseil fiscal |
| **Protection des paiements** | Conformité PCI-DSS déléguée au PSP (aucune donnée carte stockée en clair sur OLIVIA), 3-D Secure (SCA), idempotence transactionnelle, séquestre réglementé | Niveau PCI/audits : **à définir** |

---

## 6. Périmètre (MVP, V2, V3), Risques, Hypothèses, Questions ouvertes & Critères d'acceptation

### 6.1 Découpage par phase

| Phase | Périmètre fonctionnel |
|---|---|
| **MVP** *(Marché France, EUR, FR)* | Accueil éditorial de base (bannières, Femme/Homme, carrousels essentiels), recherche + filtres clés (marque, catégorie, taille avec conversions, prix, état, vintage, pays) + favoris, fiche produit, mise en vente manuelle + brouillons, offres/contre-offres/expiration, panier + paiement 3-D Secure + séquestre + codes promo (ex. bienvenue 10 %), authentification (flux direct & flux authentifié double contrôle 2 jours ouvrés), suivi colis + litiges + remboursements + versement vendeur, compte + KYC vendeur, back-office (file d'authentification, litiges, règles de commission, promotions, modération). |
| **V2** | Smart Listing IA (vision par ordinateur), suggestion de prix automatisée, baisse de prix programmée, alertes prix et nouveautés avancées, journal éditorial complet et ventes de dressing de personnalités, recommandations personnalisées & expérimentation A/B, évaluations avancées, ouverture multi-pays / multi-devises (`GBP`, `USD`). |
| **V3** | Outils vendeurs professionnels avancés (import massif, flux API, analytique dédiée), aide à l'authentification assistée par IA (supervision humaine maintenue), automatisation douanière avancée multi-hubs, programmes de fidélité et parrainage avancé, applications natives enrichies (iOS SwiftUI / Android Kotlin). |

### 6.2 Risques identifiés

| Risque | Impact | Mitigation envisagée |
|---|---|---|
| Passage d'une contrefaçon au contrôle physique | Élevé (perte de confiance, risque juridique/marque) | Double contrôle indépendant (expert 1 authenticité/qualité, expert 2 conformité), formation continue, traçabilité photo, assurance dédiée (à définir) |
| Dépassement du délai de 2 jours ouvrés d'expédition après authentification | Moyen à élevé (insatisfaction acheteur) | File priorisée dans le back-office, alertes SLA internes, dimensionnement entrepôt (à définir) |
| Fraude aux paiements / rétrofacturations / blanchiment | Élevé (perte financière, sanctions) | 3-D Secure, scoring risque PSP, KYC/AML progressif, séquestre avant versement |
| Qualité insuffisante des suggestions IA (Smart Listing / prix) | Moyen (rejet ou friction vendeur) | Supervision humaine obligatoire, affichage de niveau de confiance, édition libre avant publication |
| Complexité réglementaire TVA / douane / DAC7 lors de l'expansion | Élevé (blocage ou pénalités) | Intégration d'un moteur fiscal spécialisé, validation juridique locale avant chaque ouverture de pays |

### 6.3 Hypothèses
- La France (`EUR`, `FR`) constitue le marché de lancement avec un premier entrepôt d'authentification opérationnel (localisation et capacité : à définir).
- Le flux authentifié est garanti en **2 jours ouvrés** pour l'emballage et l'expédition à l'acheteur après réception/validation conforme.
- L'IA intervient uniquement en assistance (Smart Listing, suggestion de prix, aide à l'authentification) sans jamais remplacer la décision humaine.
- Les paiements, le séquestre et le KYC sont opérés en partenariat avec un ou plusieurs PSP agréés (prestataire final : à définir).

### 6.4 Questions ouvertes
1. Quel est le barème exact des commissions vendeur, frais de service acheteur, frais de traitement paiement et frais d'authentification par devise et tranche de prix ?
2. À partir de quel montant ou pour quelles catégories le flux authentifié devient-il obligatoire (vs expédition directe optionnelle) ?
3. Quelle est la durée de validité d'une offre/contre-offre et le nombre maximal de contre-offres ?
4. Quelle est la durée du délai de réclamation acheteur après livraison avant libération automatique du séquestre ?
5. Quel est le processus juridique retenu lorsqu'un article est jugé `Refusé` (contrefaçon) : retour vendeur avec frais, rétention ou mise en conformité légale ?
6. Quels sont les pays cibles de la phase 2 après la France et quels incoterms douaniers (DDP vs DAP) s'appliquent ?
7. Quels PSP et prestataires KYC/fiscalité/transporteurs sont retenus ?
8. Quel est le délai d'expiration de réservation d'un panier ou d'une offre acceptée avant remise en ligne ?

### 6.5 Critères d'acceptation (Given / When / Then)

#### Accueil & Préférence Femme/Homme
- **Given** un utilisateur visite l'accueil pour la première fois, **When** il sélectionne la préférence « Homme », **Then** les bannières et carrousels (*Nouveautés*, *En vogue*, *Coups de cœur*, *Pour vous*) sont filtrés pour privilégier les pièces Homme et ce choix est mémorisé.

#### Recherche & Filtres (avec conversion de tailles)
- **Given** un acheteur saisit un nom de marque comportant une faute de frappe dans la barre de recherche, **When** il lance la recherche, **Then** des résultats pertinents de la marque attendue sont retournés, et il peut combiner les filtres catégorie, taille (avec conversion EU/FR/IT/US/International), prix, état, vintage et pays du vendeur.

#### Fiche produit
- **Given** un produit est marqué *Vintage* et *Coup de cœur* avec une baisse de prix active, **When** un utilisateur ouvre sa fiche produit, **Then** il voit les photos, marque, taille convertie, état, description, prix actuel, prix barré, pays d'expédition, les badges *Vintage* et *Coup de cœur*, le profil vendeur et les actions d'achat et de négociation.

#### Mise en vente (Smart Listing & Brouillon)
- **Given** un vendeur importe des photos d'un article, **When** le scan IA Smart Listing se termine, **Then** le formulaire est prérempli avec les champs suggérés (modifiables manuellement) et le vendeur peut soit enregistrer un brouillon, soit programmer une baisse de prix et publier après vérification humaine.

#### Offres et négociation
- **Given** un acheteur soumet une offre sur un article éligible, **When** le vendeur répond par une contre-offre dans le délai de validité, **Then** l'acheteur reçoit une notification, peut accepter ou refuser avant expiration, et une offre acceptée permet de passer au paiement au prix convenu.

#### Achat, Code promo & Paiement
- **Given** un acheteur éligible possède un article dans son panier et saisit un code promo valide (ex. remise de bienvenue de 10 %), **When** il valide le checkout avec un pays de livraison défini, **Then** la remise, la TVA et les éventuels frais de douane sont détaillés avant paiement, la transaction passe par 3-D Secure et les fonds sont placés en séquestre.

#### Authentification (Flux authentifié)
- **Given** une commande est passée en flux authentifié et réceptionnée à l'entrepôt, **When** l'expert 1 valide l'authenticité et la qualité puis que l'expert 2 valide la conformité à la description, **Then** le statut passe à `Accepté`, le colis est emballé et expédié à l'acheteur sous 2 jours ouvrés.
- **Given** un article reçu à l'entrepôt présente une incohérence majeure ou un doute d'authenticité, **When** les experts clôturent le contrôle, **Then** le statut passe à `Non conforme` ou `Refusé`, la livraison à l'acheteur est bloquée et le processus de remboursement acheteur est déclenché.

#### Après-vente & Séquestre
- **Given** une commande est marquée `Livrée` et aucun litige n'est ouvert à l'issue du délai prévu, **When** la période de validation expire, **Then** le versement vendeur est libéré depuis le séquestre (net des frais et commissions configurés) et les deux parties peuvent laisser une évaluation.

#### Back-office & Commissions configurables
- **Given** un administrateur modifie une règle de commission vendeur pour une devise et une tranche de prix données dans le back-office, **When** la nouvelle règle est publiée, **Then** les nouvelles mises en vente et transactions appliquent cette règle sans redéploiement tout en conservant le calcul historique des commandes déjà passées.
