import {Roboto} from 'next/font/google';
import localFont from 'next/font/local';

export const fsAlbert = localFont({
	src: [
		{
			path: './FS-Albert-Arabic-Web-Bolder.ttf',
			style: 'normal',
			weight: '800'
		},
		{
			path: './FS-Albert-Arabic-Web-Bold.ttf',
			style: 'normal',
			weight: '700'
		},
		{
			path: './FS-Albert-Arabic-Web-Medium.ttf',
			style: 'normal',
			weight: '500'
		},
		{
			path: './FS-Albert-Arabic-Web-Light.ttf',
			style: 'normal',
			weight: 'normal'
		}
	],
	display: 'swap',
	variable: '--fs-albert',
	adjustFontFallback: false
});

export const roboto = Roboto({
	weight: ['400', '500', '700', '800'],
	subsets: ['latin'],
	variable: '--fs-roboto',
	display: 'swap',
	adjustFontFallback: false
});
export const riyalSaudiFs = localFont({
	src: [
		{
			path: './Saudi_Riyal.ttf',
			style: 'normal',
			weight: 'normal'
		}
	],

	display: 'swap',
	variable: '--fs-albert',
	adjustFontFallback: false
});
