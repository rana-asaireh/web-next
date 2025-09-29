'use client';

import {useTranslations} from 'next-intl';
import {FormProvider, useForm} from 'react-hook-form';
import {useEffect} from 'react';
import {useDropdownStatusSearch} from './hooks/use-dropdown-status';
import {getDropdownDynamicStatusSearchSchema} from '@settings/_lib/utils/settings';
import {useGlobalStateQueryParams} from '@bloovo/web-core/hooks';
import {IKbOption, KbInputsRenderer} from '@bloovo/web-core/ui';
import {usePathname, useSearchParams} from 'next/navigation';

const DropdownStatusSearch = ({
	revalidateApiKey,
	name = 'recordStatus',
	options,
	defaultSelectedValue = '',
	searchable
}: {
	revalidateApiKey: string;
	name?: string;
	options?: IKbOption[];
	defaultSelectedValue?: string;
	searchable?: boolean;
}): React.ReactNode => {
	const {selectedValue, handleUrlQuery} = useDropdownStatusSearch({
		revalidateApiKey,
		name,
		defaultSelectedValue
	});
	const t = useTranslations('settings');
	useGlobalStateQueryParams({
		pathname: usePathname(),
		searchParams: useSearchParams()
	});

	const methods = useForm({
		defaultValues: {
			[name]: selectedValue
		}
	});
	const inputSchema = getDropdownDynamicStatusSearchSchema({
		t,
		name,
		options,
		searchable
	});
	useEffect(() => {
		methods.setValue(name, selectedValue);
	}, [selectedValue, methods, name]);

	return (
		<FormProvider {...methods}>
			<KbInputsRenderer
				inputSchema={inputSchema}
				onInputChange={() => handleUrlQuery({methods, name})}
			/>
		</FormProvider>
	);
};

export default DropdownStatusSearch;
