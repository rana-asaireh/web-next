'use client';

import React from 'react';
import {Title, Text, Box} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

const EmployerAboutCompany = (): React.ReactNode => {
	const t = useTranslations('employer');
	const lang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const employerData = useFetchEmployerData()?.employerData as IEmployer;
	const translations = employerData?.translations?.[lang];
	const aboutCompany = translations?.aboutCompany;

	return (
		<Box px="md" py="sm">
			<Title size="md">{t('about_our_company')}</Title>
			{aboutCompany ? (
				<Text mt="xs" pb="xl" className="break-word">
					{aboutCompany}
				</Text>
			) : (
				<KbNoResultWrapper label={t('no_available_data')} />
			)}
		</Box>
	);
};

export default EmployerAboutCompany;
