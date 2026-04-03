import React from 'react';
import {Flex, Stack, Text, Group} from '@mantine/core';
import {IAgencyApplicationsListItemProps} from '@agency/_lib/models/shared-applications.interface';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate, getFieldTranslation, getStreamableFileUrl} from '@bloovo/web-core/utils';
import {IconUserFilled} from '@tabler/icons-react';
import {KbImage, KbRate} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useRouter} from 'next/navigation';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {generateAgencyApplicationsListItemData} from '@agency/_lib/utils/agency';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const AgencyApplicationsListItem = ({
	applicant,
	fromUploadedJobApplications = false
}: IAgencyApplicationsListItemProps): React.ReactNode => {
	const t = useTranslations('agency');
	const tCore = useTranslations('core');
	const router = useRouter();
	const locale = useLocale();
	const {jobseeker, current_stage, application_reference_id, uploaded_by, _id, created_by} = applicant;
	const {
		jssi,
		full_name,
		first_name,
		last_name,
		profile_picture,
		current_country_of_residence,
		current_city_of_residence,
		original_registration_form,
		total_rating,
		years_of_experience,
		completed
	} = jobseeker || {};
	const {at, from} = uploaded_by || {};
	const {name} = created_by || {} || {};
	const cityName = getFieldTranslation({field: current_city_of_residence, locale, translationKey: 'job_post'});
	const countryName = getFieldTranslation({field: current_country_of_residence, locale, translationKey: 'job_post'});
	const profilePictureSrc = profile_picture
		? getStreamableFileUrl({
				id: profile_picture,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;
	const agencyApplicationsListItemData = generateAgencyApplicationsListItemData({
		jssi,
		application_reference_id,
		full_name: full_name || `${first_name || ''} ${last_name || ''}`,
		at: !fromUploadedJobApplications ? formatDate({dateString: at || '', locale}) : '',
		from: from || name,
		original_registration_form: original_registration_form?.name,
		current_stage: current_stage?.stage?.name,
		t,
		location: countryName ?? tCore('location_text', {countryName, cityName})
	});

	return (
		<KbListPrimaryCard>
			<Flex
				direction={{base: 'column', md: 'row'}}
				gap="md"
				align={{md: 'center'}}
				justify="space-between"
				className={fromUploadedJobApplications ? 'cursor-default' : 'cursor-pointer'}
				onClick={() => {
					!fromUploadedJobApplications &&
						router.push(AGENCY_ROUTES.AGENCY_APPLICATION_DETAILS({applicationId: _id}));
				}}
			>
				<Group wrap="nowrap">
					<Flex w={150} h={150} justify="center" align="center" bdrs="md" bg="primary.1">
						<KbImage
							schema={{
								src: profilePictureSrc,
								radius: 'md',
								height: 150,
								width: 150,
								withBorder: false,
								fit: 'fill',
								defaultIcon: (
									<IconUserFilled stroke={2} size={40} color="var(--mantine-color-primary-filled)" />
								)
							}}
						/>
					</Flex>
					<Stack gap="xs">
						{agencyApplicationsListItemData.map(
							({value, label, valuePrefix, valueColor, valueTextTransform, fontSize, fw}) => {
								return (
									<Group align="center" gap="xs">
										{label && <Text fz={fontSize ? fontSize : '13px'}>{label}:</Text>}
										{value && (
											<Flex align={locale === 'AR' ? 'revert' : 'flex-start'}>
												<Text
													fz={fontSize ? fontSize : '13px'}
													c={valueColor}
													tt={valueTextTransform}
												>
													{valuePrefix}
												</Text>
												<Text
													fz={fontSize ? fontSize : '13px'}
													c={valueColor}
													tt={valueTextTransform}
													fw={fw}
												>
													{value}
												</Text>
											</Flex>
										)}
									</Group>
								);
							}
						)}
						<Flex gap="xs" align={'center'}>
							{fromUploadedJobApplications && !completed && (
								<Text
									fz="xs"
									bg={'#fff0f0'}
									c={LAYOUT_COLORS.DANGER_0}
									ta="center"
									tt="capitalize"
									p="sm"
									bdrs="md"
								>
									{t('in_complete_profile')}
								</Text>
							)}
							<KbRate
								schema={{
									name: 'rating',
									readonly: true
								}}
								value={total_rating}
							/>
						</Flex>
					</Stack>
				</Group>
				{fromUploadedJobApplications && years_of_experience && (
					<Flex
						align="center"
						justify="center"
						direction="column"
						bg="primary.1"
						p="md"
						px="lg"
						bdrs="lg"
						w="100%"
						h="100%"
						maw={170}
						mih={170}
					>
						<Text fz="20px" fw="bold">
							{years_of_experience}
						</Text>
						<Text fz="12px" c={LAYOUT_COLORS.HEADING} ta="center">
							{t('number_of_vacancies')}
						</Text>
					</Flex>
				)}
			</Flex>
		</KbListPrimaryCard>
	);
};

export default AgencyApplicationsListItem;
