'use client';

import React from 'react';
import {Box, Flex, Grid, GridCol, Stack, Title} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import {useUpdateEmployerProfile} from '@users/_lib/hooks/user-settings/use-update-employer-profile';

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

	const sections = [companyBasicDetails, motherCompanyLocation, employerDetailsSchema];
	const tFields = t;

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleUpdateProfile, handleFormErrors)}>
				<Stack>
					{sections.map((section, index) => (
						<Box
							key={index}
							w="100%"
							{...(section.title === tFields('mother_company_location') ? {py: 'md'} : {})}
						>
							{section.title && (
								<Title order={3} fz="md" mb="md" fw={600}>
									{section.title}
								</Title>
							)}
							<Grid
								gutter={{base: 'md', lg: '2rem'}}
								{...(section.title == tFields('mother_company_location')
									? {
											p: 'lg',
											bg: 'var(--mantine-color-gray-0)',
											bdrs: 'var(--mantine-radius-lg)'
										}
									: {})}
							>
								{section.fields.map((field) => (
									<GridCol key={field.name} span={field.columnsSpan}>
										<KbInputsRenderer inputSchema={field} />
									</GridCol>
								))}
							</Grid>
						</Box>
					))}
					<Flex justify="flex-end">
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
					</Flex>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default UpdateEmployerProfile;
