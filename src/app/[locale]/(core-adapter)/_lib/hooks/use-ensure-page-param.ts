'use client';

import {useEffect} from 'react';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';

export const useEnsurePageParam = (): void => {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const router = useRouter();

	const ensurePageQueryParam = (
		params: Readonly<URLSearchParams>,
		path: string
	): void => {
		const hasPage = params.get('page');
		if (hasPage) return;
		const nextParams = new URLSearchParams(params.toString());
		nextParams.set('page', '1');
		router.replace(`${path}?${nextParams.toString()}`);
	};

	useEffect(() => {
		ensurePageQueryParam(searchParams, pathname);
	}, [pathname, router, searchParams]);
};
