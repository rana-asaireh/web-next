'use client';

import {KbCardActionButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {useExportableFieldActions} from '@settings/_lib/hooks/exportable-fields/use-exportable-field-actions';
import {ReactNode} from 'react';
import {getExportableFieldActions} from '@settings/_lib/utils/exportable-fields';

const ExportableFieldActions = ({
	field,
	includedCount,
	setIncludedList
}: {
	field: IExportableField;
	includedCount?: number;
	setIncludedList?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
}): ReactNode => {
	const t = useTranslations('exportable_fields');
	const {
		moveToFirst,
		moveUp,
		moveDown,
		moveToLast,
		isFirstField,
		isLastField
	} = useExportableFieldActions({
		field,
		includedCount,
		setIncludedList
	});

	const actions = getExportableFieldActions({
		t,
		moveToFirst,
		moveUp,
		moveDown,
		moveToLast
	});

	return (
		<Flex gap="sm">
			{actions.map(({icon, tooltip, onClick}, i) => {
				let disabled = false;

				// Disable Up + First if first item
				if (i === 0 || i === 1) disabled = isFirstField;

				// Disable Down + Last if last item
				if (i === 2 || i === 3) disabled = isLastField;

				return (
					<KbCardActionButton
						key={i}
						icon={icon}
						onClick={() => !disabled && onClick?.()}
						disabled={disabled}
						color="var(--mantine-primary-color-filled)"
						variant="light"
						tooltipTitle={tooltip}
						wrapperSize="35px"
						radius="md"
					/>
				);
			})}
		</Flex>
	);
};

export default ExportableFieldActions;
