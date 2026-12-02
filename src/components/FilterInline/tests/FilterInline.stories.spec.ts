import { describe, expect, it } from 'vitest'
import * as stories from '../FilterInline.stories'
import mdx from '../FilterInline.mdx?raw'

// Une description de story n'est visible que si la doc l'affiche avec <Description>.
// `<Canvas>` seul ne la rend pas : sans ce bloc, la description serait perdue.
describe('FilterInline stories', () => {
	const describedStories = Object.entries(stories)
		.filter(([name]) => name !== 'default')
		.filter(([, story]) => Boolean(
			(story as { parameters?: { docs?: { description?: { story?: string } } } })
				.parameters?.docs?.description?.story,
		))
		.map(([name]) => name)

	it('a des stories décrites', () => {
		expect(describedStories.length).toBeGreaterThan(0)
	})

	it.each(describedStories)('affiche la description de %s dans FilterInline.mdx', (name) => {
		expect(mdx).toMatch(new RegExp(`<Description\\s+of=\\{FilterInlineStories\\.${name}\\}\\s*/>`))
	})
})
