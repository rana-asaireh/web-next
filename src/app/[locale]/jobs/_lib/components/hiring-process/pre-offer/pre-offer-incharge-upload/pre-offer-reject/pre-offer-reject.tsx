import React, {Dispatch, SetStateAction, useEffect} from 'react';
import usePreOfferReject from '@jobs/_lib/components/hiring-process/pre-offer/hooks/use-pre-offer-reject';
import PreOfferRejectModal from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-incharge-upload/pre-offer-reject/pre-offer-reject-modal/pre-offer-reject-modal';
import {FormProvider} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {getRejectModalFieldValue} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema, KbModal} from '@bloovo/web-core/ui';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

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
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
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

	const methods = useZodForm<{reason: string}>({
		inputSchema: [inputSchema]
	});

	const reject = (data: {reason: string}) => {
		onReject(data);
	};
	useEffect(() => {
		if (openRejectModal) methods.reset();
	}, [openRejectModal]);

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={modalSchema}
				opened={openRejectModal}
				setOpened={setOpenRejectModal}
				onCloseModal={() => setOpenRejectModal(false)}
				onSubmitClick={methods.handleSubmit((data) => reject(data))}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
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
			</KbModal>
		</FormProvider>
	);
};
export default PreOfferReject;
