'use client';

import {ReactNode} from 'react';
import {Stack, Flex, Divider, Card, Box} from '@mantine/core';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {KbInputsRenderer, KbCounter, KbButton} from '@bloovo/web-core/ui';
import OrgStructureStepper from './org-structure-stepper';
import OrgStructureLevelsList from './org-structure-levels-list';
import {SimpleGrid, InputLabel} from '@mantine/core';
import {FormProvider, Controller} from 'react-hook-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useOrgStructureSubmission} from '@settings/_lib/hooks/organization-settings/use-org-structure-submission';

const OrgStructureForm = (): ReactNode => {
	const {
		t,
		methods,
		activeTab,
		fields,
		levels,
		languages,
		nameEnSchema,
		nameArSchema,
		logoSchema,
		logoArSchema,
		isLoading,
		orgId,
		handleLevelsCountChange,
		setActiveTab,
		onSubmit
	} = useOrgStructureSubmission();
	const englishActiveTab = activeTab === 'EN';
	const isEditMode = Boolean(orgId);

	return (
		<Card radius="md" px={0}>
			<Stack>
				<Box px="md">
					<OrgStructureStepper fields={fields} levels={levels} activeTab={activeTab} />
				</Box>
				<Divider />
				<Box px="md" mb="-1rem">
					<KbTabs tabs={languages} activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab)} />
				</Box>

				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<Stack gap="lg" px="md">
							<Box w={{base: '100%', md: '66.25%'}}>
								{englishActiveTab ? (
									<KbInputsRenderer inputSchema={logoSchema} key="logo" />
								) : (
									<KbInputsRenderer inputSchema={logoArSchema} key="logo_ar" />
								)}
							</Box>

							<SimpleGrid cols={{base: 1, xs: 2, md: 3}}>
								{englishActiveTab ? (
									<KbInputsRenderer inputSchema={nameEnSchema} key="name" />
								) : (
									<KbInputsRenderer inputSchema={nameArSchema} key="name_ar" />
								)}

								{englishActiveTab && (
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
													value={field.value ?? 0}
													min={1}
													onIncrement={() => handleLevelsCountChange({type: 'increment'})}
													onDecrement={() => handleLevelsCountChange({type: 'decrement'})}
												/>
											)}
										/>
									</Stack>
								)}
							</SimpleGrid>

							{fields.length > 0 && englishActiveTab && (
								<OrgStructureLevelsList fields={fields} activeTab={activeTab} />
							)}

							<KbProtected
								requiredPermissions={
									isEditMode
										? SETTINGS_ORGANIZATIONS_PERMISSIONS.canUpdateOrganization().requiredPermissions
										: SETTINGS_ORGANIZATIONS_PERMISSIONS.canCreateOrganization().requiredPermissions
								}
							>
								<Flex justify="flex-end" p="md">
									<KbFormButtonWrapper>
										<KbButton
											schema={{
												type: 'submit',
												label: isEditMode ? t('update') : t('create'),
												loading: isLoading
											}}
										/>
									</KbFormButtonWrapper>
								</Flex>
							</KbProtected>
						</Stack>
					</form>
				</FormProvider>
			</Stack>
		</Card>
	);
};

export default OrgStructureForm;
