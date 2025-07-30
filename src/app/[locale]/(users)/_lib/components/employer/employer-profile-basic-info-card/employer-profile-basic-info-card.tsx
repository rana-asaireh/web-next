'use client';

import React from 'react';
import {Divider, Grid, GridCol} from '@mantine/core';
import {
	IconLayoutBoardSplit,
	IconBuildings,
	IconUsers,
	IconNumber,
	IconAppWindow
} from '@tabler/icons-react';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {getProfileSubtitles} from '@users/_lib/utils/employer-profile';
import {useLocale, useTranslations} from 'next-intl';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {ITranslations, KbBasicInfoCard} from '@bloovo/web-core/ui';
import Link from 'next/link';

const EmployerProfileBasicInfoCard = (): React.ReactNode => {
	const t = useTranslations('employer');
	const locale = useLocale()?.toUpperCase() as keyof ITranslations;
	const {employerData} = useFetchEmployerData();

	const {sector, type, numberOfEmployees, crNumber, website} =
		getProfileSubtitles({profileData: employerData as IEmployer, locale});

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const profileSection = [
		{
			title: t('sector'),
			subtitle: sector,
			icon: (
				<IconLayoutBoardSplit
					size={43}
					stroke={1}
					className="primary-color-light"
				/>
			)
		},
		{
			title: t('type'),
			subtitle: type,
			icon: (
				<IconBuildings
					size={43}
					stroke={1}
					className="primary-color-light"
				/>
			)
		},
		{
			title: t('number_of_employees'),
			subtitle: numberOfEmployees,
			icon: (
				<IconUsers
					size={43}
					stroke={1}
					className="primary-color-light"
				/>
			)
		},
		{
			title: t('cn_Number'),
			subtitle: crNumber,
			icon: (
				<IconNumber
					size={43}
					stroke={1}
					className="primary-color-light"
				/>
			)
		},
		{
			title: t('website'),
			subtitle: website,
			link: website,
			icon: (
				<IconAppWindow
					size={43}
					stroke={1}
					className="primary-color-light"
				/>
			)
		}
	];

	return (
		<>
			<Divider my="sm" />
			<Grid p="md">
				{profileSection.map(({title, subtitle, icon, link}) => (
					<GridCol span={{base: 6, xl: 4}} p="xs" key={title}>
						<KbBasicInfoCard
							title={title}
							subtitle={subtitle}
							link={link}
							icon={icon}
							gap="sm"
							hasPermission={hasPermission}
							isAllowedUserTypeToPerformAction={
								isAllowedUserTypeToPerformAction
							}
							component={Link}
						/>
					</GridCol>
				))}
			</Grid>
		</>
	);
};

export default EmployerProfileBasicInfoCard;
