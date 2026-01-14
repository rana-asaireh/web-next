import {InputSchema} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IDownloadImportBaseProps {
	importHandler: (data: FieldValues) => Promise<void>;
	inputSchema: InputSchema[];
	isSubmitting: boolean;
	importModalTitle: string;
	error: Error | null;
}

export interface IDownloadImportModalProps extends IDownloadImportBaseProps {
	isModalOpened: boolean;
	closeModal: () => void;
}
export interface IDownloadImportTemplateProps extends IDownloadImportBaseProps {
	downloadLabel: string;
	importLabel: string;
	onClickDownload: () => void;
	startDownload: boolean;
	resetErrors: () => void;
}
