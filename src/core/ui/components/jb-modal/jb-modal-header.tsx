import {Modal} from '@mantine/core';
import React from 'react';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const JbModalHeader: React.FC<{modalSchema: IJbModalSchema}> = ({
	modalSchema
}) => {
	return (
		<Modal.Header p="lg">
			<Modal.Title fw="bold" fz="xl" c={LAYOUT_COLORS.HEADING}>
				{modalSchema.title}
			</Modal.Title>
			{modalSchema?.closeIcon && <Modal.CloseButton />}
		</Modal.Header>
	);
};

export default JbModalHeader;
