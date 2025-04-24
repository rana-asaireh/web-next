import {useState} from 'react';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {INotificationSettingsForm} from '@settings/_lib/models/notification-settings.interface';
import useError from '@hooks/use-error';
import useJbFetch from '@hooks/use-jb-fetch';
import {mutate} from 'swr';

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
		useJbFetch<INotificationSettingsForm>({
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
			await jbFetch<INotificationSettingsForm>(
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
