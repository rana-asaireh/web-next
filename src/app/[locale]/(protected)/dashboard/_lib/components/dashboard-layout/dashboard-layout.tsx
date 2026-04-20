'use client';

import {ReactNode} from 'react';
import {Flex, Grid, Stack} from '@mantine/core';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {Title} from '@mantine/core';
import {DashboardLayoutProps} from '@dashboard/_lib/models/dashboard.interface';
import {useTranslations} from 'next-intl';

const DashboardLayout = ({
	componentMap,
	layout,
	isEditMode,
	reorderSections,
	reorderComponents,
	toggleSectionVisibility,
	toggleComponentVisibility,
	sectionTitleActions
}: DashboardLayoutProps): ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<Stack gap="xl">
			<DashboardSortableList
				items={layout.sections}
				onReorder={(activeId, overId) => reorderSections({activeId, overId})}
			>
				<Stack gap="lg">
					{layout.sections.map((section) => {
						const allComponentsHidden = section.components.every((component) => component.is_hidden);
						if (!isEditMode && (section.is_hidden || allComponentsHidden)) return null;

						return (
							<DashboardDraggableWrapper
								key={section.key}
								id={section.key}
								isHidden={section.is_hidden}
								onToggleVisibility={() => toggleSectionVisibility({sectionId: section.key})}
								isEditMode={isEditMode}
								isSection={true}
							>
								<Stack gap="md">
									{!section.hide_title && (
										<Flex justify="space-between" align="center">
											<Title order={5} tt="uppercase" fw="500" c="primary">
												{t(section.title)}
											</Title>
											{sectionTitleActions?.[section.key]}
										</Flex>
									)}
									{!section.is_hidden || isEditMode ? (
										<DashboardSortableList
											items={section.components}
											onReorder={(activeId, overId) =>
												reorderComponents({sectionId: section.key, activeId, overId})
											}
											strategy={rectSortingStrategy}
										>
											<Grid align="stretch">
												{section.components.map((component) => {
													if (!isEditMode && component.is_hidden) return null;

													const isSingleComponentSection =
														section.components.length === 1 && section.hide_title;

													return (
														<Grid.Col
															key={component.key}
															{...(component.grid_col_props || {span: 12})}
														>
															<DashboardDraggableWrapper
																id={component.key}
																isHidden={component.is_hidden}
																onToggleVisibility={() =>
																	toggleComponentVisibility({
																		sectionId: section.key,
																		componentId: component.key
																	})
																}
																isEditMode={isEditMode && !isSingleComponentSection}
															>
																{componentMap[component.key]}
															</DashboardDraggableWrapper>
														</Grid.Col>
													);
												})}
											</Grid>
										</DashboardSortableList>
									) : null}
								</Stack>
							</DashboardDraggableWrapper>
						);
					})}
				</Stack>
			</DashboardSortableList>
		</Stack>
	);
};

export default DashboardLayout;
