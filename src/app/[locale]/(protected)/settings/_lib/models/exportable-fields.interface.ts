import {ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, ITranslations, Variant} from '@bloovo/web-core/ui';
import {Icon, IconProps} from '@tabler/icons-react';
import {ForwardRefExoticComponent, ReactNode, RefAttributes} from 'react';

export interface IExportableField {
	_id: string;
	name: string;
	order: number;
	is_exportable?: boolean;
	select: boolean;
	deleted: boolean;
	label: string;
	extra: boolean;
	is_visible?: boolean;
	translations: ITranslations;
	key?: string;
	disabled?: boolean;
	index?: number;
}

export interface IUseExportableFieldsReturn {
	includedList: IExportableField[];
	excludedList: IExportableField[];
	error: unknown;
	isLoadingFields: boolean;
	isSavingChanges: boolean;
	setIncludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setExcludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	handleReorder: (newItems: IExportableField[], isIncluded?: boolean) => void;
	updateExportableFields: () => Promise<void>;
}

export interface IExportableFieldsResponse extends IElasticResponse {
	docs: IExportableField[];
}
export interface IUseExportableFieldActionsReturn {
	moveToFirst: () => void;
	moveUp: () => void;
	moveDown: () => void;
	moveToLast: () => void;
	isFirstField: boolean;
	isLastField: boolean;
}
export interface IUseExportableFieldsListActionsReturn {
	excludeAll: () => void;
	excludeSelected: () => void;
	includeSelected: () => void;
	includeAll: () => void;
	hasSelectedIncluded?: boolean;
	hasSelectedExcluded?: boolean;
}

export interface IExportableFieldsListActionsProps {
	onExcludeAll: () => void;
	onExcludeSelected: () => void;
	onIncludeSelected: () => void;
	onIncludeAll: () => void;
	isStacked?: boolean;
	disabledExcludeSelected?: boolean;
	disabledIncludeSelected?: boolean;
}

export interface IGetExportableFieldActionsProps {
	t: ITranslateFunction;
	moveToFirst: () => void;
	moveUp: () => void;
	moveDown: () => void;
	moveToLast: () => void;
}

export interface IExportableFieldAction {
	icon: ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
	tooltip?: string;
	variant?: Variant;
	color?: string;
	disabled?: boolean;
	onClick: () => void;
}

export interface IExportableFieldProps {
	field: IExportableField;
	withActions?: boolean;
	dragHandle?: ReactNode;
	includedCount?: number;
	isDragging?: boolean;
	setIncludedList?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
}
