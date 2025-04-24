import {FocusTrap, Modal, ScrollArea} from '@mantine/core';
import React from 'react';
import {IModalProps} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import {getModalProps} from '@core/utils/modal';
import JbModalBody from '@core/ui/components/jb-modal/jb-modal-body';
import JbModalHeader from '@core/ui/components/jb-modal/jb-modal-header';
import JbModalFooter from '@core/ui/components/jb-modal/jb-modal-footer';
import {MODAL_TYPE} from '@core/ui/components/jb-modal/models/modal.type';

const JbModal: React.FC<IModalProps> = ({
	modalSchema,
	children,
	opened,
	isModalFooterDisabled,
	requiredPermissions,
	setOpened,
	onSubmitClick,
	onCloseModal
}) => {
	const modalProps = getModalProps({modalSchema});
	const isInfoTypeModal = modalSchema.type === MODAL_TYPE.INFO;

	const handleClose = () => {
		if (onCloseModal) {
			onCloseModal();
		} else {
			setOpened(false);
		}
	};
	modalSchema = {
		type: 'submit',
		...(modalSchema.type === MODAL_TYPE.DANGER && {
			growSubmitButtons: true
		}),
		...modalSchema
	};

	return (
		<Modal.Root
			scrollAreaComponent={ScrollArea.Autosize}
			centered
			opened={opened}
			onClose={handleClose}
			{...modalProps}
		>
			<Modal.Overlay />
			<Modal.Content>
				<FocusTrap.InitialFocus />
				{!(isInfoTypeModal || !modalSchema.title) && (
					<JbModalHeader modalSchema={modalSchema} />
				)}
				<JbModalBody modalSchema={modalSchema}>{children}</JbModalBody>
				{!isInfoTypeModal && !modalSchema.withoutFooter && (
					<JbModalFooter
						modalSchema={modalSchema}
						requiredPermissions={requiredPermissions}
						onCloseModal={handleClose}
						onSubmitClick={onSubmitClick}
						isModalFooterDisabled={isModalFooterDisabled}
					/>
				)}
			</Modal.Content>
		</Modal.Root>
	);
};

export default JbModal;
