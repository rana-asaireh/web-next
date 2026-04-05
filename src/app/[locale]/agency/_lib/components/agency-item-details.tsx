import {Box, Divider, Flex, SimpleGrid, Stack, Text, useDirection} from '@mantine/core';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {AgencyActionType} from '@agency/_lib/models/agency.interface';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import AgencyFormModal from '@agency/_lib/components/agency-form-modal';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {IconShieldCheckFilled} from '@tabler/icons-react';
import {useSearchParams} from 'next/navigation';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useAgencyDetails} from '@agency/_lib/hooks/use-agency-details';

export const AgencyItemDetails = ({agencyId}: {agencyId: string}): ReactNode => {
	const t = useTranslations('agency');
	const tCore = useTranslations('core');
	const {dir} = useDirection();
	const searchParams = useSearchParams();
	const searchParamsUrl = new URLSearchParams(searchParams);
	if (!searchParamsUrl.get('page')) searchParamsUrl.set('page', '1');
	const queryString = searchParamsUrl.toString();
	const {
		agency,
		opened,
		open,
		close,
		onSubmit,
		name,
		deleted,
		email,
		phone_number,
		jobs_assigned,
		jobs_active,
		profiles_uploaded,
		cityName,
		countryName
	} = useAgencyDetails({agencyId});

	return (
		<>
			<KbListPrimaryCard>
				<Stack gap="md">
					<Flex justify="space-between" gap="sm">
						<Text style={{wordBreak: 'break-all'}}>
							{name}
							<Text display="inline-flex" ms={'sm'} style={{verticalAlign: 'middle'}}>
								<IconShieldCheckFilled color="#5bc039" width={18} height={18} />
							</Text>
						</Text>
						<KbListSecondaryCardActions
							item={{
								...agency,
								_id: agency?._id ?? '',
								canDeleted: !deleted,
								canRestore: deleted
							}}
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
		</>
	);
};
