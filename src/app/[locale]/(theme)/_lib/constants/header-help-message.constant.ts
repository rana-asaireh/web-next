import {IHeaderHelpMessages} from '../model/header.interface';

export const HeaderHelpMessageList: IHeaderHelpMessages[] = [
	{
		id: 'strong_password',
		titleKey: 'create_strong_password',
		descriptionKey: 'strong_password_intro',
		listItems: [
			'strong_password_first_step',
			'strong_password_second_step',
			'strong_password_third_step',
			'strong_password_fourth_step'
		],
		showOnlyWhenDefaultAuth: true
	},
	{
		id: 'avoid_reuse',
		titleKey: 'avoid_password_reuse',
		descriptionKey: 'avoid_password_reuse_warning',
		showOnlyWhenDefaultAuth: true
	},
	{
		id: 'change_periodically',
		titleKey: 'changing_your_password_periodically',
		descriptionKey: 'changing_your_password_periodically_hint',
		showOnlyWhenDefaultAuth: true
	},
	{
		id: 'mfa',
		titleKey: 'use_multi_factor_authentication',
		descriptionKey: 'use_multi_factor_authentication_hint',
		listItems: [
			'use_mfa_first_step',
			'use_mfa_second_step',
			'use_mfa_third_step'
		]
	},
	{
		id: 'secure_network',
		titleKey: 'use_secure_network_connection',
		descriptionKey: 'use_secure_network_connection_hint',
		listItems: [
			'use_secure_network_first_step',
			'use_secure_network_second_step'
		]
	},
	{
		id: 'browser_update',
		titleKey: 'keep_your_browser_uptodate',
		descriptionKey: 'keep_your_browser_uptodate_hint'
	},
	{
		id: 'dont_share',
		titleKey: 'dont_share_your_information_with_others',
		descriptionKey: 'dont_share_your_information_with_others_hint',
		listItems: [
			'share_info_first_step',
			'share_info_second_step',
			'share_info_third_step'
		]
	},
	{
		id: 'lock_screen',
		titleKey: 'lock_off_your_screen',
		descriptionKey: 'lock_off_your_screen_hint'
	}
];
