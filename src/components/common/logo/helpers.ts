import darkLogo from '@assets/images/darkLogo.webp';
import lightLogo from '@assets/images/lightLogo.webp';
import LightLogoWithSlogan from '@assets/images/lightLogoWithSlogan.svg';
import DarkLogoWithSlogan from '@assets/images/darkLogoWithSlogan.svg';

type Theme = 'light' | 'dark';

export const mapLogoVariants = {
	base: {
		light: lightLogo,
		dark: darkLogo
	},
	logoWithSlogan: {
		light: LightLogoWithSlogan,
		dark: DarkLogoWithSlogan
	}
} as const;

export const getLogoSrc = (theme: Theme, showSlogan: boolean) => {
	const style = showSlogan ? 'logoWithSlogan' : 'base';

	return mapLogoVariants[style][theme];
};