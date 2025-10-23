import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema, Variant} from '@bloovo/web-core/ui';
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
		name: 'exportable_field',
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
		onClick: undefined
	}
];

export const getExportableFieldsListActions = (
	t: ITranslateFunction,
	{
		onExcludeAll,
		onExcludeSelected,
		onIncludeSelected,
		onIncludeAll,
		isStacked
	}: IExportableFieldsListActionsProps
): IExportableFieldAction[] => {
	// When stacked: “exclude” means move DOWN; “include” means move UP
	const ExAllIcon = isStacked ? IconChevronsDown : IconChevronsRight;
	const ExSelIcon = isStacked ? IconChevronDown : IconChevronRight;
	const InSelIcon = isStacked ? IconChevronUp : IconChevronLeft;
	const InAllIcon = isStacked ? IconChevronsUp : IconChevronsLeft;

	return [
		{icon: ExAllIcon, tooltip: t('exclude_all'), onClick: onExcludeAll},
		{
			icon: ExSelIcon,
			tooltip: t('exclude_selected'),
			variant: 'filled' as Variant,
			color: '#fff',
			onClick: onExcludeSelected
		},
		{
			icon: InSelIcon,
			tooltip: t('include_selected'),
			variant: 'filled' as Variant,
			color: '#fff',
			onClick: onIncludeSelected
		},
		{icon: InAllIcon, tooltip: t('include_all'), onClick: onIncludeAll}
	];
};
