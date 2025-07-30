import {IconPlus} from '@tabler/icons-react';
import {IJobSubmitSchema} from '@jobs/_lib/models/job-submit-schema.type';
import {
	getJobAdditionalInformationSchema,
	getJobInformationSchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-information-schema';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';

export const getJobTemplateMainInformationSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): IJobSubmitSchema => {
	const mainInfoSchema = getJobInformationSchema({t, lookupType}) || {};

	return {
		title: '',
		fields: [
			{
				name: 'name',
				label: t('job_template_name'),
				inputType: INPUT_TYPE.TEXT,
				columnsSpan: {lg: 6},
				validations: [
					{
						rule: 'required'
					}
				]
			},
			...(mainInfoSchema.fields ? mainInfoSchema.fields.slice(1) : [])
		]
	};
};

export const getJobTemplateAdditionalInformationSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): IJobSubmitSchema => {
	const additionalInfoSchema = getJobAdditionalInformationSchema({
		t,
		lookupType
	});

	return {
		title: '',
		fields: [1, 2, 3, 4, 5, 8, 9, 10, 11].map(
			(index) => additionalInfoSchema?.fields?.[index]
		)
	};
};

export const getAddNewJobTemplateButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('add_new_button'),
		fullWidth: false,
		leftSection: <IconPlus size={20} stroke={2} />
	};
};
