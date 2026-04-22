'use client';

import {ReactNode} from 'react';
import {Flex, Grid, Stack} from '@mantine/core';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {Title} from '@mantine/core';
import {IDashboardLayoutProps} from '@dashboard/_lib/models/dashboard.interface';
import {useTranslations} from 'next-intl';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {getDashboardSectionStretching, hasAccessibleSectionComponent} from '@dashboard/_lib/utils/dashboard-layout';

const DashboardLayout = ({
	componentMap,
	layout,
	isEditMode,
	reorderSections,
	reorderComponents,
	toggleSectionVisibility,
	toggleComponentVisibility,
	sectionTitleActions,
	sectionSubHeaders
}: IDashboardLayoutProps): ReactNode => {
	const t = useTranslations('dashboard');
	const {hasPermission} = useLoggedInUserPermissions();
	const {sections} = layout;

	return (
		<Stack gap="xl">
			<DashboardSortableList
				items={sections}
				onReorder={(activeId, overId) => reorderSections({activeId, overId})}
			>
				<Stack gap="lg">
					{sections.map(({key: sectionKey, components, is_hidden: sectionIsHidden, hide_title, title}) => {
						const allComponentsHidden = components.every((component) => component.is_hidden);
						if (
							!isEditMode &&
							(sectionIsHidden ||
								allComponentsHidden ||
								hasAccessibleSectionComponent({components, hasPermission}))
						)
							return null;

						return (
							<DashboardDraggableWrapper
								key={sectionKey}
								id={sectionKey}
								isHidden={sectionIsHidden}
								onToggleVisibility={() => toggleSectionVisibility({sectionId: sectionKey})}
								isEditMode={isEditMode}
								isSection={true}
							>
								<Stack>
									{!hide_title && (
										<Flex justify="space-between" align="center">
											<Title order={5} tt="uppercase" fw="500" c="primary">
												{t(title)}
											</Title>
											{sectionTitleActions?.[sectionKey]}
										</Flex>
									)}
									{sectionSubHeaders?.[sectionKey]}
									{!sectionIsHidden || isEditMode ? (
										<DashboardSortableList
											items={components}
											onReorder={(activeId, overId) =>
												reorderComponents({sectionId: sectionKey, activeId, overId})
											}
											strategy={rectSortingStrategy}
										>
											<Grid align="stretch">
												{components.map(
													({
														key: componentKey,
														is_hidden,
														grid_col_props,
														required_permissions
													}) => {
														if (!isEditMode && is_hidden) return null;
														const isSingleComponentSection =
															components.length === 1 && hide_title;
														const equalSpan = getDashboardSectionStretching({
															components,
															isEditMode
														});

														return (
															<Grid.Col
																key={componentKey}
																{...(grid_col_props || {span: 12})}
																{...(equalSpan !== null ? {span: equalSpan} : {})}
															>
																<KbProtected
																	requiredPermissions={required_permissions}
																	isVisible={
																		!required_permissions ||
																		required_permissions.length === 0
																	}
																>
																	<DashboardDraggableWrapper
																		id={componentKey}
																		isHidden={is_hidden}
																		onToggleVisibility={() =>
																			toggleComponentVisibility({
																				sectionId: sectionKey,
																				componentId: componentKey
																			})
																		}
																		isEditMode={
																			isEditMode && !isSingleComponentSection
																		}
																	>
																		{componentMap[componentKey]}
																	</DashboardDraggableWrapper>
																</KbProtected>
															</Grid.Col>
														);
													}
												)}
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
