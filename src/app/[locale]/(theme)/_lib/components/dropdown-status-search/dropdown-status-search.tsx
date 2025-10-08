'use client';

import {useTranslations} from 'next-intl';
import {FormProvider, useForm} from 'react-hook-form';
import {useEffect} from 'react';
import {useDropdownStatusSearch} from './hooks/use-dropdown-status';
import {getDropdownDynamicStatusSearchSchema} from '@theme/_lib/components/dropdown-status-search/utils/dropdown-status-search';
import {useGlobalStateQueryParams} from '@bloovo/web-core/hooks';
import {IKbOption, KbInputsRenderer} from '@bloovo/web-core/ui';
import {usePathname, useSearchParams} from 'next/navigation';

const DropdownStatusSearch = ({
	revalidateApiKey,
	name = 'record_status',
	options,
	defaultSelectedValue = 'active',
	clearable = false
}: {
	revalidateApiKey: string;
	name?: string;
	options?: IKbOption[];
	defaultSelectedValue?: string;
	clearable?: boolean;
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
		clearable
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
