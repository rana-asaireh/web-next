import {IFieldCustomization} from '@system-admin/_lib/models/customization.interface';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';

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
