import {useWebsiteSettings} from '@/app/[locale]/settings/_lib/hooks/use-website-settings';
import {HeaderHelpMessageList} from '@theme/_lib/constants/header-help-message.constant';
import {IHeaderHelpMessages} from '@theme/_lib/model/header.interface';

/**
 * Custom hook to manage header help messages.
 * @returns {headerHelpMessageListItems[]} - Array of header help message items.
 */
export const useHeaderHelpMessage = (): {
	headerHelpMessageListItems: IHeaderHelpMessages[];
} => {
	const {settings} = useWebsiteSettings();
	const isDefaultAuthVisible =
		!!settings?.login_and_signup_section_visibility;

	const headerHelpMessageListItems = HeaderHelpMessageList.filter((list) =>
		list?.showOnlyWhenDefaultAuth ? isDefaultAuthVisible : true
	);

	return {
		headerHelpMessageListItems
	};
};
