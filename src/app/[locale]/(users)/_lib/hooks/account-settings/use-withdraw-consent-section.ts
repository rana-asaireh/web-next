'use client';

import {useEffect} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import {useChangePrivacySettings} from '@users/_lib/hooks/account-settings/use-change-privacy-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isJobSeeker} from '@users/_lib/utils/user-type';
import {IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import {IUseWithdrawConsentSectionReturn} from '@users/_lib/models/account-settings.interface';
import {getWithdrawConsentSchema} from '@users/_lib/utils/account-settings/withdraw-consent-schema';

export const useWithdrawConsentSection = (): IUseWithdrawConsentSectionReturn => {
	const t = useTranslations('job_seeker');
	const {userFullData} = useCurrentUserContext();
	const [withdrawConsentModalOpened, {open: openWithdrawConsentModal, close: closeWithdrawConsentModal}] =
		useDisclosure(false);

	const withdrawConsentSchema = getWithdrawConsentSchema({t});

	const isConsentWithdrawn =
		userFullData && isJobSeeker({userType: userFullData.type})
			? !!(userFullData as IJobseekerUserData).consent_withdrawal_date
			: undefined;

	const {withdrawConsent, error, methods} = useChangePrivacySettings({
		inputSchema: withdrawConsentSchema,
		defaultValues: {
			withdrawConsent: !!isConsentWithdrawn
		}
	});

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
		!error && closeWithdrawConsentModal();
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
