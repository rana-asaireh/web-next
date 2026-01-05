import {ReactNode} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {Flex, Text, Box, Stack, SimpleGrid, Divider, useDirection} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import useAgencyListActions from '../hooks/use-agency-list-actions';
import {AgencyActionType, IAgencyListItemProps} from '../models/agency.interface';
import AgencyFormModal from './agency-form-modal';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {useRouter} from 'next/navigation';

export function AgencyListItem({agency, queryString}: IAgencyListItemProps): ReactNode {
	const t = useTranslations('agency');
	const {dir} = useDirection();
	const locale = useLocale();
	const {onSubmit} = useAgencyListActions({queryString});
	const [opened, {open, close}] = useDisclosure(false);
	const router = useRouter();
	const cityName = agency.city ? getFieldTranslation({field: agency.city, locale, translationKey: 'job_post'}) : '';
	const countryName = agency.country
		? getFieldTranslation({field: agency.country, locale, translationKey: 'job_post'})
		: '';
	const location = [cityName, countryName].filter(Boolean).join(', ');

	const redirectToAgencyDetails = () => {
		handleRouting({
			router,
			//TODO: to be changed when refactor details page
			targetUrl: `/admin/agency/details/${agency._id}`,
			withLocale: false
		});
	};

	return (
		<>
			<KbListPrimaryCard>
				<Stack gap="md">
					{/* Header: Agency name with action buttons */}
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
								canRestore: agency?.deleted,
								canEdit: true
							}}
							itemTitle={agency.name}
							t={t}
							actionsModalSchema={{
								type: 'danger',
								closeLabel: t('close'),
								submitLabel: t('submit')
							}}
							allowedUserTypes={[]}
							onClickEditButton={open}
							onClickDeleteButton={({item, actionType}) =>
								onSubmit({
									formValue: item,
									actionType: actionType as AgencyActionType
								})
							}
							requiredPermissions={{
								add: [],
								edit: [USER_PERMISSIONS.AGENCY_UPDATE],
								deleteRestore: [USER_PERMISSIONS.AGENCY_DELETE]
							}}
						/>
					</Flex>

					<Divider />

					{/* Info Section: Location, Email, Phone */}
					<Stack gap="xs" onClick={redirectToAgencyDetails} style={{cursor: 'pointer'}}>
						{location && (
							<Text size="sm" c={LAYOUT_COLORS.HEADING}>
								{location}
							</Text>
						)}
						{agency.email && (
							<Text size="sm" c={LAYOUT_COLORS.HEADING}>
								{agency.email}
							</Text>
						)}
						{agency.phone_number && (
							<Text dir="ltr" ta={dir === 'ltr' ? 'start' : 'end'} size="sm" c={LAYOUT_COLORS.HEADING}>
								{agency.phone_number}
							</Text>
						)}
					</Stack>

					{/* Stats Section: Jobs Assigned & Profiles Uploaded */}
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

			{/* Edit Agency Modal */}
			<AgencyFormModal opened={opened} onClose={close} agency={agency} queryString={queryString} />
		</>
	);
}

export default AgencyListItem;
