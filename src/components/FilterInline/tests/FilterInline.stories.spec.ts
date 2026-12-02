import { describe, expect, it } from 'vitest'
import meta, { Boolean, Default, FilterCombination, ManyFields } from '../FilterInline.stories'

describe('FilterInline stories', () => {
	it('documente les libellés de slots figés sans les exposer comme controls de FilterInline', () => {
		expect(meta.argTypes).not.toHaveProperty('label')

		for (const story of [Default, FilterCombination, Boolean, ManyFields]) {
			expect(story.args).not.toHaveProperty('label')
			expect(story.argTypes?.label).toBeUndefined()
			expect(story.parameters?.docs?.description?.story).toMatch(/libellé/i)
			expect(story.parameters?.docs?.description?.story).toMatch(/fixé/i)
		}
	})

	it('ne mélange pas un label de slot avec les args transmis à FilterInline', () => {
		const filterInlineTemplates = [Default, FilterCombination, Boolean, ManyFields]
			.flatMap(story => story.parameters?.sourceCode ?? [])
			.filter(({ name }) => name === 'Template')
			.map(({ code }) => code)

		expect(filterInlineTemplates).toHaveLength(4)
		for (const template of filterInlineTemplates) {
			expect(template).not.toMatch(/<FilterInline[^>]*\blabel\s*=/s)
		}
	})
})
