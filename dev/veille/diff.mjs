// Diff ordonné par blocs : conserve les doublons et les déplacements.
export function diff(before, after) {
	if (before === after) return { removed: [], added: [] }
	const allA = before ? before.split('\n') : [], allB = after ? after.split('\n') : []
	let start = 0
	while (start < allA.length && start < allB.length && allA[start] === allB[start]) start++
	let endA = allA.length, endB = allB.length
	while (endA > start && endB > start && allA[endA - 1] === allB[endB - 1]) {
		endA--
		endB--
	}
	const a = allA.slice(start, endA), b = allB.slice(start, endB)
	if (a.length * b.length > 4_000_000) throw new Error('Document trop volumineux pour le diff du POC')
	const matrix = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1))
	for (let i = a.length - 1; i >= 0; i--) {
		for (let j = b.length - 1; j >= 0; j--) {
			matrix[i][j] = a[i] === b[j] ? matrix[i + 1][j + 1] + 1 : Math.max(matrix[i + 1][j], matrix[i][j + 1])
		}
	}
	const removed = [], added = []
	let i = 0, j = 0
	while (i < a.length || j < b.length) {
		if (i < a.length && j < b.length && a[i] === b[j]) {
			i++
			j++
		}
		else if (j < b.length && (i === a.length || matrix[i][j + 1] >= matrix[i + 1][j])) added.push({ line: start + j + 1, text: b[j++] })
		else removed.push({ line: start + i + 1, text: a[i++] })
	}
	return { removed, added }
}
