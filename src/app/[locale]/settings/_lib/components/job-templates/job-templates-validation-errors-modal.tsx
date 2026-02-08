import React, {ReactElement} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Text} from '@mantine/core';

export const JobValidationErrorsModal = ({
	isValidationModalOpened,
	validationErrorsMessage,
	closeValidationModal
}: {
	isValidationModalOpened: boolean;
	closeValidationModal: () => void;
	validationErrorsMessage: string;
}): ReactElement => {
	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: 'Validation Errors',
				type: 'info'
			}}
			onCloseModal={closeValidationModal}
			opened={isValidationModalOpened}
		>
			<Text>{validationErrorsMessage}</Text>
		</KbModal>
	);
};
