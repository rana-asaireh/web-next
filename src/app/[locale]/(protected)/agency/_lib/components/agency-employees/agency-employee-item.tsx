import React from 'react';
import {IAgencyEmployeeItemProps} from '@agency/_lib/models/agency-employee.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex} from '@mantine/core';
import {KbCardActionButton, KbTruncatedText} from '@bloovo/web-core/ui';
import {IconPencilMinus} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {DeleteRestoreEmployee} from '@agency/_lib/components/agency-employees/delete-restore-employee';
import useAgencyEmployeeList from '@agency/_lib/hooks/use-agency-employee-list';
import SubmitEmployeeModal from '@agency/_lib/components/agency-employees/submit-employee-modal';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';
import {formatDateTime} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {useTranslations} from 'use-intl';

export function AgencyEmployeeItem({employee, agencyId}: IAgencyEmployeeItemProps): React.ReactNode {
	const {email, full_name, phone_number, deleted, last_login_date} = employee || {};
	const t = useTranslations('agency');
	const {userFullData} = useCurrentUserContext();
	const locale = useLocale().toLocaleUpperCase() as LanguagesAbbreviations;
	const lastActive = last_login_date
		? formatDateTime({
				locale,
				date: new Date(last_login_date)
			})
		: '';
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAdminUser = isAdmin({userType});
	const {
		onClickEditButton,
		onClickDeleteButton,
		isDeleteSubmitting,
		employeeFormOpened,
		onCloseEmployeeForm,
		selectedEmployee
	} = useAgencyEmployeeList({
		agencyId
	});

	return (
		<>
			<KbListPrimaryCard>
				<Flex justify="space-between" align="start" w="100%" gap="md" h="100%" wrap="nowrap" miw={0}>
					<Flex gap={0} direction="column" miw={0}>
						<KbTruncatedText textSchema={{maw: 240, fw: 'bold'}} tooltipText={full_name}>
							{full_name}
						</KbTruncatedText>
						<KbTruncatedText textSchema={{maw: 240, c: 'misc.5', size: 'sm'}} tooltipText={email}>
							{email}
						</KbTruncatedText>
						{phone_number && (
							<KbTruncatedText
								textSchema={{maw: 240, c: 'misc.5', size: 'sm'}}
								tooltipText={phone_number}
							>
								{phone_number}
							</KbTruncatedText>
						)}
						{lastActive && (
							<KbTruncatedText
								textSchema={{maw: 270, c: 'misc.5', size: 'sm'}}
								tooltipText={t('last_active', {lastActive})}
							>
								{t('last_active', {lastActive})}
							</KbTruncatedText>
						)}
					</Flex>
					<Flex justify="center" mt="md">
						<Flex gap="sm" justify="end">
							{deleted ? (
								<KbProtected
									{...(isAdminUser
										? AGENCY_PERMISSIONS.canDeleteRestoreEmployee()
										: {isVisible: true})}
								>
									<DeleteRestoreEmployee
										employee={employee}
										onClickDeleteButton={onClickDeleteButton}
										isDeleteSubmitting={isDeleteSubmitting}
										actionType="restore"
									/>
								</KbProtected>
							) : (
								<>
									<KbProtected
										{...(isAdminUser ? AGENCY_PERMISSIONS.canUpdateEmployee() : {isVisible: true})}
									>
										<KbCardActionButton
											color={LAYOUT_COLORS.BLACK}
											icon={IconPencilMinus}
											onClick={() => onClickEditButton({employee})}
										/>
									</KbProtected>
									<KbProtected
										{...(isAdminUser
											? AGENCY_PERMISSIONS.canDeleteRestoreEmployee()
											: {isVisible: true})}
									>
										<DeleteRestoreEmployee
											employee={employee}
											onClickDeleteButton={onClickDeleteButton}
											isDeleteSubmitting={isDeleteSubmitting}
											actionType="delete"
										/>
									</KbProtected>
								</>
							)}
						</Flex>
					</Flex>
				</Flex>
			</KbListPrimaryCard>
			<SubmitEmployeeModal
				opened={employeeFormOpened}
				onClose={onCloseEmployeeForm}
				agencyId={agencyId}
				employee={selectedEmployee}
			/>
		</>
	);
}

export default AgencyEmployeeItem;
