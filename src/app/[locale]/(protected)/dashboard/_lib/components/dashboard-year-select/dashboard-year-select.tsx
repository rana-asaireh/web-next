import React from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IDashboardYearSelectProps} from '@dashboard/_lib/models/dashboard.interface';
import {mapYearsToOptions} from '@dashboard/_lib/utils/dashboard-job-requisitions.utils';

const DashboardYearSelect = ({paramName, years}: IDashboardYearSelectProps): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<Box w={130}>
			<KbInputsRenderer
				inputSchema={{
					name: paramName,
					placeholder: t('year'),
					inputType: INPUT_TYPE.DROPDOWN,
					SWRConfig,
					options: () => mapYearsToOptions({years}),
					searchable: false,
					clearable: true,
					size: 'md'
				}}
			/>
		</Box>
	);
};

export default DashboardYearSelect;
