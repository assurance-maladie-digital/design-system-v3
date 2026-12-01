import { describe, expect, it } from 'vitest'
import meta, { Boolean, Default, FilterCombination } from '../FilterInline.stories'

describe('FilterInline stories', () => {
	it('documente les libellés de slots figés sans les exposer comme controls de FilterInline', () => {
		expect(meta.argTypes).not.toHaveProperty('label')

		for (const story of [Default, FilterCombination, Boolean]) {
			expect(story.args).not.toHaveProperty('label')
			expect(story.argTypes?.label).toBeUndefined()
			expect(story.parameters?.docs?.description?.story).toMatch(/libellé/i)
			expect(story.parameters?.docs?.description?.story).toMatch(/fixé/i)
		}
	})
})
