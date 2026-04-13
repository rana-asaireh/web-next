import React from 'react';
import {IAgencyEmployeeItemProps} from '@agency/_lib/models/agency-employee.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex} from '@mantine/core';
import {KbCardActionButton, KbTruncatedText} from '@bloovo/web-core/ui';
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
			<Flex justify="space-between" align="start" w="100%" gap="md" h="100%" wrap="nowrap" flex={1} miw={0}>
				{/*<Flex wrap="nowrap" h="100%" flex={1} miw={0} gap="sm">*/}
				<Flex gap={0} direction="column" flex={1} miw={0}>
					<KbTruncatedText textSchema={{maw: 240, fw: 'bold'}} tooltipText={full_name}>
						{full_name}
					</KbTruncatedText>
					<KbTruncatedText textSchema={{maw: 240, c: 'misc.5', size: 'sm'}} tooltipText={email}>
						{email}
					</KbTruncatedText>

					{phone_number && (
						<KbTruncatedText textSchema={{maw: 240, c: 'misc.5', size: 'sm'}} tooltipText={phone_number}>
							{phone_number}
						</KbTruncatedText>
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
					{/*</Flex>*/}
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
}

export default AgencyEmployeeItem;
