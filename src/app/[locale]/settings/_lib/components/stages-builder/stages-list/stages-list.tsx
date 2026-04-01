'use client';

import React from 'react';
import {Box} from '@mantine/core';
import {KbDraggableList} from '@bloovo/web-core/ui';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';
import {StagesListItem} from '@settings/_lib/components/stages-builder/stages-list/stages-list-item';
import {IStagesListProps} from '@settings/_lib/models/stages-builder/stage.interface';

export const StagesList = ({
	orderedStages,
	handleReorder,
	handleDeleteStage,
	templateId
}: IStagesListProps): React.ReactElement => {
	return (
		<Box>
			{!!orderedStages.length && (
				<KbDraggableList<IApplicationStage>
					items={orderedStages}
					onReorder={handleReorder}
					getId={(item) => item._id}
					dragOnWholeItem
					isItemDisabled={(stage) => stage.fixed}
					renderItem={(stage, index, _handle, isDragging) => (
						<StagesListItem
							stage={stage}
							order={index + 1}
							isDragging={isDragging}
							onDelete={handleDeleteStage}
							templateId={templateId}
						/>
					)}
				/>
			)}
		</Box>
	);
};
