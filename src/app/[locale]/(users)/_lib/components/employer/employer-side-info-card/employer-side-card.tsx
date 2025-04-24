'use client';

import React from 'react';
import {Box, Divider, Title} from '@mantine/core';
import EmployerSideCardContentBody from './employer-side-card-content-body';
import JbMap from '@/core/ui/components/jb-map/jb-map';
import {
	getEmployerProfileDetails,
	getEmployerLocation
} from '@users/_lib/utils/employer-profile';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {useLocale, useTranslations} from 'next-intl';
import {ITranslations} from '@core/ui/components/models/translation.interface';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';

const EmployerSideCard = (): React.ReactNode => {
	const t = useTranslations('employer');
	const {employerData} = useFetchEmployerData();
	const locale = useLocale()?.toUpperCase() as keyof ITranslations;

	const {contactDetails, addressDetails} = getEmployerProfileDetails(
		employerData as IEmployer,
		locale,
		t
	);

	return (
		<Box p={{sm: 'md', lg: 'lg'}}>
			<Title size="md" mb="md">
				{t('location')}
			</Title>
			<Box>
				<JbMap
					address={getEmployerLocation({
						profileData: employerData as IEmployer
					})}
					zoom={10}
				/>
			</Box>
			<Divider my="lg" />
			<EmployerSideCardContentBody
				title={t('contact_details')}
				profileInfo={contactDetails}
			/>
			<Divider my="lg" />
			<EmployerSideCardContentBody
				title={t('address')}
				profileInfo={addressDetails}
			/>
		</Box>
	);
};

export default EmployerSideCard;
