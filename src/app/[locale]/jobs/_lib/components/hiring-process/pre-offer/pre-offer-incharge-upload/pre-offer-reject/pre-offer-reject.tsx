import React, {Dispatch, SetStateAction, useEffect} from 'react';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import usePreOfferReject from '@jobs/_lib/components/hiring-process/pre-offer/hooks/use-pre-offer-reject';
import PreOfferRejectModal from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-incharge-upload/pre-offer-reject/pre-offer-reject-modal/pre-offer-reject-modal';
import {FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {useLocale, useTranslations} from 'next-intl';
import {getRejectModalFieldValue} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {LANGUAGES} from '@core/models/core.type';

const PreOfferReject = ({
	openRejectModal,
	setOpenRejectModal,
	checkListSchema,
	checkListValue,
	onReject
}: {
	openRejectModal: boolean;
	checkListSchema: InputSchema;
	checkListValue: string | string[] | undefined;
	setOpenRejectModal: Dispatch<SetStateAction<boolean>>;
	onReject: (data: {reason: string}) => void;
}): React.ReactNode => {
	const {modalSchema} = usePreOfferReject();

	const t = useTranslations('jobs');
	const locale = useLocale().toUpperCase() as LANGUAGES;
	const inputSchema: InputSchema = {
		inputType: INPUT_TYPE.TEXT_AREA,
		name: 'reason',
		placeholder: t('enter_rejection_reason'),
		size: 'md',
		minRows: 5,
		validations: [
			{rule: 'required'},
			{rule: 'min', value: 10},
			{rule: 'max', value: 256}
		]
	};

	const methods = useForm<{reason: string}>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: [inputSchema]
			})
		)
	});

	const reject = (data: {reason: string}) => {
		onReject(data);
	};
	useEffect(() => {
		if (openRejectModal) methods.reset();
	}, [openRejectModal]);

	return (
		<FormProvider {...methods}>
			<JbModal
				modalSchema={modalSchema}
				opened={openRejectModal}
				setOpened={setOpenRejectModal}
				onCloseModal={() => setOpenRejectModal(false)}
				onSubmitClick={methods.handleSubmit((data) => reject(data))}
			>
				<PreOfferRejectModal
					inputSchema={inputSchema}
					checkListSchema={checkListSchema}
					checkListValue={getRejectModalFieldValue({
						checkListSchema,
						checkListValue,
						locale
					})}
				></PreOfferRejectModal>
			</JbModal>
		</FormProvider>
	);
};
export default PreOfferReject;
