'use client';

import {DashboardDraggableWrapperProps} from '@dashboard/_lib/models/dashboard.interface';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import {Box, Flex, Text} from '@mantine/core';
import {IconGripVertical, IconEye, IconEyeOff} from '@tabler/icons-react';
import {ReactNode, useContext} from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {DashboardDragContext} from './dashboard-sortable-list';

const DashboardDraggableWrapper = ({
	id,
	isHidden,
	children,
	isEditMode,
	isSection,
	isParentSectionHidden,
	disableOverlay,
	onToggleVisibility
}: DashboardDraggableWrapperProps): ReactNode => {
	const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({id});
	const {activeId} = useContext(DashboardDragContext);
	const t = useTranslations('dashboard');

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		position: 'relative' as const,
		zIndex: isDragging ? 99 : 0
	};

	const isDropTarget = !!activeId && activeId !== id;
	const isCurrentDragging = isDragging || (!!activeId && activeId === id);

	return (
		<Box ref={setNodeRef} style={style} h="100%">
			{isEditMode ? (
				<Flex
					direction="column"
					h="100%"
					pos="relative"
					bdrs="sm"
					bg={isCurrentDragging ? '#F1F5F9' : isDropTarget ? 'primary.1' : 'transparent'}
					bd={
						isCurrentDragging
							? '2px dashed var(--mantine-color-primary-filled)'
							: isDropTarget
								? '2px dashed var(--mantine-color-primary-filled)'
								: '1px dashed var(--mantine-color-primary-filled)'
					}
					style={{
						overflow: 'hidden',
						transition: 'all 0.2s'
					}}
				>
					{isDropTarget && (
						<Box
							pos="absolute"
							inset={0}
							bg="primary.2"
							opacity={0.3}
							style={{pointerEvents: 'none', zIndex: 10}}
						/>
					)}
					<Flex
						direction="column"
						h="100%"
						flex={1}
						style={{
							visibility: isDragging ? 'hidden' : 'visible'
						}}
					>
						<Flex
							justify="space-between"
							align="center"
							px="md"
							py="sm"
							bg="primary.1"
							style={{flexShrink: 0}}
						>
							<Flex
								align="center"
								gap="sm"
								flex={1}
								{...attributes}
								{...listeners}
								style={{cursor: 'move', userSelect: 'none'}}
							>
								<IconGripVertical size={16} color="var(--mantine-color-primary-filled)" />
								<Text size="sm" c="primary" fw={500}>
									{t('drag_to_reorder')}
								</Text>
							</Flex>
							{(!isParentSectionHidden || isSection) && (
								<KbButton
									schema={{
										variant: 'linkOutlinePrimary',
										size: 'sm',
										fullWidth: false,
										leftSection: isHidden ? <IconEye size={14} /> : <IconEyeOff size={14} />,
										label: isHidden ? t('show') : t('hide')
									}}
									onClick={(e) => {
										e.stopPropagation();
										onToggleVisibility();
									}}
								/>
							)}
						</Flex>
						<Box
							opacity={isHidden ? 0.4 : 1}
							flex={1}
							mih={0}
							pos="relative"
							p={isSection ? 'md' : 'sm'}
							style={isEditMode && !isSection && !disableOverlay ? {pointerEvents: 'none'} : undefined}
						>
							{isEditMode && !isSection && !disableOverlay && (
								<Box
									pos="absolute"
									inset={0}
									style={{zIndex: 10, cursor: 'default', pointerEvents: 'auto'}}
								/>
							)}
							{children}
						</Box>
					</Flex>
				</Flex>
			) : (
				<Box h="100%">{children}</Box>
			)}
		</Box>
	);
};

export default DashboardDraggableWrapper;
