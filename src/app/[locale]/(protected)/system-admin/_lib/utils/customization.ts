import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IKbTab} from '@bloovo/web-core/ui';
import {IFieldCustomization} from '@system-admin/_lib/models/customization.interface';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';

export const getFilterCustomizationTabs = ({t}: {t: ITranslateFunction}): IKbTab[] => {
	return [
		{
			value: 'all-job',
			label: t('all_jobs'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ALL_JOB
			})
		},
		{
			value: 'my-job',
			label: t('my_jobs'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.MY_JOB
			})
		}
	];
};

export const getIncludedAndExcludedCustomizationFields = ({
	fields
}: {
	fields: IFieldCustomization[];
}): {includedFields: IExportableField[]; excludedFields: IExportableField[]} => {
	const includedFields: IExportableField[] = [];
	const excludedFields: IExportableField[] = [];

	for (const field of fields) {
		if (field.is_visible) {
			includedFields.push({...field, is_exportable: true});
		} else {
			excludedFields.push({...field, is_exportable: false});
		}
	}

	return {includedFields, excludedFields};
};
