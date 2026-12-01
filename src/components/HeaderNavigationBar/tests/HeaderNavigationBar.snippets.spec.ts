import { describe, expect, it } from 'vitest'
import { parse } from 'vue/compiler-sfc'
import * as vuetifyComponents from 'vuetify/components'
import { analyzeSnippet, findUnknownSnippetImports, getSnippetTab } from '@tests/helpers/storySnippets'
import * as synapse from '@/main'
import {
	Default,
	WithScroll,
	WithManyItems,
	WithSlots,
	WithLogoSlot,
	WithNavigationBarPrependSlot,
	WithNavigationBarAppendSlot,
	WithNavigationMenuAppendSlot,
	WithVuetifyOptions,
	WithTabConfirmation,
} from '../HeaderNavigationBar.stories'

const stories = Object.entries({
	Default,
	WithScroll,
	WithManyItems,
	WithSlots,
	WithLogoSlot,
	WithNavigationBarPrependSlot,
	WithNavigationBarAppendSlot,
	WithNavigationMenuAppendSlot,
	WithVuetifyOptions,
	WithTabConfirmation,
})

describe('HeaderNavigationBar snippets', () => {
	it.each(stories)('compile l’extrait de %s avec ses imports explicites', (_, story) => {
		const { descriptor } = parse(getSnippetTab(story, 'Template'))
		expect(descriptor.template?.content.trim()).toBeTruthy()

		expect(analyzeSnippet(story)).toEqual({
			parseErrors: [],
			hasScriptSetup: true,
			undeclaredIdentifiers: [],
			unresolvedComponents: [],
			untypedRefs: [],
			invalidAttributes: [],
		})

		expect(findUnknownSnippetImports(story, {
			'@cnamts/synapse': synapse,
			'vuetify/components': vuetifyComponents,
		})).toEqual([])
	})

	it.each(Object.entries({ WithSlots, WithLogoSlot }))('conserve le libellé complet du logo dans %s', (_, story) => {
		const template = getSnippetTab(story, 'Template')

		expect(template).toContain('MSA : Santé, Famille, Retraite, Services')
		expect(template).not.toContain('/logo-msa.svg')
	})
})
