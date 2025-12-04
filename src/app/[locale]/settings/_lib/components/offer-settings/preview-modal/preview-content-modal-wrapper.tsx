import {KbButton} from '@bloovo/web-core/ui';
import React from 'react';
import {useTranslations} from 'next-intl';
import {useFormContext} from 'react-hook-form';
import {PreviewContentModal} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal';

export const PreviewContentModalWrapper = ({
	disabled = false,
	openPreviewModalContent,
	closePreviewModalContent,
	isPreviewModalContentOpened
}: {
	disabled?: boolean;
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
}): React.ReactElement => {
	const t = useTranslations('core');
	const {getValues} = useFormContext();
	const previewContent = getValues('content') || '';
	const previewDocName = getValues('name') || '';

	return (
		<>
			<KbButton
				schema={{
					label: t('preview'),
					fullWidth: false,
					disabled,
					variant: 'light'
				}}
				onClick={openPreviewModalContent}
			/>
			<PreviewContentModal
				previewContent={previewContent}
				previewDocName={previewDocName}
				closePreviewModalContent={closePreviewModalContent}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
			/>
		</>
	);
};
