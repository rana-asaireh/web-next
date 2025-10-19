import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {UseFormReturn} from 'react-hook-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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
	handleUrlQuery: ({
		methods,
		name
	}: {
		methods: UseFormReturn<{[key: string]: string}>;
		name: string;
	}) => void;
} => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const selectedValue = searchParams.get(name) || defaultSelectedValue;

	const handleUrlQuery = async ({
		methods,
		name
	}: {
		methods: UseFormReturn<{[key: string]: string}>;
		name: string;
	}) => {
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
		await revalidateByBaseApiKeys({
			keysToRevalidate: [`${revalidateApiKey}?${query}`]
		});
	};

	return {
		selectedValue,
		handleUrlQuery
	};
};
