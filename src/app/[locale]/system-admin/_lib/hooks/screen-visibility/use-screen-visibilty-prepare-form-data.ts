import {useLocale} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	generateScreenVisibilityInputSchema,
	generateScreenVisibilityDefaultValues
} from '@system-admin/_lib/utils/screen-visibility';

export const useScreenVisibilityPrepareFormData = (): {
	inputSchema: InputSchema[];
	defaultValues: Record<string, boolean>;
	isLoading: boolean;
} => {
	const {settings: {screen_visibility} = {}, isLoadingSettings} = useWebsiteSettings();
	const locale = useLocale();

	const inputSchema = screen_visibility
		? generateScreenVisibilityInputSchema({
				screens: screen_visibility,
				locale
			})
		: [];

	const defaultValues = screen_visibility ? generateScreenVisibilityDefaultValues(screen_visibility) : {};

	return {
		inputSchema,
		defaultValues,
		isLoading: isLoadingSettings
	};
};
