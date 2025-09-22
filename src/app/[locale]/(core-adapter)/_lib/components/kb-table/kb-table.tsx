'use client';

import React from 'react';
import {KbTable as KbTableCore} from '@bloovo/web-core/ui';
import css from './kb-table.module.css';

type KbTableProps = React.ComponentProps<typeof KbTableCore>;

export const KbTable = ({
	striped = true,
	stripedColor = 'body.1',
	...restProps
}: KbTableProps): React.ReactElement => {
	return (
		<KbTableCore
			striped={striped}
			stripedColor={stripedColor}
			classNames={{
				th: css['mantine-Table-th']
			}}
			{...restProps}
		/>
	);
};
