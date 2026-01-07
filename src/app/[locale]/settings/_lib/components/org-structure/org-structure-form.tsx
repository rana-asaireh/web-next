'use client';

import React, {ReactNode} from 'react';
import {Stack, Flex, Divider, Card, Box} from '@mantine/core';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {KbInputsRenderer, KbCounter, KbButton} from '@bloovo/web-core/ui';
import {useOrgStructureSubmittion} from '@settings/_lib/hooks/org-structure/use-org-structure-submittion';
import OrgStructureStepper from './org-structure-stepper';
import OrgStructureLevelList from './org-structure-level-list';
import {SimpleGrid, InputLabel} from '@mantine/core';
import {FormProvider, Controller} from 'react-hook-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';
import {handleFormErrors} from '@bloovo/web-core/error';

const OrgStructureForm = (): ReactNode => {
	const {
		t,
		methods,
		activeTab,
		fields,
		levels,
		tabs,
		nameEnSchema,
		nameArSchema,
		logoSchema,
		isLoading,
		handleLevelsCountChange,
		setActiveTab,
		onSubmit
	} = useOrgStructureSubmittion();

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Box px="md">
					<OrgStructureStepper fields={fields} levels={levels} activeTab={activeTab} />
				</Box>
				<Divider />
				<Box px="md" mb="-1rem">
					<KbTabs tabs={tabs} activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab)} />
				</Box>

				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<Stack gap="lg" px="md">
							<Box w={{base: '100%', md: '66.25%'}}>
								<KbInputsRenderer inputSchema={logoSchema} />
							</Box>

							<SimpleGrid cols={{base: 1, xs: 2, md: 3}}>
								{activeTab === 'en' ? (
									<KbInputsRenderer inputSchema={nameEnSchema} key="name" />
								) : (
									<KbInputsRenderer inputSchema={nameArSchema} key="name_ar" />
								)}

								{activeTab === 'en' && (
									<Stack gap="0">
										<InputLabel fw="normal" required>
											{t('number_of_levels')}
										</InputLabel>
										<Controller
											control={methods.control}
											name="orgLevelsCounter"
											render={({field}) => (
												<KbCounter
													{...field}
													value={field.value ?? 1}
													min={1}
													onIncrement={() => handleLevelsCountChange({type: 'increment'})}
													onDecrement={() => handleLevelsCountChange({type: 'decrement'})}
												/>
											)}
										/>
									</Stack>
								)}
							</SimpleGrid>

							{fields.length > 0 && activeTab === 'en' && (
								<OrgStructureLevelList fields={fields} activeTab={activeTab} />
							)}

							<Flex justify="flex-end" p="md">
								<KbProtected
									requiredPermissions={
										SETTINGS_ORGANIZATIONS_PERMISSIONS.canCreateOrganization().requiredPermissions
									}
								>
									<KbFormButtonWrapper>
										<KbButton
											schema={{
												type: 'submit',
												label: t('create'),
												loading: isLoading
											}}
										/>
									</KbFormButtonWrapper>
								</KbProtected>
							</Flex>
						</Stack>
					</form>
				</FormProvider>
			</Stack>
		</Card>
	);
};

export default OrgStructureForm;
