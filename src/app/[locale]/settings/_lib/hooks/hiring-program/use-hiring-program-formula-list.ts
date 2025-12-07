import {useCallback} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	IHiringProgramFormData,
	IJobseekerFieldsList,
	IUseHiringProgramFormulaListReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {DEFAULT_MATCHING_FORMULA} from '@settings/_lib/constants/hiring-program.constants';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOBSEEKER_FORM_FIELDS_API_LINKS} from '@settings/_lib/constants/api';

/**
 * Hook for managing the hiring program formula list
 *
 * Handles:
 * - Field array management for matching_formula
 * - Add/remove formula operations
 */
export const useHiringProgramFormulaList = (): IUseHiringProgramFormulaListReturn => {
	const {control} = useFormContext<IHiringProgramFormData>();
	const {data, isLoading: isLoadingJobseekerFields} = useKbFetch<IJobseekerFieldsList>({
		url: JOBSEEKER_FORM_FIELDS_API_LINKS.GET_ALL
	});
	const jobseekerFields = data?.docs || [];
	const {fields, append, remove} = useFieldArray<IHiringProgramFormData>({
		control,
		name: 'matching_formula'
	});

	const handleAddFormula = useCallback((): void => {
		append({...DEFAULT_MATCHING_FORMULA});
	}, [append]);

	return {
		formulaFields: fields,
		isLoadingJobseekerFields,
		jobseekerFields,
		handleAddFormula,
		handleRemoveFormula: remove
	};
};
