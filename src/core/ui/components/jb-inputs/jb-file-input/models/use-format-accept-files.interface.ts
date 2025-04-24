import {Accept} from '@core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import {Dispatch, SetStateAction} from 'react';

export interface IUseFormatAcceptFilesResult {
	formattedAcceptFiles: string;
	extensionError: string | null;
	setExtensionValidationError: Dispatch<SetStateAction<string | null>>;
	handleInvalidExtension: () => void;
}

export interface IUseFormatAcceptFilesProps {
	acceptFiles: Accept | string | string[] | undefined;
}
