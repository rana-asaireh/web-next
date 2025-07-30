'use client';

import React from 'react';
import {Card, Flex, Grid, GridCol, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import EmployerProfileSocialMedia from '@users/_lib/components/employer/employer-profile-cover/employer-profile-social-media';
import classes from './styles/employer-profile-cover.module.css';
import EmployerProfileCoverPicture from './employer-profile-cover-picture';
import EmployerProfileAvatarLogo from './employer-profile-avatar-logo';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const EmployerProfileCoverContainer = (): React.ReactNode => {
	const {employerData} = useFetchEmployerData();
	const {translations, contactInfo} = employerData as IEmployer;
	const {getTranslatedCompanyName} = useCompanyData();
	const companyName = getTranslatedCompanyName({
		companyName: translations
	});

	return (
		<>
			<EmployerProfileCoverPicture />
			<Grid p="md">
				<GridCol span="content">
					<Card
						className={classes.ProfilePicCard}
						ta="center"
						withBorder
						p="0"
					>
						<EmployerProfileAvatarLogo />
					</Card>
				</GridCol>
				<GridCol span={{base: 'auto', lg: 6.5}}>
					<Title
						order={4}
						c={LAYOUT_COLORS.HEADING}
						mt="sm"
						px={{md: '0', lg: 'xs'}}
						textWrap="balance"
						className="break-word"
					>
						{companyName}
					</Title>
				</GridCol>
				<GridCol span={{base: 'content', lg: 'auto'}}>
					<Flex justify="end">
						<EmployerProfileSocialMedia
							employerContactData={contactInfo}
						/>
					</Flex>
				</GridCol>
			</Grid>
		</>
	);
};

export default EmployerProfileCoverContainer;
