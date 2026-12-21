import logoCnam from './assets/cnam.svg'
import logoAmeli from './assets/ameli.svg'
import logoAmeliPro from './assets/ameli-pro.svg'
import logoCompteAmeli from './assets/compte-ameli.svg'

export const secondaryLogoMapping = {
	'cnam': {
		src: logoCnam,
		localeKey: 'logoCnam',
	},
	'ameli': {
		src: logoAmeli,
		localeKey: 'logoAmeli',
	},
	'ameli-pro': {
		src: logoAmeliPro,
		localeKey: 'logoAmeliPro',
	},
	'compte-ameli': {
		src: logoCompteAmeli,
		localeKey: 'logoCompteAmeli',
	},
} as const
