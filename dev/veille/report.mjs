const labels = { pending: 'À examiner', accepted: 'Action retenue', dismissed: 'Écartée' }
export const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[character])
const date = value => new Date(value).toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })
const safeUrl = value => /^https?:\/\//.test(value) ? escape(value) : '#'
const impactDescription = impact => escape((impact.causes ?? [impact]).map(cause => `${cause.path.join(' → ')} → [${cause.symbols.join(', ')}]`).join(' ; '))
const diffList = (items, title) => `<section><h4>${title}</h4>${items.length ? `<ol>${items.slice(0, 80).map(item => `<li value="${item.line}"><pre>${escape(item.text.slice(0, 3000))}${item.text.length > 3000 ? '… (bloc complet dans la preuve JSON)' : ''}</pre></li>`).join('')}</ol>${items.length > 80 ? '<p>Aperçu limité à 80 blocs ; consulter la preuve JSON complète.</p>' : ''}` : '<p>Aucun bloc.</p>'}</section>`

export function renderReport(state, { demo = false, token = '', filter = 'all', version = 'all', upgrade = 'all', currentVersion = '', includeGeneral = true, message = '' } = {}) {
	const versions = [...new Set(state.alerts.flatMap(alert => alert.vuetifyVersions ?? []))].sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
	const alerts = state.alerts.filter(alert => (upgrade === 'all' || alert.upgradeId === upgrade) && (filter === 'all' || alert.status === filter) && (version === 'all' || alert.vuetifyVersions?.includes(version) || (includeGeneral && !alert.vuetifyVersions?.length)))
	const assessment = state.upgrades?.find(item => item.id === upgrade) ?? state.upgrades?.at(-1)
	const latest = state.runs.at(-1)
	const sourceStatuses = [...new Map(state.runs.flatMap(run => run.sources.map(source => [source.id, { ...source, at: run.at }]))).values()]
	return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Veille Synapse — alertes documentaires</title><link rel="stylesheet" href="/style.css"></head>
<body><a class="skip" href="#contenu">Aller aux alertes</a>
<header><p>Synapse · Laboratoire de maintenance</p><h1>Veille documentaire</h1>
<p>${demo ? '<strong>Démonstration — changements fictifs, cartographie réelle.</strong>' : 'Collectes TinyFetch — sources externes.'}</p>
<p>Contenu, API, styles et accessibilité : des preuves pour décider quoi vérifier.</p></header>
<main id="contenu"><p role="status">${escape(message)}</p>
<section id="evaluation" aria-labelledby="montee"><h2 id="montee">Évaluer une montée de version Vuetify</h2>
<p>Choisissez votre départ et votre cible. Seules les releases stables <strong>départ &lt; version ≤ cible</strong> entrent dans cette évaluation ; la dernière version n’est pas imposée.</p>
${demo ? '<p><strong>Exemple fictif disponible : 3.12.2 → 3.12.3.</strong> Le mode live consulte les vraies releases GitHub, sans clé TinyFetch.</p>' : '<p>La requête parcourt l’historique GitHub, y compris les versions intermédiaires et les backports. Elle peut prendre quelques instants.</p>'}
<form action="/upgrade" method="post"><fieldset><legend>Intervalle à évaluer</legend><input type="hidden" name="token" value="${escape(token)}">
<label for="from">Version actuelle exacte (à confirmer)</label><input id="from" name="from" required pattern="[0-9]+[.][0-9]+[.][0-9]+" value="${escape(demo ? '3.12.2' : /^\d+\.\d+\.\d+$/.test(currentVersion) ? currentVersion : '')}" placeholder="3.12.2">
<label for="to">Version cible exacte</label><input id="to" name="to" required pattern="[0-9]+[.][0-9]+[.][0-9]+" value="${demo ? '3.12.3' : ''}" placeholder="Exemple : 3.12.3">
<button>Évaluer cet intervalle</button></fieldset></form>
${assessment ? `<p><strong>Évaluation ${escape(assessment.from)} → ${escape(assessment.to)}</strong> : ${assessment.releaseCount} release(s), collectée le ${escape(date(assessment.at))}. Couverture : ${escape(assessment.coverage)}.</p><p>Les notes publiées constituent des pistes de vérification. Les différences de code non documentées et le rendu réel ne sont pas analysés par ce POC.</p>` : '<p>Aucune montée de version évaluée.</p>'}</section>
<section aria-labelledby="bilan"><h2 id="bilan">État de la veille</h2>
<div class="metrics"><p><strong>${state.alerts.filter(item => item.status === 'pending').length}</strong> à examiner</p>
<p><strong>${state.alerts.filter(item => item.status === 'accepted').length}</strong> actions retenues</p>
<p><strong>${sourceStatuses.filter(item => item.status === 'erreur').length}</strong> sources en erreur</p></div>
<p>Une alerte signale un impact potentiel. Elle ne prouve ni régression, ni non-conformité RGAA.</p>
<p>Les versions affichées sont les contraintes déclarées dans package.json ; la version réellement installée et l’applicabilité restent à vérifier.</p></section>
<p>Styles : CSS lié, styles intégrés et attributs du contenu principal. Les styles injectés uniquement par JavaScript et le rendu calculé nécessitent des tests dans un navigateur. Les feuilles partagées peuvent concerner plusieurs pages.</p>
<section aria-labelledby="collectes"><h2 id="collectes">Dernière collecte</h2>
${latest ? `<p>Dernière exécution : ${escape(date(latest.at))} (Europe/Paris). État le plus récent de chaque source :</p><ul>${sourceStatuses.map(source => `<li><strong>${escape(source.id)}</strong> : ${escape(source.status)}${source.coverage ? ` — ${escape(source.coverage)}` : ''}${source.error ? ` — ${escape(source.error)}` : ''}${source.warnings?.length ? ` — Attention : ${escape(source.warnings.join(' '))}` : ''} (${escape(date(source.at))})</li>`).join('')}</ul>` : '<p>Aucune collecte. Lancez pnpm veille:demo ou pnpm veille:collect.</p>'}
<details><summary>Historique des collectes (${state.runs.length})</summary><ul>${state.runs.map(run => `<li>${escape(date(run.at))} — ${run.sources.map(source => `${escape(source.id)} : ${escape(source.status)}`).join(' ; ')}</li>`).join('')}</ul></details></section>
<section aria-labelledby="alertes"><h2 id="alertes">Alertes et décisions</h2>
<form action="/" method="get" class="filters"><label for="filter">État</label> <select id="filter" name="status">${[['all', 'Toutes les alertes'], ...Object.entries(labels)].map(([key, label]) => `<option value="${key}"${filter === key ? ' selected' : ''}>${label}</option>`).join('')}</select>
<label for="upgrade">Évaluation</label><select id="upgrade" name="upgrade"><option value="all">Toute la veille</option>${(state.upgrades ?? []).toReversed().map(item => `<option value="${escape(item.id)}"${upgrade === item.id ? ' selected' : ''}>${escape(item.from)} → ${escape(item.to)} · ${escape(date(item.at))}</option>`).join('')}</select>
<label for="version">Version de Vuetify</label><select id="version" name="version"><option value="all">Toutes les versions</option>${versions.map(item => `<option value="${escape(item)}"${version === item ? ' selected' : ''}>${escape(item)}</option>`).join('')}</select>
<label><input type="checkbox" name="general" value="1"${includeGeneral ? ' checked' : ''}> Inclure les alertes générales sans version exacte</label><button>Filtrer</button></form>
<p>${alerts.length} alerte(s) affichée(s). Le filtre porte sur la version annoncée par la release ; il ne détermine pas automatiquement si votre installation est affectée. Les versions proposées sont celles des alertes collectées.</p>
${alerts.length
	? alerts.toReversed().map(alert => `<article id="alert-${escape(alert.id)}" aria-labelledby="title-${escape(alert.id)}">
<p class="eyebrow">${labels[alert.status]} · ${escape(date(alert.at))}</p>
<h3 id="title-${escape(alert.id)}">${escape(alert.source.label)}</h3>
<p><strong>Vuetify : ${alert.vuetifyVersions?.length ? escape(alert.vuetifyVersions.join(', ')) : 'documentation générale, version exacte non établie'}</strong></p>
<p><strong>${escape(alert.classification?.priority ?? 'À qualifier')}</strong> · ${escape(alert.classification?.category ?? 'Documentation / comportement')}</p>
<p><a href="${safeUrl(alert.source.url)}">Consulter la source officielle</a> · ${escape(alert.source.symbols.join(', '))}</p>
${alert.source.scope ? `<p><strong>${alert.source.scope === 'targeted' ? 'Périmètre ciblé' : 'Périmètre élargi'}</strong> : ${escape(alert.source.scopeReason)} Symboles détectés : ${escape(alert.source.detectedSymbols?.join(', ') || 'aucun')}.</p>` : ''}
<p>Observation précédente : ${escape(date(alert.beforeAt))}<br>Nouvelle observation : ${escape(date(alert.afterAt))}</p>
<h4>${alert.upgradeId ? 'Notes publiées pour cette version intermédiaire' : 'Preuve du changement'}</h4>
${alert.upgradeId ? '<p>Ces notes de release sont des changements annoncés par l’éditeur dans l’intervalle choisi, à qualifier sur Synapse.</p>' : ''}
<div class="diff">${diffList(alert.changes.removed, '− Blocs retirés')}${diffList(alert.changes.added, alert.upgradeId ? 'Notes de release' : '+ Blocs ajoutés')}</div>
<details><summary>Traçabilité et preuves complètes</summary>
<p>Les numéros désignent les blocs du contenu normalisé.</p>
<p><a href="/evidence/${escape(alert.before)}">Observation précédente (JSON)</a> · <a href="/evidence/${escape(alert.after)}">Nouvelle observation (JSON)</a></p>
<p>SHA-256 avant : <code>${escape(alert.hashes[0])}</code><br>SHA-256 après : <code>${escape(alert.hashes[1])}</code></p>
<p>Cartographie : <code>${escape(alert.graph.ref)} @ ${escape(alert.graph.commit)}</code>, générée le ${escape(date(alert.graph.generatedAt))}.</p>
<p>Contraintes déclarées : <code>${escape(JSON.stringify(alert.versions))}</code></p></details>
<h4>Composants potentiellement concernés (${alert.impacts.length})</h4>
<p>Rapprochement conservateur avec le catalogue : une dépendance n’établit pas à elle seule une régression. Les dépendances internes de Vuetify et les changements globaux demandent une qualification manuelle. Pour chaque usage Vuetify d’origine, un chemin représentatif est conservé, pas tous les chemins possibles.</p>
${alert.impacts.length ? `<ul>${alert.impacts.filter(impact => impact.direct).map(impact => `<li><strong>${escape(impact.component)}</strong> — usage Vuetify dans le catalogue : <code>${impactDescription(impact)}</code></li>`).join('')}</ul><details><summary>Impacts indirects à confirmer (${alert.impacts.filter(impact => !impact.direct).length})</summary><ul>${alert.impacts.filter(impact => !impact.direct).map(impact => `<li><strong>${escape(impact.component)}</strong> : <code>${impactDescription(impact)}</code></li>`).join('')}</ul></details>` : '<p>Aucune correspondance dans le catalogue : analyse manuelle nécessaire.</p>'}
<h4>Action proposée</h4><p>Vérifier si le changement s’applique à la version utilisée, lire le diff puis exécuter les tests ciblés des composants concernés.</p>
<ul>${alert.source.checks.map(check => `<li>${escape(check)}</li>`).join('')}</ul>
<p>En cas de modification du focus ou du clavier, contrôler notamment RGAA 7.3 et 10.7 sur le composant rendu. <a href="https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/">Référentiel RGAA</a>.</p>
<form action="/decision" method="post"><fieldset><legend>Décision de l’équipe pour ${escape(alert.source.label)}</legend>
<input type="hidden" name="token" value="${escape(token)}"><input type="hidden" name="id" value="${escape(alert.id)}">
<label for="reviewer-${escape(alert.id)}">Votre nom (déclaratif)</label><input id="reviewer-${escape(alert.id)}" name="reviewer" required maxlength="100" autocomplete="name">
<label for="comment-${escape(alert.id)}">Justification / prochaine action</label><textarea id="comment-${escape(alert.id)}" name="comment" required maxlength="2000" rows="3"></textarea>
<label for="decision-${escape(alert.id)}">Décision</label><select id="decision-${escape(alert.id)}" name="status">${Object.entries(labels).map(([key, label]) => `<option value="${key}"${alert.status === key ? ' selected' : ''}>${label}</option>`).join('')}</select>
<button>Enregistrer la décision</button></fieldset></form>
${alert.decisions.length ? `<h4>Journal des décisions</h4><ul>${alert.decisions.map(decision => `<li>${escape(date(decision.at))} — ${escape(decision.reviewer)} : ${labels[decision.status]} — ${escape(decision.comment)}</li>`).join('')}</ul>` : '<p>Aucune décision enregistrée.</p>'}
</article>`).join('')
	: '<p>Aucune alerte pour ce filtre. Une première collecte initialise les références sans créer d’alerte.</p>'}</section>
</main><footer><p>POC local · validation humaine · aucune modification automatique du Design System.</p></footer></body></html>`
}
