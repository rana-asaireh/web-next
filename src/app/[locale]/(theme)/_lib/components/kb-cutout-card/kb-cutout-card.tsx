'use client';

import {Box} from '@mantine/core';
import React, {ReactNode} from 'react';
import classes from './kb-cutout-card.module.css';

const KbCutoutCard = ({children}: {children: ReactNode}): React.ReactElement => {
	return (
		<Box className={classes.subscriptionExpiryCard}>
			<Box className={classes.subscriptionExpiryCorner} />
			{children}
		</Box>
	);
};

export default KbCutoutCard;
