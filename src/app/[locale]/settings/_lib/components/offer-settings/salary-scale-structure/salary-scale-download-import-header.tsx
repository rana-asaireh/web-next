import {KbButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import {IconDownload, IconFileDownload} from '@tabler/icons-react';
import {SalaryScaleDownloadImportModal} from '@settings/_lib/components/offer-settings/salary-scale-structure/salary-scale-download-import-modal';
import {useTranslations} from 'next-intl';
import {useSalaryScaleDownloadImport} from '@settings/_lib/hooks/offer-settings/use-salary-scale-download-import';

export const SalaryScaleDownloadImportHeader = (): React.ReactElement => {
	const t = useTranslations('salary_scale_structure');
	const {
		downloadSalaryScaleTemplate,
		startDownload,
		openModal,
		isModalOpened,
		closeModal,
		importHandler,
		isStartImport,
		error,
		resetErrors
	} = useSalaryScaleDownloadImport();

	return (
		<>
			<Flex gap="md" justify="flex-end" mb="md">
				<KbButton
					schema={{
						label: t('download_template'),
						fullWidth: false,
						size: 'lg',
						loading: startDownload,
						disabled: startDownload,
						rightSection: <IconFileDownload size={20} stroke={2} />
					}}
					onClick={downloadSalaryScaleTemplate}
				/>
				<KbButton
					schema={{
						label: t('import_salary_scale_structure'),
						fullWidth: false,
						rightSection: <IconDownload size={20} stroke={2} />,
						size: 'lg'
					}}
					onClick={openModal}
				/>
			</Flex>
			<SalaryScaleDownloadImportModal
				isModalOpened={isModalOpened}
				closeModal={closeModal}
				importHandler={importHandler}
				isStartImport={isStartImport}
				error={error}
				resetErrors={resetErrors}
			/>
		</>
	);
};
