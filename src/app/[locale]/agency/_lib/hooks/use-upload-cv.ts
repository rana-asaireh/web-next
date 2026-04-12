import {useTranslations} from 'next-intl';
import {getFileUploadFields, getUploadCvSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useDisclosure} from '@mantine/hooks';
import {
	IFieldCustomization,
	IUpdateCertificateData,
	IUploadCvData,
	IUploadCvReturn
} from '@agency/_lib/models/agency-shared-jobs.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useEffect, useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useFieldArray} from 'react-hook-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ICertificatesData} from '@users/_lib/models/user.interface';

export const useUploadCv = ({jobPostId, agencyId}: {jobPostId?: string; agencyId: string}): IUploadCvReturn => {
	const t = useTranslations('agency');
	const [isUploadCvModalOpened, {open: openUploadCvModal, close: closeUploadCvModal}] = useDisclosure(false);
	const [isAddCertificateModalOpened, {open: openAddCertificateModal, close: closeAddCertificateModal}] =
		useDisclosure(false);
	const [certificateData, setCertificateData] = useState<IUpdateCertificateData>({
		certificate: '',
		document: '',
		end_date: '',
		institute_name: '',
		start_date: '',
		index: -1
	});
	const {error, setErrors, resetErrors} = useError();
	const {settings: websiteSettings} = useWebsiteSettings();
	const isAgencyCandidateProtectedWorkFlow = websiteSettings?.apply_new_agency_work_flow ?? false;
	const {data: fieldsValidations} = useKbFetch<IFieldCustomization>({
		url: `${AGENCY_APIS.FIELD_CUSTOMIZATION}`
	});
	const inputSchema = getUploadCvSchema({t, isAgencyCandidateProtectedWorkFlow, fieldsValidations});
	const fileUploadFields = getFileUploadFields({fieldsValidations, isAgencyCandidateProtectedWorkFlow, t});
	const methods = useZodForm<IUploadCvData>({
		inputSchema: [...inputSchema, ...fileUploadFields]
	});
	const {
		append: addCertificate,
		remove: removeCertificate,
		update: updateCertificate,
		fields
	} = useFieldArray({
		control: methods.control,
		name: 'certificates'
	});
	useEffect(() => {
		return () => {
			methods.reset({});
			resetErrors();
		};
	}, [isUploadCvModalOpened]);

	const onSubmit = async (values: IUploadCvData): Promise<void> => {
		resetErrors();
		try {
			const payload = {
				...values,
				job_post: jobPostId,
				cvs: values.cv_link
					? [
							{
								file: values.cv_link,
								default: true
							}
						]
					: []
			};
			const apiUrl = !isAgencyCandidateProtectedWorkFlow ? AGENCY_APIS.ADD_CANDIDATE : AGENCY_APIS.APPLY_TO_JOB;
			await kbFetch(apiUrl, {
				method: 'POST',
				payload
			});
			showSuccessToast({
				message: t('cv_uploaded_successfully')
			});
			await revalidateByBaseApiKeys({keysToRevalidate: [AGENCY_APIS.GET_SHEARED_JOBS({agencyId})]});
			closeUploadCvModal();
		} catch (error) {
			setErrors(error as Error);
		}
	};
	const handleUpdateCertificate = ({index, data}: {index: number; data: ICertificatesData}): void => {
		openAddCertificateModal();
		setCertificateData({...data, index});
	};

	return {
		methods,
		inputSchema,
		onSubmit,
		isUploadCvModalOpened,
		openUploadCvModal,
		closeUploadCvModal,
		error,
		closeAddCertificateModal,
		openAddCertificateModal,
		isAddCertificateModalOpened,
		addCertificate,
		removeCertificate,
		updateCertificate,
		fields,
		certificateData,
		handleUpdateCertificate,
		setCertificateData,
		fileUploadFields
	};
};
