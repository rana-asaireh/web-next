import React from 'react';
import {Anchor} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const DashboardProcessLogDocument = ({fileKey}: {fileKey: string}): React.ReactNode => {
	const fileName = fileKey.split('/').pop() ?? fileKey;
	const fileViewUrl = getRouteWithLocale({route: `/files/view?fileKey=${fileKey}`});

	return (
		<Anchor href={fileViewUrl} target="_blank" fz="sm" c={LAYOUT_COLORS.HEADING}>
			{fileName}
		</Anchor>
	);
};

export default DashboardProcessLogDocument;
