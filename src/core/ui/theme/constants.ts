export const BREAK_POINTS = {
	XS: 'xs',
	SM: 'sm',
	MD: 'md',
	LG: 'lg',
	XL: 'xl',
	XXL: 'xxl'
};

export const SCREEN_BREAK_POINTS = {
	xs: '576px',
	sm: '768px',
	md: '992px',
	lg: '1200px',
	xl: '1408px',
	xxl: '1600px'
};
export const SCREEN_BREAK_POINTS_NUMBERS = {
	xs: 576,
	sm: 768,
	md: 992,
	lg: 1200,
	xl: 1408,
	xxl: 1600
};

export const COLORS = {
	WARNING: 'warning',
	SUCCESS: 'success',
	DANGER: 'danger',
	INFO: 'info',
	MISC: 'misc',
	LINK: 'link',
	BODY: 'body',
	GRADIENT: 'gradient',
	LINK_OUTLINE: 'linkOutline',
	LINK_OUTLINE_PRIMARY: 'linkOutlinePrimary',
	SECONDARY_GREEN: 'secondary_green',
	TRANSPARENT_DANGER: 'transparentDanger',
	LINK_COPY: 'linkCopy',
	LIGHT_GRAY: 'lightGray'
};

export const LAYOUT_COLORS = {
	MENU: 'misc.0',
	SUB_HEADING: 'misc.4',
	HEADING: 'misc.5',
	INFO_HEADING: 'info.5',
	SUCCESS_COLOR: 'success.5',
	DEFAULT_AVATAR_BG: 'misc.1',
	YELLOW_COLOR: 'yellow.6',
	DANGER_0: 'danger.0',
	DANGER_4: 'danger.4',
	DANGER_COLOR: 'danger.5',
	BODY_BG: 'body',
	LIGHT_COLOR_INFO_BG: 'info.0',
	WARNING_COLOR: 'warning.5',
	DEFAULT_NOTIFICATIONS_BODY_COLOR: 'misc.0',
	PENDING_COLOR: '#FAAD14',
	WAITING_COLOR: '#F78D4C',
	BLACK: 'black',
	TABLE_HEAD: 'gray.1'
};

// represents components font sizes.
export const fontSizes = {
	[BREAK_POINTS.XS]: '0.75rem',
	[BREAK_POINTS.SM]: '0.875rem',
	[BREAK_POINTS.MD]: '1rem',
	[BREAK_POINTS.LG]: '1,125rem',
	[BREAK_POINTS.XL]: '1.25rem',
	[BREAK_POINTS.XXL]: '1.5rem'
};

// represents h1-h6 font sizes.
export const headingsSizes = {
	h1: {fontSize: '3rem'},
	h2: {fontSize: '2.375rem'},
	h3: {fontSize: '1.75rem'},
	h4: {fontSize: '1.5rem'},
	h5: {fontSize: '1.25rem'},
	h6: {fontSize: '1.125rem'}
};

// represents components radius values.
export const radiusValues = {
	[BREAK_POINTS.XS]: '0.25rem',
	[BREAK_POINTS.SM]: '0.5rem',
	[BREAK_POINTS.MD]: '0.625rem',
	[BREAK_POINTS.LG]: '0.75rem'
};
// represents components padding, margin values.
export const spacingValues = {
	[BREAK_POINTS.XS]: '0.25rem',
	[BREAK_POINTS.SM]: '0.5rem',
	[BREAK_POINTS.MD]: '1rem',
	[BREAK_POINTS.LG]: '1.5rem',
	[BREAK_POINTS.XL]: '3rem',
	[BREAK_POINTS.XXL]: '6rem'
};

// represents components icons size values.
export const IconSizeValues = {
	[BREAK_POINTS.XS]: '0.25rem',
	[BREAK_POINTS.SM]: '0.5rem',
	[BREAK_POINTS.MD]: '1rem',
	[BREAK_POINTS.LG]: '1.5rem',
	[BREAK_POINTS.XL]: '3rem',
	[BREAK_POINTS.XXL]: '6rem'
};
export const fontFamily = `Roboto,fsAlbert,serif`;

export const infoColorsArray: [
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string
] = [
	'#EFEEFE',
	'#D9D6FD',
	'#BAB5FB',
	'#9A93F9',
	'#7C72F7',
	'#5F53F5',
	'#5147D0',
	'#433BAE',
	'#362F8C',
	'#2B256E'
];
export const warningColorsArray: [
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string
] = [
	'#f8f2e7',
	'#eee0c6',
	'#e0c899',
	'#d2ae6a',
	'#c4963d',
	'#b77f12',
	'#9c6c0f',
	'#825a0d',
	'#68480a',
	'#523908'
];
export const dangerColorsArray: [
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string
] = [
	'#feeceb',
	'#fbd2cf',
	'#f9afa9',
	'#f68982',
	'#f3665c',
	'#f04438',
	'#cc3a30',
	'#aa3028',
	'#892720',
	'#6c1f19'
];
export const successColorsArray: [
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string
] = [
	'#eff9eb',
	'#d8f0cf',
	'#b8e4aa',
	'#98d782',
	'#79cb5d',
	'#5bc039',
	'#4da330',
	'#418828',
	'#346d20',
	'#29561a'
];

export const miscColorsArray: [
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string,
	string
] = [
	'#ebecee',
	'#ced1d6',
	'#a8adb5',
	'#7f8793',
	'#596273',
	'#344054',
	'#2c3647',
	'#252d3c',
	'#1e2430',
	'#171d26'
];

export const SCREEN_LG_SIZE = 1200;
export const NOTIFICATION_AUTO_CLOSE_TIME = 5000;
