import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {UseFormReturn} from 'react-hook-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useEffect} from 'react';
import {getSessionStorage, removeSessionStorage} from '@bloovo/web-core/utils';

export const useDropdownStatusSearch = ({
	revalidateApiKey,
	name,
	defaultSelectedValue = 'active'
}: {
	revalidateApiKey: string;
	name: string;
	defaultSelectedValue?: string;
}): {
	selectedValue: string;
	handleUrlQuery: ({methods, name}: {methods: UseFormReturn<{[key: string]: string}>; name: string}) => void;
} => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const selectedValue = searchParams.get(name) || defaultSelectedValue;

	useEffect(() => {
		return () => removeSessionStorage({name: 'hasPendingRevalidation'});
	}, []);

	const handleUrlQuery = async ({methods, name}: {methods: UseFormReturn<{[key: string]: string}>; name: string}) => {
		const value = methods.getValues(name);
		if (value === selectedValue) return;
		const existingParams = new URLSearchParams(searchParams);
		existingParams.set(name, value);
		methods.setValue(name, value);
		existingParams.delete('page');
		// this line if the selected value will not pass to the Backend make the value of it null
		if (value === undefined) existingParams.delete(name);
		const query = existingParams.toString();
		router.push(`${pathname}?${query}`);
		let hasPendingRevalidation: string | null = getSessionStorage({name: 'hasPendingRevalidation'}) as
			| string
			| null;
		if (hasPendingRevalidation && hasPendingRevalidation === 'true') {
			await revalidateByBaseApiKeys({
				keysToRevalidate: [revalidateApiKey],
				forceOptions: true
			});
			removeSessionStorage({name: 'hasPendingRevalidation'});
		}
	};

	return {
		selectedValue,
		handleUrlQuery
	};
};
