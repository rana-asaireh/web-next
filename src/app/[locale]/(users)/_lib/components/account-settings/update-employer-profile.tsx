'use client';

import React from 'react';
import {Box, Grid, GridCol, Stack, Title} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import {useUpdateEmployerProfile} from '@users/_lib/hooks/account-settings/use-update-employer-profile';

export const UpdateEmployerProfile = (): React.ReactNode => {
	const {
		methods,
		companyBasicDetails,
		motherCompanyLocation,
		employerDetailsSchema,
		loading,
		handleUpdateProfile,
		t
	} = useUpdateEmployerProfile();

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleUpdateProfile, handleFormErrors)}>
				<Stack>
					<Box>
						<Grid gutter={{base: 'md', lg: '2rem'}}>
							{companyBasicDetails.fields.map((field) => (
								<GridCol key={field.name} span={field.columnsSpan ?? {lg: 12}}>
									<KbInputsRenderer inputSchema={field} />
								</GridCol>
							))}
						</Grid>
					</Box>
					<Box>
						{motherCompanyLocation.title && (
							<Title order={3} fz="md" mb="md" fw={600}>
								{motherCompanyLocation.title}
							</Title>
						)}
						<Box p="lg" bg="var(--mantine-color-gray-0)" bdrs="var(--mantine-radius-lg)">
							<Grid gutter={{base: 'md', lg: '2rem'}}>
								{motherCompanyLocation.fields.map((field) => (
									<GridCol key={field.name} span={field.columnsSpan ?? {lg: 12}}>
										<KbInputsRenderer inputSchema={field} />
									</GridCol>
								))}
							</Grid>
						</Box>
					</Box>
					<Box>
						<Box py="md">
							<Grid gutter={{base: 'md', lg: '2rem'}}>
								{employerDetailsSchema.fields.map((field) => (
									<GridCol key={field.name} span={field.columnsSpan}>
										<KbInputsRenderer inputSchema={field} />
									</GridCol>
								))}
							</Grid>
						</Box>
					</Box>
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
