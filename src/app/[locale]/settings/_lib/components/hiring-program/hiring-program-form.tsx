'use client';

import React from 'react';
import {Flex, Stack, Divider} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '@settings/_lib/permissions/settings.hiring-program.permissions';
import {useHiringProgramForm} from '@settings/_lib/hooks/hiring-program/use-hiring-program-form';
import {IHiringProgramFormProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import HiringProgramFormBasicDetails from './hiring-program-form-basic-details';
import HiringProgramFormulaFormBuilderList from './hiring-program-formula-list';
import KbFormButtonWrapper from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton} from '@bloovo/web-core/ui';

/**
 * Complete hiring program form component
 *
 * SRP: Handles form presentation and user interaction (no data fetching)
 * KISS: Simple, receives data from parent
 */
const HiringProgramForm = ({hiringProgramData}: IHiringProgramFormProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const isUpdateMode = !!hiringProgramData?._id;

	const {form, isSubmittingHiringProgram, onSubmit} = useHiringProgramForm({
		hiringProgramData
	});
	const permission = SETTINGS_HIRING_PROGRAM_PERMISSIONS.canCreateUpdateDeleteHiringProgram();

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<KbListPrimaryCard>
					<Stack>
						{/* Basic Information Fields */}
						<HiringProgramFormBasicDetails />
						<Divider />
						{/* Matching Formula List */}
						<HiringProgramFormulaFormBuilderList />
					</Stack>
				</KbListPrimaryCard>

				{/* Submit Button */}
				<KbProtected {...permission}>
					<Flex justify="flex-end" mt="md">
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									label: t(isUpdateMode ? 'update' : 'submit'),
									type: 'submit',
									loading: isSubmittingHiringProgram
								}}
							/>
						</KbFormButtonWrapper>
					</Flex>
				</KbProtected>
			</form>
		</FormProvider>
	);
};

export default HiringProgramForm;
