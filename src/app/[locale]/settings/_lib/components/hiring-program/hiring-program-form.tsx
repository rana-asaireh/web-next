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
import HiringProgramFormulaList from './hiring-program-formula-list';
import HiringProgramFormBasicDetails from './hiring-program-form-basic-details';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';

/**
 * Complete hiring program form component
 *
 * SRP: Handles form presentation and user interaction (no data fetching)
 * KISS: Simple, receives data from parent
 */
const HiringProgramForm = ({hiringProgramData}: IHiringProgramFormProps): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const isUpdateMode = !!hiringProgramData?._id;

	const {form, isLoading, onSubmit} = useHiringProgramForm({
		hiringProgramData
	});

	const permission = isUpdateMode
		? SETTINGS_HIRING_PROGRAM_PERMISSIONS.canUpdateHiringProgram()
		: SETTINGS_HIRING_PROGRAM_PERMISSIONS.canCreateHiringProgram();

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<KbListPrimaryCard>
					<Stack>
						{/* Basic Information Fields */}
						<HiringProgramFormBasicDetails />
						<Divider />
						{/* Matching Formula List */}
						<HiringProgramFormulaList />
					</Stack>
				</KbListPrimaryCard>

				{/* Submit Button */}
				<KbProtected {...permission}>
					<Flex justify="flex-end" mt="md">
						<KbSubmitFormButton
							buttonSchema={{
								label: t(isUpdateMode ? 'update' : 'submit'),
								type: 'submit',
								loading: isLoading || form.formState.isSubmitting
							}}
						/>
					</Flex>
				</KbProtected>
			</form>
		</FormProvider>
	);
};

export default HiringProgramForm;
