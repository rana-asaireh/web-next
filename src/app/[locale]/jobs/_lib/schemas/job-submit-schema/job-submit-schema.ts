import {ITranslateFunction} from '@core/models/translation.interface';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {LOOKUP_LINKS} from '@core/ui/components/jb-inputs/jb-lookup/constants/api';
import {IJbCheckboxOption} from '@/core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IJobSubmitSchema} from '@jobs/_lib/models/job-submit-schema.type';

export const getSummarySchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJobSubmitSchema => {
	return {
		title: t('summary'),
		fields: [
			{
				name: 'summary',
				validations: [{rule: 'required'}],
				inputType: INPUT_TYPE.TEXT_EDITOR,
				columnsSpan: 12
			}
		]
	};
};

export const getDescriptionSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJobSubmitSchema => {
	return {
		title: t('description'),
		fields: [
			{
				name: 'jobDescription',
				validations: [{rule: 'required'}],
				inputType: INPUT_TYPE.TEXT_EDITOR,
				columnsSpan: 12
			}
		]
	};
};

export const getJobRequirementsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJobSubmitSchema => {
	return {
		title: t('requirements'),
		fields: [
			{
				name: 'jobRequirements',
				validations: [{rule: 'required'}],
				inputType: INPUT_TYPE.TEXT_EDITOR,
				columnsSpan: 12
			}
		]
	};
};

export const getBenefitsSchema = ({
	t,
	options
}: {
	t: ITranslateFunction;
	options?: IJbCheckboxOption[];
}): IJobSubmitSchema => {
	return {
		title: t('benefits'),
		fields: [
			{
				name: 'benefits',
				inputType: INPUT_TYPE.CHECKBOX,
				type: 'cardCheckbox',
				valuePath: 'benefits',
				options,
				checkboxSpan: {lg: 6, xl: 4},
				columnsSpan: 12
			}
		]
	};
};

export const getJobSkillsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema & {title: string} => {
	return {
		title: t('skills'),
		name: 'skills',
		inputType: INPUT_TYPE.COMPOSITE,
		children: [
			{
				name: 'skill',
				label: t('skill'),
				inputType: INPUT_TYPE.LOOKUP,
				lookup: {
					key: LOOKUP_LINKS.SKILLS,
					type: 'Employer'
				},
				validations: [
					{
						rule: 'dependentFieldRequired',
						message: t('required_validation'),
						matchField: 'level'
					}
				]
			},
			{
				name: 'level',
				label: t('experience_level'),
				inputType: INPUT_TYPE.SELECT,
				options: [
					{
						id: '1',
						label: t('beginner'),
						value: 'beginner'
					},
					{
						id: '2',
						label: t('intermediate'),
						value: 'intermediate'
					},
					{
						id: '3',
						label: t('expert'),
						value: 'expert'
					}
				],
				validations: [
					{
						rule: 'dependentFieldRequired',
						message: t('required_validation'),
						matchField: 'skill'
					}
				]
			}
		]
	};
};

export const getJobSubmitSchemaValidationSchema = ({
	schemas
}: {
	schemas: IJobSubmitSchema[];
}): InputSchema[] => {
	const wantedSchema: InputSchema[] = [];
	schemas.forEach((schema) => {
		schema.fields.forEach((field) => {
			if (field.inputType === 'composite') {
				field.children?.forEach((childField) => {
					wantedSchema.push(childField);
				});
			} else {
				wantedSchema.push(field);
			}
		});
	});

	return wantedSchema;
};
