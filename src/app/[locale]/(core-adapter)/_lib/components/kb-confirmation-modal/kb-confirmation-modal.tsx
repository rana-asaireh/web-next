'use client';

import {Flex, Text, useMantineTheme} from '@mantine/core';
import {KbModal, MODAL_TYPE, TypeModal, KbButton} from '@bloovo/web-core/ui';
import {IConfirmationModalProps} from '@core-adapter/_lib/model/kb-confirmation-modal.interface';
import {
	getCloseButtonProps,
	getSubmitButtonProps
} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';

const KbConfirmationModal = ({
	opened,
	onClose,
	onConfirm,
	title,
	message,
	submitLabel,
	closeLabel,
	modalType = MODAL_TYPE.SUBMIT as TypeModal,
	isLoading = false
}: IConfirmationModalProps): React.ReactNode => {
	const theme = useMantineTheme();
	const handleConfirm = (): void => {
		onConfirm();
		onClose();
	};
	const t = useTranslations('core');

	const modalSchema = {
		title,
		type: modalType as TypeModal,
		submitLabel,
		closeLabel,
		size: 'md' as const,
		closeIcon: true
	};

	const closeButtonProps = getCloseButtonProps({
		modalSchema,
		t,
		isModalFooterDisabled: isLoading
	});
	const submitButtonProps = getSubmitButtonProps({
		modalSchema,
		t,
		isModalFooterDisabled: isLoading
	});
	const customFooter = (
		<Flex
			justify="flex-end"
			gap="sm"
			bg={theme.colors.misc[1]}
			w="calc(100% + 3rem)"
			m="-1.5rem"
			p="1rem"
		>
			<KbButton
				schema={{
					...closeButtonProps,
					radius: 'lg',
					variant: 'light',
					color: 'primary'
				}}
				onClick={onClose}
			></KbButton>
			<KbButton
				schema={{
					...submitButtonProps,
					radius: 'lg',
					variant: 'filled',
					color: 'danger.3'
				}}
				onClick={handleConfirm}
			></KbButton>
		</Flex>
	);

	return (
		<KbModal
			opened={opened}
			setOpened={(o) => !o && onClose()}
			modalSchema={{...modalSchema, footer: customFooter}}
			onSubmitClick={handleConfirm}
			isModalFooterDisabled={isLoading}
			allowedUserTypes={[]}
		>
			<Text size="sm" fw="bold" mb="lg">
				{message}
			</Text>
		</KbModal>
	);
};

export default KbConfirmationModal;
