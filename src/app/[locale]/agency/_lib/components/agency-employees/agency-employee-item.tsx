import React from 'react';
import {IAgencyEmployeeItemProps} from '@agency/_lib/models/agency-employee.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, Text} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IconPencilMinus} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {DeleteRestoreEmployee} from '@agency/_lib/components/agency-employees/delete-restore-employee';

export function AgencyEmployeeItem({
	employee,
	onClickDeleteButton,
	onClickEditButton,
	isDeleteSubmitting
}: IAgencyEmployeeItemProps): React.ReactNode {
	const {email, full_name, phone_number, deleted} = employee || {};

	return (
		<KbListPrimaryCard>
			<Flex justify="space-between" wrap="nowrap" align="start" w="100%" gap="md" h="100%">
				<Flex wrap="nowrap" h="100%" flex={1} miw={0} gap="sm">
					<Flex gap={0} direction="column" flex={1} miw={0}>
						<Text fw="bold" truncate={true} lineClamp={1}>
							{full_name}
						</Text>
						<Text size="sm" c="misc.5" span>
							{email}
						</Text>
						{phone_number && (
							<Text size="sm" c="misc.5" span>
								{phone_number}
							</Text>
						)}
					</Flex>
					<Flex justify="center" mt="md">
						<Flex gap="sm" justify="end">
							{deleted ? (
								<DeleteRestoreEmployee
									employee={employee}
									onClickDeleteButton={onClickDeleteButton}
									isDeleteSubmitting={isDeleteSubmitting}
									actionType="restore"
								/>
							) : (
								<>
									<KbCardActionButton
										color={LAYOUT_COLORS.BLACK}
										icon={IconPencilMinus}
										onClick={() => onClickEditButton({employee})}
									/>
									<DeleteRestoreEmployee
										employee={employee}
										onClickDeleteButton={onClickDeleteButton}
										isDeleteSubmitting={isDeleteSubmitting}
										actionType="delete"
									/>
								</>
							)}
						</Flex>
					</Flex>
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
}

export default AgencyEmployeeItem;
