'use client';

import {useEffect} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import {UseFormReturn} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useChangePrivacySettings} from '@users/_lib/hooks/account-settings/use-change-privacy-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isJobSeeker} from '@users/_lib/utils/user-type';
import {IJobseekerUserData} from '@users/_lib/models/user-data.interface';

interface IWithdrawConsentFormValues {
	withdrawConsent: boolean;
}

export const useWithdrawConsentSection = (): {
	methods: UseFormReturn<IWithdrawConsentFormValues>;
	withdrawConsentSchema: InputSchema[];
	withdrawConsentModalOpened: boolean;
	handleInputChange: ({inputName}: {inputName: string}) => void;
	handleCloseModal: () => void;
	handleWithdrawConsentSubmit: (password: string) => Promise<void>;
	isConsentWithdrawn: boolean | undefined;
} => {
	const t = useTranslations('job_seeker');
	const {userFullData} = useCurrentUserContext();
	const [withdrawConsentModalOpened, {open: openWithdrawConsentModal, close: closeWithdrawConsentModal}] =
		useDisclosure(false);

	const withdrawConsentSchema: InputSchema[] = [
		{
			inputType: INPUT_TYPE.SWITCH,
			name: 'withdrawConsent',
			label: t('withdraw_my_consent')
		}
	];

	const isConsentWithdrawn =
		userFullData && isJobSeeker({userType: userFullData.type})
			? !!(userFullData as IJobseekerUserData).consent_withdrawal_date
			: undefined;

	const methods = useZodForm<IWithdrawConsentFormValues>({
		inputSchema: withdrawConsentSchema,
		defaultValues: {
			withdrawConsent: !!isConsentWithdrawn
		}
	});

	const {withdrawConsent} = useChangePrivacySettings({methods});

	useEffect(() => {
		methods.reset({
			withdrawConsent: !!isConsentWithdrawn
		});
	}, [isConsentWithdrawn, methods]);

	const handleInputChange = ({inputName}: {inputName: string}) => {
		if (inputName === 'withdrawConsent' && methods.getValues('withdrawConsent') && !isConsentWithdrawn) {
			openWithdrawConsentModal();
		}
	};

	const handleCloseModal = () => {
		methods.setValue('withdrawConsent', !!isConsentWithdrawn);
		closeWithdrawConsentModal();
	};

	const handleWithdrawConsentSubmit = async (password: string) => {
		await withdrawConsent(password);
	};

	return {
		methods,
		withdrawConsentSchema,
		withdrawConsentModalOpened,
		handleInputChange,
		handleCloseModal,
		handleWithdrawConsentSubmit,
		isConsentWithdrawn
	};
};
