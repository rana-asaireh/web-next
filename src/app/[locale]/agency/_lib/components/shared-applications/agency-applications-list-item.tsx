import React from 'react';
import {Flex, Stack, Text, Group} from '@mantine/core';
import {IAgencyApplicationsListItemProps} from '@agency/_lib/models/shared-applications.interface';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate, getFieldTranslation, getStreamableFileUrl} from '@bloovo/web-core/utils';
import {IconUserFilled} from '@tabler/icons-react';
import {KbImage, KbRate} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbLabelValue} from '@core-adapter/_lib/components/kb-label-value/kb-label-value';
import {useRouter} from 'next/navigation';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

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
						<KbLabelValue label={t('ref_id')} value={jssi} />
						<KbLabelValue label={t('application_id')} value={application_reference_id} valuePrefix="#" />
						<Text fz="15px" fw={500}>
							{full_name || `${first_name} ${last_name}`}
						</Text>
						<Text fz="13px">{tCore('location_text', {countryName, cityName})}</Text>
						<KbLabelValue
							label={t('uploaded_on')}
							value={formatDate({dateString: at, locale})}
							valueColor="inherit"
						/>
						<KbLabelValue label={t('uploaded_by')} value={from} />
						<Text fz="13px" tt="capitalize">
							{original_registration_form?.name}
						</Text>
						<KbLabelValue
							label={t('current_stage')}
							value={current_stage.stage.name}
							valueTextTransform="capitalize"
						/>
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
