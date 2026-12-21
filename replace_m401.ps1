$path = "C:\Users\User\Desktop\sure\AES-Guardian-phase0.2\src\features\academy\modules.ts"
$content = [IO.File]::ReadAllText($path)
$old = 'D’après le Guide national (p. 17 §7.4, p. 18 §7.5 et p. 19 §7.6), le suivi après une AES prolonge l’évaluation initiale. Son contenu dépend du niveau de risque et du statut de la source.\n\nIl recouvre cinq dimensions complémentaires :\n• clinique ;\n• biologique ;\n• thérapeutique (si un traitement a été prescrit) ;\n• soutien psychologique (§7.5) ;\n• continuité informationnelle, confidentialité et coordination (devoir de confidentialité, Loi organique n° 2004-63, art. 23).\n\nDes données tunisiennes récentes montrent aussi que l’abandon survient fréquemment sans réévaluation (Baraketi et al., 2026, portée bibliographique).\n\nRepère clé : se sentir bien ne remplace jamais l’avis du professionnel autorisé.'
$new = 'D’après le Guide national (p. 17 §7.4, p. 18 §7.5 et p. 19 §7.6), le suivi après une AES prolonge l’évaluation initiale. Son contenu dépend du niveau de risque et du statut de la source. Le suivi coordonne cinq dimensions complémentaires — clinique, biologique, thérapeutique (uniquement quand un traitement a été prescrit), soutien psychologique, et continuité informationnelle et confidentialité. Leur détail et leur mise en œuvre selon chaque situation sont présentés dans la leçon M4-02 ("Que comprend le suivi médical ?"). Ce suivi reste défini par le professionnel autorisé, sans calendrier autonome ni procédure obligatoire identique pour chaque personne exposée.\n\nDes données tunisiennes récentes montrent aussi que l’abandon survient fréquemment sans réévaluation (Baraketi et al., 2026, portée bibliographique).\n\nRepère clé : se sentir bien ne remplace jamais l’avis du professionnel autorisé.'
if ($content.Contains($old)) {
    [IO.File]::WriteAllText($path, $content.Replace($old, $new))
    "REPLACED_OK"
} else {
    "NOT_FOUND"
    # show surrounding context for debugging
    $idx = $content.IndexOf("Il recouvre cinq dimensions")
    if ($idx -ge 0) { $content.Substring($idx, 120) }
    else { "anchor not found either" }
}
