import useJbFetch from '@/core/hooks/use-jb-fetch';
import {SetStateAction, useEffect, useState} from 'react';
import {IJbOption} from '@/core/ui/components/models/input-base.interface';
import {
	IJbDropdownByApi,
	IJbDropdownByApiItem
} from '../model/jb-dropdown-interface';
import {useLocale} from 'next-intl';
import {ITranslations} from '@core/ui/components/models/translation.interface';
import useManageMissedSelectOptions from '@core/ui/components/jb-inputs/jb-select/hooks/use-manage-missed-select-options';

const useJbDropdownByApi = ({
	fetchByApi
}: {
	fetchByApi: string;
}): {
	options: IJbOption[];
	selectedOptions: IJbOption[];
	setSearchValue: (newValue: SetStateAction<string> | string) => void;
	updateOptionsList: ({value}: {value: string}) => Promise<void>;
} => {
	const locale = useLocale();
	const [searchValue, setSearchValue] = useState('');
	const [options, setOptions] = useState<IJbOption[]>([]);
	const [selectedOptions, setSelectedOptions] = useState<IJbOption[]>([]);
	const [basePath, existingQueryString] = fetchByApi.split('?');
	const {getMissedValueFromOptions} = useManageMissedSelectOptions({
		apiKey: basePath
	});
	const searchParams = new URLSearchParams(existingQueryString || '');

	if (searchValue) {
		searchParams.append('search', searchValue);
	}
	const {data} = useJbFetch<IJbDropdownByApi>({
		url: `${basePath}?${searchParams.toString()}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	useEffect(() => {
		if (data) {
			setOptions(generateOptionList({data}));
		}
	}, [data]);

	const generateIJbOptionObject = ({
		_id,
		translations,
		name
	}: {
		_id: string;
		translations?: Record<keyof ITranslations, {name: string}>;
		name: string;
	}): IJbOption => {
		const localKey = locale.toUpperCase() as keyof ITranslations;

		return {
			id: _id,
			value: _id,
			label: translations?.[localKey]?.name || name
		};
	};

	const generateOptionList = ({
		data
	}: {
		data?: IJbDropdownByApi;
	}): IJbOption[] => {
		let dataList: IJbDropdownByApiItem[] = [];

		if (data && 'docs' in data && Array.isArray(data?.docs)) {
			dataList = data?.docs;
		} else if (Array.isArray(data)) dataList = data;

		return (
			dataList?.map(({_id, translations, name}) =>
				generateIJbOptionObject({_id, translations, name})
			) || []
		);
	};

	const updateOptionsList = async ({value}: {value: string | string[]}) => {
		const missingValues = Array.isArray(value) ? value : [value];
		const data = await getMissedValueFromOptions({
			value: missingValues
		});
		setSelectedOptions(
			data.map(({_id, translations, name}) =>
				generateIJbOptionObject({
					_id,
					translations,
					name
				})
			)
		);
	};

	return {
		options,
		selectedOptions,
		setSearchValue,
		updateOptionsList
	};
};

export default useJbDropdownByApi;
