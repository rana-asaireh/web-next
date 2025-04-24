import React from 'react';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {IconBroadcast} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
interface BroadcastModalProps {
	onCloseModal: () => void;
	onSubmitClick: () => void;
}

const BroadcastJobFooter: React.FC<BroadcastModalProps> = ({
	onCloseModal,
	onSubmitClick
}) => {
	const t = useTranslations('jobs');

	const closeButtonProps: IJbButton = {
		label: t('cancel'),
		variant: 'linkOutline',
		fullWidth: false
	};
	const submitButtonProps: IJbButton = {
		label: t('broadcast_to_all'),
		variant: 'gradient',
		fullWidth: false,
		leftSection: <IconBroadcast size={18} />
	};

	return (
		<>
			<JbButton
				schema={closeButtonProps}
				onClick={onCloseModal}
			></JbButton>
			<JbButton
				schema={submitButtonProps}
				onClick={onSubmitClick}
			></JbButton>
		</>
	);
};

export default BroadcastJobFooter;
