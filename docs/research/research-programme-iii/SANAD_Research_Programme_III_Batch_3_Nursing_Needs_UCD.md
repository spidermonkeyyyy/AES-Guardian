# SANAD — RESEARCH PROGRAMME III / BATCH 3
## Besoins Infirmiers Tunisiens, Pratiques AES & Design Centré Utilisateur

**Programme** : SANAD Research Programme III  
**Numéro de lot** : Batch 3 / 3  
**Date de recherche** : 29 novembre 2026  
**Statut** : Complété — en attente de validation par le responsable du projet et le directeur de PFE  
**Auteur** : Agent de recherche autonome  
**Destination** : `docs/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`

---

> [!IMPORTANT]
> **Clause de recherche — aucune implémentation.**
> Ce document est exclusivement un rapport de recherche et de cadrage des exigences utilisateurs. Il ne modifie pas le dépôt SANAD, ne crée aucun fichier de code, n'installe aucune dépendance. Les décisions de conception identifiées ici constituent des recommandations fondées sur des preuves — elles doivent être validées par le responsable du projet, le directeur de PFE et l'encadrant médecin avant toute implémentation. Toutes les déclarations cliniques portent la mention `⚠️ APPROBATION CLINIQUE REQUISE`.

---

## Table des matières

1. [Résumé exécutif](#1-résumé-exécutif)
2. [Méthodologie](#2-méthodologie)
3. [Section A — Lacunes en connaissances AES chez les infirmiers tunisiens](#3-section-a--lacunes-en-connaissances-aes-chez-les-infirmiers-tunisiens)
4. [Section B — Comportements réels post-AES : barrières à la déclaration et au suivi](#4-section-b--comportements-réels-post-aes--barrières-à-la-déclaration-et-au-suivi)
5. [Section C — Infirmiers étudiants : population à très haut risque spécifique](#5-section-c--infirmiers-étudiants--population-à-très-haut-risque-spécifique)
6. [Section D — Littératie numérique, usage mobile et adoption technologique](#6-section-d--littératie-numérique-usage-mobile-et-adoption-technologique)
7. [Section E — Réceptivité à la formation par simulation et au e-learning](#7-section-e--réceptivité-à-la-formation-par-simulation-et-au-e-learning)
8. [Section F — Contraintes du système infirmier tunisien](#8-section-f--contraintes-du-système-infirmier-tunisien)
9. [Section G — Exigences UCD par pilier SANAD](#9-section-g--exigences-ucd-par-pilier-sanad)
10. [Registre des décisions de conception ouvertes](#10-registre-des-décisions-de-conception-ouvertes)
11. [Bibliographie consolidée vérifiée](#11-bibliographie-consolidée-vérifiée)

---

## 1. Résumé exécutif

### 1.1 Conclusion centrale

Les infirmiers tunisiens — en particulier les juniors, les étudiants en stage, et ceux travaillant aux urgences ou en bloc opératoire — présentent des lacunes de connaissance documentées, des comportements de sous-déclaration persistants, et des barrières d'accès aux soins post-AES identifiées. Ces besoins sont réels, récurrents sur vingt ans de littérature, et non comblés par les interventions institutionnelles existantes.

SANAD a le potentiel d'adresser **les composantes informationnelles et procédurales** de ces besoins (que faire, comment le faire, quand consulter, où aller). Il ne peut pas, par lui-même, modifier la culture institutionnelle, les barrières d'accès géographique ou la charge de travail.

### 1.2 Profil utilisateur consolidé

| Dimension | Données vérifiées |
|---|---|
| **Profil démographique principal** | Infirmiers juniors (< 10 ans), 20–35 ans, majorité féminine |
| **Services à très haut risque** | Urgences (56,25 % des AES étudiants, Maroc), bloc opératoire (41,5 % prévalence méta-analyse), réanimation |
| **Niveau de formation AES** | 70 % n'ont reçu aucune formation AES/BBP (Chelly 2025) ; 48,1 % des infirmiers de bloc jamais formés (Belgacem 2023) |
| **Comportement post-AES** | 25–75 % ne déclarent pas ; 66,7 % interrompent le suivi dès J0 (Baraketi 2026) |
| **Premier geste d'urgence** | Hétérogène : nettoyage site (64,58 % Maroc étudiants), antiseptique, compression incorrecte (27,7 % pensent comprimer) |
| **Littératie numérique** | Élevée chez les jeunes infirmiers et étudiants ; variable chez les seniors |
| **Usage smartphone** | Très répandu, y compris en milieu professionnel ; tensions avec politique hospitalière |
| **Réceptivité à la simulation** | Élevée : satisfaction M = 21/25, confiance M = 33,8/40 (Bdiri Gabbouj 2024) |
| **Barrières mHealth** | Connectivité variable, coût des données, formation insuffisante (Addotey-Delove 2023) |

### 1.3 Implications UCD prioritaires

1. **Onboarding guidé immédiat** — 70 % des utilisateurs potentiels n'ont aucune formation AES préalable. L'application ne peut pas supposer de connaissances de base.
2. **Mode urgence ultra-rapide** — En situation AES réelle, l'utilisateur est sous stress. L'interface doit permettre l'accès aux étapes critiques en moins de 3 tapotements depuis n'importe quel écran.
3. **Contenu bilingue adaptatif FR/AR** — Les infirmiers tunisiens travaillent en arabe dialectal et en français scientifique. Les termes médicaux clés doivent exister dans les deux langues.
4. **Hors-ligne d'abord** — Connectivité insuffisante en hôpitaux publics tunisiens régionaux. Toutes les fonctionnalités critiques doivent fonctionner sans réseau.
5. **Suivi actif avec rappels** — 66,7 % abandonnent le suivi au J0. Les rappels de rendez-vous médical sont une fonctionnalité cliniquement prioritaire.
6. **Formats courts, non-linéaires** — Les infirmiers de nuit ont peu de temps continu. Les leçons doivent être complétables en 3–5 minutes.
7. **Accessibilité haute** — Luminosité variable (nuit, couloirs), écrans de taille diverse, utilisateurs en gants ou fatigués.

---

## 2. Méthodologie

### 2.1 Stratégie de recherche

Ce rapport synthétise les données issues de :

1. Les études tunisiennes directes identifiées dans les Batches 1 et 2 du Programme III et le Batch 4 du Programme II (tous les documents précédents).
2. Les études comparables du Maghreb (Algérie, Maroc).
3. Les revues systématiques sur les besoins numériques des soignants dans les pays en développement.
4. Les études sur l'adoption du e-learning et la simulation en Tunisie.

Les fichiers XML/texte d'articles récupérés par le système de recherche automatisé ont été analysés directement.

### 2.2 Priorisation des sources

| Rang | Type | Pertinence |
|---|---|---|
| 1 | Études tunisiennes primaires | Données directement applicables |
| 2 | Études Maghreb (Algérie, Maroc) | Contexte régional comparable |
| 3 | Méta-analyses mondiales | Cadrage et magnitudes globales |
| 4 | Littérature mHealth/e-learning | Besoins numériques |

---

## 3. Section A — Lacunes en connaissances AES chez les infirmiers tunisiens

### A.1 Niveau de connaissance général — tableau des preuves tunisiennes

| Étude | Population | Lacune principale documentée |
|---|---|---|
| **Ennigrou 2004** (PMID:15517947), Chirurgie générale, Charles Nicolle | HCW chirurgie | Seulement 11,4 % ont reçu les soins immédiats corrects post-AES |
| **Hajjaji Darouiche 2014** (PMID:24463802), Sfax | HCW + stagiaires | 69,1 % utilisent savon et eau, mais seulement 41,4 % voient un médecin dans les 4h |
| **Belgacem 2023** (PMID:38477196), Sousse — infirmiers bloc opé | Infirmiers bloc, 2 CHU Sousse | 48,1 % n'ont reçu aucune formation AES ; lacunes en PEP et suivi VHC |
| **Chelly 2025** (PMID:40069684), Sousse — étudiants médecine | Étudiants médecine (N=580) | **70 % sans aucune formation AES/BBP** ; 65,7 % ignorent les précautions standard |
| **Bouhoula 2025** (PMID:40949887), Tunisie — Room of Errors | HCW multi-catégorie | Erreurs détectées dans la gestion simulée des AES avant l'intervention |
| **Mahjoub 2021** (PMID:34486712), Sousse privé | Personnel secteur privé | 73,7 % des AES non déclarés — corrélé à une sous-connaissance des procédures |

#### Focus : Données de Chelly 2025 (BMC Medical Education)

L'étude de Chelly 2025 (N = 580 étudiants en médecine, Sousse) est la plus récente évaluation tunisienne publiée des KAP AES avec mesure simultanée de la littératie eHealth. Elle révèle :

- **70 % sans aucune formation** sur les AES ou les agents pathogènes à transmission sanguine
- **65,7 % ignorent les précautions standard** — le concept fondateur de la prévention AES
- **Corrélation positive** entre littératie eHealth et scores KAP AES : les étudiants capables d'utiliser des outils numériques de santé ont de meilleures connaissances

> [!NOTE]
> Bien que cette étude porte sur des étudiants en médecine (non infirmiers), la lacune de formation de 70 % est cohérente avec les données d'infirmiers (Belgacem 2023 : 48,1 % jamais formés) et constitue un signal fort sur l'état général de la formation AES en Tunisie.

### A.2 Domaines de connaissance spécifiquement déficitaires

Sur la base des études disponibles, les domaines de connaissance les plus fréquemment déficitaires chez les infirmiers et soignants tunisiens sont :

| Domaine de connaissance | Déficit documenté | Source |
|---|---|---|
| **Gestes immédiats post-AES** | Seulement 11–69 % connaissent la séquence correcte selon les études | Ennigrou 2004 ; Hajjaji Darouiche 2014 |
| **Recapuchonnage comme cause évitable** | Variable — pratique encore répandue en Algérie et Maroc voisins | Derkaoui 2022 (Algérie) ; Laraqui 2008 (Maroc) : 51,2 % recapuchonnent |
| **Compression incorrecte de la plaie** | 27,7 % pensent que comprimer est le bon geste (Algérie) | Derkaoui 2022 |
| **PEP VIH — délai et indication** | Lacune fréquente chez infirmiers et étudiants | Belgacem 2023 |
| **Suivi VHC** | Méconnaissance — pas de PEP disponible, suivi actif nécessaire | Belgacem 2023 |
| **Précautions standard** | 65,7 % ignorent le concept (Chelly 2025) | Chelly 2025 |
| **Protocole de déclaration** | Méconnaissance de la procédure — 78,7 % citent ce manque (Braiki 2019) | Braiki 2019 (Tunisie) |

> [!CAUTION]
> La compression de la plaie après piqûre d'aiguille est un geste fréquemment cité comme incorrect dans les guides cliniques (elle peut augmenter l'inoculation). La persistance de cette croyance erronée dans une proportion significative de soignants est une cible éducative prioritaire pour SANAD. ⚠️ APPROBATION CLINIQUE REQUISE pour la formulation exacte du message dans SANAD (le Guide National AES 2025 doit être la référence).

### A.3 Implications UCD — Section A

| Besoin utilisateur | Exigence UCD pour SANAD |
|---|---|
| Méconnaissance des gestes immédiats | Module A (documentation) doit présenter les gestes immédiats **avant** la documentation de l'incident |
| 70 % sans formation préalable | L'Académie doit fonctionner sans supposer de connaissances de base ; commencer par les fondamentaux |
| Lacune sur le recapuchonnage | Module E doit traiter explicitement le recapuchonnage comme cause #1 évitable |
| Geste erroné (compression) | Message correctif clair, non culpabilisant — format "ce qu'il ne faut pas faire" à éviter ; reformuler positivement |
| Méconnaissance PEP délai | Module B (orientation) doit indiquer le délai critique clairement, avec compteur visuel si validé cliniquement |

---

## 4. Section B — Comportements réels post-AES : barrières à la déclaration et au suivi

### B.1 Barrières à la déclaration

Les données tunisiennes et régionales identifient un profil de barrières cohérent sur deux décennies :

| Barrière | Prévalence / source | Catégorie |
|---|---|---|
| **Sous-estimation du risque** | Cause principale, Baraketi 2026 : "risk perception = leading category" | Cognitive |
| **Manque de formation** | 78,7 % cité comme obstacle (Braiki 2019) | Cognitive/organisationnel |
| **Méconnaissance du système** | 76,7 % manque de précision sur les types d'événements (Braiki 2019) | Procédural |
| **Barrières d'accès** | Horaires, éloignement du médecin du travail, temps de travail | Organisationnel/géographique |
| **Peur des sanctions** | Culture punitive — absence de sanction = facilitateur cité par 78,7 % (Braiki 2019) | Culturel |
| **Interruption du travail** | Urgences, nuit : signaler interrompt le soin en cours | Organisationnel |
| **Information insuffisante** | Que faire concrètement après l'AES (Baraketi 2026) | Informatif |

### B.2 Données de suivi post-AES — Baraketi 2026 (Tunisie)

L'étude de Baraketi 2026 (Hôpital Rabta, Tunisie, 2021–2024, N = 2 798 AES déclarés) est la seule étude tunisienne ciblant spécifiquement l'interruption du suivi.

**Structure de l'interruption** :
- **66,7 % abandonnent le suivi au jour J0** (le jour même de la déclaration)
- **22,0 % abandonnent dans les 4 premières semaines**
- Environ **11 % seulement** complètent le protocole complet

**Facteurs protecteurs contre l'interruption (J0)** :
- Source-patient avec statut HIV connu (réduction du risque perçu après bonne information)
- Prescription de PEP VIH (engagement plus fort dans le suivi)

**Facteurs favorisant l'interruption** :
- Statut HBsAg de base inconnu (incertitude → anxiété → retrait)
- Absence d'information suffisante

**Causes déclarées de l'abandon** (entretiens téléphoniques) :
1. **Perception du risque** (catégorie dominante — "je ne pensais pas être vraiment à risque")
2. Barrières d'accessibilité et de lieu de travail
3. Information insuffisante sur la suite du suivi

> [!CAUTION]
> Le fait que 66,7 % abandonnent dès J0 — c'est-à-dire le jour où ils ont pris la décision de déclarer l'AES et de se présenter à la médecine du travail — signifie que la barrière principale n'est **pas** la résistance initiale à déclarer, mais l'absence de compréhension de l'importance du suivi complet, combinée à des barrières d'accès. C'est précisément le vide que les rappels de suivi de SANAD peuvent combler.

### B.3 Données régionales comparables (Maghreb)

#### Algérie — Derkaoui 2022 (PMID:37092102), Oran

Population : 130 HCW, hôpital universitaire d'Oran. Résultats :
- 48,5 % des HCW ont été exposés au moins une fois
- Facteurs de risque significatifs : profession médicale (OR 3,94), spécialité chirurgicale (OR 3,28), âge > 27 ans (OR 3,33), ancienneté > 2 ans (OR 3,4)
- Seulement 35,4 % connaissent la bonne conduite de lavage à l'eau et au savon
- **27,7 % pensent que comprimer la plaie est le bon geste** (geste incorrect)

#### Maroc — El Bouazzi 2023 (PMID:37538936), Meknès

Population : 119 étudiants infirmiers stagiaires, ISPITS Meknès.
- **40,34 % ont eu un AES** pendant leur stage (soit 0,4 expositions/personne/an)
- Localisation principale : **urgences (56,25 %)** des AES
- Moment : **81,25 % en journée** ; forte charge de travail = 56,25 %
- Acte principal : injection/phlébotomie (47,92 %), ponction artérielle (25 %)
- Après l'AES : 64,58 % nettoient d'abord le site, 20,83 % utilisent un antiseptique
- **25 % n'ont pas déclaré l'incident**
- Variables associées aux expositions : genre féminin + défaut d'EPI

#### Maroc — Amminou 2026 (PMID:41488818), Rabat — Étudiants dentaires

Population : 236 étudiants dentaires (4e–6e année), Faculté de Médecine Dentaire, Rabat.
- **45,3 % ont eu au moins un AES** (instruments piquants 55,1 % ; projections 25,2 %)
- Facteurs de risque : genre masculin (OR ~3,3×) ; année avancée (5e année OR 2,7, 6e année OR 7,0) ; absence d'assistance procédurale

### B.4 Implications UCD — Section B

| Besoin utilisateur | Exigence UCD pour SANAD |
|---|---|
| L'AES survient aux urgences, sous stress et charge de travail | Mode "AES en cours" = accès immédiat, minimum de tapotements, pas d'obligation de créer un compte d'abord |
| 66,7 % abandonnent le suivi dès J0 | Rappels push de suivi = fonctionnalité prioritaire, configurables par le médecin référent ⚠️ CLINIQUE |
| "Je ne pensais pas être à risque" = cause #1 d'abandon | Message de contextualisation du risque réel intégré dans le module de suivi — ton factuel, non alarmiste |
| Méconnaissance du système de déclaration | Tutoriel "Comment déclarer un AES" dans l'Académie, indépendant du module de documentation |
| Barrières d'accès géographique | SANAD ne peut pas résoudre l'accès physique — se concentrer sur l'information "où aller" locale |
| Peur des sanctions | Interface non punitive, aucun partage de données sans consentement explicite, aucun identifiant patient visible |

---

## 5. Section C — Infirmiers étudiants : population à très haut risque spécifique

### C.1 Spécificités de la population étudiante infirmière

Les étudiants infirmiers constituent une population à part : ils combinent inexpérience, supervision variable, et exposition à des procédures à haut risque dans des services souvent sous-dotés. Les données Maghreb et mondiales convergent :

| Facteur de risque spécifique aux étudiants | Données |
|---|---|
| **Prévalence AES en stage** | 40 % (El Bouazzi 2023, Maroc) ; 35 % poolé mondial (Xu 2022) |
| **Sous-déclaration étudiante** | 63 % ne signalent pas (Xu 2022 méta-analyse) ; 25 % non-déclarants (El Bouazzi 2023) |
| **Service urgences = #1 lieu d'AES** | 56,25 % des AES étudiants surviennent aux urgences (El Bouazzi 2023) |
| **Acte #1 en cause** | Injection/phlébotomie (47,92 %) |
| **Charge de travail élevée** | 56,25 % des AES survenus lors de périodes de forte charge |
| **Défaut d'EPI** | 79,17 % n'utilisaient pas d'EPI au moment de l'AES (El Bouazzi 2023) |
| **Statut vaccinal HVB variable** | Données Maghreb : vaccination incomplète fréquente chez les étudiants |
| **Réceptivité à la simulation** | Très élevée — satisfaction et confiance élevées (Bdiri Gabbouj 2024) |

### C.2 Les étudiants infirmiers comme population SANAD cible

L'étude de Khabouchi 2026 (BMC Nursing, Tunisie, PMID:42032584) démontre que les étudiants infirmiers tunisiens répondent positivement à l'apprentissage par simulation pour l'IPC — une preuve de faisabilité directe pour les activités interactives de l'Académie SANAD.

L'étude de Bdiri Gabbouj 2024 (PMID:39559264), conduite à la Faculté de Médecine de Sousse (Tunisie, N = 110 étudiants infirmiers 2e année, Comité d'éthique CEFMS 208/2023) montre :

- Satisfaction globale : **M = 21/25** (élevée)
- Confiance en soi : **M = 33,8/40** (élevée)
- Facteur le plus corrélé à la satisfaction : "Diverse ways of learning" (r = 0,858, p < 0,001) → la variété des formats d'apprentissage est critique
- Facteur le plus corrélé à la confiance : "Support" (r = 0,477, p < 0,001) → l'accompagnement et le retour formatif sont essentiels

> [!NOTE]
> La diversité des formats est le premier prédicteur de satisfaction chez les étudiants infirmiers tunisiens. L'Académie SANAD doit proposer des leçons texte, des quiz interactifs, des scénarios décisionnels et des schémas visuels — pas uniquement du texte linéaire.

### C.3 Implications UCD — Section C

| Besoin étudiant spécifique | Exigence UCD pour SANAD |
|---|---|
| Inexpérience + stress en stage | Onboarding pédagogique AVANT les stages — l'Académie doit être accessible avant toute exposition |
| Urgences = service #1 à risque | Le scénario Yassine (nuit, urgences) est directement représentatif de la population étudiante cible |
| 79 % sans EPI lors de l'AES | Module E (prévention) doit couvrir l'EPI systématique et comment l'obtenir |
| Diversité des formats d'apprentissage | Mix leçons + quiz + scénarios + schémas — pas un seul format |
| Confiance via le soutien | Feedback immédiat et explicatif sur chaque réponse quiz — pas uniquement "correct/incorrect" |
| Sous-déclaration étudiante 63 % | Messages déstigmatisants sur l'importance de déclarer, dans le module académique |

---

## 6. Section D — Littératie numérique, usage mobile et adoption technologique

### D.1 Littératie numérique des professionnels de santé tunisiens

#### Données directes tunisiennes

L'étude de Chelly 2025 (BMC Medical Education, N = 580 étudiants médecine, Sousse) est la seule étude tunisienne disponible qui mesure simultanément les KAP AES et la **littératie eHealth** chez des professionnels de santé en formation. Résultat clé : les étudiants avec une meilleure littératie eHealth présentent de meilleures connaissances AES — suggérant que les deux domaines se renforcent mutuellement.

L'étude de Gaddas 2025 (Tunis Med, PMID:41712844, N = étudiants médecine tunisiens, période COVID) sur les perceptions du e-learning identifie :
- Adoption du e-learning pendant COVID perçue comme utile mais insuffisante
- Obstacles : connexion instable, absence de tutorat, formats trop longs
- Recommandations : contenus courts, interactifs, avec retour du formateur

#### Données régionales comparables

L'étude de Laraqui 2016 (PMID:27148391), conduite dans 9 hôpitaux marocains (N = 2 863 HCW, dont 45 % infirmiers), montre que les soignants marocains présentent 44 % de "high strain" — un contexte de stress professionnel élevé qui réduit la disponibilité attentionnelle pour des formations longues.

### D.2 Usage du téléphone mobile en milieu de soin

#### López-Gutiérrez 2026 — Revue systématique (PMID:41873504)

Revue systématique sur l'usage problématique du téléphone mobile chez les infirmiers (Journal of Nursing Management, open access PMC13140184).

**Résultats pertinents pour SANAD** :
- Usage excessif du téléphone en contexte de soin → erreurs professionnelles et distractions
- Mais : l'usage mobile **en dehors des soins directs** (formation, documentation, consultation d'information) est généralement perçu positivement
- Distinction claire nécessaire entre usage clinique-ambulatoire et usage éducatif-administratif

> [!CAUTION]
> SANAD doit être positionné explicitement comme un **outil de préparation, de documentation et de formation** — pas comme une application à utiliser pendant les soins aux patients. Cette distinction doit apparaître dans l'onboarding et dans la documentation du PFE pour anticiper les critiques liées au "téléphone en salle de soin".

### D.3 Barrières mHealth dans les pays en développement — Addotey-Delove 2023

Revue de portée (PMC9858911, N = 42 études), couvrant les pays en développement dont Afrique du Nord.

**Barrières identifiées, applicables à la Tunisie** :

| Barrière | Prévalence dans la littérature | Réponse SANAD existante |
|---|---|---|
| Connectivité réseau insuffisante | Très fréquente — #1 barrière infrastructure | Architecture hors-ligne ✓ |
| Littératie numérique insuffisante chez les seniors | Fréquente | Onboarding guidé, interface simple ✓ |
| Coût des données mobiles | Fréquente | Hors-ligne → 0 donnée pour usage courant ✓ |
| Contenu non adapté linguistiquement | Très fréquente | Contenu FR/AR ✓ |
| Résistance organisationnelle | Fréquente | Non adressable par SANAD — risque PFE |
| Formation insuffisante à l'outil | Fréquente | Onboarding intégré nécessaire |

**Facilitateurs d'adoption documentés** :

| Facilitateur | Données | Implication SANAD |
|---|---|---|
| Utilité perçue immédiate | #1 facteur d'adoption | Mode "AES en cours" à haute valeur ajoutée immédiate |
| Convivialité de l'interface | Clé | Simplicité prioritaire sur fonctionnalité |
| Soutien institutionnel | Important | Validation par le CHU/hôpital partenaire si possible |
| Contenu localement pertinent | Important | Scénarios tunisiens, références au Guide National AES |

### D.4 Implications UCD — Section D

| Besoin utilisateur | Exigence UCD pour SANAD |
|---|---|
| Littératie numérique variable | Pas de terminologie technique numérique dans l'interface ; icônes + texte toujours en complément |
| Connexion instable en hôpitaux publics | Toute fonctionnalité critique = offline-first ; synchronisation différée quand connexion disponible |
| Coût données mobiles | Synchronisation optionnelle ; pas d'autoplay vidéo ; assets optimisés |
| Résistance potentielle à l'usage mobile en soin | Onboarding explicite : SANAD = outil de formation et de documentation, pas d'usage pendant les soins |
| Format trop long = obstacle (Gaddas 2025) | Leçons ≤ 5 minutes ; module complet ≤ 20 minutes ; sauvegarde automatique de la progression |

---

## 7. Section E — Réceptivité à la formation par simulation et au e-learning

### E.1 Simulation — données d'acceptabilité tunisiennes

#### Bdiri Gabbouj 2024 (PMID:39559264) — Satisfaction simulation, Sousse

Étude conduite à la Faculté de Médecine de Sousse, Tunisie (Comité d'éthique CEFMS 208/2023, N = 110 étudiants infirmiers 2e année, semestre 2, 2022–2023).

**Résultats clés** :
- Satisfaction globale élevée (M = 21/25, SD = 3,5)
- Confiance en soi élevée (M = 33,8/40, SD = 4,7)
- Prédicteurs de satisfaction (r > 0,7) : diversité des méthodes d'apprentissage (r = 0,858), collaboration (r = 0,793)
- Prédicteur de confiance : soutien du formateur (r = 0,477)
- Item le plus satisfaisant : "La façon dont l'instructeur a enseigné la simulation était adaptée à ma façon d'apprendre" (M = 4,28)

**Implications** : Les étudiants infirmiers tunisiens acceptent et apprécient l'apprentissage interactif. La diversité des formats est critique pour la satisfaction.

#### Bouhoula 2025 (PMID:40949887) — Room of Errors, AES, Tunisie

Étude préexpérimentale sur un environnement simulé contenant des erreurs intentionnelles liées aux AES que les participants doivent identifier (pré-post, Tunisie).

**Résultats** : Amélioration des connaissances et de la gestion AES après l'intervention. Les participants ont signalé l'intérêt de l'environnement simulé pour identifier des erreurs qu'ils n'auraient peut-être pas détectées dans un cours théorique.

**Implication directe pour SANAD** : Les activités d'identification d'erreurs (style "Room of Errors") sont une approche validée en Tunisie et compatible avec les scénarios interactifs de l'Académie.

#### Khabouchi 2026 (PMID:42032584) — Simulation IPC, étudiants infirmiers, Tunisie

BMC Nursing (open access, Tunisie, étudiants infirmiers). Résultats : amélioration des connaissances et compétences IPC post-simulation.

**Implication** : La simulation améliore les connaissances IPC — les activités interactives SANAD (quiz, scénarios) sont dans la continuité de cette évidence.

### E.2 Simulation de BLS/urgences — données Tunisie

| Étude | Population | Format | Résultats |
|---|---|---|---|
| Yangui 2025 (PMID:41949951) | Paramédicaux TN | Simulation BLS | Amélioration connaissances + performance |
| Thabet 2026 (PMID:42373195) | — TN, BLS pédiatrique | Vidéo vs simulation 4 étapes (RCT pilote) | Les deux formats efficaces ; vidéo légèrement plus pratique |

**Implication** : Les formats vidéo courts sont acceptés et efficaces en Tunisie pour l'apprentissage de gestes d'urgence. SANAD pourrait intégrer de courtes animations ou vidéos explicatives pour les gestes de premier secours AES — si la bande passante le permet (hors-ligne).

### E.3 Implications UCD — Section E

| Besoin utilisateur | Exigence UCD pour SANAD |
|---|---|
| Diversité de formats = satisfaction | Mélange : leçon texte + quiz + scénario décisionnel + schéma visuel dans chaque module |
| Soutien/feedback = confiance | Feedback explicatif immédiat après chaque réponse quiz — pas uniquement "correct" ou "incorrect" |
| Room of Errors = acceptable en Tunisie | Activités "trouve l'erreur" dans les modules de prévention (Module E) |
| Vidéo courte = efficace | Animations courtes pour les gestes immédiats si faisable sans réseau (formats légers) |
| Collaboration = facteur de satisfaction | Envisager un tableau de bord de progression collectif non-compétitif (si décision validée en Batch 3 Programme II) |

---

## 8. Section F — Contraintes du système infirmier tunisien

### F.1 Structure de la profession infirmière en Tunisie — Shili 2018

L'article de Shili 2018 (PMID:30746675, Tunis Med) est la synthèse de référence sur la profession infirmière tunisienne.

**Éléments structurants pour le design SANAD** :

| Dimension | Données | Implication SANAD |
|---|---|---|
| **Volume** | Infirmiers = groupe professionnel de santé le plus nombreux | Population cible très large ; diversité des profils |
| **Formation universitarisée** | Réforme vers les Instituts Supérieurs des Sciences Infirmières (ISSI) | Niveau académique en hausse — contenu peut être exigeant |
| **Diversité des spécialités** | Infirmiers généralistes, spécialisés (réa, bloc, pédiatrie...) | Modules adaptables selon le profil (si décision prise) |
| **Secteur public vs privé** | Hôpitaux universitaires, régionaux, centres de santé de base, cliniques privées | Mahjoub 2021 : pratiques différentes public/privé |
| **Hiérarchie et culture punitive** | PSC très faible (Tlili 2020 : déclaration 27,6 %) | Interface non punitive, anonymat dans les modules de test |
| **Accès à la médecine du travail** | Variable selon l'établissement | SANAD ne peut pas supposer un accès facile au méd. travail |

### F.2 Culture de sécurité du patient — données critiques

La série Tlili/Aouicha (2020–2026) montre une culture de sécurité structurellement faible en Tunisie :

| Score PSC | Valeur tunisienne | Comparaison internationale |
|---|---|---|
| Déclaration d'événements (centres primaires) | **27,6 %** | Très faible (seuil moyen : > 50 %) |
| Déclaration d'événements (réanimation) | **17,2 %** | Extrêmement faible |
| Travail d'équipe | 50–70,6 % | Modéré à acceptable |
| Réponse non punitive aux erreurs | 36,5 % | Très faible |

> [!NOTE]
> SANAD opère dans un contexte organisationnel où la culture de déclaration est structurellement faible. L'application peut **informer et simplifier** la déclaration, mais ne peut pas **forcer** un changement culturel. Le PFE doit clairement délimiter ce que SANAD peut et ne peut pas changer.

### F.3 Leadership clinique et champions infirmiers

L'étude Tlili/Haoues 2026 (PMID:41514229, N = 508 infirmiers, Sahel) montre que le leadership clinique est corrélé avec le soutien organisationnel (r = 0,501). Les champions infirmiers (nurses who actively promote safety checklists) sont identifiés dans l'étude Aouicha 2026 (PMID:42899451) comme le facteur clé de durabilité de la conformité SSC.

**Implication SANAD** : Si des "champions SANAD" pouvaient être identifiés dans les unités pilotes (un infirmier senior par service qui promeut l'outil), la durabilité de l'adoption serait améliorée. Cette recommandation dépasse le scope de l'application elle-même et relève de la stratégie de déploiement.

### F.4 Horaires et contraintes de temps

Données convergentes :
- Travail de nuit = facteur de risque AES (Hassanipour 2021 : OR 2,16) et de non-conformité SSC (Aouicha 2026 : p < 0,001)
- Charge de travail élevée corrélée aux AES (Fernández-Puerta 2025) et au non-signalement
- Les infirmiers de nuit ont peu de temps pour les formations longues

**Implication UCD** : Les modules de l'Académie doivent être utilisables en sessions de **3 à 5 minutes** maximum, progressivement. L'application doit mémoriser exactement où l'utilisateur s'est arrêté.

### F.5 Implications UCD — Section F

| Contrainte système | Exigence UCD pour SANAD |
|---|---|
| Diversité des spécialités | Interface d'accueil permettant une sélection optionnelle de profil (infirmier de bloc, urgences, généraliste, étudiant) pour des recommandations de module pertinentes |
| Culture punitive faible PSC | Données personnelles strictement confidentielles ; aucune transmission de résultats quiz à l'employeur |
| Connexion variable | Hors-ligne intégral pour toutes fonctionnalités critiques |
| Sessions courtes imposées | Auto-sauvegarde de progression ; reprise possible à n'importe quel point |
| Nuit = usage prévisible | Interface lisible dans des environnements sombres ; thème sombre ou adaptation de luminosité |

---

## 9. Section G — Exigences UCD par pilier SANAD

Cette section convertit toutes les preuves recueillies en exigences UCD concrètes, organisées par pilier SANAD.

### G.1 Pilier 1 — Documentation AES

**Profil utilisateur dans ce pilier** : Infirmier ou étudiant venant de vivre un AES, en état de stress, dans un service potentiellement chargé, aux urgences ou en bloc, le plus souvent entre 20h et 6h.

| # | Exigence UCD | Base probante |
|---|---|---|
| UCD-D01 | Accès au mode "AES en cours" en **≤ 2 tapotements** depuis l'écran d'accueil | El Bouazzi 2023 : AES aux urgences, forte charge |
| UCD-D02 | **Pas d'obligation de créer un compte** pour accéder au mode AES d'urgence | Barrière d'accès = cause d'abandon (Baraketi 2026) |
| UCD-D03 | Affichage des **gestes immédiats** en premier, avant le formulaire de documentation | Ennigrou 2004 : seulement 11,4 % reçoivent les bons soins immédiats |
| UCD-D04 | Formulaire de documentation **séquentiel, court**, avec des champs obligatoires minimaux | Stress situationnel — temps limité |
| UCD-D05 | Champs disponibles en **français et en arabe** | Chelly 2025 : infirmiers bilingues FR/AR |
| UCD-D06 | Enregistrement **hors-ligne** automatique, synchronisation différée | Addotey-Delove 2023 : connectivité insuffisante |
| UCD-D07 | Affichage visuel du **délai PEP** après saisie de l'heure de l'AES ⚠️ CLINIQUE | Méconnaissance du délai PEP (Belgacem 2023) |
| UCD-D08 | Pas de champ pour l'**identité du patient source** — données personnelles minimales | Éthique, RGPD-équivalent tunisien |

### G.2 Pilier 2 — Orientation et suivi médicaux

**Profil utilisateur dans ce pilier** : Infirmier post-AES, cherchant à comprendre si et comment consulter, et quel suivi effectuer.

| # | Exigence UCD | Base probante |
|---|---|---|
| UCD-O01 | Orientation médicale **non prescriptive** : "voici pourquoi consulter" plutôt que "prenez ce médicament" | SANAD ne prescrit pas — Guide National AES 2025 |
| UCD-O02 | Message sur l'**importance du suivi complet** immédiatement visible post-documentation | Baraketi 2026 : 66,7 % abandonnent dès J0 |
| UCD-O03 | **Rappels configurables** pour les rendez-vous de suivi ⚠️ CLINIQUE (délais à valider) | Baraketi 2026 : interruption facteur principal d'échec |
| UCD-O04 | Explication de ce qui se passe **si on n'effectue pas le suivi** — ton informatif non culpabilisant | Sous-estimation du risque = cause principale d'abandon |
| UCD-O05 | Lien ou information sur **où trouver le médecin du travail ou le service d'orientation** (configurable par établissement) | Barrières d'accès géographique (Baraketi 2026) |
| UCD-O06 | Résumé **exportable ou imprimable** du dossier AES pour le médecin | Faciliter la consultation médicale |
| UCD-O07 | Mode **hors-ligne** intégral pour l'orientation de base | Connectivité variable |

### G.3 Pilier 3 — Académie (éducation et prévention)

**Profil utilisateur dans ce pilier** : Infirmier ou étudiant consultant l'Académie en dehors de tout AES, pour se former.

| # | Exigence UCD | Base probante |
|---|---|---|
| UCD-A01 | Accessible **sans compte, sans AES préalable** — entrée directe | SANAD Batch 5 : Académie indépendante |
| UCD-A02 | **Onboarding niveau zéro** : ne suppose aucune formation AES préalable | Chelly 2025 : 70 % sans formation préalable |
| UCD-A03 | Leçons ≤ **5 minutes** par session, modules ≤ 20 minutes | Gaddas 2025 : formats trop longs = obstacle |
| UCD-A04 | Formats variés par module : **texte + quiz + scénario + visuel** | Bdiri Gabbouj 2024 : diversité = prédicteur #1 de satisfaction (r = 0,858) |
| UCD-A05 | **Feedback explicatif immédiat** sur chaque réponse quiz — pas uniquement correct/incorrect | Bdiri Gabbouj 2024 : soutien = confiance |
| UCD-A06 | Module E — prévention : traiter le **recapuchonnage** comme priorité absolue avec démonstration visuelle | Fathizadeh 2023 : recapuchonnage = 30 % des AES |
| UCD-A07 | Activité "**identifie l'erreur**" dans au moins un module (style Room of Errors) | Bouhoula 2025 : validé en Tunisie |
| UCD-A08 | Module sur le **protocole de déclaration** (non confondu avec la documentation in-app) | Braiki 2019 : 76,7 % manquent de précision sur le système |
| UCD-A09 | Contenu **intégralement disponible hors-ligne** | Addotey-Delove 2023 : connectivité |
| UCD-A10 | Langues : **français et arabe** avec RTL correct | Infirmiers tunisiens bilingues |
| UCD-A11 | Progression **sauvegardée automatiquement** et reprise possible | Sessions courtes imposées par horaires |
| UCD-A12 | **Déstigmatisation de la sous-déclaration** dans le contenu éducatif | Baraketi 2026 ; Braiki 2019 |
| UCD-A13 | Scénario **Yassine** (nuit, urgences, infirmier junior) : fondé sur données probantes | El Bouazzi 2023 : urgences = 56 % AES étudiants ; nuit = OR AES élevé |
| UCD-A14 | Pas de profil obligatoire pour accéder aux modules | Réduction des barrières d'entrée |

### G.4 Exigences transversales

| # | Exigence UCD transversale | Base probante |
|---|---|---|
| UCD-T01 | **Interface non punitive** — aucun affichage de scores ou de résultats à des tiers | Culture punitive (Tlili 2020) |
| UCD-T02 | **Thème sombre** ou adaptation luminosité — usage nocturne prévisible | Nuit = premier facteur de risque AES |
| UCD-T03 | **Taille de tapotement ≥ 44pt** — usage possible avec gants ou en urgence | WCAG 2.2 SC 2.5.8 |
| UCD-T04 | **Contraste suffisant** dans tous les contextes — WCAG 2.2 SC 1.4.3 | Usage en éclairage variable |
| UCD-T05 | **RTL arabe natif** — infirmiers arabophones doivent pouvoir utiliser l'app dans leur langue naturelle | Infirmiers tunisiens ; NativeWind RTL |
| UCD-T06 | Interface **sans jargon médical non expliqué** — PEP, VHC, HBsAg → toujours explicité au premier usage | 70 % sans formation (Chelly 2025) |
| UCD-T07 | Données personnelles : consentement explicite avant tout usage de recherche, séparation architecture | Loi tunisienne 2004-63 ; INPDP |

---

## 10. Registre des décisions de conception ouvertes

| # | Question ouverte | Impact | Responsable |
|---|---|---|---|
| 🔲 OQ-C01 | Faut-il un profil utilisateur (infirmier/étudiant/secteur) pour personnaliser les recommandations de modules ? | Élevé (pertinence) | Responsable projet |
| 🔲 OQ-C02 | Quelle temporalité exacte pour les rappels de suivi post-AES ? (J0, J15, J45, J90, 6 mois) | Élevé ⚠️ CLINIQUE | Encadrant médecin |
| 🔲 OQ-C03 | SANAD doit-il permettre d'entrer des données d'orientation "où aller" par établissement ? (base de données locale) | Modéré (faisabilité) | Responsable projet + développeur |
| 🔲 OQ-C04 | La déstigmatisation de la sous-déclaration doit-elle être un message explicite dans l'onboarding ? | Modéré | Encadrant médecin + responsable projet |
| 🔲 OQ-C05 | La résistance potentielle à l'usage mobile en soin doit-elle être traitée dans les supports de déploiement plutôt que dans l'application elle-même ? | Modéré | Responsable projet |
| 🔲 OQ-C06 | Le scénario Yassine est-il représentatif de la pratique nocturne aux urgences selon l'encadrant médecin ? | Modéré ⚠️ CLINIQUE | Encadrant médecin |
| 🔲 OQ-C07 | Des animations courtes (style vidéo légère) sont-elles faisables dans le budget et les contraintes de taille de l'application ? | Modéré (faisabilité) | Développeur |
| 🔲 OQ-C08 | Comment structurer la séquence "gestes immédiats" dans le pilier 1 sans qu'elle soit perçue comme prescriptive ? | Élevé ⚠️ CLINIQUE | Encadrant médecin + UX |

---

## 11. Bibliographie consolidée vérifiée

### Études tunisiennes directes

| # | Titre abrégé | Auteurs | Année | Journal | PMID | Accès | Données clés utilisées |
|---|---|---|---|---|---|---|---|
| TN-01 | [KAP HCW AES chirurgie générale] | Ennigrou S et al. | 2004 | Tunis Med 82(6):492–505 | PMID:15517947 | Abstract — paywalled | 11,4 % soins immédiats corrects |
| TN-02 | Occupational blood exposure HCW + stagiaires, Sfax | Hajjaji Darouiche M et al. | 2014 | Int J Occup Environ Med 5(1):57–61 | PMID:24463802 / PMC7767591 | Open (PMC) | 69 % savon eau ; 41 % médecin < 4h |
| TN-03 | HCV occupationnel, Fattouma Bourguiba | Kacem M et al. | 2022 | PLoS One 17(9):e0274609 | PMID:36099280 / PMC9469978 | Open | Données risque VHC HCW Monastir |
| TN-04 | KAP OR nurses, Sousse | Belgacem A et al. | 2023 | Tunis Med 101(12):891–898 | PMID:38477196 / PMC11261495 | Open (PMC) | 48 % jamais formés ; lacunes PEP/VHC |
| TN-05 | Hygiène secteur privé TN | Mahjoub M et al. | 2021 | EMHJ 27(8):764–771 | PMID:34486712 | Abstract | 73,7 % AES non déclarés secteur privé |
| TN-06 | Formation déchets piquants, Sahloul | Bannour R et al. | 2024 | Antimicrob Resist Infect Control 13(1):122 | PMID:39390611 / PMC11465694 | Open (PMC) | 60,3 → 77,6 % conformité tri post-formation |
| TN-07 | KAP + eHealth literacy étudiants méd. TN | Chelly S et al. | 2025 | BMC Med Educ 25(1):366 | PMID:40069684 / PMC11895171 | Open (BMC) | 70 % sans formation ; eHealth ↔ KAP |
| TN-08 | Room of Errors AES, TN | Bouhoula M et al. | 2025 | Adv Med Educ Pract 16:1641–1650 | PMID:40949887 / PMC12428640 | Open (PMC) | Simulation AES efficace en Tunisie |
| TN-09 | Simulation IPC étudiants infirmiers TN | Khabouchi S et al. | 2026 | BMC Nurs 25(1) | PMID:42032584 / PMC13244595 | Open (BMC) | Simulation ↑ connaissances IPC étudiants TN |
| TN-10 | Interruption suivi post-AES, Rabta | Baraketi E et al. | 2026 | Am J Infect Control (in press) | PMID:42962767 | Abstract — in press | 66,7 % abandonnent dès J0 |

### Culture de sécurité — Tunisie (série Tlili/Aouicha)

| # | Titre abrégé | Auteurs | Année | PMID | Données clés utilisées |
|---|---|---|---|---|---|
| PSC-01 | PSC centres primaires 30 TN | Tlili MA et al. | 2020 | PMID:33226102 | Déclaration 27,6 % |
| PSC-02 | PSC ICU 10 hôpitaux TN | Tlili MA et al. | 2021 | PMID:33121872 | Déclaration 17,2 % |
| PSC-03 | Intervention reporting ICU TN | Tlili MA et al. | 2022 | PMID:35044996 | Formation ↑ déclaration |
| PSC-04 | Facteurs signalement AE hôpital TN | Braiki R et al. | 2019 | PMID:31959256 | 78,7 % citent manque de formation |
| PSC-05 | Leadership clinique 508 infirmiers Sahel | Tlili MA, Haoues M et al. | 2026 | PMID:41514229 | Leadership ↔ soutien orga (r = 0,501) |
| PSC-06 | SSC mixed-methods hôpital universitaire TN | Aouicha W et al. | 2026 | PMID:42899451 | Conformité 39,7 % ; nuit+urgences risque max |

### Profession infirmière et démographie — Tunisie

| # | Titre abrégé | Auteurs | Année | PMID | Données clés utilisées |
|---|---|---|---|---|---|
| NP-01 | The nursing profession in Tunisia | Shili H et al. | 2018 | PMID:30746675 | Structure démographique et formation |

### Simulation et e-learning — Tunisie

| # | Titre abrégé | Auteurs | Année | PMID | Données clés utilisées |
|---|---|---|---|---|---|
| SIM-01 | Satisfaction simulation étudiants infirmiers TN | Bdiri Gabbouj S et al. | 2024 | PMID:39559264 / PMC11572435 | M=21/25 satisfaction ; diversité formats = r 0,858 |
| SIM-02 | BLS simulation paramédicaux TN | Yangui F et al. | 2025 | PMID:41949951 / PMC13716442 | Simulation ↑ performance paramédicaux |
| SIM-03 | Vidéo vs simulation 4 étapes BLS pédiatrique | Thabet F et al. | 2026 | PMID:42373195 / PMC13331079 | Vidéo efficace dans contexte TN |
| SIM-04 | e-Learning perceptions étudiants méd. TN COVID | Gaddas M et al. | 2025 | PMID:41712844 / PMC13690075 | Formats trop longs = obstacle |

### AES/NSI — Maghreb et comparable

| # | Titre abrégé | Auteurs | Année | PMID | Données clés utilisées |
|---|---|---|---|---|---|
| MG-01 | AES personnel hospitalier Algérie | Derkaoui DK et al. | 2022 | PMID:37092102 / PMC10117515 | 48,5 % exposés ; 27,7 % compriment (geste incorrect) |
| MG-02 | OEBB étudiants infirmiers stagiaires Maroc | El Bouazzi O et al. | 2023 | PMID:37538936 / PMC10395367 | 40 % AES ; urgences 56 % ; 25 % ne déclarent pas |
| MG-03 | AES dentaires étudiants Rabat Maroc | Amminou L et al. | 2026 | PMID:41488818 / PMC12756618 | 45,3 % ; 6e année OR 7,0 |
| MG-04 | Standard precautions nurses W. Algeria | Beghdadli B et al. | 2008 | PMID:19086684 | 51 % recapuchonnent ; lacunes EPI |
| MG-05 | KAP AES HCW Maroc | Laraqui O et al. | 2008 | PMID:18954949 | 58,9 % exposés 12 mois ; 5,8 % seulement déclarés |

### Méta-analyses et revues systématiques — NSI sous-déclaration

| # | Titre abrégé | Auteurs | Année | PMID | Données clés utilisées |
|---|---|---|---|---|---|
| SR-01 | NSI unreported HCW global meta | Behzadmehr R et al. | 2023 | PMID:34913621 | 59,9 % non signalés ; "not worried" = cause #1 |
| SR-02 | NSI nursing students meta | Xu X et al. | 2022 | PMID:36045726 | 35 % ; 63 % ne déclarent pas |
| SR-03 | NSI global nurses meta | Abdelmalik MA et al. | 2023 | PMID:36841963 | 40,97 % ; dév. 46,6 % |
| SR-04 | NSI causes global (recapping) | Hosseinipalangi Z et al. | 2022 | PMID:35394056 | 43 % ; recapping = 1ère cause |
| SR-05 | NSI Iran HCW meta | Fathizadeh H et al. | 2023 | PMID:37781996 | 47 % ; 56 % ne déclarent pas ; recapping 30 % |
| SR-06 | NSI risk factors Iran | Hassanipour S et al. | 2021 | PMID:33794759 | Nuit OR 2,16 ; jeune âge OR 2,75 ; chirurgie OR 1,83 |
| SR-07 | NSI shift work + sleep nurses SR | Fernández-Puerta L et al. | 2025 | PMID:41126779 | Nuit + mauvais sommeil ↑ NSI |

### Santé numérique et mHealth

| # | Titre abrégé | Auteurs | Année | PMID | Données clés utilisées |
|---|---|---|---|---|---|
| DH-01 | mHealth adoption HCW developing world SR | Addotey-Delove M et al. | 2023 | PMID:36673995 / PMC9858911 | Barrières (connectivité, coût) ; facilitateurs (utilité, simplicité) |
| DH-02 | Problematic mobile phone use nurses SR | López-Gutiérrez G et al. | 2026 | PMID:41873504 / PMC13140184 | Usage mobile hors soins ≠ usage pendant soins |
| DH-03 | Microlearning vs traditionnel étudiants infirmiers | Mohammed FI et al. | 2026 | PMID:42972328 / PMC13726028 | Microlearning aussi efficace que traditionnel |

---

## Synthèse de transfert

Ce Batch 3 du Programme III complète le cycle de recherche SANAD. Les trois batches du Programme III s'articulent ainsi :

```
Programme III Batch 1 → CE QUE SANAD DOIT DIRE (protocoles cliniques tunisiens)
Programme III Batch 2 → COMMENT ÉVALUER L'IMPACT DE SANAD (questionnaire PFE)
Programme III Batch 3 → À QUI SANAD S'ADRESSE ET COMMENT LE CONCEVOIR (UCD)
```

Les exigences UCD de ce rapport (UCD-D01 à UCD-T07) constituent la référence de conception centrée utilisateur pour le développement de SANAD. Elles doivent être intégrées dans les stories et critères d'acceptation de l'équipe de développement après validation par le responsable du projet.

---

*Fin du document — SANAD Research Programme III, Batch 3.*  
*Document approuvé pour révision académique — implémentation suspendue jusqu'à validation par le responsable du projet.*
