import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, SimpleGrid, Text} from '@mantine/core';
import {ISharedJob} from '@agency/_lib/models/agency-shared-jobs.interface';
import {KbButton, KbTruncatedText} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import {isAdmin, isAgency} from '@users/_lib/utils/user-type';
import {ImportBulkCv} from '@agency/_lib/components/shared-jobs/import-bulk-cv';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useDisclosure} from '@mantine/hooks';
import {UploadCvModal} from '@users/_lib/components/upload-cv/upload-cv-modal';
import {IconArrowBarUp} from '@tabler/icons-react';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';

export const SharedJobsCard = ({sharedJob}: {sharedJob: ISharedJob}): React.ReactElement => {
	const tCore = useTranslations('core');
	const {isMediumScreen} = useScreen();
	const t = useTranslations('agency');
	const [isUploadCvModalOpened, {open: openUploadCvModal, close: closeUploadCvModal}] = useDisclosure(false);
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const isAgencyCandidateProtectedWorkFlow = websiteSettings?.apply_new_agency_work_flow ?? false;
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAgencyUser = isAgency({userType});
	const isAdminUser = isAdmin({userType});
	const {job_post, created_at, cvs_uploaded, agency} = sharedJob || {};
	const {_id: agencyId} = agency || {};
	const {job_post_number, basic_details, extra_details, _id} = job_post || {};
	const {number_of_vacancies, org_structure, title} = basic_details || {};
	const {job_city, job_country} = extra_details || {};
	const cityName = getFieldTranslation({field: job_city?.[0], locale, translationKey: 'job_post'});
	const countryName = getFieldTranslation({field: job_country, locale, translationKey: 'job_post'});
	const uploadedJobApplicationQueryParams = new URLSearchParams();
	if (!uploadedJobApplicationQueryParams.has('jobId')) uploadedJobApplicationQueryParams.set('jobId', _id);
	if (!uploadedJobApplicationQueryParams.has('agencyId')) uploadedJobApplicationQueryParams.set('agencyId', agencyId);

	return (
		<KbLink
			href={AGENCY_ROUTES.AGENCY_JOB_POST_DETAILS({
				isAdminUser,
				jobId: _id,
				agencyId,
				isAgencyCandidateProtectedWorkFlow,
				uploadedJobApplicationQueryParams
			})}
			underline={'never'}
		>
			<KbListPrimaryCard>
				<SimpleGrid cols={{base: 1, md: 2}}>
					<Flex direction="column">
						<Text
							p="xs"
							px="sm"
							bd="1px solid misc.8 "
							w="fit-content"
							mb="sm"
							c="misc.4"
							bg="misc.0"
							fz="sm"
							style={{borderRadius: 4, display: 'inline-block'}}
						>
							#{job_post_number}
						</Text>
						<KbTruncatedText
							tooltipText={title}
							textSchema={{
								fw: 500,
								size: '15px',
								tt: 'capitalize'
							}}
						>
							{title}
						</KbTruncatedText>
						<KbTruncatedText
							tooltipText={org_structure?.name}
							textSchema={{
								tt: 'capitalize',
								fw: 'normal',
								size: '14px'
							}}
						>
							{org_structure?.name}
						</KbTruncatedText>
						<Text size="sm" c={LAYOUT_COLORS.BLACK} tt="capitalize">
							{tCore('location_text', {countryName, cityName})}
						</Text>
						<Text
							fz="14px"
							fw="normal"
						>{`${t('assigned_on')} ${formatDate({dateString: created_at, locale})}`}</Text>
						{isAgencyUser && (
							<Flex
								gap="md"
								mt="md"
								direction={{base: 'column', md: 'row'}}
								onClick={(e) => {
									e.preventDefault();
									e.stopPropagation();
								}}
							>
								<UploadCvModal
									jobPostId={_id}
									agencyId={agencyId}
									shouldShowCertificateSection={isAgencyCandidateProtectedWorkFlow}
									isUploadCvModalOpened={isUploadCvModalOpened}
									openUploadCvModal={openUploadCvModal}
									closeUploadCvModal={closeUploadCvModal}
									uploadCvHandlerComponent={
										<KbButton
											schema={{
												size: 'lg',
												label: t('upload_cv'),
												rightSection: <IconArrowBarUp size={20} stroke={2} />,
												variant: 'light',
												fullWidth: !!isMediumScreen
											}}
											onClick={openUploadCvModal}
										/>
									}
								/>
								<ImportBulkCv jobPostId={_id} agencyId={agencyId} />
							</Flex>
						)}
					</Flex>
					<Flex gap="md" h={'100%'} w={'100%'} direction={{base: 'column', md: 'row'}}>
						<Flex
							align="center"
							justify="center"
							direction="column"
							bg="primary.1"
							p="1rem"
							px="lg"
							bdrs="lg"
							w="100%"
							h={'100%'}
						>
							<Text fz="20px" fw="bold">
								{cvs_uploaded}
							</Text>
							<Text fz={'12px'} c={LAYOUT_COLORS.HEADING} ta="center">
								{t('no_of_uploaded_cvs')}
							</Text>
						</Flex>

						<Flex
							align="center"
							justify="center"
							direction="column"
							bg="primary.1"
							p="1rem"
							px="lg"
							bdrs="lg"
							w="100%"
							h={'100%'}
						>
							<Text fz="20px" fw="bold">
								{number_of_vacancies}
							</Text>
							<Text fz="12px" c={LAYOUT_COLORS.HEADING} ta="center">
								{t('number_of_vacancies')}
							</Text>
						</Flex>
					</Flex>
				</SimpleGrid>
			</KbListPrimaryCard>
		</KbLink>
	);
};
