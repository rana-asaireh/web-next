'use client';

import React from 'react';
import {Group, ActionIcon, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider, useForm, FieldValues} from 'react-hook-form';
import {IconSearch} from '@tabler/icons-react';
import {getTopSearchPrimaryInputSchema} from '@/core/utils/top-search-primary-input-schema';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import TopSearchReset from '@core/ui/components/jb-top-shared-bar/top-search-reset';
import useTopSearch from '@core/ui/components/jb-top-shared-bar/hooks/use-top-search';
import {usePathname, useRouter} from 'next/navigation';
import {IResetConfig} from '@core/ui/components/jb-top-shared-bar/models/top-search-primary-input.interface';
import {IconSizeValues} from '@core/ui/theme/constants';
import useGlobalStateQueryParams from '@/core/hooks/use-global-state-query-params';

const TopSearchPrimaryInput = ({
	resetConfig = {canReset: true, resetAdvanceFilter: true},
	schema,
	onChange
}: {
	resetConfig?: IResetConfig;
	schema?: InputSchema[];
	onChange?: () => void;
}): React.ReactElement => {
	const t = useTranslations('core');
	const searchPrimaryInputSchema =
		schema || getTopSearchPrimaryInputSchema({t});
	const methods = useForm();
	const {handleSearchUrlQuery} = useTopSearch({
		setValue: methods.setValue,
		resetAdvanceFilter: resetConfig.resetAdvanceFilter
	});
	const router = useRouter();
	const pathname = usePathname();
	useGlobalStateQueryParams();

	const onSubmit = (data: FieldValues) => {
		if (onChange) {
			onChange();
		}

		const trimSpaces = Object.keys(data).reduce((acc, key) => {
			acc[key] =
				typeof data[key] === 'string' ? data[key].trim() : data[key];

			return acc;
		}, {} as FieldValues);
		if (
			trimSpaces.search ||
			(trimSpaces.search == '' && resetConfig?.canReset)
		) {
			handleSearchUrlQuery({data: trimSpaces});
		} else {
			router.push(resetConfig?.redirectionPath || pathname);
		}
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<Group wrap="nowrap" gap="sm" mb="sm" align="sm">
					<Box w={{base: '100%', lg: '300'}}>
						{searchPrimaryInputSchema.map(
							(inputSchema: InputSchema) => {
								return (
									<JbInputsRenderer
										key={inputSchema.name}
										inputSchema={inputSchema}
									/>
								);
							}
						)}
					</Box>
					<ActionIcon type="submit" size="md">
						<IconSearch
							stroke={1.5}
							size={IconSizeValues.lg}
							color="#fff"
						/>
					</ActionIcon>
					<TopSearchReset resetConfig={resetConfig} />
				</Group>
			</form>
		</FormProvider>
	);
};

export default TopSearchPrimaryInput;
