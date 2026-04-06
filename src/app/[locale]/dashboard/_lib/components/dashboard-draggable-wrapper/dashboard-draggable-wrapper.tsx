'use client';

import {DashboardDraggableWrapperProps} from '@dashboard/_lib/models/dashboard.interface';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import {Box, ActionIcon, Group, Flex} from '@mantine/core';
import {IconArrowsMove, IconEye, IconEyeOff} from '@tabler/icons-react';
import {ReactNode} from 'react';

const DashboardDraggableWrapper = ({
	id,
	isHidden,
	children,
	isEditMode,
	onToggleVisibility
}: DashboardDraggableWrapperProps): ReactNode => {
	const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({id});

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? 0.5 : 1,
		position: 'relative' as const,
		zIndex: isDragging ? 100 : 1
	};

	if (!isEditMode && isHidden) {
		return null;
	}

	return (
		<Box ref={setNodeRef} style={style} h="100%">
			{isEditMode && (
				<Flex
					justify="space-between"
					align="center"
					p="xs"
					bg="gray.1"
					bdrs="sm"
					mb="xs"
					opacity={isHidden ? 0.5 : 1}
					style={{
						border: '1px dashed var(--mantine-color-gray-4)',
						cursor: 'default'
					}}
				>
					<Group gap="xs">
						<Box {...attributes} {...listeners} style={{cursor: 'grab'}}>
							<IconArrowsMove size={18} />
						</Box>
						<ActionIcon
							variant="subtle"
							color={isHidden ? 'gray' : 'blue'}
							onClick={(e) => {
								e.stopPropagation();
								onToggleVisibility();
							}}
						>
							{isHidden ? <IconEyeOff size={18} /> : <IconEye size={18} />}
						</ActionIcon>
					</Group>
				</Flex>
			)}
			<Box h="100%" style={{opacity: isEditMode && isHidden ? 0.4 : 1}}>
				{children}
			</Box>
		</Box>
	);
};

export default DashboardDraggableWrapper;
