'use client';

import React from 'react';
import useJbMap from './hooks/use-jb-map';
import {Box, Flex, Group, Loader, Text} from '@mantine/core';
import {IconMapExclamation} from '@tabler/icons-react';
import classes from './styles/jb-map.module.css';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';

const JbMap = ({
	address,
	zoom
}: {
	address: string;
	zoom?: number;
}): React.ReactNode => {
	const t = useTranslations('core');
	const {mapUrl, error} = useJbMap({address, zoom, t});

	return (
		<Box className={classes.mapBox}>
			{error ? (
				<Group align="center" gap="lg">
					<IconMapExclamation
						size={30}
						className={classes.errorMapIcon}
					/>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error}</Text>
				</Group>
			) : mapUrl ? (
				<object
					data={mapUrl}
					style={{border: 0}}
					className={classes.mapIframe}
				/>
			) : (
				<Flex justify="center">
					<Loader color={LAYOUT_COLORS.INFO_HEADING} type="dots" />
				</Flex>
			)}
		</Box>
	);
};

export default JbMap;
