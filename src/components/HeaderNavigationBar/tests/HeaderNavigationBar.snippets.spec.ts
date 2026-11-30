import { describe, expect, it } from 'vitest'
import * as vuetifyComponents from 'vuetify/components'
import { analyzeSnippet, findUnknownSnippetImports } from '@tests/helpers/storySnippets'
import * as synapse from '@/main'
import { WithNavigationBarAppendSlot, WithNavigationMenuAppendSlot, WithSlots } from '../HeaderNavigationBar.stories'

const stories = Object.entries({ WithSlots, WithNavigationBarAppendSlot, WithNavigationMenuAppendSlot })

describe('HeaderNavigationBar snippets', () => {
	it.each(stories)('compile l’extrait de %s avec ses imports explicites', (_, story) => {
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
})
