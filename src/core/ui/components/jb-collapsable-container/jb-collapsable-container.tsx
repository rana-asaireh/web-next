import React, {ReactNode} from 'react';
import {Collapse} from '@mantine/core';
import {IJbCollapsableContainer} from '@core/ui/components/jb-collapsable-container/models/jb-collapsable-container.interface';

export const JbCollapsableContainer = ({
	isCollapsed,
	children
}: IJbCollapsableContainer): ReactNode => {
	return <Collapse in={isCollapsed}>{children}</Collapse>;
};

export default JbCollapsableContainer;
