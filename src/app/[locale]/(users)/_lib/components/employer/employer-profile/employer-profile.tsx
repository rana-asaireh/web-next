'use client';

import React, {useEffect} from 'react';
import {Grid, GridCol} from '@mantine/core';
import EmployerProfileCard from '@users/_lib/components/employer/employer-profile-card/employer-profile-card';
import EmployerProfileBasicInfoCard from '@users/_lib/components/employer/employer-profile-basic-info-card/employer-profile-basic-info-card';
import EmployerSideCard from '@users/_lib/components/employer/employer-side-info-card/employer-side-card';
import EmployerAboutCompany from '@users/_lib/components/employer/employer-about-company/employer-about-company';
import EmployerProfileCoverContainer from '@users/_lib/components/employer/employer-profile-cover/employer-profile-cover';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import EmployerProfileLoading from '@users/employer/profile/loading';
import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useConfirmEmail} from '@auth/_lib/hooks/use-confirm-email';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';

const EmployerProfile = (): React.ReactNode => {
	const {employerData, isLoading} = useFetchEmployerData();
	const confirmationToken = useSearchParams()?.get('token');
	const t = useTranslations('employer');
	const {confirmEmailWithToken} = useConfirmEmail();
	const router = useRouter();

	useEffect(() => {
		if (confirmationToken && !isLoading) {
			confirmEmailWithToken({
				t,
				token: confirmationToken,
				withSuccessToast: {
					title: 'successfully_confirmed',
					message: 'email_has_been_successfully_confirmed'
				}
			}).then(() => {
				router.replace(window.location.pathname);
			});
		}
	}, [isLoading]);

	return (
		<>
			{isLoading && <EmployerProfileLoading />}
			{employerData?._id && (
				<Grid>
					<GridCol span={{base: 12, lg: 9}}>
						<EmployerProfileCard>
							<EmployerProfileCoverContainer />
							<EmployerProfileBasicInfoCard />
							<EmployerAboutCompany />
						</EmployerProfileCard>
					</GridCol>
					<GridCol span={{base: 12, lg: 3}}>
						<EmployerProfileCard>
							<EmployerSideCard />
						</EmployerProfileCard>
					</GridCol>
				</Grid>
			)}
			{!employerData?._id && !isLoading && <JbNoResultWrapper />}
		</>
	);
};

export default EmployerProfile;
