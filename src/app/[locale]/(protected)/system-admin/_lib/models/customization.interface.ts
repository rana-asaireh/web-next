import type React from 'react';
import type {Errors} from '@bloovo/web-core/models';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';

export interface IFieldCustomizationField extends IExportableField {
	is_visible?: boolean;
}

export interface IFieldCustomizationResponse {
	docs: IFieldCustomizationField[];
}

export interface IUseCustomizationReturn {
	includedList: IExportableField[];
	excludedList: IExportableField[];
	error: Errors | null;
	isLoadingFields: boolean;
	isSavingChanges: boolean;
	setIncludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setExcludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	toggleIncludedFieldDisabled: (fieldId: string, value: boolean) => void;
	updateCustomization: () => Promise<void>;
}

export interface IUseJobCustomizationReturn extends IUseCustomizationReturn {
	toggleIncludedFieldDisabled: (fieldId: string, value: boolean) => void;
}

export interface IJobCustomizationFieldProps {
	field: IExportableField;
	showDisableFieldsToggle?: boolean;
	onFieldDisabledToggled?: (fieldId: string, value: boolean) => void;
}

export interface IJobCustomizationFieldListProps extends Omit<IJobCustomizationFieldProps, 'field'> {
	title: string;
	fields: IExportableField[];
	isLoadingFields?: boolean;
	headerRight?: React.ReactNode;
}

export interface IGetCustomizationTabsProps {
	t: (key: string) => string;
}
