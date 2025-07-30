import {useState} from 'react';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {INotificationSettingsForm} from '@notifications/_lib/models/notification-settings.interface';
import {mutate} from 'swr';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch} from '@bloovo/web-core/utils';

export const useNotificationSettingsForm = (): {
	loading: boolean;
	error: Error | null;
	dataNotificationSettings: INotificationSettingsForm | undefined;
	handleSubmitNotificationSettings: ({
		payload
	}: {
		payload: INotificationSettingsForm;
	}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const {data: dataNotificationSettings, error: errorGetNotifications} =
		useKbFetch<INotificationSettingsForm>({
			url: SETTINGS_API_LINKS.NOTIFICATION_SETTINGS
		});

	const handleSubmitNotificationSettings = async ({
		payload
	}: {
		payload: INotificationSettingsForm;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await kbFetch<INotificationSettingsForm>(
				SETTINGS_API_LINKS.NOTIFICATION_SETTINGS,
				{
					method: 'PATCH',
					payload
				}
			);
			reValidateNotificationSettings();
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setLoading(false);
		}
	};

	const reValidateNotificationSettings = () => {
		if (mutate) mutate(SETTINGS_API_LINKS.NOTIFICATION_SETTINGS);
	};

	return {
		dataNotificationSettings,
		loading,
		error: error || errorGetNotifications,
		handleSubmitNotificationSettings
	};
};
