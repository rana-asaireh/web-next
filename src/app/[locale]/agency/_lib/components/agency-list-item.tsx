import {ReactNode} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {Flex, Text, Box, Stack, SimpleGrid, Divider, useDirection} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import useAgencyListActions from '@agency/_lib/hooks/use-agency-list-actions';
import {AgencyActionType, IAgencyListItemProps} from '@agency/_lib/models/agency.interface';
import AgencyFormModal from './agency-form-modal';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {isAdmin} from '@users/_lib/utils/user-type';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';

export function AgencyListItem({agency, queryString}: IAgencyListItemProps): ReactNode {
	const t = useTranslations('agency');
	const tCore = useTranslations('core');
	const {userFullData} = useCurrentUserContext();
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAdminUser = isAdmin({userType});
	const {dir} = useDirection();
	const locale = useLocale();
	const {onSubmit} = useAgencyListActions({queryString});
	const [opened, {open, close}] = useDisclosure(false);
	const cityName = getFieldTranslation({field: agency.city, locale, translationKey: 'job_post'});
	const countryName = getFieldTranslation({field: agency.country, locale, translationKey: 'job_post'});

	return (
		<>
			<KbListPrimaryCard>
				<Stack gap="md">
					<Flex justify="space-between" align="baseline" gap="sm">
						<Box flex={1} miw={0}>
							<KbTruncatedText
								tooltipText={agency.name}
								textSchema={{
									fw: 600,
									size: '18px'
								}}
							>
								{agency.name}
							</KbTruncatedText>
						</Box>
						<KbListSecondaryCardActions
							item={{
								...agency,
								canDeleted: !agency?.deleted,
								canRestore: agency?.deleted
							}}
							itemTitle={agency.name}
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
									actionType: actionType as AgencyActionType
								})
							}
							requiredPermissions={{
								add: [],
								edit: AGENCY_PERMISSIONS.canUpdateAgency().requiredPermissions!,
								deleteRestore: AGENCY_PERMISSIONS.canDeleteRestoreAgency().requiredPermissions!
							}}
						/>
					</Flex>

					<Divider />
					<KbLink
						href={AGENCY_ROUTES.AGENCY_ITEM_DETAILS({agencyId: agency._id, isAdminUser})}
						underline={'never'}
					>
						<Stack gap="xs">
							{location && (
								<Text size="sm" c={LAYOUT_COLORS.HEADING}>
									{tCore('location_text', {countryName, cityName})}
								</Text>
							)}
							{agency.email && (
								<Text size="sm" c={LAYOUT_COLORS.HEADING}>
									{agency.email}
								</Text>
							)}
							{agency.phone_number && (
								<Text
									className="phone-unicode"
									ta={dir === 'ltr' ? 'start' : 'end'}
									size="sm"
									c={LAYOUT_COLORS.HEADING}
								>
									{agency.phone_number}
								</Text>
							)}
						</Stack>
					</KbLink>
					<SimpleGrid cols={2} spacing="sm">
						<Box bg="primary.1" p="md" bdrs="lg">
							<Text size="lg" fw={600} c={LAYOUT_COLORS.HEADING}>
								{agency.jobs_assigned ?? 0}
							</Text>
							<Text size="sm">{t('jobs_assigned')}</Text>
						</Box>
						<Box bg="primary.1" p="md" bdrs="lg">
							<Text size="lg" fw={600} c={LAYOUT_COLORS.HEADING}>
								{agency.profiles_uploaded ?? 0}
							</Text>
							<Text size="sm">{t('profiles_uploaded')}</Text>
						</Box>
					</SimpleGrid>
				</Stack>
			</KbListPrimaryCard>

			<AgencyFormModal opened={opened} onClose={close} agency={agency} queryString={queryString} />
		</>
	);
}

export default AgencyListItem;
