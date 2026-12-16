export const locales = {
	title: (plural: boolean): string =>
		`Document${plural ? 's' : ''} à nous transmettre`,
	importTitle: 'Importer des fichiers',
	modalTitle: 'Fichier transmis',
	previewTitle: 'Aperçu du fichier',
	cancelBtn: 'Retour',
	confirmBtn: 'Confirmer',
} as const
