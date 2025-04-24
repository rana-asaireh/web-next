import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {IconPlus} from '@tabler/icons-react';
import {IJobSubmitSchema} from '@jobs/_lib/models/job-submit-schema.type';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';

import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';
import {
	getJobAdditionalInformationSchema,
	getJobInformationSchema
} from '@jobs/_lib/schemas/job-submit-schema/job-submit-information-schema';

export const getJobTemplateMainInformationSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJobSubmitSchema => {
	const mainInfoSchema = getJobInformationSchema({t}) || {};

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
	t
}: {
	t: ITranslateFunction;
}): IJobSubmitSchema => {
	const additionalInfoSchema = getJobAdditionalInformationSchema({t});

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
}): IJbButton => {
	return {
		label: t('add_new_button'),
		fullWidth: false,
		leftSection: <IconPlus size={20} stroke={2} />,
		requiredPermissions: [
			USER_PERMISSIONS.VIEW_JOB_TEMPLATES,
			USER_PERMISSIONS.ADD_JOB_TEMPLATES
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
	};
};
