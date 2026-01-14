import {KbButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import {IconArrowBarToDown, IconArrowBarUp} from '@tabler/icons-react';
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
						leftSection: <IconArrowBarToDown />,
						size: 'lg',
						loading: startDownload,
						disabled: startDownload
					}}
					onClick={onClickDownload}
				/>
				<KbButton
					schema={{
						label: importLabel,
						fullWidth: false,
						leftSection: <IconArrowBarUp />,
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
