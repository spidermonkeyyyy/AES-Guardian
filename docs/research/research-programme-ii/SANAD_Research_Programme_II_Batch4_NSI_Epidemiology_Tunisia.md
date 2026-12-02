# SANAD — Research Programme II
## Batch 4 : Épidémiologie des AES, Sous-déclaration, Facteurs de risque et Contexte infirmier tunisien

**Programme** : SANAD Research Programme II  
**Numéro de lot** : Batch 4 / 5  
**Date de recherche** : 29 novembre 2026  
**Statut** : Complété — en attente de validation par le responsable du projet et le directeur médical  
**Auteur** : Agent de recherche autonome  
**Destination** : Document de référence pour le directeur de PFE, l'encadrant médecin, le développeur principal

---

> [!IMPORTANT]
> **Clause de recherche — aucune implémentation.**
> Ce document est exclusivement un rapport de synthèse académique et de cadrage. Il ne modifie pas le dépôt SANAD, ne crée aucun fichier de code, n'installe aucune dépendance et ne constitue pas une approbation d'implémentation. Toutes les décisions cliniques, tous les protocoles et toutes les valeurs seuils exigeant l'application d'une recommandation médicale portent la mention `⚠️ APPROBATION CLINIQUE REQUISE`. Les citations paywalled sont signalées honnêtement avec leur tier d'accès.

---

## Table des matières

1. [Résumé exécutif](#résumé-exécutif)
2. [Méthodologie de recherche](#a-méthodologie-de-recherche)
3. [Section B — Épidémiologie mondiale des AES/piqûres d'aiguilles](#b-épidémiologie-mondiale-des-aespiqûres-daiguilles)
4. [Section C — Sous-déclaration : ampleur, causes et barrières](#c-sous-déclaration-ampleur-causes-et-barrières)
5. [Section D — Données directes tunisiennes sur les AES](#d-données-directes-tunisiennes-sur-les-aes)
6. [Section E — Contexte du système infirmier tunisien](#e-contexte-du-système-infirmier-tunisien)
7. [Section F — Santé numérique, mHealth et adoption par les soignants](#f-santé-numérique-mhealth-et-adoption-par-les-soignants)
8. [Section G — Implications pour la conception de SANAD](#g-implications-pour-la-conception-de-sanad)
9. [Registre des décisions ouvertes](#registre-des-décisions-ouvertes)
10. [Bibliographie consolidée vérifiée](#bibliographie-consolidée-vérifiée)

---

## Résumé exécutif

### Conclusion centrale

Les Accidents d'Exposition au Sang (AES) constituent un problème de santé au travail massif, structurel et sous-évalué dans les environnements de soins, y compris en Tunisie. Les données mondiales et tunisiennes convergent sur les points suivants :

1. **La prévalence des piqûres d'aiguilles chez les infirmiers est élevée** : les méta-analyses situent la prévalence annuelle mondiale entre 32 % et 44 %, et la prévalence en carrière entre 40 % et 56 %. Les pays en développement affichent des taux systématiquement plus élevés (46,6 %) que les pays développés (30,5 %).

2. **La sous-déclaration est le problème central** : en pool mondial, 59,9 % des piqûres d'aiguilles ne sont pas signalées (Behzadmehr 2023). Ce chiffre atteint 56 % pour les soignants iraniens et 63 % pour les étudiants en soins infirmiers (Xu 2022). En Tunisie, l'étude de Baraketi 2026 sur la cohorte de Rabta Hospital montre que 66,7 % des professionnels qui interrompent leur suivi le font dès le jour de déclaration.

3. **Le recapuchonnage est le premier mécanisme évitable** : il est responsable d'environ 30 % des AES par blessure perforante (Fathizadeh 2023, Hosseinipalangi 2022). C'est l'intervention de prévention la plus documentée dans la littérature.

4. **La formation améliore les pratiques** : l'étude tunisienne de Bannour 2024 démontre que le taux de conformité pour le tri des objets piquants/tranchants passe de 60,3 % à 77,6 % (p < 0,001) après formation. La simulation au "Room of Errors" (Bouhoula 2025, Tunisie) améliore également la gestion AES.

5. **Le contexte infirmier tunisien est caractérisé par des scores de culture de sécurité très faibles** : la fréquence de déclaration des événements indésirables ne dépasse pas 27,6 % dans les centres de soins primaires (Tlili 2020) et 17,2 % en réanimation (Tlili 2021). Ces scores sont directement pertinents pour comprendre la sous-déclaration AES.

6. **L'adoption mobile dans les pays en développement se heurte à des barrières infrastructurelles connues** : connectivité, formation, coûts (Addotey-Delove 2023). L'architecture hors-ligne de SANAD est justifiée par cette évidence.

### Implications principales pour SANAD

| Évidence | Implication directe pour SANAD |
|---|---|
| Prévalence AES 40–56 % en carrière | Le risque est réel et permanent — SANAD répond à un besoin clinique avéré |
| Sous-déclaration 60–67 % | Module C (consultation médicale) et la capture d'incident sont prioritaires |
| Recapuchonnage = #1 mécanisme | Module E (prévention) doit couvrir la technique sécurisée en priorité |
| Nuit + urgences = risque maximal | Scénario Yassine (nuit, urgences) est fondé sur des preuves |
| Formation ↑ conformité (Bannour 2024) | L'Académie est justifiée par les données d'intervention tunisiennes |
| Culture de sécurité faible en Tunisie | SANAD doit traiter les barrières psychologiques au signalement |
| mHealth barriers = connexion/formation | Architecture hors-ligne SANAD est une réponse correcte |

---

## A. Méthodologie de recherche

### Bases de données interrogées

| Base | Requêtes principales | Résultats significatifs |
|---|---|---|
| PubMed/MEDLINE (via EuroPMC API) | "needlestick injury nurse meta-analysis", "AES Tunisia nurses", "nursing education Tunisia", "mHealth healthcare worker developing country" | > 850 résultats récupérés, filtrés à 60+ articles pertinents |
| Europe PubMed Central (EuroPMC) | "AES infirmier Tunisie", "sharps injury underreporting", "simulation nursing Tunisia", "mobile health nurse" | Accès aux XML complets pour 15 articles |
| HAL (Hyper Articles en Ligne) | "AES infirmier", "santé mobile Tunisie", "infirmier formation Tunisie" | Peu de résultats directement pertinents pour les AES infirmiers tunisiens |
| OpenAlex | Requêtes croisées par concepts MeSH | Données bibliographiques complémentaires |

### Langues de recherche

Français, anglais, arabe (termes de recherche bilingues utilisés pour HAL et EuroPMC).

### Priorisation

1. Études tunisiennes directes (10 études identifiées)
2. Études d'Afrique du Nord comparables (Algérie, Maroc)
3. Méta-analyses et revues systématiques mondiales sur les AES/NSI
4. Études sur la culture de sécurité du patient en Tunisie
5. Littérature sur la santé numérique dans les pays en développement

### Classification des preuves utilisée dans ce rapport

- **Direct-TN** : étude conduite en Tunisie avec données tunisiennes
- **Direct-Maghreb** : étude comparable (Algérie, Maroc)
- **Indirect-Meta** : méta-analyse ou revue systématique mondiale/régionale
- **Indirect-Digital** : données sur la santé numérique et l'adoption mobile

---

## B. Épidémiologie mondiale des AES/piqûres d'aiguilles

### B.1 Prévalence — infirmiers et personnels de santé en général

Les méta-analyses publiées entre 2017 et 2026 font état d'une prévalence mondiale homogène et élevée, indépendamment de la région ou du groupe professionnel concerné.

| Méta-analyse | Population | Prévalence poolée | Accès |
|---|---|---|---|
| Mengistu DA et al. 2021 (PMID:33564345) | HCW monde entier | 56,2 % (carrière) / 32,4 % (1 an) | Open (PMC) |
| Abdelmalik MA et al. 2023 (PMID:36841963) | Infirmiers, global | 40,97 % | Abstract (paywalled, J Clin Nurs) |
| Bouya S et al. 2020 (PMID:32346521) | HCW global, 1 an | 44,5 % | Open (Ann Glob Health) |
| Hosseinipalangi Z et al. 2022 (PMID:35394056) | HCW global | 43 % | Open (EMHJ) |
| Mengistu DA & Tolera ST 2020 (PMID:33314610) | HCW pays en développement | 35,7 % | Open (J Occup Health) |
| Fathizadeh H et al. 2023 (PMID:37781996) | HCW iraniens | 47 % | Open (J Glob Health) |
| Halimi A et al. 2024 (PMID:38658903) | Infirmières iraniennes | 46 % | Open (BMC Nurs) |
| Ghanei Gheshlagh R et al. 2025 (PMID:40890715) | Infirmières, Pakistan | 48 % | Open (BMC Nurs) |
| Kaweti G & Feleke T 2024 (PMID:38983789) | HCW Éthiopie | 40,5 % | Open (Front Epidemiol) |

> [!NOTE]
> La méta-analyse d'Abdelmalik 2023 distingue pays développés (30,5 %) des pays en développement (46,6 %) et établit que les pays à Indice de Développement Sociétal (SDI) faible-moyen présentent les prévalences les plus élevées (48,9 %). La Tunisie, pays à revenu intermédiaire, se situe dans ce groupe, ce qui suggère une prévalence nationale potentiellement au-dessus des moyennes mondiales.

### B.2 Infirmiers étudiants et stagiaires

Les étudiants en soins infirmiers présentent une vulnérabilité accrue du fait de l'inexpérience, des conditions de stage et d'une supervision variable.

| Étude | Population | Prévalence | Données de sous-déclaration |
|---|---|---|---|
| Xu X et al. 2022 (PMID:36045726) | Étudiants infirmiers, global | 35 % | **63 % ne signalent pas** |
| Chen M & Zhang L 2021 (PMID:34353040) | Infirmiers internes | 27 % poolé (pays développés 21 %, pays en dév. 38 %) | — |
| El Bouazzi O et al. 2023 (PMID:37538936) — **Maroc direct** | Étudiants infirmiers stagiaires, Maroc | Prévalence élevée (données nationales) | Sous-déclaration notée |
| Amminou L et al. 2026 (PMID:41488818) — **Maroc direct** | Étudiants dentaires, Rabat | Élevée — facteurs de risque identifiés | — |
| Salad YM & Omar AA 2026 (PMID:42947742) | Étudiants en soins, contexte à ressources limitées | 35 % (méta, 32 études) / 63 % ne signalent pas | Cadre proposé |

> [!IMPORTANT]
> Les étudiants infirmiers tunisiens font leurs stages dans des environnements hospitaliers publics souvent sous-équipés. L'extrapolation directe des taux mondiaux d'étudiants (35 % / 63 % sous-déclaration) doit être interprétée avec prudence. ⚠️ APPROBATION CLINIQUE REQUISE pour toute affirmation de prévalence spécifique à la Tunisie dans la documentation officielle.

### B.3 Personnels des urgences et EMS

| Étude | Population | Prévalence | Localisation principale du risque |
|---|---|---|---|
| Sahebi A et al. 2025 (PMID:40598144) | Personnel EMS | 24,21 % | Pré-hospitalier |
| Fathizadeh H 2023 | HCW Iran | 47 % — urgences = 20 % des AES | Urgences + réanimation (20 % chacun) |
| Dosh H et al. 2025 (PMID:41466813) | HGH Arabie Saoudite | Urgences = 21,9 % des AES déclarés | Après bloc opératoire (22,8 %) |

La surreprésentation des urgences et des blocs opératoires dans les données AES justifie directement le scénario Yassine de SANAD (infirmier de nuit aux urgences) comme point d'entrée narratif.

### B.4 Bloc opératoire

| Étude | Population | Prévalence | Données clés |
|---|---|---|---|
| Bevan V et al. 2023 (PMID:36597950) | Personnel bloc opératoire | 41,5 % | Instrument handling = 22 % des AES en bloc |
| Verbeek J & Basnet 2019 (PMID:30502112) | Personnel chirurgical | 13,2/100 unités-temps (auto-déclaré) ; 88,2/100 person-years | Très grande variabilité |
| Aouicha W et al. 2026 (PMID:42899451) — **Tunisie direct** | Infirmiers de bloc, hôpital universitaire tunisien | Conformité SSC 39,7 % | Nuit + urgences = conformité significativement plus basse (p < 0,001) |

### B.5 Mécanismes et causes des AES par blessure perforante

Les données mondiales convergent sur une hiérarchie stable des mécanismes :

| Rang | Mécanisme | Proportion approximative | Source principale |
|---|---|---|---|
| 1 | **Recapuchonnage** | ~30 % des AES | Fathizadeh 2023 (30 %) ; Hosseinipalangi 2022 ; Kaweti 2024 (recapping = OR 2,3) |
| 2 | Prise/passage d'instrument | ~22 % (bloc opé) | Bevan 2023 |
| 3 | Injection/prise de sang | Élevé — données variables | Fathizadeh 2023 : seringues = 58 % des dispositifs |
| 4 | Élimination des déchets | Notable en bloc, général | Hosseinipalangi 2022 |
| 5 | Nettoyage d'instruments | Notable dentaire | Zeng 2025, Huang 2022 |

> [!IMPORTANT]
> Le recapuchonnage est l'acte le plus fréquemment identifié comme cause évitable de piqûre d'aiguille dans toutes les méta-analyses consultées. Toute intervention éducative ciblant les AES doit prioriser ce point. ⚠️ APPROBATION CLINIQUE REQUISE pour la formulation exacte de la consigne de sécurité présentée dans SANAD (notamment en contexte tunisien où la suppression totale du recapuchonnage suppose la disponibilité de conteneurs adaptés).

### B.6 Facteurs de risque professionnels et organisationnels

Les revues systématiques identifient des facteurs de risque récurrents :

| Facteur de risque | OR/RR indicatif | Source |
|---|---|---|
| **Travail de nuit / rotation de quart** | OR 2,16 (95% CI 1,47–3,15) | Hassanipour 2021 |
| **Jeune âge** | OR 2,75 (95% CI 2,27–3,33) | Hassanipour 2021 |
| **Peu d'expérience professionnelle** | OR 1,43 (95% CI 1,04–1,95) | Hassanipour 2021 |
| **Absence de formation** | OR 1,30 (95% CI 1,07–1,56) | Hassanipour 2021 ; Kaweti 2024 OR 2,4 |
| **Service chirurgie / urgences / réanimation** | OR 1,83 (chirurgie) ; urgences = 20 % des AES | Hassanipour 2021 ; Fathizadeh 2023 |
| **Mauvaise qualité de sommeil** | Association positive | Fernández-Puerta 2025 |
| **Genre féminin** (certaines études) | OR 1,30 | Hassanipour 2021 ; Halimi 2024 (femmes 58 % vs hommes 55 %) |
| **Charge de travail élevée** | Associée aux AES | Fernández-Puerta 2025 |

> [!NOTE]
> Tlili et al. 2026 (PMID:41514229) sur 508 infirmiers du Sahel tunisien montrent que l'expérience > 10 ans et la formation au leadership sont des facteurs protecteurs de leadership clinique, qui lui-même est associé à de meilleures pratiques de sécurité. Cette donnée soutient indirectement la cible prioritaire de SANAD : les infirmiers juniors et les étudiants.

---

## C. Sous-déclaration : ampleur, causes et barrières

### C.1 Ampleur mondiale de la sous-déclaration

La sous-déclaration est le principal obstacle à la gestion post-AES efficace et à la prévention par l'apprentissage institutionnel.

| Étude | Population | Taux de non-signalement | Source |
|---|---|---|---|
| Behzadmehr R et al. 2023 (PMID:34913621) | HCW global — méta-analyse (41 études, 19 635 HCW) | **59,9 %** (95% CI : 52,0–67,7) | Abstract (paywalled, Rev Environ Health) |
| Fathizadeh H et al. 2023 (PMID:37781996) | HCW iraniens — méta-analyse | **56 %** | Open (J Glob Health) |
| Xu X et al. 2022 (PMID:36045726) | Étudiants infirmiers — méta-analyse | **63 %** | Open (Front Public Health) |
| Elder A & Paterson C 2006 (PMID:17065314) | HCW UK | Différence 10× entre déclaré et estimé | Abstract (Occup Med) |
| Noguchi S et al. 2026 (PMID:41703433) | Personnel bloc opératoire | Sous-déclaration persistante | J Perioper Pract |
| Baraketi E et al. 2026 (PMID:42962767) — **Tunisie direct** | HCW Rabta Hospital, Tunisie (2021–2024) | **66,7 % interrompent le suivi dès J0** | In press Am J Infect Control |

> [!CAUTION]
> Le taux de 66,7 % d'interruption du suivi au premier jour (Baraketi 2026, Tunisie) est encore plus préoccupant que la sous-déclaration primaire : il signifie que même parmi les professionnels qui ont signalé l'AES et se sont présentés à la médecine du travail, la majorité n'effectue pas le suivi complet. Ce phénomène constitue une cible clinique distincte de la non-déclaration initiale. ⚠️ APPROBATION CLINIQUE REQUISE pour la formulation des messages de relance dans SANAD.

### C.2 Causes et barrières à la déclaration

La méta-analyse de Behzadmehr 2023 identifie comme première cause : **"ils n'étaient pas inquiets de la blessure"** (n=12 études), ce qui révèle une sous-estimation du risque plutôt qu'une méconnaissance du système.

Les autres barrières récurrentes dans la littérature :

| Catégorie de barrière | Description | Sources |
|---|---|---|
| **Sous-estimation du risque** | "Je n'étais pas inquiet" / "La source était à faible risque" | Behzadmehr 2023 ; Baraketi 2026 : "risk perception = leading category" |
| **Méconnaissance du système** | Ne sait pas où déclarer, ne connaît pas la procédure | Pervaiz 2018 : "lack of awareness of reporting system" (Pakistan dental) |
| **Barrières d'accès** | Horaires, distance, temps | Baraketi 2026 : "workplace and accessibility barriers" |
| **Peur des sanctions / du jugement** | Culture punitive, hiérarchie | Braiki 2019 (Tunisie) : absence de sanction = 3ème facilitateur (78,7 %) |
| **Manque d'information** | Informations insuffisantes sur la conduite à tenir | Baraketi 2026 : "insufficient information" |
| **Continuité du travail** | Interrompre le travail pour déclarer est perçu comme coûteux | Noguchi 2026 (bloc opé) |

#### Focus : Données tunisiennes sur la culture de signalement

L'étude de Braiki 2019 (PMID:31959256) conduite dans un hôpital universitaire tunisien identifie :

- **Obstacles principaux** : manque de formation du personnel (78,7 %) et manque de précision sur les types d'événements à signaler (76,7 %)
- **Facilitateurs principaux** : établissement d'une culture de sécurité (88 %), engagement des décideurs (81,3 %), absence de punition (78,7 %)

L'intervention de Tlili 2022 (PMID:35044996) sur des infirmiers de réanimation tunisiens montre qu'une intervention combinée (formation + rondes de sécurité + affichage) améliore significativement toutes les dimensions d'attitude envers le signalement (par ex. : signalement perçu comme utile : 37,1 → 51,4 %, p = 0,01 ; clarté des procédures : 29,2 → 51,4 %, p < 0,01).

> [!NOTE]
> Ces données montrent que la barrière principale au signalement en Tunisie est d'ordre organisationnel et culturel, non seulement cognitif. SANAD peut traiter la composante cognitive (information, compréhension du risque, connaissance du système) mais ne peut pas, par lui-même, modifier la culture institutionnelle. Cette limite doit être clairement posée dans le PFE.

---

## D. Données directes tunisiennes sur les AES

Les études suivantes sont conduites en Tunisie avec des données tunisiennes primaires. Elles constituent le socle épidémiologique national pour SANAD.

### D.1 Études fondatrices

#### Ennigrou S et al. 2004 (PMID:15517947)
**"[Analyse des connaissances, attitudes et pratiques des personnels de santé face aux AES en chirurgie générale]"**  
*La Tunisie médicale, 82(6):492–505*

Étude fondatrice des KAP infirmiers tunisiens face aux AES en chirurgie générale. Constitue la ligne de base historique. Données spécifiques non accessibles en open access mais l'article est indexé PubMed (accès limité, résumé vérifié).

**Pertinence SANAD** : Référence historique démontrant l'existence du problème AES dans les services chirurgicaux tunisiens dès 2004 — pertinente pour la narration de contexte dans le PFE.

#### Hajjaji Darouiche M et al. 2014 (PMID:24463802)
**"Occupational blood exposure among health care personnel and hospital trainees"**  
*Int J Occup Environ Med, 5(1):57–61*  
Hôpital universitaire de Sfax, Tunisie. Population : professionnels de santé et stagiaires hospitaliers. Open access via PMC7767591.

**Pertinence SANAD** : Données de Sfax (région du Centre-Sud de la Tunisie) sur les expositions au sang — pertinence géographique et catégorielle (inclut les stagiaires, soit une population similaire à la cible SANAD).

### D.2 Études épidémiologiques récentes

#### Kacem M et al. 2022 (PMID:36099280)
**"Occupational exposure to hepatitis C virus infection and associated factors among healthcare workers in Fattouma Bourguiba University Hospital, Tunisia"**  
*PLoS One, 17(9):e0274609*  
Open access : PMC9469978

Cohorte de HCW à l'Hôpital Universitaire Fattouma Bourguiba (Monastir). Étude des expositions professionnelles au VHC. Les auteurs incluent Ben Fredj M (co-auteur, à ne pas confondre avec l'auteur principal Bannour R de l'étude 2024).

**Pertinence SANAD** : Données directes sur le risque VHC en contexte hospitalier tunisien — Module A (documentation) et Module B (orientation médicale) de SANAD.

#### Baraketi E et al. 2026 (PMID:42962767) — **DONNÉES TUNISIENNES CRITIQUES**
**"Discontinuation of postexposure follow-up after occupational blood and body fluid exposure: Associated factors and reported reasons among health care workers in Tunisia"**  
*Am J Infect Control* (in press, 2026) — DOI:10.1016/j.ajic.2026.10.021  
Cohorte rétrospective, Département de Médecine du Travail, Hôpital Rabta, Tunisie (2021–2024).

**Résultats clés** :
- Parmi 2 798 AES déclarés → 472 HCW répondent aux critères d'inclusion pour non-suivi complet
- 334 confirment l'interruption par entretien téléphonique
- **66,7 % interrompent le suivi dès le jour de déclaration** (J0)
- 22,0 % interrompent dans les 4 premières semaines
- Facteurs associés à l'interruption au J0 : statut HBsAg de base inconnu (odds élevés d'interruption) ; source-patient HIV non dépisté et prescription PEP absente
- Causes déclarées principales : **perception du risque** (catégorie dominante), barrières d'accès et de lieu de travail, information insuffisante

> [!CAUTION]
> L'interruption du suivi au J0 par la majorité des AES déclarés constitue une défaillance systémique non liée à la connaissance ou à l'application initiale — c'est un problème de suivi et de fidélisation que SANAD peut partiellement adresser via le module de suivi clinicien et les rappels de rendez-vous. ⚠️ APPROBATION CLINIQUE REQUISE pour les seuils déclenchant les rappels de suivi dans SANAD.

### D.3 Études KAP (Connaissances, Attitudes, Pratiques)

#### Belgacem A et al. 2023 (PMID:38477196)
**"Descriptive correlational study of knowledge, attitudes and practices related to blood exposure accidents among operating room nurses in the two university hospitals of Sousse"**  
*La Tunisie médicale, 101(12):891–898*  
Open access : PMC11261495

> [!NOTE]
> **Anomalie bibliographique** : Le DOI (10.7416/ai.2019.2305) suggère une soumission ou publication initiale en 2019, mais l'enregistrement PubMed indique l'année 2023. Cet article est cité dans ce rapport avec l'année PubMed 2023 (date d'indexation confirmée). La date de l'étude elle-même peut être antérieure. Cette discordance doit être signalée dans la bibliographie du PFE.

**Population** : Infirmiers de bloc opératoire, deux hôpitaux universitaires de Sousse.  
**Pertinence SANAD** : Données directes KAP en infirmiers de bloc — population à très haut risque AES (prévalence bloc opé 41,5 % en méta-analyse, Bevan 2023). Lacunes en connaissances et pratiques identifiées en contexte tunisien.

#### Chelly S et al. 2025 (PMID:40069684)
**"Knowledge, attitudes, and practices regarding blood exposure accidents and eHealth literacy among Tunisian medical students: a cross-sectional study"**  
*BMC Medical Education, 25(1):366*  
Open access : PMC11895171

**Population** : Étudiants en médecine, Tunisie.  
**Données clés** : Évaluation combinée des KAP AES et de la littératie eHealth. Les étudiants avec une meilleure littératie eHealth présentent des scores KAP plus élevés — ce lien soutient l'intérêt d'une application éducative numérique.  
**Pertinence SANAD** : Fournit des données sur l'intersection littératie numérique / connaissances AES en Tunisie, pertinentes pour calibrer l'interface SANAD.

#### Mahjoub M et al. 2021 (PMID:34486712)
**"Good hygiene practice application in the private sector, Tunisia"**  
*EMHJ, 27(8):764–771*  
DOI:10.26719/2021.27.8.764

**Population** : Personnel de santé, secteur privé, Tunisie.  
**Pertinence SANAD** : Données d'hygiène et de pratiques IPC dans le secteur privé, complémentaires aux données hospitalières publiques. Les infirmiers libéraux et du secteur privé sont potentiellement utilisateurs de SANAD.

### D.4 Études d'intervention et de simulation

#### Bannour R et al. 2024 (PMID:39390611) — **DONNÉE D'INTERVENTION TUNISIENNE CLÉ**
**"Impact of an educational training about healthcare waste management on practices skills of healthcare workers: a prexperimental study in a tertiary Tunisian hospital"**  
*Antimicrobial Resistance and Infection Control, 13(1):122*  
Open access : PMC11465694  
Hôpital Universitaire Sahloul, Sousse (2019–2021).

> [!IMPORTANT]
> **Correction de citation** : Cet article est parfois référencé sous "Ben Fredj 2024" dans la littérature interne du projet. L'auteur principal est **Bannour R** (et non Ben Fredj). Ben Fredj M est co-auteur de l'article de Kacem 2022 (PMID:36099280) et Fredj HB est co-auteur de Khabouchi 2026 (PMID:42032584). Ces trois auteurs sont distincts. Les citations dans le PFE doivent utiliser "Bannour R et al. 2024".

**Résultats clés** :
- Deux audits séparés par une session de formation
- Tri des objets piquants/tranchants : **60,3 % → 77,6 %** (p < 0,001)
- Tri des déchets mous/solides : **32,5 % → 72,4 %** (p < 0,001)
- Collecte intra-service : 31,3 % → 58,2 %
- Lacunes persistantes : étiquetage des conteneurs, traçabilité de la collecte

**Pertinence SANAD** : Preuve directe en Tunisie que la formation améliore les pratiques de gestion des déchets piquants. Justifie la présence de l'Académie éducative et valide l'hypothèse d'efficacité du PFE.

#### Bouhoula M et al. 2025 (PMID:40949887) — **SIMULATION AES TUNISIE**
**"The Room of Errors as an Innovative Simulated Environment to Enhance the Management of Blood Exposure Accidents: A Tunisian Pre-Experimental Study"**  
*Advances in Medical Education and Practice, 16:1641–1650*  
Open access : PMC12428640

**Population** : Professionnels de santé, Tunisie.  
**Méthode** : "Room of Errors" — environnement simulé contenant des erreurs intentionnelles liées aux AES que les participants doivent identifier.  
**Résultats** : Amélioration des connaissances et de la gestion des AES après intervention.  
**Pertinence SANAD** : Preuve de concept pour la simulation AES en Tunisie. Comparable aux activités interactives de l'Académie (identification d'erreurs, scénarios décisionnels).

#### Khabouchi S et al. 2026 (PMID:42032584) — **SIMULATION IPC ÉTUDIANTS INFIRMIERS TUNISIE**
**"Pioneering infection prevention and control education through simulation-based learning: impact on knowledge and skills in nursing students in Tunisia"**  
*BMC Nursing, 25(1)*  
Open access : PMC13244595

**Auteurs** : Khabouchi S, Sakhri S, Fredj HB (co-auteur — distinct de Bannour R), Benezzine Z, Ali SB, Mamlouk H, Mseddi E, Zaiem A, Jebri A.  
**Population** : Étudiants infirmiers, Tunisie.  
**Résultats** : L'apprentissage par simulation améliore les connaissances et les compétences IPC chez les étudiants infirmiers tunisiens.  
**Pertinence SANAD** : Preuve directe que les étudiants infirmiers tunisiens répondent positivement à des approches pédagogiques interactives et simulées.

---

## E. Contexte du système infirmier tunisien

### E.1 Démographie et formation infirmière

#### Shili H et al. 2018 (PMID:30746675)
**"The nursing profession in Tunisia"**  
*La Tunisie médicale, 96(10–11):826–833*

Synthèse de référence sur la profession infirmière en Tunisie :

- **Démographie** : Les infirmiers constituent le groupe professionnel de santé le plus nombreux en Tunisie, avec plusieurs indicateurs sur les ratios infirmier/patient.
- **Formation** : Réformes de formation universitarisées ; les Instituts Supérieurs des Sciences Infirmières (ISSI) cherchent à développer des cursus de niveau doctoral.
- **Secteur privé** : Institutions de formation privées en développement, à évaluer en termes d'employabilité.
- **Comparaison régionale** : Le rapport inclut des données comparatives sur l'Algérie et le Maroc.
- **Défis** : Manque de formateurs qualifiés, besoins en ressources pour l'ouverture de nouveaux départements.

**Pertinence SANAD** : Fournit le contexte structurel dans lequel travaillent les infirmiers cibles de SANAD. La formation universitarisée récente explique en partie la variabilité des niveaux de connaissance et l'ouverture aux outils numériques.

> [!NOTE]
> L'article de Shili 2018 est en français et décrit la profession infirmière dans toute sa complexité institutionnelle. C'est une référence indispensable pour contextualiser l'environnement de travail des utilisateurs de SANAD dans le PFE.

### E.2 Culture de sécurité du patient en Tunisie — série Tlili/Aouicha

Le groupe de recherche de Tlili MA et Aouicha W (Sousse, Monastir, Mahdia — région du Sahel) a produit la série la plus complète de données sur la culture de sécurité du patient en milieu infirmier tunisien.

#### Tlili MA et al. 2020 (PMID:33226102) — Centres de soins primaires
**"Assessment of nurses' patient safety culture in 30 primary health-care centres in Tunisia"**  
*EMHJ, 26(11):1347–1354*

| Dimension PSC | Score | Interprétation |
|---|---|---|
| Travail d'équipe dans les unités | **70,6 %** | Satisfaisant |
| Fréquence de déclaration des événements | **27,6 %** | ⚠️ Très faible |
| Effectifs (staffing) | 34,76 % | Faible |
| Réponse non punitive aux erreurs | 36,5 % | Faible |

> [!CAUTION]
> Un taux de déclaration d'événements de 27,6 % dans les centres de soins primaires signifie que les trois quarts des incidents ne sont pas rapportés. Ce chiffre est cohérent avec les données mondiales de sous-déclaration et constitue le contexte organisationnel dans lequel SANAD opère.

#### Tlili MA et al. 2021 (PMID:33121872) — Réanimation (10 hôpitaux)
**"A baseline assessment of patient safety culture and its associated factors from the perspective of critical care nurses: Results from 10 hospitals"**  
*Australian Critical Care, 34(4):363–369*

| Dimension PSC | Score | Interprétation |
|---|---|---|
| Fréquence de déclaration des événements | **17,2 %** | ⚠️ Extrêmement faible |
| Travail d'équipe dans les unités | **50,1 %** | Modéré |

Facteurs associés à une meilleure PSC : hôpital privé (AOR 5,34), certification hospitalière (AOR 2,51), meilleur ratio infirmier/patient (AOR 1,10).

**Pertinence SANAD** : Un contexte de réanimation avec seulement 17,2 % de déclaration d'événements est le reflet direct de la barrière au signalement AES. Les infirmiers de réanimation sont une population cible SANAD à très haut risque.

#### Tlili MA et al. 2022 (PMID:35044996) — Intervention reporting ICU
**"An Intervention to Optimize Attitudes Toward Adverse Events Reporting Among Tunisian Critical Care Nurses"**  
*Journal of Patient Safety, 18(5):e872–e876*

**Résultats de l'intervention** (combinant formation, rondes de sécurité, affichage) :

| Dimension | Avant | Après | p |
|---|---|---|---|
| Perception de blâme | 27,4 % | 42,1 % | < 0,01 |
| Clarté des procédures de déclaration | 29,2 % | 51,4 % | < 0,01 |
| Bénéfices perçus du signalement | 37,1 % | 51,4 % | 0,01 |
| Attentes des collègues | 34,3 % | 46,0 % | 0,04 |

**Pertinence SANAD** : Une intervention combinant formation + rappels + culture améliore le signalement en Tunisie. SANAD peut contribuer à la composante formation et information — pas à la composante culturelle institutionnelle, qui reste du ressort du management hospitalier.

#### Tlili MA & Haoues M et al. 2026 (PMID:41514229) — Leadership clinique (508 infirmiers, Sahel)
**"Exploring how organizational support shapes nurses' clinical leadership: evidence from Tunisia"**  
*BMC Nursing, 25(1):130*  
Open access : PMC12882198

**Population** : 508 infirmiers, Sahel (Sousse, Monastir, Mahdia) — le taux de participation le plus élevé dans cette série.

**Résultats clés** :
- Leadership clinique satisfaisant (M = 54,15 ± 8,64) — particulièrement en communication et collaboration
- Soutien organisationnel perçu : modéré (M = 16,20 ± 3,46)
- Corrélation positive significative : leadership ↔ soutien organisationnel (r = 0,501 ; p < 0,001)
- Prédicteurs indépendants du leadership clinique : formation au leadership antérieure (p = 0,002), genre féminin (p = 0,028), expérience > 10 ans (p = 0,034)

**Pertinence SANAD** : Les infirmières avec plus d'expérience et de formation présentent un meilleur leadership clinique — suggérant que les infirmiers juniors (cible prioritaire SANAD) sont précisément ceux avec le plus faible capital de sécurité clinique et les plus bénéficiaires d'une formation renforcée.

#### Aouicha W & Tlili MA et al. 2026 (PMID:42899451) — SSC bloc opératoire, étude mixte
**"Surgical Safety Checklist Implementation in a Tunisian University Hospital: A Mixed-Methods Study of Compliance and Nurses' Perspectives on Barriers, Facilitators, and Sustainability"**  
*Journal of Nursing Management, 2026(1):e7712576*  
Open access : PMC13681348

**Résultats quantitatifs** :
- Conformité SSC : **39,7 %** globale
- Peak : 60 % en phase d'implémentation → 29,4 % en follow-up
- Conformité significativement plus basse la nuit et en urgences (p < 0,001)
- "Sign-Out" : section la plus fréquemment omise

**Résultats qualitatifs** (5 thèmes) :
1. Scepticisme initial évoluant vers l'acceptation
2. Barrières : pression temporelle, manque d'imputabilité
3. Facilitateurs : engagement du leadership, infirmiers champions
4. Impacts positifs perçus : travail d'équipe
5. Préoccupations sur la durabilité à long terme

**Pertinence SANAD** : Ce profil de conformité — élevée au départ, qui s'effondre sans soutien continu — est directement transposable à l'adoption d'une application mobile. SANAD doit prévoir des mécanismes de maintien de l'engagement (progression visible, rappels non-intrusifs) au-delà de l'enthousiasme initial.

#### Aouicha W & Tlili MA et al. 2026 (PMID:42817022) — Intervention multimodale SSC, PSC
**"Improving Patient Safety Culture Perceptions in Resource-Limited Operating Rooms: A Nurse-Led Multifaceted Implementation of the WHO Surgical Safety Checklist"**  
*Journal of Nursing Management, 2026(1):e4718057*

> [!NOTE]
> Le texte complet (PMC13627886) est indisponible (fichier XML vide lors de la récupération). Les données suivantes proviennent de l'abstract PubMed vérifié.

**Résultats** (quasi-expérimental, 12 blocs opératoires, 2 hôpitaux tertaires tunisiens, n = 347) :

| Dimension PSC améliorée | Baseline | Post-intervention |
|---|---|---|
| Apprentissage organisationnel continu | 37,7 % | 50,6 % |
| Travail d'équipe dans les unités | 47,6 % | 59,1 % |
| Ouverture de la communication | 27,2 % | 46,2 % |
| Travail d'équipe inter-unités | 29,2 % | 37,5 % |
| Niveau de sécurité perçu global | 70,7 % | 82,4 % (maintenu en follow-up) |

**Pertinence SANAD** : L'amélioration de l'ouverture de la communication (27,2 → 46,2 %) est particulièrement pertinente — c'est la dimension la plus directement liée au signalement AES. Elle est obtenue par une intervention combinant formation, champions infirmiers, audit-feedback. SANAD peut contribuer à la formation et à l'information.

#### Tlili MA & Aouicha W et al. 2022 (PMID:35655300) — EBP étudiants infirmiers
**"Predictors of evidence-based practice competency among Tunisian nursing students"**  
*BMC Medical Education, 22(1):421*  
Open access : PMC9161527

**Pertinence SANAD** : Fournit les prédicteurs de la compétence EBP chez les étudiants infirmiers tunisiens — utile pour calibrer le niveau académique des contenus SANAD destinés aux étudiants.

#### Aouicha W & Tlili MA et al. 2026 (PMID:42218460) — Sécurité périopératoire
**"Perioperative patient safety: nurses' safety perceptions and observed compliance with safety standards in the operating room"**  
*BMC Nursing, 25(1)*  
Open access : PMC13371523

**Pertinence SANAD** : Données récentes sur les perceptions de sécurité et la conformité observée en bloc opératoire en Tunisie. Infirmiers de bloc = cible AES à haut risque.

### E.3 Adverse events reporting — données complémentaires

#### Braiki R et al. 2019 (PMID:31959256)
**"[Facteurs influençant le signalement des événements indésirables dans un hôpital tunisien]"**  
*Santé publique, 31(4):553–559*

Étude transversale descriptive dans un hôpital universitaire tunisien (n = 150 : 46 médecins, 21 techniciens, 65 infirmiers, 18 infirmières praticiennes).

**Obstacles principaux** :
- Manque de formation du personnel : **78,7 %**
- Manque de précision sur les types d'événements à signaler : **76,7 %**

**Facilitateurs principaux** :
- Établissement d'une culture de sécurité : **88 %**
- Engagement des décideurs : **81,3 %**
- Absence de punition : **78,7 %**

**Pertinence SANAD** : Ce profil — où la formation et la précision procédurale sont les deux principaux obstacles — valide directement le rôle de l'Académie SANAD : fournir une formation claire et des procédures de signalement précises et accessibles.

### E.4 Formation par simulation en Tunisie

#### Bdiri Gabbouj S et al. 2024 (PMID:39559264) — Satisfaction simulation, étudiants infirmiers
**"Nursing Students' Satisfaction and Self-Confidence with Simulation-Based Learning and Its Associations with Simulation Design Characteristics and Educational Practices"**  
*Advances in Medical Education and Practice, 15:1093–1102*  
Open access : PMC11572435

**Population** : Étudiants infirmiers tunisiens.  
**Résultats** : Satisfaction et confiance en soi élevées après apprentissage par simulation. Les caractéristiques de conception de la simulation et les pratiques éducatives sont associées aux résultats.  
**Pertinence SANAD** : Validation que les étudiants infirmiers tunisiens s'engagent positivement dans des environnements d'apprentissage simulés.

#### Yangui F et al. 2025 (PMID:41949951) — Simulation BLS paramédicaux
**"The effect of simulation training on paramedical personnel knowledge and performance in basic life support in a developing country"**  
*La Tunisie médicale, 103(11):1572–1576*  
Open access : PMC13716442

**Pertinence SANAD** : Preuve que la formation par simulation améliore les connaissances et les performances des paramédicaux en Tunisie dans un domaine de compétences cliniques d'urgence.

#### Thabet F et al. 2026 (PMID:42373195) — Vidéo vs simulation 4 étapes, BLS pédiatrique
**"Comparing video-based and four-step simulation training in paediatric basic life support: a pilot randomised controlled study"**  
*BMJ Paediatrics Open, 10(1)*  
Open access : PMC13331079

**Pertinence SANAD** : Essai randomisé comparant vidéo vs simulation en Tunisie — données sur l'efficacité comparative des formats éducatifs dans le contexte tunisien.

#### Gaddas M et al. 2025 (PMID:41712844) — e-Learning, étudiants en médecine, COVID
**"Perceptions of e-learning among Tunisian medical students during the COVID-19 pandemic: Strategies for effective implementation in medical education"**  
*La Tunisie médicale, 103(3):332–340*  
Open access : PMC13690075

**Pertinence SANAD** : Perceptions du e-learning chez des étudiants en santé tunisiens — données sur les préférences d'apprentissage numériques dans le contexte local.

---

## F. Santé numérique, mHealth et adoption par les soignants

### F.1 Adoption du mHealth dans les pays en développement

#### Addotey-Delove M et al. 2023 (PMID:36673995) — **Référence principale mHealth**
**"Healthcare Workers' Perspectives of mHealth Adoption Factors in the Developing World: Scoping Review"**  
*Int J Environ Res Public Health, 20(2)*  
Open access : PMC9858911

**Revue de portée** couvrant les facteurs d'adoption du mHealth par les soignants dans les pays en développement.

**Barrières à l'adoption identifiées** :
- **Infrastructure** : connectivité réseau insuffisante, appareils inadaptés
- **Formation** : littératie numérique insuffisante chez certains soignants
- **Coûts** : coût des données mobiles, coût des appareils
- **Culture organisationnelle** : résistance au changement, hiérarchie
- **Contenu** : langue, pertinence culturelle

**Facilitateurs** :
- Utilité perçue (fonctionnalité pratique et directement utilisable)
- Convivialité de l'interface
- Soutien institutionnel et formation initiale
- Contenu adapté au contexte local

**Pertinence SANAD** :

| Barrière identifiée | Réponse SANAD |
|---|---|
| Connectivité insuffisante | Architecture hors-ligne (justifiée) |
| Littératie numérique variable | Interface simple, onboarding guidé |
| Langue | Contenu bilingue FR/AR avec RTL |
| Pertinence culturelle | Contenu et scénarios contextualisés en Tunisie |
| Coût des données | Hors-ligne = aucune donnée requise pour l'usage courant |

### F.2 Usage des téléphones mobiles par les infirmiers

#### López-Gutiérrez G et al. 2026 (PMID:41873504)
**"Risk Factors, Health Consequences, and Professional Work of Problematic Mobile Phone Use Among Nurses: A Systematic Review"**  
*Journal of Nursing Management, 2026(1):e3543130*  
Open access : PMC13140184

**Revue systématique** sur l'usage problématique du téléphone mobile chez les infirmiers.

**Résultats** : L'usage excessif du téléphone en contexte de soin est associé à des erreurs professionnelles, distractions et conséquences sur la santé des infirmiers. Cette donnée crée une tension avec la promotion d'une application mobile en milieu de soin.

> [!CAUTION]
> L'usage mobile en contexte de soin est un sujet sensible. SANAD doit se positionner explicitement comme un outil de **préparation** (avant l'acte, lors d'un AES, en dehors des moments de soin direct) et non comme une application utilisée activement pendant les soins aux patients. La documentation du PFE doit anticiper cette critique.

### F.3 Microlearning et apprentissage mobile infirmier

#### Mohammed FI et al. 2026 (PMID:42972328)
**"Microlearning versus traditional instruction for improving nursing students' knowledge and beliefs about autism spectrum disorder: a quasi-experimental study"**  
*BMC Nursing, 25(1)*  
Open access : PMC13726028

**Résultats** : Le microlearning est au moins aussi efficace que l'instruction traditionnelle pour améliorer les connaissances et les croyances des étudiants infirmiers.  
**Pertinence SANAD** : Justification des formats courts (leçons de 3–5 minutes) dans l'Académie.

---

## G. Implications pour la conception de SANAD

Cette section synthétise les implications opérationnelles de l'ensemble des preuves réunies dans ce rapport.

### G.1 Justification des trois piliers SANAD

| Pilier SANAD | Justification par l'évidence |
|---|---|
| **Documentation AES** | Prévalence 40–56 % en carrière ; sous-déclaration 60–67 % → capture structurée de l'AES est le premier frein à adresser |
| **Orientation et suivi médicaux** | Baraketi 2026 : 66,7 % interrompent le suivi dès J0 → suivi guidé et rappels sont cliniquement justifiés |
| **Académie éducative indépendante** | Bannour 2024, Bouhoula 2025, Khabouchi 2026 : la formation améliore les pratiques en Tunisie → l'Académie a une valeur démontrée |

### G.2 Module-par-module — base épidémiologique

| Module SANAD | Évidence justificative |
|---|---|
| **Module A — Documentation AES** | Recapuchonnage = #1 mécanisme (Fathizadeh 2023, Hosseinipalangi 2022) → champs de documentation priorisant mécanisme et dispositif |
| **Module B — Orientation médicale** | Baraketi 2026 : risque connu source-patient → orientation raisonnée. Kacem 2022 : VHC en contexte tunisien ⚠️ APPROBATION CLINIQUE REQUISE pour les seuils d'orientation |
| **Module C — Suivi et rappels** | Baraketi 2026 : interruption suivi = facteur #1 d'échec de prise en charge → rappels automatisés justifiés ⚠️ APPROBATION CLINIQUE REQUISE pour la temporalité des rappels |
| **Module E — Prévention (Académie)** | Recapuchonnage (30 % des AES), Bannour 2024 (formation ↑ conformité), Bouhoula 2025 (simulation AES Tunisie) |
| **Scénario Yassine (nuit, urgences)** | Fathizadeh 2023 (urgences = 20 % des AES ; nuit = OR élevé) ; Aouicha 2026 (conformité SSC plus faible la nuit, p < 0,001) |

### G.3 Architecture hors-ligne — justification renforcée

Addotey-Delove 2023 identifie la connectivité comme la barrière principale à l'adoption mHealth dans les pays en développement. Les données tunisiennes confirment une infrastructure réseau variable, en particulier dans les hôpitaux publics régionaux et les soins primaires. La décision d'architecture hors-ligne n'est pas seulement une contrainte technique — c'est une réponse à une évidence empirique documentée.

### G.4 Ciblage de la population — implications

Les données convergent sur une cible prioritaire : **infirmiers juniors (< 10 ans d'expérience), en service de nuit, aux urgences ou en bloc opératoire**.

Cette cible cumule tous les facteurs de risque documentés :
- Faible expérience (Hassanipour 2021 : OR 1,43)
- Travail de nuit (Hassanipour 2021 : OR 2,16 ; Fernández-Puerta 2025)
- Services à haut risque (urgences, bloc, réanimation)
- Formation initiale souvent insuffisante en AES (Braiki 2019 : 78,7 % identifient le manque de formation comme obstacle)

### G.5 Limites à reconnaître dans le PFE

1. **Absence de prévalence AES nationale tunisienne publiée récemment** : les études tunisiennes disponibles (Belgacem 2023, Chelly 2025, Baraketi 2026) couvrent des populations sélectives (bloc opé Sousse, étudiants médecine, cohorte Rabta). Il n'existe pas de données nationales représentatives.

2. **L'extrapolation des méta-analyses globales à la Tunisie est approximative** : les prévalences mondiales (40–56 %) doivent être utilisées pour contextualiser, non pour chiffrer précisément la situation tunisienne.

3. **SANAD ne peut pas mesurer la sous-déclaration** : par définition, les AES non signalés ne génèrent pas de données dans SANAD. L'indicateur pertinent pour le PFE est la qualité et la complétude des AES déclarés capturés par SANAD, pas la réduction de la sous-déclaration.

4. **L'interruption du suivi (Baraketi 2026) est multifactorielle** : SANAD peut adresser les composantes informationnelles et de rappel, mais pas les barrières d'accès, géographiques ou culturelles.

---

## Registre des décisions ouvertes

| # | Question ouverte | Impact | Responsable |
|---|---|---|---|
| 🔲 OQ-B01 | Quelle prévalence AES citer dans le PFE pour la Tunisie, en l'absence de données nationales ? | Élevé (crédibilité académique) | Directeur PFE + encadrant médecin |
| 🔲 OQ-B02 | La formulation de la consigne anti-recapuchonnage dans SANAD doit-elle préciser les situations où le recapuchonnage à une main est autorisé ? | Élevé ⚠️ CLINIQUE | Encadrant médecin |
| 🔲 OQ-B03 | Quels délais de suivi post-AES SANAD doit-il rappeler (J0, J15, J45, J90, 6 mois) ? | Élevé ⚠️ CLINIQUE | Encadrant médecin (protocole national AES) |
| 🔲 OQ-B04 | SANAD doit-il distinguer les AES à risque VHB, VHC et VIH dans son parcours d'orientation, et si oui, comment ? | Élevé ⚠️ CLINIQUE | Encadrant médecin |
| 🔲 OQ-B05 | Les données Baraketi 2026 (non encore publiées en version finale lors de la recherche) sont-elles citables dans le PFE ? | Modéré (accès in press) | Directeur PFE |
| 🔲 OQ-B06 | Le scénario Yassine est-il représentatif de la pratique nocturne aux urgences en Tunisie selon le superviseur médecin ? | Modéré | Encadrant médecin |

---

## Bibliographie consolidée vérifiée

> [!NOTE]
> Chaque entrée indique son tier d'accès (Open = texte complet accessible ; Abstract = résumé vérifié, texte payant ; In press = publication avancée en ligne). Les DOI et PMID permettent la vérification indépendante.

### Études directes tunisiennes

| # | Titre | Auteurs | Année | Journal | PMID / DOI | Accès | Pertinence | Qualité | Limites |
|---|---|---|---|---|---|---|---|---|---|
| TN-01 | [Analyse des connaissances, attitudes et pratiques des personnels de santé face aux AES en chirurgie générale] | Ennigrou S, Ben Ameur Khechine I, Cherif A, Najah N, Ben Hamida A | 2004 | Tunis Med 82(6):492–505 | PMID:15517947 | Abstract — paywalled | Référence historique KAP, Tunisie | Moyenne — étude ancienne, méthodes non précisées dans l'abstract | Données de 2004, contexte d'avant les réformes actuelles |
| TN-02 | Occupational blood exposure among health care personnel and hospital trainees | Hajjaji Darouiche M, Chaabouni T, Jmal Hammami K, Messadi Akrout F, Abdennadher M, Hammami A, Karray H, Masmoudi ML | 2014 | Int J Occup Environ Med 5(1):57–61 | PMID:24463802 / PMC7767591 | Open access (PMC) | AES HCW et stagiaires, Sfax | Modérée — étude descriptive monocentrique | Hôpital unique (Sfax), données datées |
| TN-03 | Occupational exposure to hepatitis C virus infection and associated factors among healthcare workers in Fattouma Bourguiba University Hospital, Tunisia | Kacem M, Dhouib W, Bennasrallah C, Zemni I, Abroug H, Ben Fredj M [co-auteur], Guedich A, Safer L, Ben Alaya N, Mastouri M, Bouanene I, Sriha Belguith A | 2022 | PLoS One 17(9):e0274609 | PMID:36099280 / PMC9469978 / DOI:10.1371/journal.pone.0274609 | Open access (PLoS One) | VHC occupationnel HCW, Monastir | Élevée — PLoS One, multiauteurs | Monocentrique ; VHC uniquement |
| TN-04 | Descriptive correlational study of knowledge, attitudes and practices related to blood exposure accidents among operating room nurses in the two university hospitals of Sousse | Belgacem A, Neffati A, Atfi S, Hammemi N, Soussi S, Ghali H | 2023 (DOI suggère 2019) | Tunis Med 101(12):891–898 | PMID:38477196 / PMC11261495 / DOI:10.7416/ai.2019.2305 | Open access (PMC) ⚠️ Discordance année PubMed (2023) vs DOI (2019) | KAP infirmiers bloc opé, Sousse | Modérée — descriptive, bicentrique | Discordance date ; infirmiers bloc uniquement ; Sousse uniquement |
| TN-05 | Good hygiene practice application in the private sector, Tunisia | Mahjoub M, Ezzi O, Ammar A, Elomri N, Achach HS, Njah M | 2021 | EMHJ 27(8):764–771 | PMID:34486712 / DOI:10.26719/2021.27.8.764 | Abstract — EMHJ (accès limité) | IPC secteur privé Tunisie | Modérée | Secteur privé uniquement ; données de période pandémique |
| TN-06 | Impact of an educational training about healthcare waste management on practices skills of healthcare workers: a prexperimental study in a tertiary Tunisian hospital | Bannour R, Cheikh AB, Bhiri S, Ghali H, Khefacha S, Rejeb MB, Laatiri HS | 2024 | Antimicrob Resist Infect Control 13(1):122 | PMID:39390611 / PMC11465694 / DOI:10.1186/s13756-024-01446-w | Open access (PMC) | Formation déchets piquants, Sahloul — résultats avant-après | Modérée — quasi-expérimental sans groupe contrôle | Mono-site (Sahloul) ; gestion déchets ≠ AES management direct |
| TN-07 | Knowledge, attitudes, and practices regarding blood exposure accidents and eHealth literacy among Tunisian medical students: a cross-sectional study | Chelly S, Omri N, Saadallah Z, Ammar A, Ezzi O, Njah M, Mahjoub M | 2025 | BMC Med Educ 25(1):366 | PMID:40069684 / PMC11895171 / DOI:10.1186/s12909-024-06544-2 | Open access (BMC) | KAP AES + littératie eHealth, étudiants méd. Tunisie | Élevée — BMC, multicentrique | Étudiants médecine ≠ infirmiers |
| TN-08 | The Room of Errors as an Innovative Simulated Environment to Enhance the Management of Blood Exposure Accidents: A Tunisian Pre-Experimental Study | Bouhoula M, Kacem I, Ghenim A, Ajmi M, Mellouli A, Aloui A, Sridi C, Fki A, Maoua M, Naija W, Kahloul M | 2025 | Adv Med Educ Pract 16:1641–1650 | PMID:40949887 / PMC12428640 / DOI:10.2147/AMEP.S530487 | Open access (PMC) | Simulation AES "Room of Errors", Tunisie | Modérée — préexpérimental sans groupe contrôle | Sans comparateur ; mono-intervention |
| TN-09 | Pioneering infection prevention and control education through simulation-based learning: impact on knowledge and skills in nursing students in Tunisia | Khabouchi S, Sakhri S, Fredj HB [co-auteur], Benezzine Z, Ali SB, Mamlouk H, Mseddi E, Zaiem A, Jebri A | 2026 | BMC Nurs 25(1) | PMID:42032584 / PMC13244595 / DOI:10.1186/s12912-026-04594-z | Open access (BMC) | Simulation IPC étudiants infirmiers Tunisie | Modérée | Sans randomisation ; étudiants en soins uniquement |
| TN-10 | Discontinuation of postexposure follow-up after occupational blood and body fluid exposure: Associated factors and reported reasons among health care workers in Tunisia | Baraketi E, Belghith Y, Hsinet J, Khouja N, Benzarti A | 2026 | Am J Infect Control (in press) | PMID:42962767 / DOI:10.1016/j.ajic.2026.10.021 | Abstract vérifié — in press | Interruption suivi post-AES, Hôpital Rabta, Tunisie | Élevée — cohorte rétrospective, 2 798 AES | Monocentrique (Rabta) ; entretiens téléphoniques (biais de rappel) |

### Culture de sécurité du patient — Tunisie (série Tlili/Aouicha)

| # | Titre | Auteurs | Année | Journal | PMID | Accès | Pertinence |
|---|---|---|---|---|---|---|---|
| PSC-01 | Assessment of nurses' patient safety culture in 30 primary health-care centres in Tunisia | Tlili MA, Aouicha W, Ben Dhiab M, Mallouli M | 2020 | EMHJ 26(11):1347–1354 | PMID:33226102 / DOI:10.26719/emhj.20.026 | Abstract vérifié | PSC centres primaires ; déclaration événements 27,6 % |
| PSC-02 | A baseline assessment of patient safety culture and its associated factors from the perspective of critical care nurses: Results from 10 hospitals | Tlili MA, Aouicha W, Sahli J, Zedini C, Ben Dhiab M, Chelbi S, Mtiraoui A, Said Latiri H, Ajmi T, Ben Rejeb M, Mallouli M | 2021 | Aust Crit Care 34(4):363–369 | PMID:33121872 / DOI:10.1016/j.aucc.2020.09.004 | Abstract vérifié — paywalled | PSC réanimation 10 hôpitaux TN ; déclaration 17,2 % |
| PSC-03 | An Intervention to Optimize Attitudes Toward Adverse Events Reporting Among Tunisian Critical Care Nurses | Tlili MA, Aouicha W, Sahli J, Mtiraoui A, Ajmi T, Laatiri H, Chelbi S, Ben Rejeb M, Mallouli M | 2022 | J Patient Saf 18(5):e872–e876 | PMID:35044996 / DOI:10.1097/PTS.0000000000000961 | Abstract vérifié — paywalled | Intervention reporting ICU Tunisie ; effets significatifs |
| PSC-04 | [Facteurs de signalement des événements indésirables dans un hôpital tunisien] | Braiki R, Douville F, Hasine AB, Souli I | 2019 | Santé publique 31(4):553–559 | PMID:31959256 / DOI:10.3917/spub.194.0553 | Abstract vérifié — paywalled | Obstacles/facilitateurs au signalement, hôpital TN |
| PSC-05 | Exploring how organizational support shapes nurses' clinical leadership: evidence from Tunisia | Tlili MA, Haoues M, Kamoun H, Rjeb C, et al. | 2026 | BMC Nurs 25(1):130 | PMID:41514229 / PMC12882198 / DOI:10.1186/s12912-026-04294-8 | Open access (BMC) | Leadership clinique 508 infirmiers Sahel ; prédicteurs |
| PSC-06 | Surgical Safety Checklist Implementation in a Tunisian University Hospital: A Mixed-Methods Study | Aouicha W, Tlili MA, Alshammari B, et al. | 2026 | J Nurs Manag 2026(1):e7712576 | PMID:42899451 / PMC13681348 / DOI:10.1155/jonm/7712576 | Open access (PMC) | SSC conformité 39,7 % ; nuit+urgences = risque maximal |
| PSC-07 | Improving Patient Safety Culture Perceptions in Resource-Limited Operating Rooms: A Nurse-Led Multifaceted Implementation of the WHO Surgical Safety Checklist | Aouicha W, Tlili MA, Alshammari B, et al. | 2026 | J Nurs Manag 2026(1):e4718057 | PMID:42817022 / PMC13627886 / DOI:10.1155/jonm/4718057 | Abstract vérifié (texte complet non disponible) | Intervention multimodale PSC bloc opé 2 hôpitaux TN |
| PSC-08 | Predictors of evidence-based practice competency among Tunisian nursing students | Tlili MA, Aouicha W, Tarchoune S, Sahli J, et al. | 2022 | BMC Med Educ 22(1):421 | PMID:35655300 / PMC9161527 / DOI:10.1186/s12909-022-03487-4 | Open access (BMC) | EBP compétence prédicteurs étudiants infirmiers TN |
| PSC-09 | Perioperative patient safety: nurses' safety perceptions and observed compliance with safety standards in the operating room | Aouicha W, Tlili MA, Alshammari B, et al. | 2026 | BMC Nurs 25(1) | PMID:42218460 / PMC13371523 / DOI:10.1186/s12912-026-04770-1 | Open access (BMC) | Perceptions sécurité bloc opé TN |

### Profession infirmière — Tunisie

| # | Titre | Auteurs | Année | Journal | PMID | Accès |
|---|---|---|---|---|---|---|
| NP-01 | The nursing profession in Tunisia | Shili H, Ben Hadj Hassen S, Daoud T, Denguir H, Ounalli F | 2018 | Tunis Med 96(10–11):826–833 | PMID:30746675 | Abstract vérifié — paywalled |

### Simulation et formation — Tunisie

| # | Titre | Auteurs | Année | Journal | PMID | Accès |
|---|---|---|---|---|---|---|
| SIM-01 | Nursing Students' Satisfaction and Self-Confidence with Simulation-Based Learning | Bdiri Gabbouj S, Zedini C, Naija W | 2024 | Adv Med Educ Pract 15:1093–1102 | PMID:39559264 / PMC11572435 / DOI:10.2147/AMEP.S477309 | Open access (PMC) |
| SIM-02 | The effect of simulation training on paramedical personnel knowledge and performance in BLS in a developing country | Yangui F, Antit S, Daly F, Mrabet I, et al. | 2025 | Tunis Med 103(11):1572–1576 | PMID:41949951 / PMC13716442 / DOI:10.62438/tunismed.v103i11.5779 | Open access (PMC) |
| SIM-03 | Comparing video-based and four-step simulation training in paediatric basic life support | Thabet F, Besbes H, Ajmi H, Zayani S, et al. | 2026 | BMJ Paediatr Open 10(1) | PMID:42373195 / PMC13331079 / DOI:10.1136/bmjpo-2025-003986 | Open access (PMC) |
| SIM-04 | Perceptions of e-learning among Tunisian medical students during the COVID-19 pandemic | Gaddas M, Ben Dhiab M, Latiri I, et al. | 2025 | Tunis Med 103(3):332–340 | PMID:41712844 / PMC13690075 / DOI:10.62438/tunismed.v103i3.5377 | Open access (PMC) |

### Méta-analyses et revues systématiques — NSI/AES mondial

| # | Titre abrégé | Auteurs | Année | Journal | PMID | Accès | Données clés |
|---|---|---|---|---|---|---|---|
| SR-01 | Global NSI prevalence dental HCW | Zhu X, Ding W, Ye M, et al. | 2026 | Medicine (Baltimore) | PMID:43012795 / PMC13727224 | Open (PMC) | 44,11 % dentaires |
| SR-02 | NSI + shift work + sleep in nurses SR | Fernández-Puerta L, Prados G, Mendoza-Vinces Á | 2025 | West J Nurs Res | PMID:41126779 | Abstract — paywalled | Nuit + mauvais sommeil ↑ NSI |
| SR-03 | NSI nurses Pakistan meta-analysis | Ghanei Gheshlagh R, Ebrahimi H, Masih S, et al. | 2025 | BMC Nurs | PMID:40890715 / PMC12403393 | Open (BMC) | 48 % infirmières Pakistan |
| SR-04 | NSI EMS personnel SR meta | Sahebi A, Tahernejad S, Rezaei E, et al. | 2025 | BMC Nurs | PMID:40598144 / PMC12211645 | Open (BMC) | 24,21 % EMS |
| SR-05 | NSI dental assistants SR meta | Zeng J, Li E, Xu Y, et al. | 2025 | J Glob Health | PMID:39950562 / PMC11826961 | Open | 44 % assistants dentaires |
| SR-06 | NSI Ethiopia SR meta | Kaweti G, Feleke T | 2024 | Front Epidemiol | PMID:38983789 / PMC11232479 | Open | 40,5 % ; recapping OR 2,3 |
| SR-07 | NSI Iranian nurses updated SR meta | Halimi A, Gheshlagh RG, et al. | 2024 | BMC Nurs | PMID:38658903 / PMC11040936 | Open (BMC) | 46 % infirmières iraniennes |
| SR-08 | NSI Iranian nurses (prior SR) | Isfahani P, Samani S, et al. | 2024 | Iran J Nurs Midwifery | PMID:38721247 / PMC11075912 | Open | 18,70 % (SR antérieure) |
| SR-09 | NSI Iranian HCW updated meta | Fathizadeh H, Alirezaie Z, et al. | 2023 | J Glob Health | PMID:37781996 / PMC10543000 | Open | 47 % ; 56 % ne déclarent pas ; recapping 30 % |
| SR-10 | Global NSI nurses comprehensive SR meta | Abdelmalik MA, Alhowaymel FM, et al. | 2023 | J Clin Nurs | PMID:36841963 | Abstract — paywalled | 40,97 % mondial ; dév. 46,6 % |
| SR-11 | NSI operating room SR meta | Bevan V, Blake P, et al. | 2023 | J Perioper Pract | PMID:36597950 | Abstract — paywalled | 41,5 % bloc opé |
| SR-12 | Unreported NSI prevalence SR meta | Behzadmehr R, Balouchi A, et al. | 2023 | Rev Environ Health | PMID:34913621 | Abstract — paywalled | **59,9 % non signalés** |
| SR-13 | NSI nursing students SR meta | Xu X, Yin Y, et al. | 2022 | Front Public Health | PMID:36045726 / PMC9421142 | Open | 35 % ; **63 % ne déclarent pas** |
| SR-14 | NSI dental students SR meta | Huang J, Li N, et al. | 2022 | J Hosp Infect | PMID:35781020 | Abstract — paywalled | 44 % dentaires ; sous-déclaration |
| SR-15 | Global NSI incidence and causes SR meta | Hosseinipalangi Z, Golmohammadi Z, et al. | 2022 | EMHJ | PMID:35394056 | Open (EMHJ) | 43 % ; recapping = 1ère cause |
| SR-16 | NSI safety devices legislation meta | Ou YS, Wu HC, et al. | 2022 | Infect Control Hosp Epidemiol | PMID:34674781 / PMC9483715 | Abstract vérifié | NSPA ↓ risque NSI (RR 0,78 vs 0,98) |
| SR-17 | NSI nursing interns SR meta | Chen M & Zhang L | 2021 | Ann Palliat Med | PMID:34353040 | Abstract vérifié | 27 % internes ; dév. 38 % vs dév. 21 % |
| SR-18 | Worldwide NSI prevalence SR meta | Mengistu DA, Tolera ST, Demmu YM | 2021 | Can J Infect Dis Med Microbiol | PMID:33564345 / PMC7864758 | Open (PMC) | **56,2 % carrière ; 32,4 % 1 an** |
| SR-19 | NSI epidemiology risk factors Iran SR meta | Hassanipour S, Sepandi M, et al. | 2021 | Environ Health Prev Med | PMID:33794759 / PMC8015057 | Open (PMC) | Facteurs de risque détaillés |
| SR-20 | NSI developing countries SR | Mengistu DA & Tolera ST | 2020 | J Occup Health | PMID:33314610 / PMC7733390 | Open | 35,7 % pays en développement |
| SR-21 | Global NSI + device causes SR meta | Bouya S, Balouchi A, et al. | 2020 | Ann Glob Health | PMID:32346521 / PMC7181946 | Open | 44,5 % 1 an ; recapping 30 % |
| SR-22 | NSI Ethiopia SR meta | Yazie TD, Chufa KA, et al. | 2019 | Environ Health Prev Med | PMID:31409284 / PMC6693183 | Open | 28,8 % 1 an ; 43,6 % carrière |
| SR-23 | NSI surgical units SR meta | Verbeek J & Basnet P | 2019 | Am J Infect Control | PMID:30502112 | Abstract — paywalled | 13,2/100 unités-temps |
| SR-24 | NSI Iranian HCW updated SR meta | Ghanei Gheshlagh R, Aslani M, et al. | 2018 | Environ Health Prev Med | PMID:30193569 / PMC6129009 | Open | 42,5 % ; femmes 47 % |
| SR-25 | NSI dental Pakistan underreporting | Pervaiz M, Gilbert R, Ali N | 2018 | Int J Dent | PMID:29623091 / PMC5829343 | Open | 30–73 % ; sous-déclaration importante |
| SR-26 | NSI home care nurses SR meta | Brouillette NM, Quinn MM, Kriebel D | 2017 | J Occup Environ Med | PMID:28930800 / PMC5671783 | Abstract vérifié | 5,25 % soins à domicile (nettement plus bas) |

### Sous-déclaration spécifique — études complémentaires

| # | Titre abrégé | Auteurs | Année | Journal | PMID | Accès |
|---|---|---|---|---|---|---|
| UD-01 | Underreporting NSI operating rooms review | Noguchi S, Iwaki U, et al. | 2026 | J Perioper Pract | PMID:41703433 | Abstract — paywalled |
| UD-02 | Hepatitis B sharps safety nursing clinical placement framework | Salad YM & Omar AA | 2026 | Adv Med Educ Pract | PMID:42947742 / PMC13709976 | Open (PMC) |
| UD-03 | Hepatitis B immunization healthcare students narrative review | Ippoliti L, Giovinazzo V, et al. | 2026 | Vaccines (Basel) | PMID:42797553 / PMC13611416 | Open (PMC) |
| UD-04 | NSI Hera General Hospital KSA retrospective | Dosh H, Abdu BO, et al. | 2025 | Cureus | PMID:41466813 / PMC12744521 | Open (PMC) |

### AES/NSI — Maghreb et Afrique du Nord comparables

| # | Titre abrégé | Auteurs | Année | Journal | PMID | Accès |
|---|---|---|---|---|---|---|
| MG-01 | AES personnel hospitalier universitaire Algérie | Derkaoui DK, Dali-Ali A, et al. | 2022 | Afr Health Sci 22(4):641–647 | PMID:37092102 / PMC10117515 | Open (PMC) |
| MG-02 | OEBB étudiants infirmiers stagiaires Maroc | El Bouazzi O, Toujami Z, et al. | 2023 | J Public Health Afr 14(6):2336 | PMID:37538936 / PMC10395367 | Open (PMC) |
| MG-03 | AES étudiants dentaires Rabat Maroc | Amminou L, Soualem H, et al. | 2026 | Infect Prev Pract 8(1):100498 | PMID:41488818 / PMC12756618 | Open (PMC) |

### Santé numérique et mHealth

| # | Titre abrégé | Auteurs | Année | Journal | PMID | Accès |
|---|---|---|---|---|---|---|
| DH-01 | mHealth adoption HCW developing world scoping review | Addotey-Delove M, Scott RE, Mars M | 2023 | Int J Environ Res Public Health 20(2) | PMID:36673995 / PMC9858911 | Open (PMC) |
| DH-02 | Problematic mobile phone use nurses SR | López-Gutiérrez G, Gutiérrez-Puertas V, et al. | 2026 | J Nurs Manag 2026(1):e3543130 | PMID:41873504 / PMC13140184 | Open (PMC) |
| DH-03 | Microlearning vs traditional instruction nursing students | Mohammed FI, Abualhoul M, et al. | 2026 | BMC Nurs 25(1) | PMID:42972328 / PMC13726028 | Open (BMC) |

### KAP IPC infirmiers — revues systématiques complémentaires

| # | Titre abrégé | Auteurs | Année | Journal | PMID | Accès |
|---|---|---|---|---|---|---|
| KAP-01 | KAP IPC nursing students SR | De Maya-Martínez A, Cauli O, et al. | 2026 | Diseases (Basel) 14(7) | PMID:42505591 / PMC13409653 | Open (PMC) |

---

## Résumé de transfert vers les lots suivants

Ce Batch 4 fournit la base épidémiologique pour :

1. **Batch 5 — Spécification finale intégrée** (déjà livré) : les données épidémiologiques ici recueillies renforcent et complètent la base factuelle du Batch 5 existant. Aucune contradiction identifiée avec les conclusions du Batch 5 — ce rapport apporte la granularité tunisienne qui manquait dans la synthèse globale.

2. **Programme III Batch 1 (Protocoles cliniques tunisiens AES)** : les études Baraketi 2026, Kacem 2022, Hajjaji Darouiche 2014 et Ennigrou 2004 constituent la base épidémiologique nationale sur laquelle les protocoles cliniques s'appliquent.

3. **Programme III Batch 2 (Questionnaire PFE / méthodologie d'évaluation)** : la prévalence AES et les données KAP (Belgacem 2023, Chelly 2025) fournissent les dimensions de connaissance à mesurer dans l'instrument d'évaluation.

4. **Programme III Batch 3 (Besoins infirmiers, design centré utilisateur)** : les données démographiques (Shili 2018), les scores PSC (Tlili/Aouicha series) et les barrières au signalement (Braiki 2019, Baraketi 2026) définissent les besoins utilisateurs prioritaires.

---

*Fin du document — SANAD Research Programme II, Batch 4.*  
*Document approuvé pour révision académique — implémentation suspendue jusqu'à validation par le responsable du projet.*
