import {IEmployerInputSchema} from '@auth/_lib/models/complete-registration.interface';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {getEditProfileInputSchema} from '@users/_lib/utils/edit-profile-schema';

export const getEmployerCompleteRegistrationInputSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): [IEmployerInputSchema, IEmployerInputSchema, IEmployerInputSchema] => {
	const employerEditProfileSchema = getEditProfileInputSchema({
		t,
		lookupType
	});
	const registrationInputsSchema: IEmployerInputSchema = {
		title: t('general_information'),
		fields: [
			{
				...employerEditProfileSchema[0].fields[0],
				columnsSpan: 6,
				disabled: true
			},
			{
				...employerEditProfileSchema[0].fields[1],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[2],
				columnsSpan: 6,
				validations: [{rule: 'required'}]
			},
			{
				...employerEditProfileSchema[0].fields[3],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[4],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[5],
				validations: [{rule: 'required'}],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[6],
				columnsSpan: 6,
				validations: [{rule: 'required'}]
			},
			{
				...employerEditProfileSchema[0].fields[7],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[8],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[9],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[0].fields[10],
				columnsSpan: 6,
				validations: [{rule: 'url'}]
			}
		]
	};
	const registrationInputsSchema2: IEmployerInputSchema = {
		title: t('contact_information'),
		fields: [
			{
				...employerEditProfileSchema[1].fields[0],
				columnsSpan: 6,
				validations: [{rule: 'required'}]
			},
			{
				...employerEditProfileSchema[1].fields[1],
				columnsSpan: 6,
				validations: [{rule: 'required'}]
			},
			{
				...employerEditProfileSchema[1].fields[2],
				columnsSpan: 6,
				validations: [{rule: 'required'}]
			},
			{
				...employerEditProfileSchema[1].fields[3],
				columnsSpan: 6,
				validations: [{rule: 'required'}]
			},
			{
				...employerEditProfileSchema[1].fields[4],
				columnsSpan: 6
			},
			{
				...employerEditProfileSchema[1].fields[5],
				columnsSpan: 6
			}
		]
	};
	const registrationInputsSchema3: IEmployerInputSchema = {
		title: t('visual_information'),
		fields: [
			{
				...employerEditProfileSchema[3].fields[0],
				columnsSpan: 12
			},
			{
				...employerEditProfileSchema[3].fields[1],
				columnsSpan: 12
			}
		]
	};

	return [
		registrationInputsSchema,
		registrationInputsSchema2,
		registrationInputsSchema3
	];
};
