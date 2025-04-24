'use client';

import React from 'react';
import {Title, Text, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';
import JbNoResultWrapper from '@core/ui/components/jb-no-result-found/jb-no-result-wrapper';

const EmployerAboutCompany = (): React.ReactNode => {
	const t = useTranslations('employer');
	const {employerData} = useFetchEmployerData();

	return (
		<Box px="md" py="sm">
			<Title size="md">{t('about_our_company')}</Title>
			{employerData?.aboutCompany ? (
				<Text mt="xs" pb="xl" className="break-word">
					{employerData?.aboutCompany}
				</Text>
			) : (
				<JbNoResultWrapper label={t('no_available_data')} />
			)}
		</Box>
	);
};

export default EmployerAboutCompany;
