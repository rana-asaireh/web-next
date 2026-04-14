import {Box} from '@mantine/core';
import React, {ReactNode} from 'react';
import classes from './subscription-details-card.module.css';

const SubscriptionDetailsCard = ({children}: {children: ReactNode}): React.ReactElement => {
	return (
		<Box className={classes.subscriptionExpiryCutoutCard}>
			<Box className={classes.subscriptionExpiryCorner} />
			{children}
		</Box>
	);
};

export default SubscriptionDetailsCard;
