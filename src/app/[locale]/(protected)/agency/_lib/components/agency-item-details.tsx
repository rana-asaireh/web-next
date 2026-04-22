import {Box, Divider, Flex, SimpleGrid, Stack, Text, useDirection} from '@mantine/core';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {AgencyActionType, IAgency, IAgencyDetailsStatistics} from '@agency/_lib/models/agency.interface';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import AgencyFormModal from '@agency/_lib/components/agency-form-modal';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {IconShieldCheckFilled} from '@tabler/icons-react';
import {useSearchParams} from 'next/navigation';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useDisclosure} from '@mantine/hooks';
import {isAdmin} from '@users/_lib/utils/user-type';
import useAgencyListActions from '@agency/_lib/hooks/use-agency-list-actions';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {getAgencyData} from '@agency/_lib/utils/agency';

export const AgencyItemDetails = ({agencyId}: {agencyId: string}): ReactNode => {
	const t = useTranslations('agency');
	const tCore = useTranslations('core');
	const {dir} = useDirection();
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();
	const [opened, {open, close}] = useDisclosure(false);
	const searchParams = useSearchParams();
	const searchParamsUrl = new URLSearchParams(searchParams);
	if (!searchParamsUrl.get('page')) searchParamsUrl.set('page', '1');
	const queryString = searchParamsUrl.toString();
	const {onSubmit} = useAgencyListActions({queryString});
	const {type: userType} = userFullData as IAdminUserData;
	const isAdminUser = isAdmin({userType});
	const {data: agency} = useKbFetch<IAgency>({
		url: AGENCY_APIS.GET_BY_ID({agencyId}),
		shouldHitApi: !!agencyId && isAdminUser
	});
	const {data: statistics} = useKbFetch<IAgencyDetailsStatistics>({
		url: AGENCY_APIS.GET_AGENCY_STATISTICS({agencyId}),
		shouldHitApi: !!agencyId
	});
	const agencyData = getAgencyData({isAdminUser, agency, userFullData});
	if (!agencyData) return null;
	const {country, city, name, email, phone_number, deleted} = agencyData as IAgency;
	const {jobs_assigned, jobs_active, profiles_uploaded} = statistics || {
		jobs_assigned: 0,
		jobs_active: 0,
		profiles_uploaded: 0
	};
	const cityName = getFieldTranslation({field: city, locale, translationKey: 'job_post'});
	const countryName = getFieldTranslation({field: country, locale, translationKey: 'job_post'});

	return (
		<Box h="fit-content">
			<KbListPrimaryCard>
				<Stack gap="md" h={'fit-content'}>
					<Flex justify="space-between" gap="sm">
						<Text style={{wordBreak: 'break-all'}}>
							{name}
							<Text display="inline-flex" ms={'sm'} style={{verticalAlign: 'middle'}}>
								<IconShieldCheckFilled color="#5bc039" width={18} height={18} />
							</Text>
						</Text>
						<KbListSecondaryCardActions
							item={{...agencyData, canDeleted: !deleted, canRestore: deleted} as IKbListCardItem}
							itemTitle={name}
							t={t}
							actionsModalSchema={{
								type: 'danger',
								closeLabel: t('close'),
								submitLabel: t('submit')
							}}
							onClickEditButton={open}
							onClickDeleteButton={({item, actionType}) =>
								onSubmit({
									formValue: item,
									actionType: actionType as AgencyActionType,
									fromDetails: true
								})
							}
							requiredPermissions={{
								add: [],
								edit: AGENCY_PERMISSIONS.canUpdateAgency().requiredPermissions!,
								deleteRestore: AGENCY_PERMISSIONS.canDeleteRestoreAgency().requiredPermissions!
							}}
						/>
					</Flex>

					<Stack gap="xs">
						{location && (
							<Text size="sm" c={LAYOUT_COLORS.HEADING}>
								{tCore('location_text', {cityName, countryName})}
							</Text>
						)}
						{email && (
							<Text size="sm" c={LAYOUT_COLORS.HEADING}>
								{email}
							</Text>
						)}
						{phone_number && (
							<Text
								className="phone-unicode"
								ta={dir === 'ltr' ? 'start' : 'end'}
								size="sm"
								c={LAYOUT_COLORS.HEADING}
							>
								{phone_number}
							</Text>
						)}
					</Stack>

					<Divider />
					<SimpleGrid cols={1} spacing="sm">
						<Box bg="primary.1" p="md" bdrs="lg">
							<Text size="lg" fw={600} c={LAYOUT_COLORS.HEADING}>
								{jobs_assigned}
							</Text>
							<Text size="sm">{t('jobs_assigned')}</Text>
						</Box>
						<Box bg="primary.1" p="md" bdrs="lg">
							<Text size="lg" fw={600} c={LAYOUT_COLORS.HEADING}>
								{jobs_active}
							</Text>
							<Text size="sm">{t('jobs_active')}</Text>
						</Box>
						<Box bg="primary.1" p="md" bdrs="lg">
							<Text size="lg" fw={600} c={LAYOUT_COLORS.HEADING}>
								{profiles_uploaded}
							</Text>
							<Text size="sm">{t('profiles_uploaded')}</Text>
						</Box>
					</SimpleGrid>
				</Stack>
			</KbListPrimaryCard>

			<AgencyFormModal opened={opened} onClose={close} agency={agency} queryString={queryString} />
		</Box>
	);
};
