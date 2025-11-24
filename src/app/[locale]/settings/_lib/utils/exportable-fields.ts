import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {
	IconArrowDown,
	IconArrowsMove,
	IconArrowUp,
	IconChevronDown,
	IconChevronLeft,
	IconChevronRight,
	IconChevronsDown,
	IconChevronsLeft,
	IconChevronsRight,
	IconChevronsUp,
	IconChevronUp
} from '@tabler/icons-react';
import {
	IExportableFieldAction,
	IExportableFieldsListActionsProps,
	IGetExportableFieldActionsProps
} from '../models/exportable-fields.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getExportableFieldSchema = ({
	fieldId
}: {
	fieldId: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: `exportable_field_${fieldId}`,
		size: 'xs',
		radius: 'sm',
		options: [{label: '', value: fieldId, id: fieldId}]
	};
};

export const getExportableFieldActions = ({
	t,
	moveToFirst,
	moveUp,
	moveDown,
	moveToLast
}: IGetExportableFieldActionsProps): IExportableFieldAction[] => [
	{
		icon: IconChevronsUp,
		tooltip: t('move_to_first'),
		onClick: moveToFirst
	},
	{
		icon: IconArrowUp,
		tooltip: t('move_up'),
		onClick: moveUp
	},
	{
		icon: IconArrowDown,
		tooltip: t('move_down'),
		onClick: moveDown
	},
	{
		icon: IconChevronsDown,
		tooltip: t('move_to_last'),
		onClick: moveToLast
	},
	{
		icon: IconArrowsMove,
		onClick: () => {
			return;
		}
	}
];

export const getExportableFieldsListActions = (
	t: ITranslateFunction,
	{
		onExcludeAll,
		onExcludeSelected,
		onIncludeSelected,
		onIncludeAll,
		isStacked,
		disabledExcludeSelected,
		disabledIncludeSelected
	}: IExportableFieldsListActionsProps
): IExportableFieldAction[] => {
	// When stacked: “exclude” means move DOWN; “include” means move UP
	const ExcludeAllIcon = isStacked ? IconChevronsDown : IconChevronsRight;
	const ExcludeSelectedIcon = isStacked ? IconChevronDown : IconChevronRight;
	const IncludeSelectedIcon = isStacked ? IconChevronUp : IconChevronLeft;
	const IncludeAllIcon = isStacked ? IconChevronsUp : IconChevronsLeft;

	return [
		{
			icon: ExcludeAllIcon,
			tooltip: t('exclude_all'),
			variant: 'light',
			onClick: onExcludeAll
		},
		{
			icon: ExcludeSelectedIcon,
			tooltip: t('exclude_selected'),
			variant: 'filled',
			color: '#fff',
			disabled: disabledExcludeSelected,
			onClick: onExcludeSelected
		},
		{
			icon: IncludeSelectedIcon,
			tooltip: t('include_selected'),
			variant: 'filled',
			color: '#fff',
			disabled: disabledIncludeSelected,
			onClick: onIncludeSelected
		},
		{
			icon: IncludeAllIcon,
			tooltip: t('include_all'),
			variant: 'light',
			onClick: onIncludeAll
		}
	];
};
