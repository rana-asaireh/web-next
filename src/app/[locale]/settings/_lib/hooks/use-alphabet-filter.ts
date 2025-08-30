'use client';

import {useState, useCallback, useEffect, useMemo} from 'react';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useLocale} from 'next-intl';

const EN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const AR_ALPHABET = [
	'ا',
	'ب',
	'ت',
	'ث',
	'ج',
	'ح',
	'خ',
	'د',
	'ذ',
	'ر',
	'ز',
	'س',
	'ش',
	'ص',
	'ض',
	'ط',
	'ظ',
	'ع',
	'غ',
	'ف',
	'ق',
	'ك',
	'ل',
	'م',
	'ن',
	'ه',
	'و',
	'ي'
];

export const useAlphabetFilter = (): {
	alphabet: string[];
	activeLetter: string | null;
	handleClick: ({letter}: {letter: string}) => void;
} => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const locale = useLocale()?.toLowerCase();

	const alphabet = useMemo(
		() => (locale?.startsWith('ar') ? AR_ALPHABET : EN_ALPHABET),
		[locale]
	);

	const [activeLetter, setActiveLetter] = useState<string | null>(null);

	useEffect(() => {
		const params = new URLSearchParams(searchParams?.toString());
		const alphabetQuery = params.get('start_with');
		setActiveLetter(alphabetQuery || null);
	}, [pathname, searchParams]);

	const routeWithQuery = useCallback(
		({pathname, queryString}: {pathname: string; queryString: string}) => {
			router.replace(
				queryString ? `${pathname}?${queryString}` : pathname,
				{
					scroll: false
				}
			);
		},
		[router]
	);

	const setQuery = useCallback(
		({letter}: {letter: string | null}) => {
			const params = new URLSearchParams(searchParams?.toString());
			if (letter) params.set('start_with', letter);
			else params.delete('start_with');
			routeWithQuery({pathname, queryString: params.toString()});
		},
		[pathname, searchParams, routeWithQuery]
	);

	const handleClick = useCallback(
		({letter}: {letter: string}) => {
			const next = activeLetter === letter ? null : letter;
			setActiveLetter(next);
			setQuery({letter: next});
		},
		[activeLetter, setQuery]
	);

	return {alphabet, activeLetter, handleClick};
};
