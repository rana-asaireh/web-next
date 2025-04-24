import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useEffect} from 'react';
import {FieldValues, UseFormSetValue, UseFormGetValues} from 'react-hook-form';
import {getValidLimitParams} from '@/core/utils/general';

const useJbNumberOfListItems = ({
	setValue,
	getValues
}: {
	setValue: UseFormSetValue<FieldValues>;
	getValues: UseFormGetValues<FieldValues>;
}): {updateNumberOfListItemsInUrl: () => void} => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		updateNumberOfListItemsDropdown();
	}, [searchParams, setValue]);

	const updateNumberOfListItemsDropdown = () => {
		const limit = searchParams.get('limit') || '10';
		const finalLimit = getValidLimitParams({limit});
		setValue('numberOfListItems', finalLimit);
	};

	const updateNumberOfListItemsInUrl = (): void => {
		const selectedListLimit = getValues('numberOfListItems');
		if (selectedListLimit) {
			// Create a copy of the existing search params
			const updatedParams = new URLSearchParams(searchParams);
			updatedParams.set('limit', selectedListLimit);
			updatedParams.set('page', '1');
			router.push(`${pathname}?${updatedParams.toString()}`);
		}
	};

	return {updateNumberOfListItemsInUrl};
};

export default useJbNumberOfListItems;
