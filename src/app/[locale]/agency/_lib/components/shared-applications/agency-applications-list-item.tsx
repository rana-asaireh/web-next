import React from 'react';
import {Flex, Stack, Text, Avatar, Group} from '@mantine/core';
import {IAgencyApplicationsListItemProps} from '@agency/_lib/models/shared-applications.interface';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {IconUserFilled} from '@tabler/icons-react';
import {KbRate} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useRouter} from 'next/navigation';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';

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

	return (
		<KbListPrimaryCard>
			<Flex
				direction={{base: 'column', md: 'row'}}
				gap="md"
				align={{base: 'flex-start', md: 'center'}}
				justify="space-between"
				style={{cursor: 'pointer'}}
				onClick={() => {
					router.push(AGENCY_ROUTES.AGENCY_APPLICATION_DETAILS({applicationId: _id}));
				}}
			>
				<Group gap="md" wrap="nowrap">
					{profile_picture ? (
						<Avatar
							src={profile_picture}
							alt={full_name || `${first_name} ${last_name}`}
							size="lg"
							radius="xl"
						/>
					) : (
						<Flex w={150} h={150} justify="center" align="center" bdrs="md" bg="primary.1">
							<IconUserFilled stroke={2} size={40} color="var(--mantine-color-primary-filled)" />
						</Flex>
					)}

					<Stack gap={3}>
						<Flex align="center" gap="xs">
							<Text fz="13px">{t('ref_id')}: </Text>
							<Text fz="13px" c="primary">
								{jssi}
							</Text>
						</Flex>
						<Flex align="center" gap="xs">
							<Text fz="13px">{t('application_id')}: </Text>
							<Text fz="13px" c="primary">
								#{application_reference_id}
							</Text>
						</Flex>
						<Text fz={'15px'} fw={500}>
							{full_name || `${first_name} ${last_name}`}
						</Text>
						<Text fz="13px">{tCore('location_text', {countryName, cityName})}</Text>
						<Flex align="center" gap="xs">
							<Text fz="13px">Uploaded On: </Text>
							<Text fz="13px">
								{formatDate({
									dateString: at,
									locale
								})}
							</Text>
						</Flex>
						<Flex align="center" gap="xs">
							<Text fz="13px">{t('uploaded_on')}: </Text>
							<Text fz="13px" c="primary">
								{' '}
								{from}
							</Text>
						</Flex>
						<Text fz="13px" tt="capitalize">
							{original_registration_form?.name}
						</Text>
						<Flex align="center" gap="xs">
							<Text fz="13px">{t('current_stage')}:</Text>
							<Text fz="13px" c="primary" tt="capitalize">
								{current_stage.stage.name}
							</Text>
						</Flex>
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
