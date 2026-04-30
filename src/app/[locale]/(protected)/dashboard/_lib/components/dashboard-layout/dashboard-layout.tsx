'use client';

import React, {ReactNode} from 'react';
import {Alert, Flex, Grid, Stack, Text, Title} from '@mantine/core';
import DashboardDraggableWrapper from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-draggable-wrapper';
import DashboardSortableList from '@dashboard/_lib/components/dashboard-draggable-wrapper/dashboard-sortable-list';
import {rectSortingStrategy} from '@dnd-kit/sortable';
import {DashboardLayoutProps} from '@dashboard/_lib/models/dashboard.interface';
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
	sectionTitleActions
}: DashboardLayoutProps): ReactNode => {
	const t = useTranslations('dashboard');
	const {hasPermission} = useLoggedInUserPermissions();

	return (
		<Stack gap="xl">
			{isEditMode && (
				<Alert
					variant="light"
					radius="sm"
					style={{borderInlineStart: '4px solid var(--mantine-color-primary-filled)'}}
					styles={{message: {color: 'var(--mantine-color-primary-filled)'}}}
				>
					{t('edit_mode_banner')}
				</Alert>
			)}
			<DashboardSortableList
				items={layout.sections}
				onReorder={(activeId, overId) => reorderSections({activeId, overId})}
				restrictToParent={true}
			>
				<Stack gap="lg">
					{layout.sections.map(
						({key: sectionKey, components, is_hidden: sectionIsHidden, hide_title, title}) => {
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
										{(!hide_title || sectionTitleActions?.[sectionKey]) && (
											<Flex justify={hide_title ? 'flex-end' : 'space-between'} align="center">
												{!hide_title && (
													<Title order={5} tt="uppercase" fw="500" c="primary">
														{t(title)}
													</Title>
												)}
												{sectionTitleActions?.[sectionKey]}
											</Flex>
										)}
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
															required_permissions,
															components: subComponents
														}) => {
															const isAccessible =
																!required_permissions ||
																hasPermission({
																	requiredPermissions: required_permissions
																});

															if (!isEditMode && (is_hidden || !isAccessible))
																return null;

															const isSingleComponentSection = components.length === 1;
															const equalSpan = getDashboardSectionStretching({
																components,
																isEditMode,
																hasPermission
															});

															return (
																<Grid.Col
																	key={componentKey}
																	{...(grid_col_props || {span: 12})}
																	{...(equalSpan !== null ? {span: equalSpan} : {})}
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
																		isParentSectionHidden={sectionIsHidden}
																		disableOverlay={!!subComponents?.length}
																	>
																		{isAccessible ? (
																			<KbProtected
																				requiredPermissions={
																					required_permissions
																				}
																			>
																				{React.isValidElement(
																					componentMap[componentKey]
																				)
																					? React.cloneElement(
																							componentMap[
																								componentKey
																							] as React.ReactElement<{
																								components?: typeof subComponents;
																							}>,
																							{
																								components:
																									subComponents
																							}
																						)
																					: componentMap[componentKey]}
																			</KbProtected>
																		) : (
																			<Flex
																				justify="center"
																				align="center"
																				h="100%"
																				p="xl"
																				style={{minHeight: '150px'}}
																			>
																				<Text size="sm" c="dimmed" fs="italic">
																					{t('no_permission_to_view')}
																				</Text>
																			</Flex>
																		)}
																	</DashboardDraggableWrapper>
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
						}
					)}
				</Stack>
			</DashboardSortableList>
		</Stack>
	);
};

export default DashboardLayout;
