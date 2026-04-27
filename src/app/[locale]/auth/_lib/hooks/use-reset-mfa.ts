import {useEffect, useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import {SubmitHandler} from 'react-hook-form';
import {IResetMfaForm, IUseResetMfa} from '@auth/_lib/models/reset-mfa.interface';
import {getResetMfaSchema} from '@auth/_lib/utils/reset-mfa-schema';

export const useResetMfa = ({
	id,
	token
}: {
	id: string;
	token: string;
}): IUseResetMfa & {code: string; confirmCode: string} => {
	const t = useTranslations('auth');
	const [loading, setLoading] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const [isLinkValid, setIsLinkValid] = useState(true);
	const [qrCode, setQrCode] = useState('');
	const {error, setErrors} = useError();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.RESET_PASSWORD
	});
	const resetMfaSchema = getResetMfaSchema({t});
	const methods = useZodForm<IResetMfaForm>({
		inputSchema: resetMfaSchema,
		mode: 'onChange'
	});
	const code = methods.watch('code');
	const confirmCode = methods.watch('confirmCode');

	const getQrCode = async () => {
		if (!id || !token) {
			setIsLinkValid(false);

			return;
		}
		try {
			const response = await kbFetch<{qr_code: string}>(API_LINKS.RESET_MFA({id, token}), {
				method: 'PUT'
			});

			setQrCode(response?.qr_code || '');
			setIsLinkValid(true);
		} catch {
			setIsLinkValid(false);
		}
	};

	useEffect(() => {
		getQrCode();
	}, [id, token]);

	const onSubmit: SubmitHandler<IResetMfaForm> = async (data) => {
		setLoading(true);
		try {
			const recaptchaToken = await executeRecaptcha();
			await kbFetch(API_LINKS.VERIFY_MFA, {
				method: 'PUT',
				payload: {
					id,
					code: data.code,
					token: recaptchaToken
				}
			});
			setSubmitted(true);
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		submitted,
		isLinkValid,
		qrCode,
		methods,
		onSubmit,
		resetMfaSchema,
		code,
		confirmCode
	};
};
