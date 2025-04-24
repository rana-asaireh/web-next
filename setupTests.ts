import '@testing-library/jest-dom';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
	writable: true,
	value: (query: unknown) => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: jest.fn(),
		removeListener: jest.fn(),
		addEventListener: jest.fn(),
		removeEventListener: jest.fn(),
		dispatchEvent: jest.fn()
	})
});
// This is to mock the ResizeObserver for scrollArea Autosize in jb-select
class ResizeObserver {
	// eslint-disable-next-line no-empty-function
	observe() {}
	// eslint-disable-next-line no-empty-function
	unobserve() {}
	// eslint-disable-next-line no-empty-function
	disconnect() {}
}
window.ResizeObserver = ResizeObserver;

// List of style module paths to mock
const styleMocks = [
	'@mantine/dates/styles.css',
	'@mantine/dropzone/styles.css',
	'react-international-phone/style.css',
	'@core/ui/components/jb-inputs/jb-phone/styles/jb-phone.module.css',
	'./src/core/ui/components/jb-inputs/jb-file-input/styles/jb-file.module.css',
	'@auth/_lib/components/signup/style/signup-card.module.css',
	'@users/_lib/components/employer',
	'@core/ui/components/jb-map/styles/jb-map.module.css',
	'@users/_lib/components/employer/employer-side-info-card/styles/employer-side-info-card.module.css',
	'@core/ui/components/jb-list-primary-mini-info-cards-wrapper/style/jb-list-primary-mini-info-card.module.css',
	'@core/ui/components/jb-inputs/jb-checkbox/styles/jb-checkbox.module.css',
	'@core/ui/components/jb-primary-filter/styles/jb-primary-filter.module.css',
	'@core/ui/components/jb-avatar-group/style/jb-avatar-group.module.css',
	'@jobs/_lib/components/job-card/broadcast/style/broadcast.module.css',
	'@core/ui/components/jb-modal/style/js-modal-footer.module.css',
	'@core/ui/components/jb-pulse/style/jb-pulse.module.css',
	'@core/ui/components/jb-credits-bar/styles/jb-credits-bar.module.css',
	'@core/ui/components/jb-looking-status/style/jb-looking-status.module.css'
];

// Mock each style module
styleMocks.forEach((style) => {
	jest.mock(style, () => ({}));
});
