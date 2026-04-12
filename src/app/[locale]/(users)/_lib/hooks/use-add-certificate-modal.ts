import {useEffect} from 'react';
import {addCertificatesSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ICertificateModalBase, ICertificateModalReturn} from '@agency/_lib/models/agency-shared-jobs.interface';
import {useTranslations} from 'next-intl';
import {ICertificatesData} from '@users/_lib/models/user.interface';

export const useAddCertificateModal = ({
	certificateData,
	setCertificateData,
	addCertificate,
	updateCertificate,
	closeAddCertificateModal
}: ICertificateModalBase): ICertificateModalReturn => {
	const t = useTranslations('agency');
	const inputSchema = addCertificatesSchema({t});
	const defaultValues = {
		certificate: '',
		document: '',
		end_date: '',
		institute_name: '',
		start_date: '',
		index: -1
	};
	const addCertificateMethods = useZodForm<ICertificatesData>({
		inputSchema,
		defaultValues
	});
	useEffect(() => {
		addCertificateMethods.reset({...certificateData});
	}, [certificateData]);
	useEffect(() => {
		return () => {
			addCertificateMethods.reset(defaultValues);
			setCertificateData(defaultValues);
		};
	}, []);
	const handleAddCertificate = (data: ICertificatesData): void => {
		if (certificateData.index !== -1) {
			updateCertificate(certificateData?.index, data);
		} else {
			addCertificate(data);
		}
		setCertificateData(defaultValues);
		addCertificateMethods.reset();
		closeAddCertificateModal();
	};

	return {
		addCertificateMethods,
		handleAddCertificate,
		inputSchema
	};
};
