'use client';

import {useState, useCallback, useEffect, useMemo} from 'react';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useLocale} from 'next-intl';
import {AR_ALPHABET, EN_ALPHABET} from '../constants/lookups.constant';

export const useAlphabetFilter = (): {
	alphabet: string[];
	handleClick: ({letter}: {letter: string}) => void;
	isActiveLetter: ({letter}: {letter: string}) => boolean;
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
			if (activeLetter === letter) {
				return;
			}
			const nextActiveLetter = letter;
			setActiveLetter(nextActiveLetter);
			setQuery({letter: nextActiveLetter});
		},
		[activeLetter, setQuery]
	);

	const isActiveLetter = ({letter}: {letter: string}) => {
		return activeLetter === letter;
	};

	return {alphabet, handleClick, isActiveLetter};
};
