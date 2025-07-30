import {useState} from 'react';
import {FieldValues, useFieldArray, UseFormReturn} from 'react-hook-form';
import {IUseCvCertificate} from '@jobs/_lib/models/upload-cv-interface';
import {getStreamableFileUrl, previewFile} from '@bloovo/web-core/utils';

const useCvCertificate = ({
	methods
}: {
	methods: UseFormReturn;
}): IUseCvCertificate => {
	const [loadingViewCertificate, setLoadingViewCertificate] = useState(false);
	const {control, resetField, setValue} = methods;
	const {
		append: addCertificate,
		fields: certificates,
		remove: removeCertificate,
		update: updateCertificate
	} = useFieldArray({
		control,
		name: 'certificates'
	});

	const certificateFields = [
		'courseTitle',
		'country',
		'city',
		'startDate',
		'endDate',
		'certificate'
	];

	const openCertificateUrl = async ({
		certificateId
	}: {
		certificateId: string;
	}): Promise<void> => {
		setLoadingViewCertificate(true);
		const fileUrl = getStreamableFileUrl({
			id: certificateId
		});
		await previewFile({fileUrl});
		setLoadingViewCertificate(false);
	};

	const resetCertificateForm = () => {
		certificateFields?.forEach((item) => resetField(item));
	};

	const setCertificateData = ({certificate}: {certificate: FieldValues}) => {
		Object.keys(certificate).forEach((key) => {
			setValue(key, certificate[key]);
		});
	};

	return {
		loadingViewCertificate,
		certificates,
		certificateFields,
		openCertificateUrl,
		addCertificate,
		removeCertificate,
		updateCertificate,
		resetCertificateForm,
		setCertificateData
	};
};

export default useCvCertificate;
