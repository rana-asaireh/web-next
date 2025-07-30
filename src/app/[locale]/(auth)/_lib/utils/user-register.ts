import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';

export const getSignupButtonSchema = ({
	loading,
	t
}: {
	loading: boolean;
	t: ITranslateFunction;
}): IKbButton => {
	return {
		type: 'submit',
		label: t('sign_up'),
		loading: loading,
		disabled: loading
	};
};
