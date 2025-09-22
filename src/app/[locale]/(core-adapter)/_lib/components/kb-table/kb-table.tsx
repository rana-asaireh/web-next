'use client';

import React from 'react';
import {KbTable as KbTableCore} from '@bloovo/web-core/ui';
import css from './kb-table.module.css';
import {useLocale} from 'next-intl';

type KbTableProps = React.ComponentProps<typeof KbTableCore>;

export const KbTable = ({
	striped = true,
	stripedColor = 'body.1',
	...restProps
}: KbTableProps): React.ReactElement => {
	const locale = useLocale();

	return (
		<KbTableCore
			striped={striped}
			stripedColor={stripedColor}
			classNames={{
				th: css[`mantineTableTh${locale?.toUpperCase()}`]
			}}
			{...restProps}
		/>
	);
};
