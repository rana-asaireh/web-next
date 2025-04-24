import React from 'react';
import {Flex} from '@mantine/core';
import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import {ActionCardComponent} from '@core/utils/action-card-component';

const JbListPrimaryCardActionButtons: React.FC<{
	actionsCardSchema: IJobCardActionButton[];
}> = ({actionsCardSchema}) => {
	return (
		<Flex gap="sm" wrap="wrap">
			{actionsCardSchema.map((cardSchema) => {
				return (
					<ActionCardComponent
						cardSchema={cardSchema}
						key={cardSchema.name}
					/>
				);
			})}
		</Flex>
	);
};

export default JbListPrimaryCardActionButtons;
