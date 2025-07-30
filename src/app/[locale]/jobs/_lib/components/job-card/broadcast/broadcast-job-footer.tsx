import React from 'react';
import {IconBroadcast} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';
interface BroadcastModalProps {
	onCloseModal: () => void;
	onSubmitClick: () => void;
}

const BroadcastJobFooter: React.FC<BroadcastModalProps> = ({
	onCloseModal,
	onSubmitClick
}) => {
	const t = useTranslations('jobs');

	const closeButtonProps: IKbButton = {
		label: t('cancel'),
		variant: 'linkOutline',
		fullWidth: false
	};
	const submitButtonProps: IKbButton = {
		label: t('broadcast_to_all'),
		variant: 'gradient',
		fullWidth: false,
		leftSection: <IconBroadcast size={18} />
	};

	return (
		<>
			<KbButton
				schema={closeButtonProps}
				onClick={onCloseModal}
			></KbButton>
			<KbButton
				schema={submitButtonProps}
				onClick={onSubmitClick}
			></KbButton>
		</>
	);
};

export default BroadcastJobFooter;
