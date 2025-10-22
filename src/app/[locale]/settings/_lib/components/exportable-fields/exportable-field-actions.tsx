'use client';

import {KbCardActionButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import {
	IconArrowDown,
	IconArrowsMove,
	IconArrowUp,
	IconChevronsDown,
	IconChevronsUp
} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {useExportableFieldActions} from '@settings/_lib/hooks/use-exportable-field-actions';
import {ReactNode} from 'react';

const ExportableFieldActions = ({
	field,
	setIncludedList
}: {
	field: IExportableField;
	setIncludedList?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
}): ReactNode => {
	const t = useTranslations('exportable_fields');
	const {moveToFirst, moveUp, moveDown, moveToLast} =
		useExportableFieldActions({
			field,
			setIncludedList
		});

	const actions = [
		{
			icon: IconChevronsUp,
			tooltip: t('move_to_first'),
			onClick: moveToFirst
		},
		{icon: IconArrowUp, tooltip: t('move_up'), onClick: moveUp},
		{icon: IconArrowDown, tooltip: t('move_down'), onClick: moveDown},
		{
			icon: IconChevronsDown,
			tooltip: t('move_to_last'),
			onClick: moveToLast
		},
		{icon: IconArrowsMove, onClick: undefined}
	];

	return (
		<Flex gap="sm">
			{actions.map(({icon, tooltip, onClick}, i) => (
				<KbCardActionButton
					key={i}
					icon={icon}
					onClick={() => onClick && onClick()}
					color="var(--mantine-primary-color-filled)"
					variant="light"
					tooltipTitle={tooltip}
					wrapperSize="35px"
					radius="md"
				/>
			))}
		</Flex>
	);
};

export default ExportableFieldActions;
