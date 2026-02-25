import {useLocale} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {generateScreenVisibilityInputSchema} from '@system-admin/_lib/utils/screen-visibility';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SCREEN_VISIBILITY_APIS} from '@system-admin/_lib/constants/apis';
import {IScreenVisibility} from '@settings/_lib/models/website-settings.interface';

export const useScreenVisibilityPrepareFormData = (): {
	inputSchema: InputSchema[];
	defaultValues: Record<string, boolean>;
	isLoading: boolean;
} => {
	const {settings: {screens, screen_visibility} = {}, isLoadingSettings} = useWebsiteSettings();
	const {data: screenVisibilityList, isLoading: isLoadingScreens} = useKbFetch<IScreenVisibility[]>({
		url: SCREEN_VISIBILITY_APIS.GET_ALL_SCREENS
	});
	const locale = useLocale();

	const inputSchema = screens
		? generateScreenVisibilityInputSchema({
				screens: screenVisibilityList || [],
				locale
			})
		: [];

	const defaultValues = screen_visibility ?? {};

	return {
		inputSchema,
		defaultValues,
		isLoading: isLoadingSettings || isLoadingScreens
	};
};
