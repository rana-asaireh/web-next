import {KbButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import {IconDownload, IconFileDownload} from '@tabler/icons-react';

import {DownloadImportModal} from '@core-adapter/_lib/components/download-import-templete/download-import-modal';
import {useDisclosure} from '@mantine/hooks';
import {IDownloadImportTemplateProps} from '@core-adapter/_lib/model/download-import-template.interface';

export const DownloadImportTemplate = ({
	downloadLabel,
	importLabel,
	onClickDownload,
	importHandler,
	inputSchema,
	isSubmitting,
	importModalTitle,
	startDownload,
	error,
	resetErrors
}: IDownloadImportTemplateProps): React.ReactElement => {
	const [isModalOpened, {open: openModal, close: closeModal}] = useDisclosure(false);

	return (
		<>
			<Flex gap="md" justify="flex-end" mb="md">
				<KbButton
					schema={{
						label: downloadLabel,
						fullWidth: false,
						size: 'lg',
						loading: startDownload,
						disabled: startDownload,
						rightSection: <IconFileDownload size={20} stroke={2} />
					}}
					onClick={onClickDownload}
				/>
				<KbButton
					schema={{
						label: importLabel,
						fullWidth: false,
						rightSection: <IconDownload size={20} stroke={2} />,
						size: 'lg'
					}}
					onClick={() => {
						resetErrors();
						openModal();
					}}
				/>
			</Flex>
			<DownloadImportModal
				isModalOpened={isModalOpened}
				closeModal={closeModal}
				importHandler={importHandler}
				inputSchema={inputSchema}
				isSubmitting={isSubmitting}
				importModalTitle={importModalTitle}
				error={error}
			/>
		</>
	);
};
