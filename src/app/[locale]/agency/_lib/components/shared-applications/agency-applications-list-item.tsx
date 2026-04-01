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

const AgencyApplicationsListItem = ({applicant}: IAgencyApplicationsListItemProps): React.ReactNode => {
	const t = useTranslations('agency');
	const tCore = useTranslations('core');
	const router = useRouter();
	const locale = useLocale();
	const {jobseeker, current_stage, application_reference_id, uploaded_by, _id} = applicant;
	const {
		jssi,
		full_name,
		first_name,
		last_name,
		profile_picture,
		current_country_of_residence,
		current_city_of_residence,
		original_registration_form,
		total_rating
	} = jobseeker || {};
	const {at, from} = uploaded_by || {};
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
		at: formatDate({dateString: at, locale}),
		from,
		original_registration_form: original_registration_form?.name,
		current_stage: current_stage?.stage?.name,
		t,
		location: tCore('location_text', {countryName, cityName})
	});

	return (
		<KbListPrimaryCard>
			<Flex
				direction={{base: 'column', md: 'row'}}
				gap="md"
				align={{md: 'center'}}
				justify="space-between"
				className="cursor-pointer"
				onClick={() => {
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
						<KbRate
							schema={{
								name: 'rating',
								readonly: true
							}}
							value={total_rating}
						/>
					</Stack>
				</Group>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default AgencyApplicationsListItem;
