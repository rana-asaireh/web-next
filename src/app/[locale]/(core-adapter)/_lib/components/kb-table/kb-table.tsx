'use client';

import React from 'react';
import {KbTable as KbTableCore} from '@bloovo/web-core/ui';
import css from '@core-adapter/_lib/styles/kb-table.module.css';

type KbTableProps = React.ComponentProps<typeof KbTableCore>;

export const KbTable = ({
	striped = true,
	stripedColor = 'body',
	...restProps
}: KbTableProps): React.ReactElement => {
	return (
		<KbTableCore
			withColumnBorders={false}
			highlightOnHover={false}
			striped={striped}
			borderColor="transparent"
			stripedColor={stripedColor}
			classNames={{
				th: css.mantineTableTh
			}}
			{...restProps}
		/>
	);
};
