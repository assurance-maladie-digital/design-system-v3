import { ref, watch, nextTick, toValue, type MaybeRefOrGetter, type Ref } from 'vue'

export type ItemType = {
	[key: string]: unknown
}

export interface UseSySelectKeyboardOptions {
	isOpen: Ref<boolean>
	formattedItems: Ref<ItemType[]>
	toggleMenu: (skipInitialFocus?: boolean) => void
	selectItem: (item: ItemType | null | undefined, event?: Event) => void
	getItemText: (item: unknown) => unknown
	/**
	 * Préfixe des ids d'options. Accepte une ref ou un getter pour suivre un id de liste réactif.
	 */
	optionIdPrefix?: MaybeRefOrGetter<string>
	focusListItem?: boolean
	skipInitialFocus?: Ref<boolean>
	/**
	 * Index de l'option sélectionnée (-1 si aucune). S'il est fourni, la liste s'ouvre sur cette
	 * option, sinon sur la première (motif APG « select-only combobox »). Sans lui, la liste
	 * s'ouvre sur la dernière option parcourue, sinon sur la première.
	 */
	getSelectedIndex?: () => number
}

export function useSySelectKeyboard(options: UseSySelectKeyboardOptions) {
	const {
		isOpen,
		formattedItems,
		toggleMenu,
		selectItem,
		getItemText,
		optionIdPrefix = 'option',
		focusListItem = true,
		skipInitialFocus,
		getSelectedIndex,
	} = options

	const getOptionId = (index: number) => `${toValue(optionIdPrefix)}-${index}`
	const parseIndexFromId = (id: string | null | undefined) => {
		if (!id) return NaN
		const parts = id.split('-')
		const maybeIndex = parts[parts.length - 1] as string
		const parsed = parseInt(maybeIndex)
		return Number.isNaN(parsed) ? NaN : parsed
	}

	// État central pour le focus et la navigation
	const activeDescendantId = ref('')
	const lastFocusedIndex = ref(-1)
	// Vrai quand une touche ouvre la liste en choisissant elle-même l'option à activer
	// (flèche haut, Home, End…) : le watcher d'ouverture ne doit pas la remplacer.
	let openingWithExplicitFocus = false
	let searchText = ''
	let lastSearchTime = 0
	const searchDelay = 700

	/**
	 * Option activée à l'ouverture de la liste (clic, Entrée, Espace, flèche bas)
	 */
	const getOpeningIndex = () => {
		if (getSelectedIndex) {
			const selectedIndex = getSelectedIndex()
			return selectedIndex >= 0 && selectedIndex < formattedItems.value.length ? selectedIndex : 0
		}
		return lastFocusedIndex.value >= 0 && lastFocusedIndex.value < formattedItems.value.length
			? lastFocusedIndex.value
			: 0
	}

	/**
	 * Ouvre la liste et active l'option donnée, sans que le watcher d'ouverture ne la remplace
	 */
	const openWithFocus = (getIndex: () => number) => {
		openingWithExplicitFocus = true
		toggleMenu(true)
		nextTick(() => {
			if (!isOpen.value) {
				// Ouverture refusée (lecture seule…) : ne pas laisser le drapeau actif
				openingWithExplicitFocus = false
				return
			}
			setActiveDescendant(getIndex())
		})
	}

	/**
	 * Fonction centrale pour gérer le focus visuel et ARIA
	 * Cette fonction est le point d'entrée unique pour toute modification du focus
	 * @param index Index de l'élément à activer
	 * @param options Options supplémentaires
	 */
	const setActiveDescendant = (index: number) => {
		// Vérifier si l'index est valide
		if (index >= 0 && index < formattedItems.value.length) {
			// Mettre à jour l'ID pour ARIA
			activeDescendantId.value = getOptionId(index)
			// Stocker l'index pour référence future
			lastFocusedIndex.value = index

			// Appliquer les changements visuels au prochain cycle de rendu
			nextTick(() => {
				const element = document.getElementById(getOptionId(index))
				if (element) {
					// Supprimer le focus visuel des autres éléments
					const allItems = document.querySelectorAll('.v-list-item')
					allItems.forEach((item) => {
						if (item !== element) {
							item.classList.remove('keyboard-focused')
							item.setAttribute('tabindex', '-1')
						}
					})

					element.setAttribute('tabindex', focusListItem ? '0' : '-1')
					if (focusListItem) {
						element.focus()
					}
					element.classList.add('keyboard-focused')
					element.scrollIntoView({ block: 'nearest' })
				}
			})
		}
		else {
			// Réinitialiser le focus si l'index est invalide
			clearActiveDescendant()
		}
	}

	/**
	 * Fonction pour effacer le focus actif
	 */
	const clearActiveDescendant = () => {
		activeDescendantId.value = ''
		lastFocusedIndex.value = -1

		// Supprimer la classe de focus visuel de tous les éléments
		nextTick(() => {
			const allItems = document.querySelectorAll('.v-list-item')
			allItems.forEach((item) => {
				item.setAttribute('tabindex', '-1')
				item.classList.remove('keyboard-focused')
			})
		})
	}

	/**
	 * Fonction pour effacer seulement le focus visuel et ARIA sans réinitialiser lastFocusedIndex
	 * Utilisée quand on ferme le dropdown mais qu'on veut conserver la mémoire du dernier focus
	 */
	const clearVisualFocus = () => {
		activeDescendantId.value = ''

		// Supprimer la classe de focus visuel de tous les éléments
		nextTick(() => {
			const allItems = document.querySelectorAll('.v-list-item')
			allItems.forEach((item) => {
				item.classList.remove('keyboard-focused')
			})
		})
	}

	/**
	 * Trouve l'index de l'élément actuellement sélectionné ou actif
	 * Utilise lastFocusedIndex comme source de vérité principale
	 */
	const findSelectedItemIndex = () => {
		// Si nous avons un index mémorisé valide, l'utiliser
		if (lastFocusedIndex.value >= 0 && lastFocusedIndex.value < formattedItems.value.length) {
			return lastFocusedIndex.value
		}

		// Sinon, essayer de récupérer l'index à partir de l'ID ARIA
		if (activeDescendantId.value) {
			const activeIndex = parseIndexFromId(activeDescendantId.value)
			if (!isNaN(activeIndex) && activeIndex >= 0 && activeIndex < formattedItems.value.length) {
				// Synchroniser lastFocusedIndex avec l'index trouvé
				lastFocusedIndex.value = activeIndex
				return activeIndex
			}
		}

		return -1
	}

	// Find the next item that starts with the given character
	const findItemStartingWith = (char: string, includeCurrent = false) => {
		const lowerChar = char.toLowerCase()
		const currentIndex = findSelectedItemIndex()
		const startIndex = Math.max(0, currentIndex + (includeCurrent ? 0 : 1))

		// Search from current position to end
		for (let i = startIndex; i < formattedItems.value.length; i++) {
			const itemTextValue = getItemText(formattedItems?.value[i])
			// Ensure itemTextValue is string-like before calling toString
			const itemText = itemTextValue != null ? String(itemTextValue).toLowerCase() : ''
			if (itemText.startsWith(lowerChar)) {
				return i
			}
		}

		// If not found, search from beginning to current position
		for (let i = 0; i < startIndex; i++) {
			const itemTextValue = getItemText(formattedItems?.value[i])
			// Ensure itemTextValue is string-like before calling toString
			const itemText = itemTextValue != null ? String(itemTextValue).toLowerCase() : ''
			if (itemText.startsWith(lowerChar)) {
				return i
			}
		}

		return -1
	}

	// Keyboard event handlers
	const handleEnterKey = () => {
		if (isOpen.value) {
			const index = findSelectedItemIndex()
			if (index >= 0) {
				selectItem(formattedItems.value[index])
			}
		}
		else {
			// Sinon, ouvrir/fermer le menu
			toggleMenu()
		}
	}

	// Gestionnaire pour la touche Échap
	const handleEscapeKey = () => {
		if (isOpen.value) {
			toggleMenu()
		}
	}

	const handleSpaceKey = () => {
		if (isOpen.value) {
			const index = findSelectedItemIndex()
			if (index >= 0) {
				selectItem(formattedItems.value[index])
			}
		}
		else {
			toggleMenu()
		}
	}

	const handleDownKey = () => {
		if (!isOpen.value) {
			// Ouvrir sans déplacer la sélection : l'option sélectionnée est activée (motif APG)
			openWithFocus(getOpeningIndex)
		}
		else {
			// Utiliser lastFocusedIndex comme point de départ (pas l'item sélectionné)
			const currentIndex = lastFocusedIndex.value >= 0 ? lastFocusedIndex.value : 0
			const nextIndex = Math.min(currentIndex + 1, formattedItems.value.length - 1)
			setActiveDescendant(nextIndex)
		}
	}

	const handleUpKey = () => {
		if (!isOpen.value) {
			// Aller au premier item quand on ouvre avec flèche haut (motif APG)
			openWithFocus(() => 0)
		}
		else {
			const currentIndex = findSelectedItemIndex()
			// Ne pas boucler : rester au premier item si on est déjà au premier
			const prevIndex = currentIndex >= 0 ? Math.max(currentIndex - 1, 0) : 0
			setActiveDescendant(prevIndex)
		}
	}

	const handleCharacterKey = (event: KeyboardEvent) => {
		if (event.ctrlKey || event.altKey || event.metaKey) return
		if (event.key.length !== 1) return
		if (!event.key.match(/\S/)) return

		const now = Date.now()
		const previous = now - lastSearchTime < searchDelay ? searchText : ''
		const key = event.key.toLowerCase()
		// Les frappes répétées parcourent les options de même initiale.
		const cycling = previous.length > 0 && [...previous].every(char => char === key)
		searchText = cycling ? key : previous + key
		lastSearchTime = now
		const index = findItemStartingWith(searchText, Boolean(previous) && !cycling)
		if (index < 0) return

		if (!isOpen.value) {
			openWithFocus(() => index)
		}
		else {
			// Menu déjà ouvert, définir le focus immédiatement
			setActiveDescendant(index)
		}
	}

	const handleHomeKey = () => {
		if (!isOpen.value) {
			// Aller au premier item
			openWithFocus(() => 0)
		}
		else {
			// Menu déjà ouvert, aller au premier item
			setActiveDescendant(0)
		}
	}

	const handleEndKey = () => {
		if (!isOpen.value) {
			// Aller au dernier item
			openWithFocus(() => formattedItems.value.length - 1)
		}
		else {
			// Menu déjà ouvert, aller au dernier item
			setActiveDescendant(formattedItems.value.length - 1)
		}
	}

	const handlePageUpKey = () => {
		if (!isOpen.value) {
			// Aller au premier item
			openWithFocus(() => 0)
		}
		else {
			// Menu déjà ouvert, naviguer de 10 items vers le haut
			const currentIndex = lastFocusedIndex.value >= 0 ? lastFocusedIndex.value : 0
			const newIndex = Math.max(currentIndex - 10, 0)
			setActiveDescendant(newIndex)
		}
	}

	const handlePageDownKey = () => {
		if (!isOpen.value) {
			// Aller au dernier item
			openWithFocus(() => formattedItems.value.length - 1)
		}
		else {
			// Menu déjà ouvert, naviguer de 10 items vers le bas
			const currentIndex = lastFocusedIndex.value >= 0 ? lastFocusedIndex.value : 0
			const newIndex = Math.min(currentIndex + 10, formattedItems.value.length - 1)
			setActiveDescendant(newIndex)
		}
	}

	const handleTabKey = () => {
		// Fermer le menu (la navigation Tab normale continuera après)
		if (isOpen.value) {
			isOpen.value = false
			clearActiveDescendant()
		}
		// Ne pas empêcher le comportement par défaut de Tab pour permettre
		// la navigation vers l'élément suivant focusable
	}

	// Watch activeDescendantId pour synchroniser lastFocusedIndex
	watch(activeDescendantId, (newId) => {
		if (newId) {
			const index = parseIndexFromId(newId)
			if (!isNaN(index) && index >= 0 && index < formattedItems.value.length) {
				// Synchroniser lastFocusedIndex avec l'ID ARIA
				lastFocusedIndex.value = index
			}
		}
	})

	// Gérer l'ouverture et la fermeture de la liste
	watch(isOpen, (open) => {
		if (open) {
			if (openingWithExplicitFocus) {
				// La touche qui a ouvert la liste a déjà choisi l'option à activer
				openingWithExplicitFocus = false
				return
			}
			if (skipInitialFocus?.value) return
			nextTick(() => {
				setActiveDescendant(getOpeningIndex())
			})
		}
		else {
			searchText = ''
			lastSearchTime = 0
			// Conserver lastFocusedIndex mais effacer le focus visuel et ARIA
			clearVisualFocus()
		}
	})

	// Fonction utilitaire pour restaurer le focus après une action
	const restoreFocus = () => {
		if (isOpen.value) {
			// Si la liste est ouverte, restaurer le focus sur le dernier élément actif ou le premier élément
			const indexToFocus = lastFocusedIndex.value >= 0 ? lastFocusedIndex.value : 0
			setActiveDescendant(indexToFocus)
		}
	}

	// Return the composable API
	return {
		activeDescendantId,
		getOptionId,
		lastFocusedIndex,
		setActiveDescendant,
		clearActiveDescendant,
		findSelectedItemIndex,
		findItemStartingWith,
		handleEnterKey,
		handleSpaceKey,
		handleDownKey,
		handleUpKey,
		handleCharacterKey,
		handleEscapeKey,
		handleHomeKey,
		handleEndKey,
		handlePageUpKey,
		handlePageDownKey,
		handleTabKey,
		restoreFocus,
	}
}
