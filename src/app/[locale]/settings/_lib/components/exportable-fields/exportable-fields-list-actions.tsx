'use client';

import {KbCardActionButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {IExportableFieldsListActionsProps} from '@settings/_lib/models/exportable-fields.interface';
import {getExportableFieldsListActions} from '@settings/_lib/utils/exportable-fields';
import {useMediaQuery} from '@mantine/hooks';
import {SCREEN_BREAK_POINTS} from '@bloovo/web-core/theme';

const ExportableFieldsListActions = ({
	onExcludeAll,
	onExcludeSelected,
	onIncludeSelected,
	onIncludeAll
}: IExportableFieldsListActionsProps): ReactNode => {
	const t = useTranslations('exportable_fields');
	const isStacked = useMediaQuery(`(max-width: ${SCREEN_BREAK_POINTS.sm})`);

	const actions = getExportableFieldsListActions(t, {
		onExcludeAll,
		onExcludeSelected,
		onIncludeSelected,
		onIncludeAll,
		isStacked
	});

	return (
		<Flex
			gap="sm"
			direction={{sm: 'column'}}
			align="center"
			justify="center"
			h={{sm: '100%'}}
		>
			{actions.map(({icon, variant, color, tooltip, onClick}, i) => (
				<KbCardActionButton
					key={i}
					icon={icon}
					onClick={onClick}
					color={color || 'var(--mantine-primary-color-filled)'}
					variant={variant || 'light'}
					tooltipTitle={tooltip}
					wrapperSize="35px"
					radius="md"
				/>
			))}
		</Flex>
	);
};

export default ExportableFieldsListActions;
