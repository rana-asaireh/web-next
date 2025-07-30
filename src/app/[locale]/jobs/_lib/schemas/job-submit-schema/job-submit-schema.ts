import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {fontSizeControlItems, INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbCheckboxOption, LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {IJobSubmitSchema} from '@jobs/_lib/models/job-submit-schema.type';
import {FunctionComponent} from 'react';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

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
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				columnsSpan: 12,
				excludedToolbarItems: [fontSizeControlItems]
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
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				columnsSpan: 12,
				excludedToolbarItems: [fontSizeControlItems]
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
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				columnsSpan: 12,
				excludedToolbarItems: [fontSizeControlItems]
			}
		]
	};
};

export const getBenefitsSchema = ({
	t,
	options
}: {
	t: ITranslateFunction;
	options?: IKbCheckboxOption[];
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
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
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
				SWRConfig,
				lookup: {
					key: LOOKUP_LINKS.SKILLS,
					type: lookupType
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
				SWRConfig,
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
