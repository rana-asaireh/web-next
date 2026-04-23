import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import React from 'react';
import {Errors} from '@bloovo/web-core/models';

export interface IFieldCustomizationField extends IExportableField {
	is_visible?: boolean;
}

export interface IFieldCustomizationResponse {
	docs: IFieldCustomizationField[];
}

export interface IUseCvCustomizationReturn {
	includedList: IExportableField[];
	excludedList: IExportableField[];
	error: Errors | null;
	isLoadingFields: boolean;
	isSavingChanges: boolean;
	setIncludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setExcludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	updateCvCustomization: () => Promise<void>;
}
