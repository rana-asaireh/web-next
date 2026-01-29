import {Box} from '@mantine/core';
import React, {ReactNode} from 'react';
import classes from './styles/benefits-and-deductions-tabs-wrapper.module.css';

const BenefitsAndDeductionsTabsWrapper = ({children}: {children: React.ReactNode}): ReactNode => {
	return <Box className={classes.tabsWrapper}>{children}</Box>;
};

export default BenefitsAndDeductionsTabsWrapper;
