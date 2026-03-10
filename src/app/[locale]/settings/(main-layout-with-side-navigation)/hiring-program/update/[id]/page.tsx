'use client';

import React from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IHiringProgramDetail} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import HiringProgramForm from '@settings/_lib/components/hiring-program/hiring-program-form';
import HiringProgramFormLoading from '@settings/_lib/components/hiring-program/hiring-program-form-loading';
import {useParams} from 'next/navigation';

const HiringProgramUpdatePage = (): React.ReactNode => {
	const {id} = useParams<{id: string}>();
	const t = useTranslations('hiring_program');
	const {data: hiringProgramData, isLoading} = useKbFetch<IHiringProgramDetail>({
		url: HIRING_PROGRAM_API_LINKS.GET_BY_ID(id)
	});

	return (
		<Box>
			<KbBackWithTitle
				title={t('update_hiring_program')}
				withBack={true}
				route={HIRING_PROGRAM_ROUTES.LIST}
				withLocale
			/>
			{isLoading ? <HiringProgramFormLoading /> : <HiringProgramForm hiringProgramData={hiringProgramData} />}
		</Box>
	);
};

export default HiringProgramUpdatePage;
