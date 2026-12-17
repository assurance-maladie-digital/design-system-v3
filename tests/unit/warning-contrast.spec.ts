import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const files = [
	'src/components/Customs/SyTextField/SyTextField.vue',
	'src/components/DatePicker/DateTextInput/DateTextInput.vue',
	'src/components/PasswordField/PasswordField.vue',
	'src/components/MonthPicker/MonthPickerText/MonthPickerInput.vue',
]

describe('contraste de l\'état warning (RGAA 3.2 / 3.3)', () => {
	it.each(files)('%s n\'utilise ni --v-theme-warning ni --v-theme-border-warning dans ses styles', (file) => {
		const source = readFileSync(resolve(process.cwd(), file), 'utf-8')
		const styleStart = source.indexOf('<style')

		expect(styleStart).toBeGreaterThan(-1)
		const styles = source.slice(styleStart)

		// (?![-\w]) : exclut les tokens légitimes comme --v-theme-warning-variant
		expect(styles).not.toMatch(/--v-theme-warning(?![-\w])/)
		expect(styles).not.toContain('--v-theme-border-warning')
	})

	it('SyTextField utilise on-warning-variant pour l\'état warning', () => {
		const source = readFileSync(resolve(process.cwd(), files[0]!), 'utf-8')
		const block = source.slice(source.indexOf('.warning-field {'))

		expect(block).toContain('--v-theme-on-warning-variant')
	})
})
