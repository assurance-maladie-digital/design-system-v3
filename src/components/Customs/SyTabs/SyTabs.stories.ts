import type { Meta, StoryObj } from '@storybook/vue3-vite'

import SyTabs from './SyTabs.vue'
import { ref } from 'vue'
import { mdiHome } from '@mdi/js'

// Plus d'informations sur la configuration de Storybook pour Vue:
// https://storybook.js.org/docs/vue/writing-stories/introduction

/**
 * `SyTabs` est un composant de navigation par onglets accessible et personnalisable.
 * Il permet d'organiser le contenu en sections navigables facilement via une interface à onglets.
 * Le composant implémente toutes les bonnes pratiques d'accessibilité ARIA et supporte la navigation complète au clavier.
 */
const meta = {
	title: 'Composants/Navigation/SyTabs',
	component: SyTabs,
	parameters: {
		design: { url: 'https://www.figma.com/design/m2tWjSODYdgi5POFx0cmJr/Synapse?node-id=22777-18979' },
		layout: 'fullscreen',
		controls: { exclude: ['confirmationMessage'] },
	},
	argTypes: {
		locales: {
			description: 'Surcharge des chaînes affichées à l\'utilisateur (libellés d\'accessibilité du mode navigation et du mode onglets). Les valeurs par défaut sont définies dans le fichier `locales.ts` du composant. La prop accepte un objet partiel : seules les clés renseignées surchargent les valeurs par défaut, le reste est conservé.',
			control: 'object',
			table: {
				type: { summary: 'object', detail: `{
	navigationMode: string,
	tablistMode: string,
}` },
				category: 'props',
			},
		},
		items: {
			description: 'Liste des éléments à afficher dans les onglets',
			control: 'object',
		},
		modelValue: {
			description: 'Index ou valeur de l\'onglet actuellement sélectionné (utilisé avec v-model)',
			control: 'text',
		},
		confirmTabChange: {
			description: 'Si activé, une confirmation sera demandée avant de changer d\'onglet',
			control: 'boolean',
		},
	},
	args: {
		items: [
			{ label: 'Onglet 1', value: 'tab1', content: 'Contenu de l\'onglet 1' },
			{ label: 'Onglet 2', value: 'tab2', content: 'Contenu de l\'onglet 2' },
			{ label: 'Onglet 3', value: 'tab3', content: 'Contenu de l\'onglet 3' },
		],
	},
} as Meta<typeof SyTabs>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Exemple de base du composant SyTabs avec des onglets simples.
 */
export const Default: Story = {
	args: {},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items" />
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple de base du composant SyTabs avec un onglet disabled.
 */
export const Disabled: Story = {
	args: {
		items: [
			{ label: 'Onglet 1', value: 'tab1', content: 'Contenu de l\'onglet 1' },
			{ label: 'Onglet 2', value: 'tab2', content: 'Contenu de l\'onglet 2', disabled: true },
			{ label: 'Onglet 3', value: 'tab3', content: 'Contenu de l\'onglet 3' },
		],
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items" />
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2", disabled: true },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec v-model pour contrôler l'onglet actif de façon externe.
 */
export const WithVModel: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			const activeTab = ref('tab2')

			return { args, activeTab }
		},
		template: `
      <div>
        <div class="mb-4">
          Onglet actif: {{ activeTab }}
          <button 
            class="ml-4 px-2 py-1 bg-primary text-white rounded" 
            @click="activeTab = activeTab === 'tab1' ? 'tab2' : activeTab === 'tab2' ? 'tab3' : 'tab1'"
          >
            Changer d'onglet
          </button>
        </div>
        <SyTabs v-model="activeTab" :items="args.items" />
      </div>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
  <div>
    <div class="mb-4">
      Onglet actif: {{ activeTab }}
      <button
        class="ml-4 px-2 py-1 bg-primary text-white rounded"
        @click="activeTab = activeTab === 'tab1' ? 'tab2' : activeTab === 'tab2' ? 'tab3' : 'tab1'"
      >
        Changer d'onglet
      </button>
    </div>
    <SyTabs v-model="activeTab" :items="items" />
  </div>
</template>`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { ref } from 'vue'
import { SyTabs } from '@cnamts/synapse'

const activeTab = ref('tab2')
const items = [
  { label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
  { label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
  { label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" }
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec slot tabs prepend
 */
export const WithTabsPrependSlot: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			return { args }
		},
		template: `
      <SyTabs :items="args.items">
        <template #tabs-prepend>
            <div class="d-flex align-center align-self-stretch px-4 bg-info-variant-lighten rounded">
              Tabs prepend content
            </div>
        </template>
      </SyTabs>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items">
	<template #tabs-prepend>
		<div class="d-flex align-center align-self-stretch px-4 bg-info-variant-lighten rounded">
			Tabs prepend content
		</div>
	</template>
</SyTabs>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec slot tabs append
 */
export const WithTabsAppendSlot: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			return { args }
		},
		template: `
      <SyTabs :items="args.items">
        <template #tabs-append>
            <div class="d-flex align-center align-self-stretch px-4 bg-info-variant-lighten rounded">
              Tabs append content
            </div>
        </template>
      </SyTabs>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items">
	<template #tabs-append>
		<div class="d-flex align-center align-self-stretch px-4 bg-info-variant-lighten rounded">
			Tabs append content
		</div>
	</template>
</SyTabs>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec slot tab prepend
 */
export const WithTabPrependSlot: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			return { args, mdiHome }
		},
		template: `
      <SyTabs :items="args.items">
        <template #tab-prepend="{ item, index, isActive }">
          <VIcon
              v-if="index === 0"
              class="mr-2"
              :color="isActive ? 'primary' : 'grey'"
              :icon="mdiHome"
          />
        </template>
      </SyTabs>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items">
	<template #tab-prepend="{ index, isActive }">
		<VIcon
			v-if="index === 0"
			class="mr-2"
			:color="isActive ? 'primary' : 'grey'"
			:icon="mdiHome"
		/>
	</template>
</SyTabs>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'
import { VIcon } from 'vuetify/components'
import { mdiHome } from '@mdi/js'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec slot tab append
 */
export const WithTabAppendSlot: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			return { args, mdiHome }
		},
		template: `
      <SyTabs :items="args.items">
        <template #tab-append="{ item, index, isActive }">
          <VIcon
              v-if="index === 0"
              class="ml-2"
              :color="isActive ? 'primary' : 'grey'"
              :icon="mdiHome"
          />
        </template>
      </SyTabs>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items">
	<template #tab-append="{ index, isActive }">
		<VIcon
			v-if="index === 0"
			class="ml-2"
			:color="isActive ? 'primary' : 'grey'"
			:icon="mdiHome"
		/>
	</template>
</SyTabs>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'
import { VIcon } from 'vuetify/components'
import { mdiHome } from '@mdi/js'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec slot pannel
 */
export const WithCustomContent: Story = {
	args: {
		items: [
			{ label: 'Onglet 1', value: 'tab1' },
			{ label: 'Onglet 2', value: 'tab2' },
			{ label: 'Onglet 3', value: 'tab3', content: 'Contenu de l\'onglet 3' },
		],
	},
	render: args => ({
		components: { SyTabs },
		setup() {
			return { args }
		},
		template: `
      <SyTabs :items="args.items">
        <template #panel-0>
          <div class="pa-4 bg-info-variant-lighten rounded">
            <h3 class="text-h6 font-weight-bold">Contenu personnalisé pour l'onglet 1</h3>
            <p>Vous pouvez utiliser des slots nommés <code>panel-{index}</code> pour personnaliser le contenu de chaque onglet.</p>
          </div>
        </template>
        <template #panel-1>
          <div class="pa-4 bg-success-variant-lighten rounded">
            <h3 class="text-h6 font-weight-bold text-secondary">Contenu personnalisé pour l'onglet 2</h3>
            <p>Ce panneau utilise un style différent.</p>
          </div>
        </template>
      </SyTabs>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items">
	<template #panel-0>
		<div class="pa-4 bg-info-variant-lighten rounded">
			<h3 class="text-h6 font-weight-bold">Contenu personnalisé pour l'onglet 1</h3>
			<p>Vous pouvez utiliser des slots nommés <code>panel-{index}</code> pour personnaliser le contenu de chaque onglet.</p>
		</div>
	</template>
	<template #panel-1>
		<div class="pa-4 bg-success-variant-lighten rounded">
			<h3 class="text-h6 font-weight-bold text-secondary">Contenu personnalisé pour l'onglet 2</h3>
			<p>Ce panneau utilise un style différent.</p>
		</div>
	</template>
</SyTabs>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1' },
	{ label: 'Onglet 2', value: 'tab2' },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec de nombreux onglets pour démontrer le comportement de scrolling.
 */
export const ManyTabs: Story = {
	args: {
		items: Array.from({ length: 10 }, (_, i) => ({
			label: `Onglet ${i + 1}`,
			value: `tab${i + 1}`,
			content: `Contenu de l'onglet ${i + 1}`,
		})),
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items" />
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

// Création d'un grand nombre d'onglets pour tester le comportement de défilement
const items = Array.from({ length: 10 }, (_, i) => ({
  label: \`Onglet \${i + 1}\`,
  value: \`tab\${i + 1}\`,
  content: \`Contenu de l'onglet \${i + 1}\`,
}))
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec des options de personnalisation du thème.
 */
export const CustomTheme: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			return { args }
		},
		template: `
      <SyTabs 
        :items="args.items"
        :vuetifyOptions="{
          sheet: { theme: 'dark', color: '#0C419A' },
          tab: { 'base-color': '#ffffff', 'active-color': '#ffffff', 'slider-color': '#42b983' },
          tabs: { height: '60' }
        }"
      />
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs
  :items="items"
  :vuetifyOptions="{
    sheet: { theme: 'dark', color: '#0C419A' },
    tab: { 'base-color': '#ffffff', 'active-color': '#ffffff', 'slider-color': '#42b983' },
    tabs: { height: '60' }
  }"
/>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
  { label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
  { label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
  { label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]
</script>
`,
			},
		],
	},
}

/** Exemple de personnalisation de la casse et des couleurs des onglets. */
export const CustomTabStyles: Story = {
	args: {
		items: [
			{ label: 'Onglet 1', value: 'tab1' },
			{ label: 'Onglet 2', value: 'tab2' },
		],
		vuetifyOptions: {
			tab: {
				'base-color': '#545859',
				'active-color': '#006386',
				'slider-color': '#006386',
				'text-transform': 'none',
			},
		},
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs
	:items="items"
	:vuetify-options="{
		tab: {
			'base-color': '#545859',
			'active-color': '#006386',
			'slider-color': '#006386',
			'text-transform': 'none',
		},
	}"
/>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1' },
	{ label: 'Onglet 2', value: 'tab2' },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple de SyTabs utilisé comme menu de navigation (Routing).
 * La sémantique d'accessibilité s'adapte automatiquement (utilisation d'une balise <nav> et retrait des rôles ARIA d'onglets).
 */
export const NavigationMode: Story = {
	args: {
		items: [
			{ label: 'Accueil', value: 'home', href: 'javascript:void(0)' },
			{ label: 'Profil', value: 'profile', href: 'javascript:void(0)' },
			{ label: 'Paramètres', value: 'settings', href: 'javascript:void(0)' },
		],
	},
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<SyTabs :items="items" />
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Accueil', value: 'home', href: '#' },
	{ label: 'Profil', value: 'profile', href: '#profile' },
	{ label: 'Paramètres', value: 'settings', href: '#settings' },
]
</script>
`,
			},
		],
	},
}

/**
 * Exemple avec confirmation avant changement d'onglet.
 * Démontre comment utiliser la propriété confirmTabChange et gérer l'événement confirm-tab-change.
 */
export const WithTabConfirmation: Story = {
	render: args => ({
		components: { SyTabs },
		setup() {
			return {
				args,
				showConfirmDialog: (message: string, callback: (confirmed: boolean) => void) => {
					// Dans un cas réel, vous afficheriez une boîte de dialogue personnalisée
					// Ici nous utilisons window.confirm pour la démonstration
					const confirmed = window.confirm('Voulez-vous vraiment changer d\'onglet ?')
					// Appelons le callback avec le résultat de la confirmation
					callback(confirmed)
				},
			}
		},
		template: `
      <div>
        <div class="mb-4 pa-2 bg-warning-variant-lighten">
          <strong>Note :</strong> Essayez de changer d'onglet. Une boîte de dialogue de confirmation s'affichera.
        </div>

        <SyTabs
          :items="args.items"
          :confirmTabChange="true"
          @confirm-tab-change="showConfirmDialog"
        />
      </div>
    `,
	}),
	parameters: {
		sourceCode: [
			{
				name: 'Template',
				code: `
<template>
<div>
	<div class="mb-4 pa-2 bg-warning-variant-lighten">
		<strong>Note :</strong> Essayez de changer d'onglet. Une boîte de dialogue de confirmation s'affichera.
	</div>
	<SyTabs
		:items="items"
		confirm-tab-change
		@confirm-tab-change="showConfirmDialog"
	/>
</div>
</template>
`,
			},
			{
				name: 'Script',
				code: `
<script setup lang="ts">
import { SyTabs } from '@cnamts/synapse'

const items = [
	{ label: 'Onglet 1', value: 'tab1', content: "Contenu de l'onglet 1" },
	{ label: 'Onglet 2', value: 'tab2', content: "Contenu de l'onglet 2" },
	{ label: 'Onglet 3', value: 'tab3', content: "Contenu de l'onglet 3" },
]

// Fonction pour afficher une boîte de dialogue de confirmation
function showConfirmDialog(message: string, callback: (confirmed: boolean) => void) {
	// Dans un cas réel, vous afficheriez une boîte de dialogue personnalisée
	// Ici nous utilisons window.confirm pour la démonstration
	const confirmed = window.confirm(message)
	callback(confirmed)
}
</script>
`,
			},
		],
	},
}
