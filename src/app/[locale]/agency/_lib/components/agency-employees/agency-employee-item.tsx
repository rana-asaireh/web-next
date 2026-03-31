'use client';

import React from 'react';
import {IAgencyEmployeeItemProps} from '@agency/_lib/models/agency-employee.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, Text} from '@mantine/core';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {useTranslations} from 'next-intl';

export function AgencyEmployeeItem({
	employee,
	onClickDeleteButton,
	requiredPermissions,
	onClickEditButton
}: IAgencyEmployeeItemProps): React.ReactNode {
	const t = useTranslations('agency');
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
						<KbListSecondaryCardActions
							requiredPermissions={requiredPermissions}
							item={{
								...employee,
								canDeleted: !deleted,
								canRestore: deleted
							}}
							t={t}
							onClickDeleteButton={({actionType, item: _item}) =>
								onClickDeleteButton({employee, actionType: actionType as ActionType})
							}
							onClickEditButton={() => onClickEditButton({employee})}
							actionsModalSchema={{
								footer: (props) => (
									<KbModalFooter
										{...props}
										modalSchema={{
											...props.modalSchema,
											submitLabel: t('submit'),
											closeLabel: t('close'),
											type: 'danger'
										}}
									/>
								),
								size: 'md'
							}}
						/>
					</Flex>
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
}

export default AgencyEmployeeItem;
