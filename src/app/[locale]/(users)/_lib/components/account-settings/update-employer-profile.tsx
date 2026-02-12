'use client';

import React from 'react';
import {Box, Grid, GridCol, Stack, Title} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations, useLocale} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useUpdateEmployerProfile} from '@users/_lib/hooks/account-settings/use-update-employer-profile';

export const UpdateEmployerProfile = (): React.ReactNode => {
	const t = useTranslations('others');
	const tFields = useTranslations('fields_list');
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();

	const {methods, sections, loading, handleUpdateProfile, isMotherCompanySection} = useUpdateEmployerProfile({
		t,
		tFields,
		locale: locale.toUpperCase(),
		userFullData: userFullData!
	});

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleUpdateProfile, handleFormErrors)}>
				<Stack>
					{sections.map((section, index) => {
						const isMotherSection = isMotherCompanySection(section.fields);
						const hasFileUpload = section.fields.some(
							(field) => field.name === 'profile_picture' || field.name === 'cover_picture'
						);

						return (
							<Box key={index}>
								{section.title && (
									<Title order={3} fz="md" mb="md" fw={600}>
										{section.title}
									</Title>
								)}
								<Box
									p={isMotherSection ? 'lg' : undefined}
									py={hasFileUpload ? 'md' : undefined}
									style={{
										backgroundColor: isMotherSection ? 'var(--mantine-color-gray-0)' : undefined,
										borderRadius: isMotherSection ? 'var(--mantine-radius-lg)' : undefined
									}}
								>
									<Grid gutter={{base: 'md', lg: '2rem'}}>
										{section.fields.map((field) => (
											<GridCol key={field.name} span={field.columnsSpan ?? {lg: 12}}>
												<KbInputsRenderer inputSchema={field} />
											</GridCol>
										))}
									</Grid>
								</Box>
							</Box>
						);
					})}
					<Box display="flex" style={{justifyContent: 'flex-end'}}>
						<KbButton
							schema={{
								label: t('update'),
								type: 'submit',
								size: 'lg',
								fullWidth: false,
								loading,
								disabled: loading
							}}
						/>
					</Box>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default UpdateEmployerProfile;
