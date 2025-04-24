import React from 'react';
import {Box, Group, Text, Flex} from '@mantine/core';
import {getLookingStatusContent} from '@/core/utils/looking-status';
import {IJbLookingStatus} from '@core/ui/components/jb-looking-status/models/jb-looking-status.interface';
import classes from '@core/ui/components/jb-looking-status/style/jb-looking-status.module.css';
import {useTranslations} from 'next-intl';

const JbLookingStatus: React.FC<IJbLookingStatus> = ({lookingStatusLevel}) => {
	const t = useTranslations('core');
	const {statusBarBg, statusLabel, statusLabelColor} =
		getLookingStatusContent(lookingStatusLevel, t);

	return (
		<Flex direction="column" align="flex-end">
			<Group gap="sm">
				{statusBarBg.map((statusBarBg, index) => (
					<Box
						key={index}
						w={8}
						h={23}
						bg={statusBarBg}
						className={classes.statusBarRadius}
					/>
				))}
			</Group>
			<Text fz="sm" fw="600" c={statusLabelColor}>
				{statusLabel}
			</Text>
		</Flex>
	);
};

export default JbLookingStatus;
