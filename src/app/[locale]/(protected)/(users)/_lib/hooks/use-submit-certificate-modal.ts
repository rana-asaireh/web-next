import {useEffect} from 'react';
import {addCertificatesSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import {ICertificateModalBase, ICertificateModalReturn, ICertificatesData} from '@users/_lib/models/user.interface';

export const useSubmitCertificateModal = ({
	certificateData,
	setCertificateData,
	addCertificate,
	updateCertificate,
	closeSubmitCertificateModal
}: ICertificateModalBase): ICertificateModalReturn => {
	const t = useTranslations('users_list');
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
	const handleSubmitCertificate = (data: ICertificatesData): void => {
		if (certificateData.index !== -1) {
			updateCertificate(certificateData?.index, data);
		} else {
			addCertificate(data);
		}
		setCertificateData(defaultValues);
		addCertificateMethods.reset();
		closeSubmitCertificateModal();
	};

	return {
		addCertificateMethods,
		handleSubmitCertificate,
		inputSchema
	};
};
