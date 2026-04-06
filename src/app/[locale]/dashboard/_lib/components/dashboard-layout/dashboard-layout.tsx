'use client';

import {ReactNode} from 'react';
import {Grid, GridCol, Stack} from '@mantine/core';
import DashboardDraggableWrapper from '../dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import DashboardSortableList from '../dashboard-draggable-wrapper/dashboard-sortable-list';
import {useTranslations} from 'next-intl';
import {Title} from '@mantine/core';
import {DashboardLayoutProps} from '@dashboard/_lib/models/dashboard.interface';

const DashboardLayout = ({
	componentMap,
	layout,
	isEditMode,
	reorderSections,
	reorderComponents,
	toggleSectionVisibility,
	toggleComponentVisibility
}: DashboardLayoutProps): ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<Stack gap="xl">
			<DashboardSortableList items={layout.sections} onReorder={reorderSections}>
				<Stack gap="xl">
					{layout.sections.map((section) => (
						<DashboardDraggableWrapper
							key={section.id}
							id={section.id}
							isHidden={section.isHidden}
							onToggleVisibility={() => toggleSectionVisibility(section.id)}
							isEditMode={isEditMode}
							isSection={true}
						>
							<Stack gap="md">
								<Title order={5} tt="uppercase" fw="500" c="primary">
									{t(section.title)}
								</Title>
								{!section.isHidden || isEditMode ? (
									<DashboardSortableList
										items={section.components}
										onReorder={(activeId, overId) =>
											reorderComponents(section.id, activeId, overId)
										}
									>
										<Grid align="stretch">
											{section.components.map((component) => {
												if (!isEditMode && component.isHidden) return null;

												return (
													<GridCol
														key={component.id}
														{...(component.gridColProps || {span: 12})}
													>
														<DashboardDraggableWrapper
															id={component.id}
															isHidden={component.isHidden}
															onToggleVisibility={() =>
																toggleComponentVisibility(section.id, component.id)
															}
															isEditMode={isEditMode}
														>
															{componentMap[component.id]}
														</DashboardDraggableWrapper>
													</GridCol>
												);
											})}
										</Grid>
									</DashboardSortableList>
								) : null}
							</Stack>
						</DashboardDraggableWrapper>
					))}
				</Stack>
			</DashboardSortableList>
		</Stack>
	);
};

export default DashboardLayout;
