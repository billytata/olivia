# TRD — OLIVIA (Architecture Technique & Spécifications)

| Champ | Valeur |
|---|---|
| Produit | **OLIVIA** — Marketplace C2C / B2C de mode de luxe de seconde main |
| Version du document | v1.0 (Initial) |
| Règle de chiffrage | Toute cible numérique (SLA, latence, débit, taille, rétention, durée, seuil) non fournie dans le cahier des charges est marquée **« à définir »** |

---

## 1. Architecture globale

OLIVIA adopte une architecture **microservices orientée domaine (DDD)** découplée par événements, exposée via des **BFF (Backend For Frontend)** dédiés par canal (Web SSR, iOS, Android, Back-office) afin d'optimiser la latence, la payload et le cycle de vie de chaque interface.

```mermaid
flowchart LR
  subgraph Clients
    Web["Web SSR (SEO)"]
    iOS["iOS (Swift / SwiftUI)"]
    Android["Android (Kotlin)"]
    BO["Back-Office Admin"]
  end

  CF["Cloudflare (CDN / WAF / Workers)"]
  BFFW["BFF Web"]
  BFFM["BFF Mobile"]
  BFFB["BFF Back-Office"]

  Web --> CF
  iOS --> CF
  Android --> CF
  BO --> CF
  CF --> BFFW
  CF --> BFFM
  CF --> BFFB

  subgraph Services["Microservices orientés domaine"]
    ID["Identité & KYC"]
    CAT["Catalogue / Listing"]
    SRC["Recherche & Reco"]
    OFF["Offres & Négociation"]
    ORD["Commandes"]
    PAY["Paiements & Séquestre"]
    AUTH["Authentification / Logistique"]
    NOTIF["Notifications"]
    CMS["Contenu éditorial"]
    PROMO["Promotions & Commissions"]
    ANA["Analytics"]
  end

  BFFW --> Services
  BFFM --> Services
  BFFB --> Services

  Services <--> Kafka["Kafka (Événements domaine)"]
  Services <--> SQS["SQS / RabbitMQ (Tâches async)"]
```

### 1.1 Découpage des domaines
| Service | Responsabilités clés |
|---|---|
| **Identité** | Authentification OAuth2/OIDC, gestion des profils, RBAC (acheteur, vendeur, expert, support, merchandiser, admin), adresses, orchestration KYC/KYB |
| **Catalogue / Listing** | Marques, taxonomie interne, attributs dynamiques, tables de conversion de tailles, produits, brouillons, baisses de prix programmées, modération |
| **Recherche** | Indexation quasi temps réel, recherche tolérante aux fautes, facettes, tri, classement, recommandations et A/B testing |
| **Offres** | Cycle de vie des offres et contre-offres, règles de validation, planification des expirations |
| **Commandes** | Panier, création de commande atomique, machine à états commande, facturation, calcul TVA/douane (via connecteur fiscal), litiges et retours |
| **Paiements** | Intégration PSP, 3-D Secure, idempotence, séquestre, remboursements, versements vendeurs, grand livre et réconciliation financière |
| **Authentification / Logistique** | Génération d'étiquettes transporteurs, suivi colis, file d'entrepôt, double contrôle expert 1 / expert 2, gestion du SLA d'expédition **2 jours ouvrés**, statuts `Accepté` / `Refusé` / `Non conforme` |
| **Notifications** | Routage omnicanal (e-mail, push mobile, SMS, in-app), gestion des préférences, alertes prix et nouveautés |
| **Contenu éditorial** | Bannières, carrousels merchandisés, *Coups de cœur*, journal éditorial, ventes de dressing de personnalités |
| **Promotions** | Codes promo (ex. bienvenue **10 %**), offres de parrainage et d'accueil, moteur de règles de commission configurables |
| **Analytics** | Ingestion des événements produit/transactions vers l'entrepôt analytique, calcul des KPIs métier |

### 1.2 Communication synchrone vs événementielle
- **Synchrone (HTTPS REST/gRPC interne)** : parcours critiques demandant une réponse immédiate (vérification de stock/disponibilité, création d'intention de paiement, calcul de prix/commission, validation de code promo).
- **Événementielle (Kafka)** : propagation inter-domaines découplée et audit (`listing.published`, `offer.accepted`, `order.paid`, `auth.inspection.completed`, `shipment.delivered`, `dispute.opened`, `payout.released`, `price.dropped`).
- **Files de tâches (SQS / RabbitMQ)** : exécution fiable avec retry et DLQ (génération de bordereaux, envoi d'e-mails/push, webhooks sortants, expirations programmées, traitement asynchrone d'images).

---

## 2. Stack de référence (justifications et alternatives)

| Couche | Stack de référence | Justification | Alternative / arbitrage possible |
|---|---|---|---|
| **Cloud & Infra** | **AWS** (principal), **Kubernetes** (EKS), **ArgoCD** (GitOps), **GitLab CI**, **Datadog**, **Cloudflare** (CDN, WAF, Workers), **Vault**, **Okta / IAM** | Standard robuste multi-AZ, déploiements déclaratifs auditables via ArgoCD, protection périphérique & caching edge avec Cloudflare, gestion centralisée des secrets (Vault) et identité SSO (Okta/IAM) | Terraform/OpenTofu pour l'IaC ; AWS Secrets Manager en option complémentaire si moins d'ops Vault |
| **Backend** | **PHP 8**, **Go**, **Node.js** | **PHP 8** : productivité pour back-office, catalogue et règles métier existantes ; **Go** : services critiques à forte concurrence/faible latence (paiements, commandes, ingestion événements, recherche) ; **Node.js** : BFF Web/Mobile (partage de types avec le front SSR) et intégrations temps réel | Rationaliser vers 2 langages principaux si la taille d'équipe est réduite (effectif : à définir) |
| **Données** | **PostgreSQL** (ou MariaDB/MySQL), **MongoDB**, **Redis/Memcached**, **S3**, **Snowflake** | **PostgreSQL** recommandé pour les domaines transactionnels (commandes, paiements, grand livre, offres, authentification) grâce à son ACID strict et JSONB ; **MongoDB** pertinent pour les attributs catalogue flexibles multi-catégories ; **Redis** pour cache, sessions, rate limiting et verrous courts ; **S3** pour les médias ; **Snowflake** pour le BI/analytique | PostgreSQL (JSONB) seul peut remplacer MongoDB au MVP pour simplifier l'exploitation, quitte à dissocier si la vélocité catalogue l'exige |
| **Messagerie & Flux** | **Kafka**, **SQS / RabbitMQ**, **Airflow**, **AWS Lambda** | **Kafka** pour le journal d'événements distribué et replayable ; **SQS** (managé AWS) pour files de jobs simples avec DLQ (RabbitMQ si routage AMQP avancé requis) ; **Airflow** pour les pipelines batch (facturation, DAC7, réconciliation, Snowflake) ; **Lambda** pour resize d'images et déclencheurs événementiels ponctuels | AWS MSK ou Confluent Cloud pour éviter l'exploitation Kafka auto-gérée |
| **Mobile & Web** | **iOS** en Swift (MVVM, Clean Architecture, SwiftUI), **Android** en Kotlin, **Web en SSR** pour le SEO | Expérience native fluide pour les acheteurs/vendeurs mobiles (push, appareil photo Smart Listing, biométrie) ; Web SSR (ex. Next.js/React ou Nuxt/Vue — choix final : à définir) indispensable pour le SEO de masse (fiches produits, marques, journal) | Pour le prototype/MVP initial cross-plateforme léger : **PWA responsive** installable sur toutes plateformes avant de déployer les apps natives iOS/Android |

---

## 3. Modèle de données

### 3.1 Entités relationnelles principales (PostgreSQL)

```mermaid
erDiagram
  USERS ||--o{ PRODUCTS : "vend"
  USERS ||--o{ ADDRESSES : "possède"
  USERS ||--o{ OFFERS : "émet"
  USERS ||--o{ ORDERS : "achète"
  BRANDS ||--o{ PRODUCTS : "marque"
  CATEGORIES ||--o{ PRODUCTS : "classe"
  SIZE_VARIANTS ||--o{ PRODUCTS : "dimensionne"
  PRODUCTS ||--o{ OFFERS : "reçoit"
  PRODUCTS ||--o{ ORDER_ITEMS : "inclus"
  ORDERS ||--|{ ORDER_ITEMS : "contient"
  ORDERS ||--o{ PAYMENTS : "payée par"
  ORDERS ||--o{ SHIPMENTS : "expédiée par"
  ORDER_ITEMS ||--o| AUTH_CASES : "contrôlé par"
  ORDERS ||--o{ DISPUTES : "fait l'objet"
  PROMOTIONS ||--o{ ORDERS : "appliquée à"
```

### 3.2 Schémas clés, relations et index

| Table / Collection | Champs principaux | Relations & Contraintes | Index recommandés |
|---|---|---|---|
| `users` | `id (UUID PK)`, `email (unique)`, `role`, `seller_type (C2C/B2C)`, `kyc_status`, `locale`, `country_code`, `preferred_currency`, `created_at` | 1:N `addresses`, `products`, `offers`, `orders` | `UNIQUE(email)`, `(role, kyc_status)`, `(country_code)` |
| `brands` | `id (UUID PK)`, `slug (unique)`, `name`, `tier`, `is_featured`, `logo_url` | 1:N `products` | `UNIQUE(slug)`, `(is_featured, name)` |
| `categories` | `id (UUID PK)`, `parent_id (FK nullable)`, `slug (unique)`, `path (ltree)`, `gender`, `attributes_schema (JSONB)` | Auto-référencée (arbre) | `UNIQUE(slug)`, `GiST(path)`, `(gender)` |
| `size_variants` | `id (UUID PK)`, `category_group`, `gender`, `eu`, `fr`, `it`, `us`, `intl`, `cm_ref` | 1:N `products` | `(category_group, gender, eu)`, `(fr)`, `(it)`, `(us)`, `(intl)` |
| `products` *(+ doc MongoDB `product_attributes` si séparé)* | `id (UUID PK)`, `seller_id (FK)`, `brand_id (FK)`, `category_id (FK)`, `size_variant_id (FK)`, `title`, `description`, `condition`, `is_vintage`, `is_editor_pick`, `status (draft/pending/live/sold/archived)`, `price_minor (BIGINT)`, `original_price_minor (BIGINT)`, `currency (ISO 4217)`, `ship_from_country`, `media_urls (JSONB)`, `published_at` | FK vers `users`, `brands`, `categories`, `size_variants` | `(status, published_at DESC)`, `(brand_id, status)`, `(category_id, status)`, `(seller_id, status)`, `(price_minor, currency)` |
| `offers` | `id (UUID PK)`, `product_id (FK)`, `buyer_id (FK)`, `seller_id (FK)`, `parent_offer_id (FK nullable)`, `amount_minor (BIGINT)`, `currency`, `status (pending/countered/accepted/declined/expired)`, `expires_at` | Auto-référencée pour chaîne de négociation | `(product_id, status)`, `(buyer_id, created_at DESC)`, `(expires_at)` WHERE `status = 'pending'` |
| `orders` | `id (UUID PK)`, `order_number (unique)`, `buyer_id (FK)`, `status`, `subtotal_minor`, `buyer_fee_minor`, `auth_fee_minor`, `shipping_minor`, `tax_minor`, `duty_minor`, `discount_minor`, `total_minor`, `currency`, `promotion_id (FK nullable)`, `shipping_address_snapshot (JSONB)`, `created_at` | 1:N `order_items`, `payments`, `shipments`, `disputes` | `UNIQUE(order_number)`, `(buyer_id, created_at DESC)`, `(status, created_at)` |
| `order_items` | `id (UUID PK)`, `order_id (FK)`, `product_id (FK)`, `seller_id (FK)`, `flow (direct/authenticated)`, `unit_price_minor`, `commission_rule_snapshot (JSONB)`, `seller_payout_minor`, `status` | 1:1 optionnel `auth_cases` | `(order_id)`, `(seller_id, status)`, `UNIQUE(product_id)` pour articles actifs non annulés |
| `payments` | `id (UUID PK)`, `order_id (FK)`, `psp_provider`, `psp_reference`, `idempotency_key (unique)`, `method`, `amount_minor`, `currency`, `escrow_status (held/released/refunded)`, `status`, `three_ds_status`, `created_at` | FK vers `orders` | `UNIQUE(idempotency_key)`, `(psp_reference)`, `(order_id, status)` |
| `shipments` | `id (UUID PK)`, `order_item_id (FK)`, `leg (seller_to_hub/hub_to_buyer/seller_to_buyer)`, `carrier`, `tracking_number`, `status`, `sla_due_at`, `shipped_at`, `delivered_at` | FK vers `order_items` | `(tracking_number)`, `(order_item_id, leg)`, `(sla_due_at)` |
| `auth_cases` | `id (UUID PK)`, `order_item_id (FK unique)`, `warehouse_id`, `status (queued/step1_in_progress/step2_in_progress/accepted/refused/non_compliant)`, `expert1_id`, `expert1_decision`, `expert1_notes`, `expert2_id`, `expert2_decision`, `expert2_notes`, `evidence_urls (JSONB)`, `ai_assistance_meta (JSONB)`, `sla_ship_due_at`, `decided_at` | FK vers `order_items` | `(status, sla_ship_due_at)`, `(expert1_id)`, `(expert2_id)` |
| `disputes` | `id (UUID PK)`, `order_id (FK)`, `opened_by (FK)`, `reason_code`, `status`, `resolution_type`, `refund_amount_minor`, `assigned_agent_id`, `evidence_urls (JSONB)`, `created_at`, `resolved_at` | FK vers `orders`, `users` | `(status, created_at)`, `(order_id)`, `(assigned_agent_id)` |
| `promotions` | `id (UUID PK)`, `code (unique nullable)`, `type (welcome/referral/campaign)`, `discount_type (percent/fixed)`, `discount_value`, `currency (nullable)`, `rules (JSONB)`, `starts_at`, `ends_at`, `usage_limit (à définir)`, `used_count` | 1:N `orders` | `UNIQUE(code)`, `(type, starts_at, ends_at)` |

> **Remarque monétaire** : tous les montants sont stockés en plus petite unité entière (`BIGINT`, ex. centimes) avec code devise ISO 4217 pour éliminer les erreurs d'arrondi en virgule flottante.

---

## 4. API et contrats clés

### 4.1 Conventions générales
- **Style** : **REST/JSON** pour les APIs publiques/partenaires et paiements (caching HTTP simple, idempotence explicite, webhooks standards) ; **GraphQL** optionnel au niveau des BFF Web/Mobile pour agréger efficacement les vues composites (accueil, fiche produit).
- **Versionnage** : par chemin URI (`/v1/...`) avec politique de dépréciation documentée (fenêtre de support : **à définir**).
- **Authentification** : **OAuth 2.0 / OIDC** (Authorization Code + PKCE pour mobile/SPA, tokens JWT courte durée + refresh rotation ; durée exacte des tokens : **à définir**).
- **Limitation de débit (Rate Limiting)** : appliquée en bordure Cloudflare et au niveau API Gateway par IP, utilisateur et clé API (seuils exacts par endpoint : **à définir**).
- **Idempotence des paiements** : en-tête obligatoire `Idempotency-Key` (UUID v4) sur toutes les opérations financières mutantes (`POST /v1/payments`, remboursements, versements vendeurs) ; durée de conservation des clés : **à définir**.

### 4.2 Exemples de contrats d'endpoints clés

#### `GET /v1/search/products`
Query params : `q`, `brand[]`, `category`, `size_system=EU|FR|IT|US|INTL`, `size`, `price_min`, `price_max`, `currency=EUR|GBP|USD`, `condition[]`, `vintage=true|false`, `ship_from_country[]`, `sort`, `cursor`, `limit`.

```json
{
  "data": [
    {
      "id": "prod_...",
      "title": "Sac à main matelassé",
      "brand": { "slug": "maison-exemple", "name": "Maison Exemple" },
      "price": { "amount_minor": 0, "currency": "EUR", "original_amount_minor": 0 },
      "size": { "display": "TU", "conversions": { "EU": "TU", "FR": "TU", "IT": "TU", "US": "OS", "INTL": "OS" } },
      "condition": "tres_bon_etat",
      "badges": ["vintage", "coup_de_coeur"],
      "ship_from_country": "FR",
      "auth_eligible": true
    }
  ],
  "facets": {
    "brands": [],
    "conditions": [],
    "countries": [],
    "sizes": []
  },
  "next_cursor": "..."
}
```
*(Les montants `0` ci-dessus sont des placeholders de schéma : aucun prix fictif n'est prescrit.)*

#### `POST /v1/offers`
```json
// Request
{
  "product_id": "prod_...",
  "amount_minor": 0,
  "currency": "EUR",
  "message": "Offre ferme"
}

// Response 201 Created
{
  "id": "off_...",
  "status": "pending",
  "expires_at": "ISO-8601 (durée à définir)"
}
```

#### `POST /v1/payments/intents`
Headers : `Authorization: Bearer <token>`, `Idempotency-Key: <uuid-v4>`.
```json
// Request
{
  "order_id": "ord_...",
  "method": "card",
  "currency": "EUR",
  "return_url": "https://.../checkout/return"
}

// Response 201 Created
{
  "payment_id": "pay_...",
  "status": "requires_action",
  "three_ds_required": true,
  "escrow_policy": "hold_until_validation",
  "next_action": { "type": "redirect_3ds", "url": "https://psp.example/3ds/..." }
}
```

#### `POST /v1/auth-cases/{id}/decisions` *(Back-office / Rôle Expert)*
```json
// Request
{
  "stage": "expert_1_authenticity_quality",
  "decision": "accepted",
  "notes": "Vérification coutures, numéro de série et cuir conforme.",
  "evidence_media_ids": ["med_..."]
}

// Response 200 OK
{
  "auth_case_id": "auth_...",
  "status": "step2_in_progress",
  "sla_ship_due_at": "ISO-8601 (+2 jours ouvrés après validation)"
}
```

---

## 5. Recherche et recommandation

- **Moteur de recherche** : indexation asynchrone via consommateurs Kafka alimentant un moteur full-text distribué (ex. OpenSearch / Elasticsearch / Algolia — choix final : **à définir**).
- **Tolérance aux fautes** : fuzzy matching, synonymes multilingues, normalisation des accents et des noms de marques/modèles.
- **Facettes dynamiques** : calcul de compteurs filtrables sur marque, catégorie, taille convertie (EU/FR/IT/US/INTL), prix, état, vintage, pays du vendeur.
- **Classement (Ranking)** : score hybride combinant pertinence textuelle, fraîcheur, qualité de fiche/photos, réputation vendeur, préférence Femme/Homme et signaux d'engagement (pondérations : **à définir**).
- **Personnalisation** : carrousels *Pour vous* alimentés par l'historique de navigation, favoris, marques suivies et achats passés (dans le respect du consentement RGPD).
- **Expérimentation A/B** : attribution déterministe par identifiant utilisateur/session via feature flags, avec suivi des métriques de conversion et clic dans Snowflake.
- **Flux d'événements** : émission normalisée (`search_performed`, `product_viewed`, `favorite_added`, `offer_sent`, `checkout_started`, `order_completed`) vers Kafka puis Airflow/Snowflake.

---

## 6. Pipeline d'images et IA

```mermaid
flowchart LR
  U["Upload client (URL pré-signée S3)"] --> V["Validation type / scan malware"]
  V --> SQS["Queue SQS"]
  SQS --> L["Lambda: compression, WebP/AVIF, miniatures, suppression EXIF"]
  L --> CDN["S3 + Cloudflare CDN"]
  L --> AI["Analyse IA (modération, contenu, Smart Listing)"]
  AI --> REV["Supervision humaine obligatoire"]
  REV --> CAT["Catalogue / File d'authentification"]
```

- **Upload** : direct vers S3 via URLs pré-signées (pas de transit de fichiers lourds par les BFF), taille et formats autorisés : **à définir**.
- **Optimisation** : Lambda génère des variantes responsives (WebP/AVIF), supprime les métadonnées EXIF/GPS (RGPD) et applique un filigrane optionnel.
- **Détection de contenu** : filtrage automatique de contenus interdits/inappropriés avant publication.
- **Smart Listing (vision par ordinateur)** : détection d'attributs (marque candidate, catégorie, couleur, matière, motif) pour préremplir la mise en vente ; **le vendeur doit relire et valider avant publication**.
- **Aide à l'authentification** : mise en correspondance visuelle (coutures, logos, gravures) fournissant des indices et un niveau de confiance à l'expert d'authentification ; **la décision finale (`Accepté`, `Refusé`, `Non conforme`) reste exclusivement humaine**.
- **Suggestion de prix** : modèle prédictif basé sur l'historique des transactions comparables (marque, modèle, état, saisonnalité) ; fourchette affichée à titre indicatif uniquement.

---

## 7. Paiements, Séquestre, Multi-devises et Réconciliation financière

*(Complète la section 7 du cahier des charges, interrompue au mot « réconcié » → réconciliation financière.)*

- **PSP (Payment Service Provider)** : prestataire agréé PCI-DSS supportant les paiements marketplace (split payments, séquestre réglementé, KYC/KYB vendeurs, versements SEPA/internationaux ; ex. Stripe Connect, Adyen for Platforms, Mangopay — choix final : **à définir**).
- **3-D Secure (SCA)** : authentification forte systématique selon la directive DSP2 et les exemptions risque autorisées par l'émetteur.
- **Séquestre (Escrow)** :
  - À la commande, les fonds sont capturés et cantonnés sur le compte de séquestre réglementé.
  - La libération vers le solde vendeur n'intervient qu'après validation (statut `Livré` + expiration du délai de réclamation sans litige ouvert ; durée exacte : **à définir**).
  - En cas de statut `Refusé` ou `Non conforme` à l'authentification, ou de litige tranché en faveur de l'acheteur, le remboursement est déclenché depuis le séquestre.
- **Versements vendeurs (Payouts)** : génération d'ordres de virement nets des commissions, frais de paiement et éventuels frais d'authentification déduits, uniquement pour les vendeurs ayant un KYC valide (`kyc_status = verified`).
- **Multi-devises** : support natif `EUR`, `GBP`, `USD` ; taux de change source, marge de conversion éventuelle et devise de règlement par défaut des vendeurs : **à définir**. Toutes les conversions sont figées dans un snapshot sur la commande.
- **Réconciliation financière** :
  - **Grand livre en partie double (double-entry ledger)** interne immuable dans PostgreSQL enregistrant chaque mouvement (capture, frais PSP, commission, TVA, douane, séquestre, remboursement, payout).
  - **Jobs quotidiens Airflow** rapprochant les écritures du grand livre interne, les rapports de règlement PSP (`settlement reports`) et les relevés bancaires.
  - **Gestion des écarts** : toute anomalie (montant, devise, chargeback, payout rejeté) génère une alerte priorisée pour l'équipe Finance avec piste d'audit complète et gel automatique du versement concerné jusqu'à résolution.

---

## 8. Déploiement, Observabilité et Sécurité transversale

- **CI/CD** : pipelines **GitLab CI** (lint, tests unitaires/intégration, scan SAST/dépendances, build d'images signées) → déploiement GitOps via **ArgoCD** sur **Kubernetes** (stratégie canary/blue-green : **à définir**).
- **Observabilité** : métriques RED/USE, logs structurés sans PII et traces distribuées OpenTelemetry centralisés dans **Datadog**, avec alertes sur le taux d'erreur paiement, le retard Kafka et les SLA d'authentification.
- **Sécurité** : WAF Cloudflare, mTLS inter-services, principe du moindre privilège IAM, chiffrement TLS en transit et KMS au repos, gestion des secrets via **Vault**, journalisation immuable des actions d'administration et de modération.
- **Reprise d'activité (PRA/PCA)** : sauvegardes chiffrées multi-AZ et procédures de restauration testées périodiquement (fréquence, RPO, RTO : **à définir**).
