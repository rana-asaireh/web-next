'use client';

import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {useTranslations} from 'next-intl';
import {FormProvider, useForm} from 'react-hook-form';
import {useEffect} from 'react';
import useGlobalStateQueryParams from '@/core/hooks/use-global-state-query-params';
import {useDropdownStatusSearch} from './hooks/use-dropdown-status';
import {getDropdownDynamicStatusSearchSchema} from '@settings/_lib/utils/settings';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

const DropdownStatusSearch = ({
	revalidateApiKey,
	name = 'recordStatus',
	options,
	defaultSelectedValue
}: {
	revalidateApiKey: string;
	name?: string;
	options?: IJbOption[];
	defaultSelectedValue?: string;
}): React.ReactNode => {
	const {selectedValue, handleUrlQuery} = useDropdownStatusSearch({
		revalidateApiKey,
		name,
		defaultSelectedValue
	});
	const t = useTranslations('settings');
	useGlobalStateQueryParams();

	const methods = useForm({
		defaultValues: {
			[name]: selectedValue
		}
	});
	const inputSchema = getDropdownDynamicStatusSearchSchema({
		t,
		name,
		options
	});
	useEffect(() => {
		methods.setValue(name, selectedValue);
	}, [selectedValue, methods, name]);

	return (
		<FormProvider {...methods}>
			<JbInputsRenderer
				inputSchema={inputSchema}
				onInputChange={() => handleUrlQuery({methods, name})}
			/>
		</FormProvider>
	);
};

export default DropdownStatusSearch;
