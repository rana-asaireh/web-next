import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';

export interface IUseCvCertificate {
	loadingViewCertificate: boolean;
	certificates: Record<'id', string>[];
	certificateFields: string[];
	openCertificateUrl: ({
		certificateId
	}: {
		certificateId: string;
	}) => Promise<void>;
	addCertificate: (certificates: FieldValues) => void;
	removeCertificate: (index: number) => void;
	updateCertificate: (index: number, certificates: FieldValues) => void;
	resetCertificateForm: () => void;
	setCertificateData: ({certificate}: {certificate: FieldValues}) => void;
}

export interface IUseUploadCv {
	loading: boolean;
	error: Errors | null;
	handleSubmitUploadCvModal: ({
		fieldData,
		jobTitle,
		close
	}: {
		fieldData: FieldValues;
		jobTitle: string;
		close: () => void;
	}) => void;
	handleCancelCVForm: ({
		closeCertificateModal,
		deleteFileFromServer,
		methods
	}: {
		closeCertificateModal: () => void;
		deleteFileFromServer: ({ids}: {ids: string[]}) => Promise<void>;
		methods: UseFormReturn;
	}) => void;
	uploadCvMainInformationSchema: InputSchema[];
	uploadCvMediaSchema: InputSchema[];
}
