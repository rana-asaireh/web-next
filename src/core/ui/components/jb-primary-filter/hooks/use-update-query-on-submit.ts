import {useRouter, useSearchParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {handleUrlQueryChanges} from './use-update-query-params';

const useUpdateQueryOnSubmit = (): {
	onFilterFormSubmit: (fields: FieldValues) => void;
} => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const onFilterFormSubmit = (fields: FieldValues) => {
		handleUrlQueryChanges({
			searchParams,
			values: fields,
			router,
			resetPage: false
		});
	};

	return {
		onFilterFormSubmit
	};
};
export default useUpdateQueryOnSubmit;
