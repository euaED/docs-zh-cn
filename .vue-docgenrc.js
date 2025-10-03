module.exports = {
	sources: [
		{
			root: './src',
			include: ['**/*.vue'],
			exclude: [
				'**/public/**',
				'**/node_modules/**',
				'**/.vitepress/**'
			]
		}
	],
	outDir: './src/dev-docs/components',
	plugins: [],
	// generate markdown output
	getDocFileName: (componentPath, config) => {
		const path = require('path')
		const rel = path.relative(path.resolve(__dirname, 'src'), componentPath)
		const base = rel.replace(/\.(vue)$/i, '')
		return path.join(config.outDir, `${base}.md`)
	},
	markdown: true,
	// do not display slots and events if empty
	filters: {
		functional: false
	}
}
