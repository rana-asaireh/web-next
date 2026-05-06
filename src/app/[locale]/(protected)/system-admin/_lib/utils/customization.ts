import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IKbTab, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IFieldCustomizationField} from '@system-admin/_lib/models/customization.interface';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';

export const getJobCustomizationTabs = ({t}: {t: ITranslateFunction}): IKbTab[] => {
	return [
		{
			value: 'add-job',
			label: t('add_new_job_post'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ADD_JOB
			})
		},
		{
			value: 'suggest-job',
			label: t('suggest_job_post'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.SUGGEST_JOB
			})
		}
	];
};

export const getJobCustomizationDisabledSwitchSchema = ({
	fieldId,
	checked
}: {
	fieldId: string;
	checked: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SWITCH,
		name: `job_customization_disabled_${fieldId}`,
		size: 'xs',
		checked
	};
};

export const getIncludedAndExcludedJobCustomizationFields = ({
	fields,
	disabledFieldsMap
}: {
	fields: IFieldCustomizationField[];
	disabledFieldsMap?: Record<string, boolean>;
}): {includedFields: IExportableField[]; excludedFields: IExportableField[]} => {
	const includedFields: IExportableField[] = [];
	const excludedFields: IExportableField[] = [];

	for (const field of fields) {
		const mappedField = {
			...field,
			disabled: disabledFieldsMap?.[field.name] ?? !!field.disabled
		};

		if (field.is_visible) {
			includedFields.push({...mappedField, is_exportable: true});
		} else {
			excludedFields.push({...mappedField, is_exportable: false});
		}
	}

	return {includedFields, excludedFields};
};
