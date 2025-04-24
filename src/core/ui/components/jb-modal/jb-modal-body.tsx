import {Modal} from '@mantine/core';
import React from 'react';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';

const JbModalBody: React.FC<{
	children: React.ReactNode;
	modalSchema: IJbModalSchema;
}> = ({children, modalSchema}) => {
	return (
		<Modal.Body px="lg" pt={0} pb={modalSchema?.withoutFooter ? 'lg' : 0}>
			{children}
		</Modal.Body>
	);
};

export default JbModalBody;
